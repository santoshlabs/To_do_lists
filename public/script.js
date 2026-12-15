
const API_URL = "/api/tasks";

const taskForm = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

let currentFilter = "all";

// Load tasks from MongoDB through the API
async function loadTasks() {
    try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Could not load tasks");
        }

        let tasks = result.data || [];

        if (currentFilter === "completed") {
            tasks = tasks.filter(task => task.isCompleted);
        } else if (currentFilter === "pending") {
            tasks = tasks.filter(task => !task.isCompleted);
        }

        displayTasks(tasks);
    } catch (error) {
        taskList.innerHTML =
            `<p class="empty">${error.message}</p>`;
    }
}

// Display tasks on the website
function displayTasks(tasks) {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML =
            '<p class="empty">No tasks found.</p>';
        return;
    }

    tasks.forEach(task => {
        const taskElement = document.createElement("div");
        taskElement.className = "task";

        const info = document.createElement("div");
        info.className = "task-info";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.isCompleted;

        const taskTitle = document.createElement("span");
        taskTitle.textContent = task.title;

        if (task.isCompleted) {
            taskTitle.classList.add("completed");
        }

        checkbox.addEventListener("change", () => {
            updateTask(task);
        });

        info.appendChild(checkbox);
        info.appendChild(taskTitle);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteTask(task._id);
        });

        taskElement.appendChild(info);
        taskElement.appendChild(deleteButton);

        taskList.appendChild(taskElement);
    });
}

// Add a new task
taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = titleInput.value.trim();

    if (!title) return;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Could not add task");
        }

        titleInput.value = "";
        message.textContent = "Task added successfully!";
        currentFilter = "all";
        await loadTasks();

    } catch (error) {
        message.textContent = error.message;
    }
});

// Update task completion
async function updateTask(task) {
    try {
        const response = await fetch(`${API_URL}/${task._id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                isCompleted: !task.isCompleted
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Update failed");
        }

        loadTasks();

    } catch (error) {
        message.textContent = error.message;
        loadTasks();
    }
}

// Delete a task
async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Delete failed");
        }

        message.textContent = "Task deleted successfully!";
        loadTasks();

    } catch (error) {
        message.textContent = error.message;
    }
}

// Filter buttons
document.getElementById("showAll").addEventListener("click", () => {
    currentFilter = "all";
    loadTasks();
});

document.getElementById("showPending").addEventListener("click", () => {
    currentFilter = "pending";
    loadTasks();
});

document.getElementById("showCompleted").addEventListener("click", () => {
    currentFilter = "completed";
    loadTasks();
});

// Load tasks when the page opens
loadTasks();
