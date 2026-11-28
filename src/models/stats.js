import pool from './db.js';

export async function getSiteStats() {
    const sql = `
    SELECT
        (SELECT COUNT(*) FROM users)::int AS users,
        (SELECT COUNT(*) FROM users WHERE role = 'fan')::int AS fans,
        (SELECT COUNT(*) FROM questions
            WHERE status IN ('submitted', 'in_review'))::int AS open_questions,
        (SELECT COUNT(*) FROM comments
            WHERE created_at > NOW() - INTERVAL '7 days')::int AS comments_this_week,
        (SELECT COUNT(*) FROM articles)::int AS articles`;

    const { rows } = await pool.query(sql);
    return rows[0];
}