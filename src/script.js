const STORAGE_KEY = "student-tasks";

const form = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const dueInput = document.getElementById("due");
const priorityInput = document.getElementById("priority");
const list = document.getElementById("task-list");
const empty = document.getElementById("empty");
const summary = document.getElementById("summary");
const progressBar = document.getElementById("progress-bar");
const filterButtons = document.querySelectorAll(".filter");
const clearButton = document.getElementById("clear-completed");
const formError = document.getElementById("form-error");

function loadTasks() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored !== null) return JSON.parse(stored);
  // First run: start with the initial SCM records from docs/initial-scm-records.js
  return window.INITIAL_SCM_RECORDS ? [...window.INITIAL_SCM_RECORDS] : [];
}

let tasks = loadTasks();
let currentFilter = "all";

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask(title, due, priority) {
  tasks.push({ id: Date.now(), title, due, priority, done: false });
  save();
  render();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  task.done = !task.done;
  save();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  save();
  render();
}

// CR-01: remove all completed tasks at once
function clearCompleted() {
  tasks = tasks.filter((t) => !t.done);
  save();
  render();
}

function todayString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function getVisibleTasks() {
  if (currentFilter === "active") return tasks.filter((t) => !t.done);
  if (currentFilter === "done") return tasks.filter((t) => t.done);
  return tasks;
}

function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "task" + (task.done ? " done" : "");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.addEventListener("change", () => toggleTask(task.id));

  const info = document.createElement("div");
  info.className = "task-info";

  const title = document.createElement("span");
  title.className = "task-title";
  title.textContent = task.title;
  info.appendChild(title);

  if (task.due) {
    const meta = document.createElement("span");
    meta.className = "task-meta";
    // CR-02: highlight overdue tasks that are not completed yet
    if (!task.done && task.due < todayString()) meta.classList.add("overdue");
    meta.textContent = "Due " + task.due;
    info.appendChild(meta);
  }

  const badge = document.createElement("span");
  badge.className = "badge " + task.priority;
  badge.textContent = task.priority;

  const del = document.createElement("button");
  del.className = "delete";
  del.textContent = "Delete";
  del.addEventListener("click", () => deleteTask(task.id));

  li.append(checkbox, info, badge, del);
  return li;
}

function render() {
  const visible = getVisibleTasks();
  list.innerHTML = "";
  visible.forEach((task) => list.appendChild(createTaskElement(task)));

  empty.hidden = visible.length > 0;
  clearButton.hidden = !tasks.some((t) => t.done);

  const remaining = tasks.filter((t) => !t.done).length;
  summary.textContent = tasks.length
    ? `${remaining} of ${tasks.length} tasks remaining`
    : "No tasks yet";

  const completed = tasks.length - remaining;
  progressBar.style.width = tasks.length ? (completed / tasks.length) * 100 + "%" : "0";
}

// CR-03: validate the new task. Returns an error message, or "" when valid.
function validateTask(title, due) {
  if (title.length < 3) return "Task title must be at least 3 characters.";
  if (title.length > 80) return "Task title must be 80 characters or fewer.";
  const duplicate = tasks.some(
    (t) => !t.done && t.title.toLowerCase() === title.toLowerCase()
  );
  if (duplicate) return "This task is already in your list.";
  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, local time
  if (due && due < today) return "Due date cannot be in the past.";
  return "";
}

function showError(message) {
  formError.textContent = message;
  formError.hidden = !message;
  titleInput.classList.toggle("invalid", Boolean(message));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  const error = validateTask(title, dueInput.value);
  if (error) {
    showError(error);
    return;
  }
  showError("");
  addTask(title, dueInput.value, priorityInput.value);
  form.reset();
  priorityInput.value = "Medium";
});

titleInput.addEventListener("input", () => showError(""));
dueInput.addEventListener("input", () => showError(""));

clearButton.addEventListener("click", clearCompleted);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("active", b === button));
    render();
  });
});

save();
render();
