function addNote() {
  const subject = document.getElementById("subject").value;
  const note = document.getElementById("note").value;

  if (subject === "" || note === "") {
    alert("Please fill all fields");
    return;
  }

  const notesList = document.getElementById("notesList");

  const noteDiv = document.createElement("div");

  noteDiv.className = "note";

  noteDiv.innerHTML = `
        <h3>${subject}</h3>
        <p>${note}</p>
        <button onclick="deleteNote(this)">Delete</button>
    `;

  notesList.appendChild(noteDiv);

  document.getElementById("subject").value = "";
  document.getElementById("note").value = "";
}

function deleteNote(button) {
  button.parentElement.remove();
}