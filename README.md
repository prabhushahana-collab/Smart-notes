# Smart Notes – Personal Note Management Application

A responsive, single-page note-taking application built with **Python Flask**, **SQLite**, HTML, CSS, and JavaScript. Create notes, view them newest-first, and save them persistently without refreshing the page.

## Features

- Create and save notes.
- View all saved notes, newest first.
- SQLite persistence across server restarts.
- Server-side validation for empty and whitespace-only notes.
- Fetch API integration without full-page reloads.
- Responsive interface for desktop and mobile.
- Safe rendering of note text using `textContent`.

## Technology stack

| Layer | Technology |
|---|---|
| Backend | Python, Flask |
| Database | SQLite |
| Frontend | HTML5, CSS3, JavaScript |
| Communication | JSON over Fetch API |

## Project structure

```text
smart-notes/
├── app.py
├── database.py
├── requirements.txt
├── README.md
├── .gitignore
├── notes.db                 # Created automatically when the app runs
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js
```

## Requirements

- Python 3.9 or newer
- pip

## Setup and run

### 1. Download or clone the project

```bash
git clone https://github.com/YOUR-USERNAME/smart-notes.git
cd smart-notes
```

If you downloaded the ZIP, extract it and open a terminal in the `smart-notes` folder.

### 2. Create a virtual environment (recommended)

Windows:

```bash
py -m venv .venv
.venv\Scripts\activate
```

macOS / Linux:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies

```bash
python -m pip install -r requirements.txt
```

### 4. Run the application

```bash
python app.py
```

Flask creates `notes.db` and the `notes` table automatically on startup.

### 5. Open the application

Visit:

```text
http://127.0.0.1:5000
```

Stop the development server with `Ctrl+C`.

## API documentation

### `GET /notes`

Returns all notes in newest-first order.

Example response:

```json
[
  {
    "id": 2,
    "text": "Prepare for the project review",
    "created_at": "2026-12-08 09:30:00"
  },
  {
    "id": 1,
    "text": "Start building Smart Notes",
    "created_at": "2026-12-08 09:20:00"
  }
]
```

### `POST /notes`

Creates a note.

Request:

```http
POST /notes
Content-Type: application/json
```

```json
{
  "text": "My first saved note"
}
```

Successful response: HTTP `201 Created`.

```json
{
  "id": 1,
  "text": "My first saved note",
  "created_at": "2026-12-08 09:20:00"
}
```

An empty or whitespace-only note is rejected with HTTP `400 Bad Request`:

```json
{
  "error": "Note cannot be empty."
}
```

## Database design

SQLite database file: `notes.db`

Table: `notes`

| Column | Type | Constraint / purpose |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| text | TEXT | Required note content |
| created_at | DATETIME | Defaults to current timestamp |

The database file is stored in the project directory. It is created automatically and remains on disk after the Flask server stops.

## Testing checklist

1. Start the server and save a normal note. Confirm it appears immediately.
2. Save multiple notes. Confirm the newest appears first.
3. Submit an empty note using the browser or API. Confirm the server returns HTTP 400.
4. Submit whitespace-only text. Confirm the server returns HTTP 400.
5. Stop the server with `Ctrl+C`, restart it, and confirm previous notes remain.
6. Resize the browser to check the mobile layout.
7. Confirm saving does not reload the page.

### Test server-side validation with curl

Empty note:

```bash
curl -i -X POST http://127.0.0.1:5000/notes \
  -H "Content-Type: application/json" \
  -d "{\"text\":\"\"}"
```

Whitespace-only note:

```bash
curl -i -X POST http://127.0.0.1:5000/notes \
  -H "Content-Type: application/json" \
  -d "{\"text\":\"   \"}"
```

Both should return HTTP `400`.

Valid note:

```bash
curl -i -X POST http://127.0.0.1:5000/notes \
  -H "Content-Type: application/json" \
  -d "{\"text\":\"Test note from the API\"}"
```

List notes:

```bash
curl http://127.0.0.1:5000/notes
```

## Screenshot

After running the app, take a screenshot of the application in your browser and save it as `screenshot.png` in the project root. Then replace this section with:

```markdown
![Smart Notes application screenshot](screenshot.png)
```

The screenshot is not generated automatically; capture it from your running application.

## Push to GitHub

Create an empty public repository on GitHub named `smart-notes`. Then run these commands from the project folder:

```bash
git init
git add .
git commit -m "Build Smart Notes Flask application"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/smart-notes.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Notes

- The app runs in Flask's development mode. For production deployment, use a production WSGI server and configure the environment appropriately.
- `notes.db` is ignored by Git so personal note content is not accidentally published. A fresh clone creates its own database automatically.
- Google Fonts are loaded from the internet; the application itself does not depend on them to function.
