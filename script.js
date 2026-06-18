const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Load existing tasks from local storage or default to an empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Initial render of saved items
renderTasks();

function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === "") return; // Prevent adding blank spaces

    const newTask = {
        id: Date.now(), // Unique ID using timestamp
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    saveAndRender();
    taskInput.value = ""; // Clear input field
}

function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    saveAndRender();
}

// --- NEW FUNCTION: EDIT TASK ---
function editTask(id) {
    // Pehle purana task dhoodho
    const taskToEdit = tasks.find(task => task.id === id);
    
    if (taskToEdit) {
        // Browser prompt se naya text pucho (internship ke liye ye simple aur clean tarika hai)
        const newText = prompt("Edit your task:", taskToEdit.text);
        
        // Agar user ne cancel nahi kiya aur kuch valid likha hai
        if (newText !== null && newText.trim() !== "") {
            tasks = tasks.map(task => {
                if (task.id === id) {
                    return { ...task, text: newText.trim() };
                }
                return task;
            });
            saveAndRender();
        }
    }
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRender();
}

function saveAndRender() {
    // Sync array to Local Storage
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = ""; // Wipe container clean before rebuilding

    if (tasks.length === 0) {
        taskList.innerHTML = `<p style="text-align:center; color:#666; font-size:0.9rem;">No tasks yet. Add one above!</p>`;
        return;
    }

    tasks.forEach(task => {
        const li = document.createElement('li');
        // Agar task completed hai toh 'completed' class add hogi style ke liye
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        // HTML mein Checkbox, Edit button, aur Delete button sab add kar diya
        li.innerHTML = `
            <div class="task-content">
                <input type="checkbox" class="task-checkbox" 
                    ${task.completed ? 'checked' : ''} 
                    onclick="toggleTask(${task.id})">
                <span class="task-text">${task.text}</span>
            </div>
            <div class="task-actions">
                <button class="edit-btn" onclick="editTask(${task.id})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;
        
        taskList.appendChild(li);
    });
}

// Event Listeners
addBtn.addEventListener('click', addTask);

// Let users press the "Enter" key to add a task quickly
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});