import { body } from 'express-validator';

export const registerRules = [
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required.')
        .isLength({ max: 100 }).withMessage('Name must be 100 characters or less.'),
    body('email')
        .trim()
        .isEmail().withMessage('Enter a valid email address.')
        .normalizeEmail({gmail_remove_dots: false}),
    body('password')
        .isLength({min: 8}).withMessage('Password must be at least 8 characters.')
        .matches(/\d/).withMessage('Password must contain a number.')
        .matches(/[^A-Za-z0-9]/).withMessage('Password must contain a symbol.')
];

export const loginRules = [
    body('email')
        .trim()
        .isEmail().withMessage('Enter a valid email address.')
        .normalizeEmail({ gmail_remove_dots: false}),
    body('password')
        .notEmpty().withMessage('Password is required.')
];

export const articleRules = [
    body('title')
        .trim()
        .notEmpty().withMessage('Title is required.')
        .isLength({ max: 200 }).withMessage('Title must be 200 characters or less.'),
    body('body')
        .trim()
        .notEmpty().withMessage('Body is required.')
        .isLength({ max: 20000 }).withMessage('Body must be 20,000 characters or less.'),
];

export const commentRules = [
    body('body')
    .trim()
    .notEmpty().withMessage('Comment cannot be empty.')
    .isLength({max: 1000 }).withMessage('Comment must be 1,000 characters or less.'),

];

export const questionRules = [
    body('subject')
    .trim()
    .notEmpty().withMessage('Subject is required.')
    .isLength({ max: 200 }).withMessage('Subject must be 200 characters or less.'),
    body('body')
    .trim()
    .notEmpty().withMessage('Question is required.')
    .isLength({ max: 2000 }).withMessage('Question must be 2,000 characters or less.'),
];

export const statusRules = [
    body('status')
        .isIn(['submitted', 'in_review', 'answered', 'closed',]).withMessage('Choose a valid status.'),
    body('note')
    .trim()
        .isLength({ max: 2000 }).withMessage('Note must be 2,000 characters or less.'),
    body('note')
        .if(body('status').equals('answered'))
        .notEmpty().withMessage('Write the answer before marking the question answered.'),
];

export const roleRules = [
    body('role')
        .isIn(['admin', 'editor', 'fan']).withMessage('Choose a valid role.'),
];

export const driverRules = [
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required.')
        .isLength({ max: 100 }).withMessage('Name must be 100 characters or less.'),
    body('code')
        .optional({ values: 'falsy' })
        .trim()
        .toUpperCase()
        .matches(/^[A-Z]{3}$/).withMessage('Code must be 3 letters, like VER.'),
    body('teamId')
        .isInt({ min: 1 }).withMessage('Choose a team.')
        .toInt(),
];