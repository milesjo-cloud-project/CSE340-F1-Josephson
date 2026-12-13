// Recreates the editor test account (editor@f1fans.test) if it is missing,
// WITHOUT wiping the database (unlike seed.js), and gives authorless articles
// back to the editor. Safe to run more than once.
// Run: node db/restore-editor.js   (uses DATABASE_URL and SEED_PASSWORD, like seed.js)
import 'dotenv/config';
import bcrypt from 'bcrypt';
import pool from '../src/models/db.js';

const seedPassword = process.env.SEED_PASSWORD;
if (!seedPassword) {
    throw new Error('Set SEED_PASSWORD in .env before restoring the editor.');
}

const EDITOR_EMAIL = 'editor@f1fans.test';

// One client for the whole transaction (BEGIN/COMMIT must use the same connection).
const client = await pool.connect();
try {
    await client.query('BEGIN');

    // ON CONFLICT: if the account already exists, leave it alone.
    const passwordHash = await bcrypt.hash(seedPassword, 10);
    const inserted = await client.query(`
        INSERT INTO users (name, email, password_hash, role)
        VALUES ('Editor User', $1, $2, 'editor')
        ON CONFLICT (email) DO NOTHING`,
        [EDITOR_EMAIL, passwordHash]);

    // Make sure the account has the editor role (an admin may have changed it).
    const { rows } = await client.query(
        "UPDATE users SET role = 'editor' WHERE email = $1 RETURNING id", [EDITOR_EMAIL]);
    const editorId = rows[0].id;

    // Deleting a user sets author_id to NULL (ON DELETE SET NULL), so reassign those.
    const reassigned = await client.query(
        'UPDATE articles SET author_id = $1 WHERE author_id IS NULL', [editorId]);

    await client.query('COMMIT');
    console.log(`${inserted.rowCount ? 'Created' : 'Kept existing'} editor account (id ${editorId}); `
        + `reassigned ${reassigned.rowCount} article(s).`);
} catch (err) {
    await client.query('ROLLBACK');
    console.error(err);
    process.exitCode = 1;
} finally {
    client.release();
    await pool.end();
}
