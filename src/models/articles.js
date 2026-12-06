import pool from './db.js';

const articleColumns = `
    a.id, a.title, a.slug, a.body, a.published_at, a.category, a.season,
    a.source_url, u.name AS author`;

// season and category are optional filters; leave them empty to get everything.
export async function getArticles(limit = null, { season = null, category = null } = {}) {
    const sql = `
    SELECT ${articleColumns}
    FROM articles a
    LEFT JOIN users u ON u.id = a.author_id
    WHERE ($2::smallint IS NULL OR a.season = $2)
      AND ($3::varchar IS NULL OR a.category = $3)
    ORDER BY a.published_at DESC
    LIMIT $1`;

    const { rows } = await pool.query(sql, [limit, season, category]);
    return rows;
}

// The seasons that have at least one article, newest first (for the filter links).
export async function getArticleSeasons() {
    const { rows } = await pool.query(
        'SELECT DISTINCT season FROM articles WHERE season IS NOT NULL ORDER BY season DESC');
    return rows.map((r) => r.season);
}

export async function getArticleBySlug(slug) {
    const sql = `
    SELECT ${articleColumns}
    FROM articles a
    LEFT JOIN users u ON u.id = a.author_id
    WHERE a.slug = $1`;

    const { rows } = await pool.query(sql, [slug]);
    return rows[0];
}

export async function getArticleById(id) {
    const sql = `
    SELECT id, title, slug, body, author_id, category, season, source_url
    FROM articles
    WHERE id = $1`;

    const { rows } = await pool.query(sql, [id]);
    return rows[0];
}

export async function createArticle(title, slug, body, authorId, { category = 'news', season = null, sourceUrl = null } = {}) {
    const sql = `
    INSERT INTO articles (title, slug, body, author_id, category, season, source_url)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING id, slug`;

    const { rows } = await pool.query(sql, [title, slug, body, authorId, category, season, sourceUrl]);
    return rows[0];
}

export async function updateArticle(id, title, slug, body, { category = 'news', season = null, sourceUrl = null } = {}) {
    const sql = `
    UPDATE articles
    SET title = $2, slug = $3, body = $4, category = $5, season = $6, source_url = $7
    WHERE id = $1
    RETURNING id, slug`;

    const { rows } = await pool.query(sql, [id, title, slug, body, category, season, sourceUrl]);
    return rows[0];
}

export async function deleteArticle(id) {
    const { rowCount } = await pool.query('DELETE FROM articles WHERE id = $1', [id]);
    return rowCount > 0;
}
