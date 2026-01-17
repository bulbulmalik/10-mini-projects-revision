const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const todosList = document.getElementById("todos-list");
const itemsLeft = document.getElementById("items-left");
const clearCompletedBtn = document.getElementById("clear-completed");
const emptyState = document.querySelector(".empty-state");
const dateElement = document.getElementById("date");
const filters = document.querySelectorAll(".filter");

let todos = [];
let currentFilter = "all";

/* ---------- Date ---------- */
dateElement.textContent = new Date().toDateString();

/* ---------- Events ---------- */
addTaskBtn.addEventListener("click", () => addTodo(taskInput.value));

taskInput.addEventListener("keydown", e => {
  if (e.key === "Enter") addTodo(taskInput.value);
});

clearCompletedBtn.addEventListener("click", clearCompleted);

filters.forEach(filter => {
  filter.addEventListener("click", () => {
    filters.forEach(f => f.classList.remove("active"));
    filter.classList.add("active");
    currentFilter = filter.dataset.filter;
    renderTodos();
  });
});

/* ---------- Functions ---------- */
function addTodo(text) {
  if (!text.trim()) return;

  todos.push({
    id: Date.now(),
    text,
    completed: false
  });

  taskInput.value = "";
  saveTodos();
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveTodos();
  renderTodos();
}

function clearCompleted() {
  todos = todos.filter(todo => !todo.completed);
  saveTodos();
  renderTodos();
}

function filterTodos() {
  if (currentFilter === "active") return todos.filter(t => !t.completed);
  if (currentFilter === "completed") return todos.filter(t => t.completed);
  return todos;
}

function renderTodos() {
  todosList.innerHTML = "";
  const filteredTodos = filterTodos();

  filteredTodos.forEach(todo => {
    const li = document.createElement("li");
    li.className = `todo-item ${todo.completed ? "completed" : ""}`;

    const label = document.createElement("label");
    label.className = "checkbox-container";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const checkmark = document.createElement("span");
    checkmark.className = "checkmark";

    label.append(checkbox, checkmark);

    const text = document.createElement("span");
    text.className = "todo-item-text";
    text.textContent = todo.text;

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.innerHTML = '<i class="fas fa-times"></i>';
    delBtn.addEventListener("click", () => deleteTodo(todo.id));

    li.append(label, text, delBtn);
    todosList.appendChild(li);
  });

  updateUI();
}

function updateUI() {
  const remaining = todos.filter(t => !t.completed).length;
  itemsLeft.textContent = `${remaining} item${remaining !== 1 ? "s" : ""} left`;
  emptyState.classList.toggle("hidden", filterTodos().length !== 0);
}

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
  const stored = localStorage.getItem("todos");
  if (stored) todos = JSON.parse(stored);
  renderTodos();
}

loadTodos();
