This is Spendly — a personal expense-tracking web app built with Flask. It's a step-by-step project (likely a coding tutorial/bootcamp assignment) with features being implemented incrementally:

What it does now:

Landing page — hero section with a mock spending summary (₹12,450 total across Bills, Food, Health, Transport), feature highlights, and CTA
User registration — name, email, password form
User login — email/password form
Planned features (not yet implemented — placeholder routes):

Logout
Profile page
Add expense
Edit expense
Delete expense
Tech stack: Flask, SQLite (via a database/ module that's still a stub), vanilla CSS/JS, Jinja2 templates. The database/db.py file is a comment placeholder waiting for Step 1 implementation.

------------------------------------------------

Tech Stack:

Layer	Technology
Backend	Flask 3.1.3 (Python)
Database	SQLite (via database/db.py — still a stub)
Templating	Jinja2 (built into Flask)
Frontend	Vanilla HTML/CSS/JS — templates/*.html, static/css/style.css, static/js/main.js
Auth	Form-based (email/password) — no auth library yet
Testing	pytest 8.3.5 + pytest-flask 1.3.0
WSGI Server	Werkzeug 3.1.6 (Flask's dev server)
Python	3.x (via local venv/)

--------------------------------------------------

expense-tracker/
├── app.py                        # Flask application + route definitions
├── requirements.txt              # Dependencies: flask, werkzeug, pytest, pytest-flask
├── .gitignore                    # venv/, db file, cache dirs ignored
├── README.md                     # (stale — copy of a prior chat summary; not maintained)
│
├── database/                     # DB layer (stub — Step 1 task)
│   ├── __init__.py               # empty
│   └── db.py                     # TODO: implement get_db(), init_db(), seed_db()
│
├── templates/                    # Jinja2 HTML templates
│   ├── base.html                 # base layout: navbar, footer, font, CSS/JS links
│   ├── landing.html              # homepage (hero, feature cards, CTA)
│   ├── login.html                # login form (POST /login)
│   └── register.html             # signup form (POST /register)
│
└── static/
    ├── css/
    │   └── style.css             # styling (not yet read)
    └── js/
        └── main.js               # JS stub — "students will add JavaScript here"

