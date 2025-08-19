const addbtn = document.querySelector("#addbtn"); 
const main = document.querySelector("#main");    

addbtn.addEventListener("click", addNote);       

function addNote(text = "") {                     // دالة بتنشئ نوت جديدة؛ بتاخد باراميتر text الافتراضي فاضي ""
  const Note = document.createElement("div");    // بننشئ عنصر div جديد يمثل النوت
  Note.classList.add("note");                    // نضيف له كلاس "note" عشان نقدر نعمل له ستايل ونختاره بعدين

  Note.innerHTML = `                             
    <div class="tool">
      <i class="fas fa-save"></i>                 <!-- أيقونة حفظ (Font Awesome) -->
      <i class="fas fa-trash"></i>                <!-- أيقونة حذف (Font Awesome) -->
    </div>
    <textarea></textarea>                         <!-- مكان كتابة الملاحظة -->
  `;                                              // هنا بنبني الـ HTML الداخلي للنوت بسرعة بدل ما نعمل createElement لكل حاجة

  const save = Note.querySelector(".fa-save");   // بمسك أيقونة الحفظ داخل النوت اللي لسه اتعملت
  const trash = Note.querySelector(".fa-trash"); // بمسك أيقونة الحذف داخل النوت
  const textarea = Note.querySelector("textarea"); // بمسك textarea داخل النوت عشان نقدر نقريها ونربط ليها أحداث

  save.addEventListener("click", saveNotes);     // لو دوس المستخدم على أيقونة الحفظ => ننادي saveNotes (نحفظ كل النوتس)
  textarea.addEventListener("input", saveNotes); // كل ما المستخدم يكتب أو يعدّل في الـ textarea => نحفظ تلقائياً
  trash.addEventListener("click", () => {        // لما يدوس على أيقونة الحذف:
    Note.remove();                               //   - نشيل النوت من الصفحة (DOM)
    saveNotes();                                 //   - ونحدّث الـ localStorage فوراً عشان الحذف يتسجل
  });

  main.appendChild(Note);                        // نضيف النوت لآخر الحاوية الرئيسية علشان تظهر قدام المستخدم
}

// حفظ كل الملاحظات في LocalStorage
function saveNotes() {
  const notes = document.querySelectorAll(".note textarea"); // جبنا كل الـ textareas الموجودة جوه كل النوتس
  const data = Array.from(notes).map(note => note.value);   // حولنا الـ NodeList لمصفوفة وجبنا القيم (النصوص) لكل واحدة

  if (data.length === 0) {                     // لو مفيش ملاحظات خالص (المصفوفة فاضية)
    localStorage.removeItem("notes");          // إحذف المفتاح من التخزين (نظف)
  } else {
    localStorage.setItem("notes", JSON.stringify(data)); // خزن المصفوفة كـ JSON string في localStorage
    // JSON.stringify لازم عشان localStorage بيخزن سترينج بس
  }
}

// تحميل الملاحظات المحفوظة
function loadNotes() {
  const isNotes = JSON.parse(localStorage.getItem("notes")); 
  // نجيب القيمة من localStorage ونحوّلها من JSON string لمصفوفة باستخدام JSON.parse
  // لو مفيش حاجة هيرجع null

  if (isNotes !== null) {                      // لو لقيت مصفوفة محفوظة فعلاً
    isNotes.forEach(noteText => {              // اعمل لوب على كل نص محفوظ
      addNote(noteText);                       // وانشئ نوت لكل نص (نرجعها للواجهة)
    });
  } else {
    addNote(); // أول نوت فاضية عند التشغيل لأول مرة لو مفيش حاجة محفوظة
  }
}

// تشغيل تحميل الملاحظات عند فتح الصفحة
loadNotes();                                  // نفّذ الدالة دي عشان ترجع الملاحظات المحفوظة لما الصفحة تفتح
