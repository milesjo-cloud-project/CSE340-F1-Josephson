import pool from './db.js';

const driverColumns = `
    se.season, se.position, d.name, d.slug, t.name AS team,
    se.points::float AS points, se.starts, se.wins, se.podiums,
    se.retirements, se.penalties,
    se.licence_points AS "licensePoints", se.disqualifications`;

const fromEntries = `
    FROM season_entries se
    JOIN drivers d ON d.id = se.driver_id
    LEFT JOIN teams t ON t.id = se.team_id`;

export async function getSeasons() {
    const { rows } = await pool.query(
        'SELECT DISTINCT season FROM season_entries ORDER BY season DESC');
    return rows.map((r) => r.season);
}

export async function getDriversBySeason(season, team) {
    const { rows } = await pool.query(`
        SELECT ${driverColumns} ${fromEntries}
        WHERE se.season = $1 AND ($2 = '' OR t.name = $2)
        ORDER BY se.position`, [season, team || '']);
    return rows
}

export async function getTeamsBySeason(season){
    const { rows } = await pool.query(`
        SELECT DISTINCT t.name ${fromEntries}
        WHERE se.season = $1
        ORDER BY t.name`, [season]);
    return rows.map((r) => r.name);
}

export async function getTeamStandings(season) {
    const teams = {};

    (await getDriversBySeason(season)).forEach((driver) => {
           if (!teams[driver.team]) {
            teams[driver.team] = {name: driver.team, points: 0, drivers: [] };
        }
        teams[driver.team].points += driver.points;
        teams[driver.team].drivers.push(driver);
    });

    return Object.values(teams).sort((a, b) => b.points - a.points);
}

export async function getDriverBySlug(season, slug) {
    const { rows } = await pool.query(`
        SELECT ${driverColumns} ${fromEntries}
        WHERE se.season = $1 AND d.slug = $2`, [season, slug]);
    return rows[0];
}

export async function getDriverSeasons(slug) {
    const { rows } = await pool.query(`
        SELECT se.season ${fromEntries}
        WHERE d.slug = $1
        ORDER BY se.season DESC`, [slug]);
    return rows.map((r) => r.season); 
}

export async function getTeams() {
    const { rows } = await pool.query('SELECT id, name FROM teams ORDER BY name');
    return rows;
}

export async function getAdminDrivers(season) {
    const { rows } = await pool.query(`
        SELECT d.id, d.name, d.slug, d.code, t.name AS team ${fromEntries}
        WHERE se.season = $1
        ORDER BY d.name`, [season]);
    return rows;
}

export async function createDriver(season, { name, slug, code, teamId }) {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');

        const { rows } = await client.query(
            'INSERT INTO drivers (name, slug, code) VALUES ($1, $2, $3) RETURNING id',
            [name, slug, code]);
        const driverId = rows[0].id;

        await client.query(
            'INSERT INTO season_entries (season, driver_id, team_id) VALUES ($1, $2, $3)',
            [season, driverId, teamId]);

        await client.query('COMMIT');
        return driverId;
    } catch (err) {
        await client.query('ROLLBACK');
        throw err;
    } finally {
        client.release();
    }
}

export async function getAdminDriver(id, season) {
    const { rows } = await pool.query(`
        SELECT d.id, d.name, d.slug, d.code, se.team_id AS "teamId" ${fromEntries}
        WHERE se.season = $1 AND d.id = $2`, [season, id]);
    return rows[0];
}

export async function updateDriver(id, season, { name, slug, code, teamId }) {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');

        await client.query(
            'UPDATE drivers SET name = $2, slug = $3, code = $4 WHERE id = $1',
            [id, name, slug, code]);
        await client.query(
            'UPDATE season_entries SET team_id = $3 WHERE driver_id = $1 AND season = $2',
            [id, season, teamId]);

        await client.query('COMMIT');
    } catch (err) {
        await client.query('ROLLBACK');
        throw err;
    } finally {
        client.release();
    }
}

export async function deleteDriver(id) {
    const { rowCount } = await pool.query('DELETE FROM drivers WHERE id = $1', [id]);
    return rowCount > 0;
}
