function addNote() {
  const subject = document.getElementById("subject").value;
  const note = document.getElementById("note").value;
  const branch = document.getElementById("branch").value;

  if (subject === "" || note === "" || branch === "") {
    alert("Please fill all fields");
    return;
  }

  const notesList = document.getElementById("notesList");

  const noteDiv = document.createElement("div");

  noteDiv.className = "note";

  noteDiv.innerHTML = `
        <h3>${subject}</h3>
        <h4>${branch}</h4>
        <p>${note}</p>

        <button onclick="deleteNote(this)">Delete</button>
    `;

  notesList.appendChild(noteDiv);

  document.getElementById("subject").value = "";
  document.getElementById("note").value = "";
  document.getElementById("branch").value = "";
}

function deleteNote(button) {
  button.parentElement.remove();
}
