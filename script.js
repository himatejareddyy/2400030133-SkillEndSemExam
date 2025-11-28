// Load notes on page load
document.addEventListener("DOMContentLoaded", loadNotes);

document.getElementById("addBtn").addEventListener("click", addNote);

// CREATE
function addNote() {
    let noteText = document.getElementById("noteInput").value;
    if (noteText.trim() === "") return;

    let notes = JSON.parse(localStorage.getItem("notes") || "[]");
    notes.push(noteText);
    localStorage.setItem("notes", JSON.stringify(notes));

    document.getElementById("noteInput").value = "";
    loadNotes();
}

// READ
function loadNotes() {
    let notes = JSON.parse(localStorage.getItem("notes") || "[]");
    let notesList = document.getElementById("notesList");
    notesList.innerHTML = "";

    notes.forEach((note, index) => {
        let div = document.createElement("div");
        div.className = "note";
        div.innerHTML = `
            ${note}
            <button class="editBtn" onclick="editNote(${index})">Edit</button>
            <button class="deleteBtn" onclick="deleteNote(${index})">Delete</button>
        `;
        notesList.appendChild(div);
    });
}

// UPDATE
function editNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes"));
    let newText = prompt("Edit your note:", notes[index]);
    if (newText !== null) {
        notes[index] = newText;
        localStorage.setItem("notes", JSON.stringify(notes));
        loadNotes();
    }
}

// DELETE
function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes"));
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    loadNotes();
}
