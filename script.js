// Theme toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Editable "About Me" section
const editBtn = document.getElementById("edit-btn");
const aboutText = document.getElementById("about-text");
let editing = false;

editBtn.addEventListener("click", () => {
  editing = !editing;
  aboutText.contentEditable = editing;
  editBtn.textContent = editing ? "Save" : "Edit";

  if (!editing) {
    alert("Changes saved!");
  }
});
