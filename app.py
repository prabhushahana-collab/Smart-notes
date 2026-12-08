from flask import Flask, jsonify, render_template, request
from database import init_db, get_connection

app = Flask(__name__)
init_db()


@app.get("/")
def home():
    return render_template("index.html")


@app.get("/notes")
def get_notes():
    """Return all notes, newest first."""
    with get_connection() as conn:
        rows = conn.execute(
            "SELECT id, text, created_at FROM notes ORDER BY id DESC"
        ).fetchall()

    notes = [
        {"id": row["id"], "text": row["text"], "created_at": row["created_at"]}
        for row in rows
    ]
    return jsonify(notes), 200


@app.post("/notes")
def create_note():
    """Validate and persist a note."""
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400

    note_text = data.get("text")
    if not isinstance(note_text, str) or not note_text.strip():
        return jsonify({"error": "Note cannot be empty."}), 400

    note_text = note_text.strip()

    with get_connection() as conn:
        cursor = conn.execute(
            "INSERT INTO notes (text) VALUES (?)",
            (note_text,)
        )
        row = conn.execute(
            "SELECT id, text, created_at FROM notes WHERE id = ?",
            (cursor.lastrowid,)
        ).fetchone()

    return jsonify({
        "id": row["id"],
        "text": row["text"],
        "created_at": row["created_at"]
    }), 201


@app.errorhandler(404)
def not_found(_error):
    return jsonify({"error": "Resource not found."}), 404


if __name__ == "__main__":
    app.run(debug=True)
