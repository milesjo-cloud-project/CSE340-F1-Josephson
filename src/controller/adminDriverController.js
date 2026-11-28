import { validationResult } from 'express-validator';
import { getSeasons, getTeams, getAdminDrivers, createDriver } from '../models/drivers.js';
import { slugify } from '../utils/helpers.js';

async function latestSeason() {
    const season = await getSeasons();
    return season[0];
}

async function renderDriverForm(res, form, status = 200) {
    res.status(status).render('driver-form', {
        teams: await getTeams(),
        errors: [],
        values: {},
        ...form,
    });
}

export async function showAdminDrivers(req, res) {
    const season = await latestSeason();
    const drivers = await getAdminDrivers(season);
    res.render('admin-drivers', { title: `Manage Drivers (${season})`, season, drivers });
}

export async function showNewDriver(req, res) {
    await renderDriverForm(res, {
        title: 'Add Driver',
        action: '/admin/drivers/new',
        button: 'Add driver',
    });
}

export async function handleCreateDriver(req, res) {
    const { name, code, teamId } = req.body;
    const form = {
        title: 'Add Driver',
        action: '/admin/drivers/new',
        button: 'Add driver',
        values: { name, code, teamId },
    };

    const errors = validationResult(req).array().map((e) => e.msg);
    const slug = slugify(name || '');
    if (errors.length === 0 && !slug) {
        errors.push('Name must contain at least one letter or number.');
    }
    if (errors.length > 0) {
        return renderDriverForm(res, { ...form, errors }, 400);
    }

    try {
        await createDriver(await latestSeason(), { name, slug, code: code || null, teamId });
    } catch (err) {
        if (err.code === '23505') {
            return renderDriverForm(res, { ...form, errors: ['A driver with that name already exists.'] }, 400);
        }
        if (err.code === '23503') {
            return renderDriverForm(res, { ...form, errors: ['Choose a valid team.'] }, 400);
        }
        throw err;
    }
    res.redirect('/admin/drivers');
}