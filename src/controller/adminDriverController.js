import { validationResult } from 'express-validator';
import {
    getSeasons, getTeams, getAdminDrivers, getAdminDriver,
    createDriver, updateDriver, deleteDriver,
} from '../models/drivers.js';
import { notFound } from '../middleware/errors.js';
import { slugify, parseId } from '../utils/helpers.js';

const newForm = {
    title: 'Add Driver',
    action: '/admin/drivers/new',
    button: 'Add driver',
};

function editForm(driver) {
    return {
        title: `Edit ${driver.name}`,
        action: `/admin/drivers/${driver.id}/edit`,
        button: 'Save changes',
    };
}

async function latestSeason() {
    const seasons = await getSeasons();
    return seasons[0];
}

async function renderDriverForm(res, form, status = 200) {
    res.status(status).render('driver-form', {
        teams: await getTeams(),
        errors: [],
        values: {},
        ...form,
    });
}

// Reads the submitted form: the typed values, the slug, and any errors.
function readDriverForm(req) {
    const { name, code, teamId } = req.body;
    const errors = validationResult(req).array().map((e) => e.msg);
    const slug = slugify(name || '');
    if (errors.length === 0 && !slug) {
        errors.push('Name must contain at least one letter or number.');
    }
    return { values: { name, code: code || null, teamId }, slug, errors };
}

// Turns a Postgres error into a message for the form, or null if it's unexpected.
function dbErrorMessage(err) {
    if (err.code === '23505') return 'A driver with that name already exists.';
    if (err.code === '23503') return 'Choose a valid team.';
    return null;
}

// Loads the driver from :id in the current season, or throws a 404.
async function findDriver(req) {
    const id = parseId(req.params.id);
    const season = await latestSeason();
    const driver = id && await getAdminDriver(id, season);
    if (!driver) throw notFound('Driver not found');
    return { driver, season };
}

export async function showAdminDrivers(req, res) {
    const season = await latestSeason();
    const drivers = await getAdminDrivers(season);
    res.render('admin-drivers', { title: `Manage Drivers (${season})`, season, drivers });
}

export async function showNewDriver(req, res) {
    await renderDriverForm(res, newForm);
}

export async function handleCreateDriver(req, res) {
    const { values, slug, errors } = readDriverForm(req);
    const form = { ...newForm, values };

    if (errors.length > 0) {
        return renderDriverForm(res, { ...form, errors }, 400);
    }

    try {
        await createDriver(await latestSeason(), { ...values, slug });
    } catch (err) {
        const message = dbErrorMessage(err);
        if (!message) throw err;
        return renderDriverForm(res, { ...form, errors: [message] }, 400);
    }
    res.redirect('/admin/drivers');
}

export async function showEditDriver(req, res) {
    const { driver } = await findDriver(req);
    await renderDriverForm(res, { ...editForm(driver), values: driver });
}

export async function handleUpdateDriver(req, res) {
    const { driver, season } = await findDriver(req);
    const { values, slug, errors } = readDriverForm(req);
    const form = { ...editForm(driver), values };

    if (errors.length > 0) {
        return renderDriverForm(res, { ...form, errors }, 400);
    }

    try {
        await updateDriver(driver.id, season, { ...values, slug });
    } catch (err) {
        const message = dbErrorMessage(err);
        if (!message) throw err;
        return renderDriverForm(res, { ...form, errors: [message] }, 400);
    }
    res.redirect('/admin/drivers');
}

export async function handleDeleteDriver(req, res) {
    const { driver } = await findDriver(req);
    await deleteDriver(driver.id);
    res.redirect('/admin/drivers');
}
