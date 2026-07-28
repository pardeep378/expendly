# Spec: Login and Logout

## Overview

Implement session-based authentication so registered users can sign in and out of Spendly. Users submit their email and password on the existing login form; the system looks up the account, verifies the password against its stored hash, and starts a session on success. A logout action clears that session. This step establishes the **authenticated session foundation** that Step 4 (Profile) and later expense-tracking steps will depend on to identify the current user.

---

## Depends on

- **Step 1: Database Setup** — the `users` table and `get_db()` must exist and work correctly.
- **Step 2: Registration** — users must be able to create an account with a hashed password before they can log in.

---

## Routes

- `GET /login` — Display the login form — public (already exists, no changes needed)
- `POST /login` — Validate email + password, start session on success, redirect to `/profile` — public
- `GET /logout` — Clear the session and redirect to the landing page — logged-in (safe to call even if not logged in; simply clears an empty session)

---

## Database changes

No new tables or columns. However, `database/db.py` has an existing bug relevant to this feature:

`get_user_by_email(email)` currently runs `SELECT id FROM users WHERE email = ?`, returning only the `id` column. Login requires the `password_hash` (to verify the password) and `name` (to personalize the session/nav). This function must be updated to select `id, name, email, password_hash` instead.

This change is backward-compatible with its existing use in `register()`, which only checks `is not None`.

---

## Templates

**Existing templates — no changes needed:**
- **login.html** — Already has a form with email/password fields, POSTs to `/login`, and already supports `{% if error %}` for inline error display.

**Modify:**
- **base.html** — The nav currently always renders "Sign in" / "Get started". Update it to conditionally show a "Logout" link (and hide "Sign in"/"Get started") when a user session is active, so the logout flow is reachable and testable in the browser.

---

## Files to change

- **database/db.py**
  - Update `get_user_by_email()` to `SELECT id, name, email, password_hash FROM users WHERE email = ?`

- **app.py**
  - Set `app.secret_key` (required for Flask sessions) — read from an environment variable with a hardcoded dev fallback
  - Import `check_password_hash` from `werkzeug.security`
  - Add handler for `POST /login`:
    - Extract `email`, `password` from the form
    - Look up user via `get_user_by_email(email)`
    - If no user found, or `check_password_hash(user["password_hash"], password)` fails, render `login.html` with a generic error (`"Invalid email or password."`) and status 400 — do not reveal whether the email exists
    - On success, store `user_id` and `user_name` in `session`, then redirect to `url_for("profile")` (302)
  - Replace the placeholder `/logout` route:
    - Clear the session (`session.clear()`)
    - Redirect to `url_for("landing")` (302)

- **templates/base.html**
  - Wrap the nav links in a check for `session.get("user_id")`: show a "Logout" link (`{{ url_for('logout') }}`) when present, otherwise show the existing "Sign in" / "Get started" links

---

## Files to create

- None

---

## New dependencies

- No new pip packages — use `werkzeug.security.check_password_hash` (already installed alongside `generate_password_hash`)

---

## Rules for implementation

- No SQLAlchemy or ORMs — use raw SQL with sqlite3
- Parameterized queries only — never use string formatting in SQL
- Passwords hashed with `werkzeug.security` — verify with `check_password_hash`, never compare plaintext
- Use CSS variables — never hardcode hex values
- All templates extend `base.html`
- Use a single generic error message for invalid email OR invalid password — never confirm/deny whether an email is registered
- Use Flask's built-in `session` for auth state — no custom cookies, no JWT, no new session library
- `app.secret_key` must not be committed as a real production secret — use an environment variable (`os.environ.get("SECRET_KEY", "dev-secret-key")`)

---

## Definition of done

- [ ] User can load the login form at GET /login
- [ ] Logging in with a registered email + correct password redirects to `/profile`
- [ ] Logging in with a correct email + wrong password shows "Invalid email or password." and does not log in
- [ ] Logging in with an unregistered email shows the same "Invalid email or password." message (no distinct error)
- [ ] Logging in with empty email or password shows an error and does not crash
- [ ] After a successful login, the navbar shows a "Logout" link instead of "Sign in" / "Get started"
- [ ] Visiting GET /logout while logged in clears the session and redirects to the landing page
- [ ] After logout, the navbar reverts to showing "Sign in" / "Get started"
- [ ] After logout, visiting a page that reads `session["user_id"]` no longer shows the previous user's data
- [ ] The demo user (demo@spendly.com / demo123) can log in and log out successfully
