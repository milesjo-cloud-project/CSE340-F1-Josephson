import { validationResult } from 'express-validator';
import { createQuestion, getQuestionById, getQuestionsByUser, getAllQuestions, updateQuestionStatus, canTransition, STATUS_TRANSITIONS, } from '../models/questions.js';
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

function renderQuestion( res, question, { errors = [], note = ''} = {}, status = 200) {
    res.status(status).render('question', {
        title: question.subject,
        question,
        nextStatuses: STATUS_TRANSITIONS[question.status],
        errors,
        note,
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

    renderQuestion(res, question);
}

export async function showMyQuestions(req, res) {
    const questions = await getQuestionsByUser(req.session.user.id);
    res.render('account-questions', { title: 'My Questions', questions });    
}

export async function showQueue(req,res) {
    const questions = await getAllQuestions();
    res.render('questions-queue', { title: 'Questions Queue', questions });
}

export async function handleStatusChange(req, res, next) {
    const id = parseId(req.params.id);
    const question = id && await getQuestionById(id);
    if (!question) {
        return next(notFound('Question not found'));
    }    
    const { status, note } = req.body;
    const errors = validationResult(req).array().map((e) => e.msg);

    if (errors.length === 0 && !canTransition(question.status, status)) {
        errors.push(`A ${question.status.replace('_', ' ')} question can't be changed to ${status.replace('_', ' ')}.`);
    }

    if (errors.length > 0) {
        return renderQuestion(res, question, { errors, note }, 400);
    }

    await updateQuestionStatus(question.id, status, note, req.session.user.id);
    res.redirect(`/questions/${question.id}`);
}