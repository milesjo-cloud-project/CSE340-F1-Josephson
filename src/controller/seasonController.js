import { getDriversBySeason, getDriverBySlug, getDriverSeasons, getTeamsBySeason, getTeamStandings, } from '../models/drivers.js';
import { getDriverResults, getRaceResults } from '../models/results.js';
import { getRacesBySeason } from '../models/races.js';
import { notFound } from '../middleware/errors.js';
import { getCommentsByRace } from '../models/comments.js';
import { driverPhoto, teamLogo, teamCar } from '../utils/f1Images.js';

// Adds the headshot and team logo links to a driver row.
function withImages(driver, season) {
    return {
        ...driver,
        photo: driverPhoto(driver.name, driver.team, season),
        logo: teamLogo(driver.team, season),
    };
}

export async function showDrivers(req, res) {
    const { season } = req.params;
    const team = req.query.team || '';

    res.render('season-drivers', {
        title: `Drivers for ${season}`,
        season,
        team,
        teams: await getTeamsBySeason(season),
        drivers: (await getDriversBySeason(season, team)).map((d) => withImages(d, season)),
    });
}

export async function showDriver(req, res, next) {
        const {season, slug } = req.params;
        const seasons = await getDriverSeasons(slug);

        if (seasons.length === 0) {
            return next(notFound('Driver not found'));
        }
    

    const stats = await getDriverBySlug(season, slug);

    if (!stats) {
        return res.redirect(`/seasons/${seasons[0]}/drivers/${slug}`);
    }

    res.render('driver-stats', {
        title: `${stats.name} - ${season}`,
        season: Number(season),
        seasons,
        stats: withImages(stats, season),
        results: await getDriverResults(season, slug),
    });
}

export async function showTeams(req, res, next) {
    const { season } = req.params;
    const teams= await getTeamStandings(season);

    if (teams.length === 0) {
        return next(notFound('Season not found'));
    }

    const teamsWithImages = teams.map((t) => ({
        ...t,
        car: teamCar(t.name, season),
        logo: teamLogo(t.name, season),
    }));

    res.render('season-teams', { title: `Teams for ${season}`, season, teams: teamsWithImages });

}

export async function showRaces(req, res, next) {
    const { season } = req.params;
    const races = await getRacesBySeason(season);

    if (races.length === 0) {
        return next(notFound('Season not found'));
    }

    res.render('season-races', { title: `Races for ${season}`, season, races });
}

export async function findRace(season, round) {
    return (await getRacesBySeason(season)).find((r) => r.round === Number(round));
}

export async function renderRace(req, res, next, form = {}) {
    const { season, round } = req.params;
    const race = await findRace(season, round);

    if (!race) {
        return next(notFound('Race not found'));
    }

    const commentErrors = form.errors || [];

    res.status(commentErrors.length > 0 ? 400 : 200).render('race-results', {
        title: `${race.race} - ${season}`,
        season,
        race,
        results: await getRaceResults(season, round),
        comments: await getCommentsByRace(race.id),
        commentErrors,
        commentBody: form.body || '',
    });
}

export function showRace(req, res, next) {
    return renderRace(req, res, next);
}
