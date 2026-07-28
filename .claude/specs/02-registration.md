# Spec: Registration

## Overview

Implement user registration functionality. Users will fill out a form with their name, email, and password, then submit it to create a new account in the database. The system validates input, checks for duplicate emails, hashes passwords using werkzeug, and stores the user securely.

This step establishes the **authentication foundation** for Spendly, enabling users to create accounts before logging in or tracking expenses.

---

## Depends on

- **Step 1: Database Setup** — the `users` table and `get_db()` must exist and work correctly.

---

## Routes

- **GET /register** — Display the registration form (already exists, no changes needed)
- **POST /register** — Handle form submission: validate input, check for duplicate email, hash password, insert user, then redirect to login page

---

## Database changes

No database schema changes. The `users` table from Step 1 is already correct and sufficient:

```
users:
  - id (INTEGER PRIMARY KEY AUTOINCREMENT)
  - name (TEXT NOT NULL)
  - email (TEXT UNIQUE NOT NULL)
  - password_hash (TEXT NOT NULL)
  - created_at (TEXT DEFAULT datetime('now'))
```

---

## Templates

**Existing templates — no changes needed:**
- **register.html** — Already has a form with fields for name, email, password. Form POST action points to `/register`.
- **base.html** — Extends base.html correctly.

---

## Files to change

- **app.py** — Add handler for POST /register route that:
  - Extracts `name`, `email`, `password` from request form
  - Validates input (non-empty, valid email format, password length ≥ 8 characters)
  - Checks if email already exists in database
  - Hashes password using `werkzeug.security.generate_password_hash`
  - Inserts new user into database
  - Handles database errors (duplicate email, etc.)
  - Redirects to `/login` on success
  - Renders `register.html` with error message on failure

---

## Files to create

- None

---

## New dependencies

- No new pip packages — use `werkzeug.security` (already installed)

---

## Rules for implementation

- No SQLAlchemy or ORMs — use raw SQL with sqlite3
- **Parameterized queries only** — never use string formatting in SQL
- Passwords must be hashed with `generate_password_hash` from `werkzeug.security`
- Do NOT store plaintext passwords
- Validate input before database operations:
  - `name` must be non-empty
  - `email` must be non-empty and valid email format (basic check: contains @)
  - `password` must be at least 8 characters
- Check for duplicate email with a SELECT query before INSERT
- Use CSS variables — never hardcode hex values
- All templates must extend `base.html`
- Use `url_for()` to generate all internal URLs
- Return appropriate HTTP status codes (200 for GET, 302 redirect for success POST, 400 for validation error)

---

## Definition of done

- [ ] User can load the registration form at GET /register
- [ ] Form displays with all three fields: name, email, password
- [ ] Submitting the form with valid input creates a new user in the database
- [ ] Password is stored as a hash, NOT plaintext (verify in database)
- [ ] Submitting with a duplicate email shows an error message
- [ ] Submitting with invalid email (missing @) shows an error message
- [ ] Submitting with a password shorter than 8 characters shows an error message
- [ ] Submitting with empty name/email/password shows an error message
- [ ] After successful registration, user is redirected to `/login`
- [ ] Error messages are displayed inline on the form
- [ ] New user can log in with their created email and password (Step 3 task, but test here)
- [ ] Database contains the new user with correct name, email, and hashed password
