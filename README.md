# F1 Fans

A Formula 1 site built from the ground up for both passionate fans and newcomers. Visitors can follow driver stats, team line-ups, race results and news, and signed-in fans can join the conversation and ask the editors questions, all on a secure login system.

**Live site:** https://cse340-f1-josephson.onrender.com
(Hosted on Render's free plan, so the first page load after a quiet period can take about 30 seconds.)

## Tech stack
- Node.js + Express 5 (ES modules), MVC structure (`src/models`, `src/views`, `src/controller`, `src/routes`)
- EJS server-side rendering with partials
- PostgreSQL (`pg`, parameterized queries only)
- Sessions stored in Postgres (`express-session` + `connect-pg-simple`), passwords hashed with `bcrypt`
- `express-validator` for form validation, `csrf-sync` for CSRF tokens on every POST form
- Deployed on Render (web service + Postgres)

## Test accounts

| Role | Email |
|---|---|
| Admin | `admin@f1fans.test` |
| Editor | `editor@f1fans.test` |
| Fan | `fan@f1fans.test` |

These are test-only accounts. The password is provided with the project submission.

## User roles

If someone opens a page their role doesn't allow, the site sends them to the login page (not logged in) or shows a "you don't have permission" message (wrong role).

### Visitor (not logged in)
**Can see**
- **Drivers:** every driver in a season, with points, wins, podiums and penalties, plus a page for each driver
- **Teams:** each team and its drivers for the season
- **Races:** the race calendar, and a results page for each race showing who finished where
- **Fan comments** on each race page (read only)
- **News:** all articles written by the editors

**Can do**
- Register for a fan account or log in

### Fan
**Can see**
- Everything a visitor can
- **My questions:** a list of every question they have asked and where each one stands
- **Their own question pages**, including the editor's note and the full history of status changes. Fans can't see other fans' questions.

**Can do**
- **Comment on a race:** post a comment on any race page
- **Edit or delete their own comments:** only their own, never someone else's
- **Ask a question:** send the editors a question with a subject and a message. It starts as *Submitted*.
- Log out

### Editor
**Can see**
- **Editor dashboard:** one page showing questions waiting for review and the most recent comments
- **Questions queue:** every fan's questions, not just their own
- **All comments:** every comment on the site in one list

**Can do**
- **Write news:** create, edit and delete news articles
- **Answer fan questions:** move a question to its next stage (`submitted → in review → answered → closed`) and leave a note the fan can read
- **Moderate comments:** delete any fan's comment that breaks the rules. Editors can't rewrite someone else's comment; only its author can edit it.

### Admin
**Can see**
- Everything an editor can
- **Admin dashboard:** site totals at a glance (users, fans, open questions, comments this week and articles)
- **User list:** every account on the site and its role

**Can do**
- **Change roles:** promote a fan to editor or admin, or move someone back down
- **Delete accounts:** remove a user. Their comments and questions are removed with them, but articles they wrote stay up without an author name.
- **Manage drivers:** add, edit and remove drivers for the current season

## Database

### ERD

![ERD exported from pgAdmin](docs/erd.png)

Relationships between the tables in [`db/schema.sql`](db/schema.sql) (GitHub draws this diagram automatically):

```mermaid
erDiagram
    users ||--o{ articles : writes
    users ||--o{ comments : posts
    users ||--o{ questions : asks
    users ||--o{ question_history : "changes status"
    questions ||--|{ question_history : has
    races ||--o{ comments : "has"
    races ||--o{ race_results : has
    races ||--o{ penalties : has
    circuits ||--o{ races : hosts
    drivers ||--o{ race_results : "finishes in"
    drivers ||--o{ season_entries : "enters"
    drivers ||--o{ penalties : receives
    teams ||--o{ season_entries : "runs"
    teams ||--o{ race_results : "runs"
```

### CASCADE vs SET NULL
- **`ON DELETE CASCADE`** is used when the child row means nothing without its parent: race results, penalties and season entries go with their driver or race, comments and questions go with their user, and question history goes with its question.
- **`ON DELETE SET NULL`** is used when the child should survive: `articles.author_id` (the article stays up without an author), `question_history.changed_by` (the history stays even if the staff member is deleted), `races.circuit_id`, and `team_id` on season entries and race results.

## Run it locally
1. `npm install`
2. Create a `.env` file with `DATABASE_URL`, `SESSION_SECRET`, `SEED_PASSWORD` (the test account password) and `NODE_ENV=development`
3. `npm run seed` creates the tables from `db/schema.sql` and loads the data and test accounts (it drops existing tables first)
4. `npm run dev`, then open http://localhost:3000

## Known limitations
- Drivers who switched teams mid-season show a combined team, like `Red Bull / Racing Bulls`.
- Race status comes from the CSV data, so it can be out of date.
- Editing an article's title or a driver's name changes its URL slug, so old links to it return 404.
- A role change only takes effect at the user's next login, because the role is stored in the session.

## AI usage
I used Claude (Anthropic's AI assistant) while working on this project. I wrote the code myself and used Claude for code review and small fixes. After feedback from my instructor, I scaled my AI use down to that minimum.

**What I did myself**
- Built the first version of the site without the final project rubric, so it didn't match the requirements. I then spent 10+ hours rebuilding it from the ground up to follow the rubric, writing the code myself.
- Designed the database, the roles (visitor, fan, editor, admin) and the fan-question workflow
- Deployed to Render and tested the site with the test accounts

**Where Claude helped**
- Code review and small fixes to code I had written.
- Committing and pushing code to GitHub for me, so I could stay focused on building the project. Because of this, many commits appear under Claude's name or carry a "Co-Authored-By: Claude" line, even where the code was mine.
- Checking my progress against the project requirements and rubric
- Re-exporting the ERD after the `articles` table changed
- Video prep: capturing screenshots of the live site and drafting script outlines, which I edited and recorded myself

**Proof of usage**
The chat history is available on request.

## Glossary
- **Role:** the type of account someone has (fan, editor or admin). It decides which pages and buttons they get.
- **Logged in / session:** the site remembers who you are after you sign in, for up to 2 hours, so you don't have to sign in on every page.
- **Dashboard:** a staff-only summary page that shows the most important things to check, in one place.
- **Queue:** the editors' to-do list of fan questions.
- **Moderate:** to remove comments that break the rules.
- **Permission denied:** the message shown when someone opens a page their role doesn't allow.
- **Password security:** passwords are stored scrambled ("hashed"), so not even the admin can read them.
- **CSRF token:** a hidden code in every form that proves the form came from this site, so another website can't submit it on your behalf.
- **Database:** where the site keeps everything (drivers, results, accounts, comments) so it's still there tomorrow.
