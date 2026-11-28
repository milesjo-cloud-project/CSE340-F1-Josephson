import { validationResult } from 'express-validator';
import { createQuestion, getQuestionById, getQuestionsByUser } from '../models/questions.js';
import { notFound } from '../middleware/errors.js';
import { parseId } from '../utils/helpers.js';

function renderForm(res, { errors = [], subject = '', body = '' } = {}, status = 200) {
    res.status(status).render('question-form', {
        title: 'Ask a Question',
        errors,
        subject,
        body,
    });
}

export function showNewQuestion(req, res) {
    renderForm(res);
}

export async function handleCreateQuestion(req, res) {
    const { subject, body } = req.body;

    const result = validationResult(req);
    if (!result.isEmpty()) {
        return renderForm(res, { errors: result.array().map((e) => e.msg), subject, body }, 400);
    }

    const id = await createQuestion(req.session.user.id, subject, body);
    res.redirect(`/questions/${id}`);
}

export async function showQuestion(req, res, next) {
    const id = parseId(req.params.id);
    const question = id && await getQuestionById(id);

    const user = req.session.user;
    const canView = question && (question.user_id === user.id ||res.locals.isStaff);
    if (!canView) {
        return next(notFound('Question not found'));
    }

    res.render('question', {title: question.subject, question });
}

export async function showMyQuestions(req, res) {
    const questions = await getQuestionsByUser(req.session.user.id);
    res.render('account-questions', { title: 'My Questions', questions });    
}