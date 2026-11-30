# TODO

Goal: meet every requirement in the CSE 340 Final Project Requirements.
Missing a core concept or a working login system is a failing grade, so phases 3-8 come first.
Commit after each phase (aim for 15+ substantial commits; 43 so far).
Due ~Mon Dec 7.

## Requirements still open
Already done: Stack (Express, EJS, ESM), 1 (PostgreSQL), 2 (sessions, bcrypt, 3 roles, protected routes), 3 (SSR, dynamic routes, partials, query params), 4 (MVC, middleware, error handler), 5 (admin/editor manage news articles and drivers in the DB), 6 (race comments), 7 (fan questions workflow), 8 (admin and editor dashboards), 9 (parameterized queries and validation on every form), 10 (deployed on Render with Postgres).

| # | Requirement | Status |
|---|---|---|
| 10 | Deployed on Render with Postgres | ✅ Phase 8 (live, all three roles tested) |
| Docs | README.md with ERD, roles, test accounts | 🟡 Phase 9 (written; pgAdmin ERD image still to add) |

## The plan for the F1 site
- **Roles:** `admin` (full control), `editor` (writes articles, answers fan questions, moderates comments), `fan` (standard user)
- **Admin-managed content:** news articles and drivers (add/edit/delete for the current season)
- **User content:** fans comment on races, and can edit/delete their own comments
- **Workflow:** "Ask a question" fan questions: `submitted → in review → answered → closed`, with a history of every status change
- **Output escaping:** all user text is printed with `<%= %>` (no `.escape()` on input, to avoid double-escaping)

## Phase 8: Deploy to Render ✅
Render Web Service + Postgres are already connected (every push to `main` redeploys), and SSL for the DB works. Deploy as soon as auth works to catch cookie problems early.
- [x] Environment variables on Render: `DATABASE_URL`, `SESSION_SECRET`, `NODE_ENV=production`
- [x] `app.set('trust proxy', 1)` so secure cookies work behind Render's proxy
- [x] Run the seed against the Render database
- [x] No dev-only code in production (nodemon, test routes, `console.log` debugging)
- [x] Log in as each test user on the live site and check everything works

## Phase 9: README.md and submission
- [x] Project description: what the site does and who it's for
- [ ] ERD image exported from pgAdmin to `docs/erd.png`, then uncomment the image line in README.md (a Mermaid diagram is already there)
- [x] User roles and what each can do
- [x] Test account emails: `admin@f1fans.test`, `editor@f1fans.test`, `fan@f1fans.test` (do NOT put the password in the README; all use `P@$$w0rd!`)
- [x] CASCADE vs SET NULL: CASCADE when the child is meaningless without its parent (results, comments, questions, history → their race/user/question); SET NULL when it should survive (`articles.author_id`, `question_history.changed_by`, `races.circuit_id`, `team_id`)
- [x] Known limitations (e.g. drivers who switched teams mid-season show a combined team like `Red Bull / Racing Bulls`; race status comes from the CSV, so it can be out of date; editing an article's title or a driver's name changes its slug, so old links to it return 404; a role change only takes effect at the user's next login, because the role is stored in the session)
- [ ] Submit the GitHub URL and the live Render URL

## Extra fixes from peer review ✅
- [x] CSRF tokens on every POST form (`csrf-sync`)
- [x] Site footer with copyright
- [x] CSS split into base, layout, components, pages and responsive files
- [x] Readable Log In / Register buttons
