const fill = document.querySelector(".fill");
const empties = document.querySelectorAll(".empty");

// sürüklenen eleman
fill.addEventListener("dragstart", dragStart);
fill.addEventListener("dragend", dragEnd);

// bırakma alanları
for (const emp of empties) {
  emp.addEventListener("dragover", dragOver);
  emp.addEventListener("dragenter", dragEnter);
  emp.addEventListener("dragleave", dragLeave);
  emp.addEventListener("drop", drop);
}

function dragStart() {
  this.classList.add("hold");
}

function dragEnd() {
  this.className = "fill";
}

function dragOver(e) {
  e.preventDefault();
}

function dragEnter() {
  this.classList.add("over");
}

function dragLeave() {
  this.className = "empty";
}

function drop() {
  this.className = "empty";
  this.append(fill);
}
