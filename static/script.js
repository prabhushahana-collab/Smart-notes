const form = document.getElementById("note-form");
const textarea = document.getElementById("note-text");
const saveButton = document.getElementById("save-button");
const notesList = document.getElementById("notes-list");
const noteCount = document.getElementById("note-count");
const feedback = document.getElementById("feedback");

function showFeedback(message, type) {
  feedback.textContent = message;
  feedback.className = `feedback ${type}`;
}

function formatDate(value) {
  if (!value) return "";
  // SQLite CURRENT_TIMESTAMP is UTC; append Z so the browser formats it locally.
  const date = new Date(value.replace(" ", "T") + "Z");
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  });
}

function renderNotes(notes) {
  noteCount.textContent = notes.length;
  notesList.replaceChildren();

  if (notes.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const symbol = document.createElement("span");
    symbol.className = "empty-symbol";
    symbol.textContent = "✧";
    const message = document.createElement("span");
    message.textContent = "Your notes will appear here. Add your first thought above!";
    empty.append(symbol, message);
    notesList.append(empty);
    return;
  }

  notes.forEach((note) => {
    const card = document.createElement("article");
    card.className = "note-card";

    const text = document.createElement("p");
    // textContent prevents note content from being interpreted as HTML.
    text.textContent = note.text;

    const date = document.createElement("div");
    date.className = "note-date";
    date.textContent = formatDate(note.created_at);

    card.append(text, date);
    notesList.append(card);
  });
}

async function loadNotes() {
  try {
    const response = await fetch("/notes");
    if (!response.ok) throw new Error("Could not load notes.");
    const notes = await response.json();
    renderNotes(notes);
  } catch (error) {
    notesList.textContent = "Unable to load notes. Please refresh and try again.";
    showFeedback(error.message, "error");
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const text = textarea.value;

  saveButton.disabled = true;
  showFeedback("", "");

  try {
    const response = await fetch("/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Could not save the note.");
    }

    textarea.value = "";
    showFeedback("Your note has been saved successfully.", "success");
    await loadNotes();
    textarea.focus();
  } catch (error) {
    showFeedback(error.message, "error");
  } finally {
    saveButton.disabled = false;
  }
});

loadNotes();
