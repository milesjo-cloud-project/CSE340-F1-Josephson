// Adds the news/rumor columns and the articles in db/articles.js to an
// existing database WITHOUT wiping it (unlike seed.js), so live users,
// comments and questions are kept.
// Run: node db/add-news.js   (uses DATABASE_URL, like the app)
import pool from '../src/models/db.js';
import { articles } from './articles.js';

// One client for the whole transaction (BEGIN/COMMIT must use the same connection).
const client = await pool.connect();
try {
    await client.query('BEGIN');

    await client.query(`
        ALTER TABLE articles
            ADD COLUMN IF NOT EXISTS category VARCHAR(10) NOT NULL DEFAULT 'news'
                CHECK (category IN ('news', 'rumor')),
            ADD COLUMN IF NOT EXISTS season SMALLINT,
            ADD COLUMN IF NOT EXISTS source_url VARCHAR(500)`);

    // The two placeholder articles from the first seed.
    const removed = await client.query(
        "DELETE FROM articles WHERE slug IN ('season-preview', 'new-rules-explained')");

    const { rows } = await client.query("SELECT id FROM users WHERE role = 'editor' ORDER BY id LIMIT 1");
    const editorId = rows[0]?.id ?? null;

    let added = 0;
    for (const a of articles) {
        // ON CONFLICT: running the script twice doesn't add the article twice.
        const result = await client.query(`
            INSERT INTO articles (title, slug, body, author_id, published_at, category, season, source_url)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            ON CONFLICT (slug) DO NOTHING`,
            [a.title, a.slug, a.body, editorId, a.published_at, a.category, a.season, a.source_url]);
        added += result.rowCount;
    }

    await client.query('COMMIT');
    console.log(`Removed ${removed.rowCount} placeholder article(s), added ${added} of ${articles.length} articles.`);
} catch (err) {
    await client.query('ROLLBACK');
    console.error(err);
    process.exitCode = 1;
} finally {
    client.release();
    await pool.end();
}
