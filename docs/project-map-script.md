# F1 Fans – Project Map Walkthrough Script

About 6 minutes read aloud. The **[brackets]** say what to show on screen. Before recording, log out and have the three test accounts ready.

---

## 1. Intro (30 sec)
**[Home page of the live site]**

> Hi, I'm Miles, and this is **F1 Fans**, my CSE 340 final project. It's a Formula 1 site for both longtime fans and newcomers. You can follow drivers, teams, race results and news for the 2025 and 2026 seasons. Fans who sign in can comment on races and send questions to the editors.
>
> It's built with Node.js and Express 5 using ES modules, EJS for server-side rendering, and PostgreSQL. It's deployed on Render. I'll walk through the map of the project in three parts: the **site map** (pages and who can see them), the **code map** (how the folders fit together), and the **database map**.

---

## 2. Site map: public pages (1 min)
**[Click Drivers, Teams, Races, News in the header]**

> Start with what any visitor can see without logging in.
>
> - **/drivers** redirects to the latest season, like **/seasons/2026/drivers**. The season is part of the URL, so it's a dynamic route. I can filter by team with a query parameter, like `?team=Ferrari`.
> - Clicking a driver opens **/seasons/:season/drivers/:slug**, with their stats and every race result. The season pills switch between years.
> - **/seasons/:season/teams** groups the drivers by team and adds up their points.
> - **/seasons/:season/races** is the calendar, and **/seasons/:season/races/:round** shows the full results of one race, plus the fan comments at the bottom.
> - **/news** lists the articles written by the editors. It also uses query parameters to filter by season and by type, news or rumor. Each article has its own page at **/news/:slug**.
>
> All of this comes from the database. Nothing is hard-coded in the views.

---

## 3. Site map: the three roles (1 min 30 sec)

**[Log in as fan@f1fans.test]**

> There are three roles. First, the **fan**, which is the standard user.
> - On a race page, a fan can post a comment, and **edit or delete only their own** comments. If I submit an empty comment, validation stops it.
> - **Ask a question** sends a question to the editors. **My questions** at **/account/questions** shows each question and its current status. Opening one shows the full history of status changes. A fan can only see their own questions.

**[Log out, log in as editor@f1fans.test]**

> The **editor** is the secondary role.
> - The **Editor dashboard** at **/editor** shows questions waiting for review and the latest comments.
> - The **Queue** at **/questions** shows every fan's questions. This is the **multi-stage workflow**: a question moves from *submitted* to *in review* to *answered* to *closed*. Each move saves a row in a history table with who made it, when, and a note. The server only allows valid moves, and it won't let a question be marked answered without an answer.
> - Editors can write, edit and delete **news articles**, and **moderate** comments: they can delete any comment, but they can't rewrite someone else's.

**[Log out, log in as admin@f1fans.test]**

> The **admin** can do everything an editor can, plus:
> - The **Admin dashboard** at **/admin** shows site totals: users, fans, open questions, comments this week and articles.
> - **/admin/users** lists every account. Here I can change a user's role or delete an account.
> - **/admin/drivers** lets me add, edit and remove drivers for the current season. Changes show up on the public pages right away.
>
> If a fan tries to open **/admin**, they get a "you don't have permission" page. If they're not logged in, they get sent to the login page.

---

## 4. Code map: folders and how a request flows (1 min 30 sec)
**[Switch to VS Code, show the folder tree]**

> The code follows **MVC**.
> - **server.js** is the entry point. It sets up EJS, static files, the session stored in Postgres, CSRF protection, and then mounts one router per area of the site. The 404 handler and the **global error handler** come last.
> - **src/routes/** maps each URL to a controller, and that's where the protection goes. For example, `admin.js` runs `requireRole('admin')` before anything else.
> - **src/middleware/** has three files. `auth.js` has `requireLogin` and `requireRole`. `validator.js` has the express-validator rules for every form. `errors.js` has the 404 handler and the global error handler, which hides system details from users on 500 errors.
> - **src/controller/** holds the logic for each page: read the request, check permissions and validation, call the model, then render a view or redirect.
> - **src/models/** is the only place that talks to the database. Every query is **parameterized** with `$1`, `$2`, so user input is never pasted into SQL. Things that change more than one table, like updating a question's status and writing its history, run inside a **transaction**.
> - **src/views/** holds the EJS templates. The head, header, footer and CSRF field are **partials**, so they're written once. All user text is printed with `<%= %>`, which escapes it.
>
> **[Optional: trace one request]** When an editor answers a question: the form posts to `/questions/:id/status`. The route checks the role and runs the validation rules. The controller checks that the move is allowed. The model updates the question and adds a history row in one transaction. Then the editor is redirected back to the question page.

---

## 5. Database map (1 min)
**[Show docs/erd.png or the README ERD]**

> Here's the ERD exported from pgAdmin. There are 13 tables in two groups.
> - **Racing data:** `teams`, `drivers`, `circuits`, `races`, `season_entries` (a driver's team and stats for one season), `race_results` and `penalties`.
> - **Site data:** `users` with a role column limited to admin, editor or fan; `articles`; `comments`; `questions`; `question_history`; and `session` for logins.
>
> I chose the foreign key rules on purpose. I used **CASCADE** when the child means nothing without its parent: delete a user and their comments and questions go too, and delete a question and its history goes with it. I used **SET NULL** when the child should survive: if an editor's account is deleted, their articles stay up without an author, and the question history keeps the record of the change.

---

## 6. Security and deployment (30 sec)

> For security: passwords are hashed with **bcrypt**; sessions use **express-session** with a secure, httpOnly, sameSite cookie stored in Postgres; every POST form has a **CSRF token**; every form is validated on the server; and all queries are parameterized.
>
> It's deployed on **Render** with a Render Postgres database. The database URL and session secret are environment variables, and nothing secret is in the repo.

---

## 7. Wrap-up (15 sec)

> The README lists the test accounts for each role, the ERD and the known limitations. Thanks for watching!
