let moodLogs = JSON.parse(localStorage.getItem("moodLogs")) || [];
let editingIndex = null;

const form = document.getElementById("moodForm");
const moodInput = document.getElementById("mood");
const dateInput = document.getElementById("date");
const noteInput = document.getElementById("note");
const entriesContainer = document.getElementById("entries");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const mood = moodInput.value;
  const date = dateInput.value;
  const note = noteInput.value.trim();

  if (!mood || !date || !note) {
    alert("Please fill all fields.");
    return;
  }

  const entry = { mood, date, note };

  if (editingIndex === null) {
    moodLogs.push(entry);
  } else {
    moodLogs[editingIndex] = entry;
    editingIndex = null;
  }

  localStorage.setItem("moodLogs", JSON.stringify(moodLogs));
  form.reset();
  renderEntries();
});

function renderEntries() {
  entriesContainer.innerHTML = "";

  moodLogs.forEach((entry, index) => {
    const div = document.createElement("div");
    div.className = "entry";

      div.innerHTML = `
      <h3>${entry.mood} ${entry.date}</h3>
      <small>${entry.note}</small>
      <div class="entry-buttons">
        <button onclick="editEntry(${index})" title="Edit">✏</button>
        <button onclick="deleteEntry(${index})" title="Delete">🗑</button>
      </div>
    `;
    entriesContainer.appendChild(div);
  });
}


function editEntry(index) {
  const entry = moodLogs[index];
  moodInput.value = entry.mood;
  dateInput.value = entry.date;
  noteInput.value = entry.note;
  editingIndex = index;
}

function deleteEntry(index) {
  if (confirm("Delete this mood entry?")) {
    moodLogs.splice(index, 1);
    localStorage.setItem("moodLogs", JSON.stringify(moodLogs));
    renderEntries();
  }
}

renderEntries();
