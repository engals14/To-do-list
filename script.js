/* Show App After Splash */
setTimeout(() => {
  document.getElementById("app").style.display = "block";
}, 2600);

/* LocalStorage */
const KEY = "study_tasks";
let tasks = JSON.parse(localStorage.getItem(KEY) || "[]");

function save() {
  localStorage.setItem(KEY, JSON.stringify(tasks));
}

/* Add Task */
function addTask() {
  const title = document.getElementById("title").value.trim();
  const subject = document.getElementById("subject").value.trim() || "General";
  const date = document.getElementById("date").value;

  if (!title) return alert("Enter Task Title");

  tasks.push({ title, subject, date, done: false });
  save();
  render();

  document.getElementById("title").value = "";
  document.getElementById("subject").value = "";
  document.getElementById("date").value = "";
}

/* Render Tasks */
function render() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((t, i) => {
    list.innerHTML += `
      <div class="task ${t.done ? "done" : ""}">
        <div class="left">
          <div class="title">${t.title}</div>
          <div class="meta">${t.subject} • ${t.date}</div>
        </div>

        <div style="display:flex;gap:10px;">
          <button class="tick" onclick="toggleDone(${i})">✔</button>
          <button class="del" onclick="deleteTask(${i})">🗑</button>
        </div>
      </div>
    `;
  });

  update();
  todayList();
}

/* Mark Done */
function toggleDone(i) {
  tasks[i].done = !tasks[i].done;
  save();
  render();

  if (tasks[i].done) show(`😊Great! Task Completed: ${tasks[i].title} 👍`);
}

/* DELETE TASK */
function deleteTask(i) {
  tasks.splice(i, 1);
  save();
  render();
}

/* Update Sidebar */
function update() {
  document.getElementById("counts").innerHTML =
    `${tasks.length} tasks • ${tasks.filter(t => t.done).length} done`;
}

/* Today's Tasks */
function todayList() {
  const today = new Date().toISOString().slice(0, 10);
  const todayTasks = tasks.filter(t => t.date === today);

  document.getElementById("todayList").innerHTML =
    todayTasks.length === 0
      ? "No tasks today."
      : todayTasks.map(t => t.title).join("<br>");
}

/* Popup */
function show(msg) {
  const box = document.getElementById("success");
  box.innerHTML = msg;
  box.style.display = "block";
  setTimeout(() => box.style.display = "none", 2000);
}

render();
