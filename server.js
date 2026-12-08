import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import session from 'express-session';
import connectPgSimple from 'connect-pg-simple';
import { csrfSync } from 'csrf-sync';
import pool from './src/models/db.js';
import indexRouter from './src/routes/index.js';
import seasonsRouter from './src/routes/seasons.js';
import newsRouter from './src/routes/news.js';
import authRouter from './src/routes/auth.js';
import { notFoundHandler, errorHandler } from './src/middleware/errors.js';
import commentsRouter from './src/routes/comments.js';
import questionsRouter from './src/routes/questions.js';
import accountRouter from './src/routes/account.js';
import adminRouter from './src/routes/admin.js';
import editorRouter from './src/routes/editor.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.set('trust proxy', 1);
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

const PgSession = connectPgSimple(session);

app.use(session({
    store: new PgSession({ pool }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 1000 * 60 * 60 * 2
    }
}));

// CSRF protection: every POST form must send the session's token as a hidden _csrf field.
const { generateToken, csrfSynchronisedProtection } = csrfSync({
    getTokenFromRequest: (req) => req.body?._csrf,
});

app.use((req, res, next) => {
    res.locals.csrfToken = generateToken(req);
    next();
});
app.use(csrfSynchronisedProtection);

app.use((req, res, next) => {
    const user = req.session.user || null;
    res.locals.user = user;
    res.locals.isStaff = Boolean(user && (user.role === 'admin' || user.role === 'editor'));
    next();
});

app.use('/', indexRouter);
app.use('/seasons', seasonsRouter);
app.use('/news', newsRouter);
app.use('/comments', commentsRouter);
app.use('/questions', questionsRouter);
app.use('/account', accountRouter);
app.use('/admin', adminRouter);
app.use('/editor', editorRouter);

app.use('/', authRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

