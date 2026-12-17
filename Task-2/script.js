
// ===============================
// GET HTML ELEMENTS
// ===============================

const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const dueDate = document.getElementById("dueDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");

// ===============================
// TASK DATA
// ===============================

let tasks = [];
let currentFilter = "all";

// ===============================
// LOAD TASKS
// ===============================

function loadFromLocalStorage() {
    const savedTasks = localStorage.getItem("myTasks");

    try {
        tasks = savedTasks ? JSON.parse(savedTasks) : [];

        if (!Array.isArray(tasks)) {
            tasks = [];
        }
    } catch {
        tasks = [];
    }
}

// ===============================
// SAVE TASKS
// ===============================

function saveToLocalStorage() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// ===============================
// GET TODAY'S DATE
// ===============================

function getToday() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// ===============================
// ADD TASK
// ===============================

function addTask() {

    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    if (dueDate.value && dueDate.value < getToday()) {
        alert("Please select today or a future date!");
        return;
    }

    const task = {
        id: Date.now().toString(),
        title: title,
        category: category.value,
        dueDate: dueDate.value,
        completed: false
    };

    tasks.push(task);

    saveToLocalStorage();
    renderTasks();

    taskInput.value = "";
    dueDate.value = "";
}

// ===============================
// DISPLAY TASKS
// ===============================

function renderTasks() {

    // Pages without a task list don't need task rendering.
    if (!taskList) {
        updateStats();
        return;
    }

    taskList.innerHTML = "";

    const searchText = searchInput
        ? searchInput.value.toLowerCase()
        : "";

    const filteredTasks = tasks.filter(task => {

        const matchesFilter =
            currentFilter === "all" ||
            (currentFilter === "active" && !task.completed) ||
            (currentFilter === "completed" && task.completed);

        const matchesSearch =
            task.title.toLowerCase().includes(searchText);

        return matchesFilter && matchesSearch;
    });

    if (emptyMessage) {
        emptyMessage.style.display =
            filteredTasks.length === 0 ? "block" : "none";
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task-item";
        li.draggable = true;
        li.dataset.id = task.id;

        if (task.completed) {
            li.classList.add("completed");
        }

        // Task information
        const info = document.createElement("div");
        info.className = "task-info";

        const heading = document.createElement("h3");
        heading.textContent = task.title;

        const categoryText = document.createElement("p");
        categoryText.textContent = "Category: " + task.category;

        const dateText = document.createElement("p");
        dateText.textContent = task.dueDate
            ? "Due date: " + task.dueDate
            : "No due date";

        info.append(heading, categoryText, dateText);

        // Task action buttons
        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeBtn = document.createElement("button");
        completeBtn.className = "complete-btn";
        completeBtn.textContent = task.completed ? "Undo" : "Complete";

        completeBtn.addEventListener("click", () => {
            toggleComplete(task.id);
        });

        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", () => {
            editTask(task.id);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            deleteTask(task.id);
        });

        actions.append(completeBtn, editBtn, deleteBtn);

        li.append(info, actions);

        taskList.appendChild(li);
    });

    updateStats();
}

// ===============================
// UPDATE STATISTICS
// ===============================

function updateStats() {

    const total = tasks.length;

    const active = tasks.filter(
        task => !task.completed
    ).length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const totalCount = document.getElementById("totalCount");
    const activeCount = document.getElementById("activeCount");
    const completedCount = document.getElementById("completedCount");

    if (totalCount) totalCount.textContent = total;
    if (activeCount) activeCount.textContent = active;
    if (completedCount) completedCount.textContent = completed;
}

// ===============================
// EDIT TASK
// ===============================

function editTask(id) {

    const task = tasks.find(item => item.id === id);

    if (!task) return;

    const newTitle = prompt("Edit your task:", task.title);

    if (newTitle === null) return;

    if (newTitle.trim() === "") {
        alert("Task name cannot be empty!");
        return;
    }

    task.title = newTitle.trim();

    saveToLocalStorage();
    renderTasks();
}

// ===============================
// DELETE TASK
// ===============================

function deleteTask(id) {

    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    tasks = tasks.filter(task => task.id !== id);

    saveToLocalStorage();
    renderTasks();
}

// ===============================
// COMPLETE / UNDO TASK
// ===============================

function toggleComplete(id) {

    const task = tasks.find(item => item.id === id);

    if (!task) return;

    task.completed = !task.completed;

    saveToLocalStorage();
    renderTasks();
}

// ===============================
// FILTER TASKS
// ===============================

document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();
    });
});

// ===============================
// SEARCH TASKS
// ===============================

if (searchInput) {
    searchInput.addEventListener("input", renderTasks);
}

// ===============================
// ADD BUTTON
// ===============================

if (addBtn) {
    addBtn.addEventListener("click", addTask);
}

// ===============================
// ENTER KEY TO ADD TASK
// ===============================

if (taskInput) {
    taskInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            addTask();
        }
    });
}

// ===============================
// DRAG AND DROP
// ===============================

let draggedTaskId = null;

if (taskList) {

    taskList.addEventListener("dragstart", event => {

        const item = event.target.closest(".task-item");

        if (!item) return;

        draggedTaskId = item.dataset.id;

        item.classList.add("dragging");

        event.dataTransfer.effectAllowed = "move";
    });

    taskList.addEventListener("dragover", event => {

        event.preventDefault();

        const target = event.target.closest(".task-item");

        if (!target || target.dataset.id === draggedTaskId) {
            return;
        }

        const draggedIndex = tasks.findIndex(
            task => task.id === draggedTaskId
        );

        const targetIndex = tasks.findIndex(
            task => task.id === target.dataset.id
        );

        if (draggedIndex === -1 || targetIndex === -1) return;

        const [movedTask] = tasks.splice(draggedIndex, 1);

        tasks.splice(targetIndex, 0, movedTask);

        saveToLocalStorage();
        renderTasks();
    });

    taskList.addEventListener("dragend", () => {

        draggedTaskId = null;

        renderTasks();
    });
}

// ===============================
// START APPLICATION
// ===============================

loadFromLocalStorage();
renderTasks();
