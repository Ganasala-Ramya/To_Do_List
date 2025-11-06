const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clearAllBtn = document.getElementById("clearAllBtn");

// Function to auto-resize textarea
function autoResizeTextarea(textarea) {
    textarea.style.height = 'auto'; // Reset height to recalculate
    textarea.style.height = textarea.scrollHeight + 'px';
}
const deleteSelectedBtn = document.getElementById("deleteSelectedBtn");
const editModal = document.getElementById("editModal");
const editTaskInput = document.getElementById("editTaskInput");
const saveEditBtn = document.getElementById("saveEditBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");

let currentEditingIndex = -1;


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    // Checkbox for completed toggle
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleComplete(index));

    // Create task content container
    const taskContent = document.createElement("div");
    taskContent.className = "task-content";

    // Task text
    const span = document.createElement("span");
    span.textContent = task.text;
    span.className = "task-text";

    // Buttons container
    const buttonGroup = document.createElement("div");
    buttonGroup.className = "button-group";

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.innerHTML = "✏️";
    editBtn.classList.add("edit-btn");
    editBtn.title = "Edit"; // Add tooltip
    editBtn.addEventListener("click", () => editTask(index));

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "🗑️";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.title = "Delete"; // Add tooltip
    deleteBtn.addEventListener("click", () => deleteTask(index));

    // Append elements
    buttonGroup.appendChild(editBtn);
    buttonGroup.appendChild(deleteBtn);

    taskContent.appendChild(checkbox);
    taskContent.appendChild(span);
    li.appendChild(taskContent);
    li.appendChild(buttonGroup);

    taskList.appendChild(li);
  });
}

// Add task
function addTask() {
  const text = taskInput.value.trim();
  if (text === "") {
    alert("Please enter a task!");
    return;
  }
  tasks.push({ text, completed: false });
  saveTasks();
  renderTasks();
  taskInput.value = "";
  autoResizeTextarea(taskInput); // Reset textarea height
}

// Edit task
function editTask(index) {
  currentEditingIndex = index;
  editTaskInput.value = tasks[index].text;
  editModal.classList.add("show");
  editTaskInput.focus();
}

// Save edited task
function saveEdit() {
  const newText = editTaskInput.value.trim();
  if (newText !== "") {
    tasks[currentEditingIndex].text = newText;
    saveTasks();
    renderTasks();
    closeEditModal();
  }
}

// Close edit modal
function closeEditModal() {
  editModal.classList.remove("show");
  currentEditingIndex = -1;
  editTaskInput.value = "";
}

// Delete task
function deleteTask(index) {
  if (confirm("Delete this task?")) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  }
}

// Toggle complete
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// Clear all tasks
function clearAllTasks() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    tasks = [];
    saveTasks();
    renderTasks();
  }
}

// Delete selected tasks
function deleteSelectedTasks() {
  const selectedTasks = tasks.filter(task => task.completed);
  if (selectedTasks.length === 0) {
    alert("No tasks selected!");
    return;
  }
  
  if (confirm(`Are you sure you want to delete ${selectedTasks.length} selected task(s)?`)) {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
  }
}

// Event Listeners
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault(); // Prevent new line
    addTask();
  }
});

// Auto-resize textarea on input
taskInput.addEventListener("input", () => autoResizeTextarea(taskInput));

// Initial resize and reset after adding task
autoResizeTextarea(taskInput);
clearAllBtn.addEventListener("click", clearAllTasks);
deleteSelectedBtn.addEventListener("click", deleteSelectedTasks);

// Edit modal event listeners
saveEditBtn.addEventListener("click", saveEdit);
cancelEditBtn.addEventListener("click", closeEditModal);
editTaskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") saveEdit();
});

// Close modal when clicking outside
editModal.addEventListener("click", (e) => {
  if (e.target === editModal) {
    closeEditModal();
  }
});

// Initialize
renderTasks();