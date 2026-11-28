import { validationResult } from 'express-validator';
import { getAllUsers, getUserById, updateUserRole, deleteUser } from '../models/users.js';
import { notFound } from '../middleware/errors.js';
import { parseId } from '../utils/helpers.js';
import { getSiteStats } from '../models/stats.js';

function badRequest(message) {
    const err = new Error(message);
    err.status = 400;
    return err;
}
async function findOtherUser(req) {
    const id = parseId(req.params.id);
    const target = id && await getUserById(id);
    if (!target) throw notFound('User not found');
    if (target.id === req.session.user.id) {
        throw badRequest("You can't change or delete your own account.");
    }
    return target;
}

export async function showUsers(req, res) {
    const users = await getAllUsers();
    res.render('admin-users', { title: 'Manage Users', users});
}

export async function handleRoleChange(req, res) {
    const target = await findOtherUser(req);

    const result = validationResult(req);
    if(!result.isEmpty()) {
        throw badRequest(result.array()[0].msg);
    }

    await updateUserRole(target.id, req.body.role);
    res.redirect('/admin/users');
}

export async function handleDeleteUser(req, res) {
    const target = await findOtherUser(req);
    await deleteUser(target.id);
    res.redirect('/admin/users');
}

export async function showDashboard(req, res) {
    const stats = await getSiteStats();
    res.render('admin-dashboard', { title: 'Admin Dashboard', stats });
}