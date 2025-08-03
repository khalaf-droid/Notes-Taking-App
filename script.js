const addbtn = document.querySelector("#addbtn");
const main = document.querySelector("#main");

addbtn.addEventListener("click", addNote);

function addNote(text = "") {
  const Note = document.createElement("div");
  Note.classList.add("note");

  Note.innerHTML = `
    <div class="tool">
      <i class="fas fa-save"></i>
      <i class="fas fa-trash"></i>
    </div>
    <textarea></textarea>
  `;

  const save = Note.querySelector(".fa-save");
  const trash = Note.querySelector(".fa-trash");
  const textarea = Note.querySelector("textarea");

  save.addEventListener("click", saveNotes);
  textarea.addEventListener("input", saveNotes);
  trash.addEventListener("click", () => {
    Note.remove();
    saveNotes();
  });

  main.appendChild(Note);
}

// حفظ كل الملاحظات في LocalStorage
function saveNotes() {
  const notes = document.querySelectorAll(".note textarea");
  const data = Array.from(notes).map(note => note.value);

  if (data.length === 0) {
    localStorage.removeItem("notes");
  } else {
    localStorage.setItem("notes", JSON.stringify(data));
  }
}

// تحميل الملاحظات المحفوظة
function loadNotes() {
  const isNotes = JSON.parse(localStorage.getItem("notes"));

  if (isNotes !== null) {
    isNotes.forEach(noteText => {
      addNote(noteText);
    });
  } else {
    addNote(); // أول نوت فاضية عند التشغيل لأول مرة
  }
}

// تشغيل التحميل عند فتح الصفحة
loadNotes();
