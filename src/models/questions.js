import pool from './db.js';

export const STATUS_TRANSITIONS = {
    submitted:['in_review', 'closed'],
    in_review: ['answered', 'closed'],
    answered: ['in_review', 'closed'],
    closed: [],
};

export function canTransition(from, to) {
    return STATUS_TRANSITIONS[from]?.includes(to) ?? false;
}

export async function createQuestion(userId, subject, body) {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');

        const { rows } = await client.query(
            `INSERT INTO questions (user_id, subject, body)
            VALUES ($1, $2, $3)
            RETURNING id`,
            [userId, subject, body]
        );
        const questionId = rows[0].id;

        await client.query(
            `INSERT INTO question_history (question_id, status, changed_by)
            VALUES ($1, 'submitted', $2)`,
            [questionId, userId]
        );

        await client.query('COMMIT');
        return questionId;
    } catch (err) {
        await client.query('ROLLBACK');
        throw err;
    } finally {
        client.release();
    }
}

export async function getQuestionsByUser(userId) {
    const sql = `
    SELECT q.id, q.subject, q.status, q.created_at,
        MAX(h.changed_at) AS updated_at
    FROM questions q
    JOIN question_history h ON h.question_id = q.id
    WHERE q.user_id = $1
    GROUP BY q.id
    ORDER BY updated_at DESC`;
    
    const { rows } = await pool.query(sql, [userId]);
    return rows;
    
}

export async function getAllQuestions() {
    const sql = `
    SELECT q.id, q.subject, q.status, q.created_at, u.name AS asker
    FROM questions q
    JOIN users u ON u.id = q.user_id
    ORDER BY
        CASE q.status WHEN 'submitted' THEN 0 WHEN 'in_review' THEN 1
            WHEN 'answered' THEN 2 ELSE 3 END,
        q.created_at`;

    const { rows } = await pool.query(sql);
    return rows;
}

export async function getQuestionById(id) {
    const questionSql = `
    SELECT q.id, q.user_id, q.subject, q.body, q.status, q.created_at, u.name AS asker
    FROM questions q
    JOIN users u ON  u.id = q.user_id
    WHERE q.id = $1`;

    const { rows } = await pool.query(questionSql, [id]);
    const question = rows[0];
    if (!question) return undefined;

    const historySql = `
    SELECT h.status, h.note, h.changed_at, u.name AS changed_by_name
    FROM question_history h
    LEFT JOIN users u ON u.id = h.changed_by
    WHERE h.question_id = $1
    ORDER BY h.changed_at, h.id`;

    const history = await pool.query(historySql, [id]);
    question.history = history.rows;
    return question;
}

export async function updateQuestionStatus(id, newStatus, note, changedBy) {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');

        await client.query(
            'UPDATE questions SET status = $2 WHERE id = $1',
            [id, newStatus]
        );
        await client.query(
            `INSERT INTO question_history (question_id, status, note, changed_by)
            VALUES ($1, $2, $3, $4)`,
            [id, newStatus, note || null, changedBy]
        );

        await client.query('COMMIT');
    } catch (err) {
        await client.query('ROLLBACK');
        throw err;
    } finally {
        client.release();
    }
}