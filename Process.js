const user = JSON.parse(sessionStorage.getItem('user') || 'null');

if (!user) {
    window.location.href = 'Form.html';
}

const processTaskList = document.getElementById('processTaskList');
const processMessage = document.getElementById('processMessage');
const processCount = document.getElementById('processCount');

const USER_TASKS_KEY = `tasks_${user.fullname}`;

function getTasks() {
    return JSON.parse(localStorage.getItem(USER_TASKS_KEY) || '[]');
}

function saveTasks(tasks) {
    localStorage.setItem(USER_TASKS_KEY, JSON.stringify(tasks));
}

function renderProcessTasks() {
    const tasks = getTasks();
    const inProgressTasks = tasks.filter(task => task.status === 'In Progress');

    processCount.textContent = `${inProgressTasks.length} task${inProgressTasks.length !== 1 ? 's' : ''}`;
    processMessage.textContent = inProgressTasks.length 
        ? `You have ${inProgressTasks.length} task${inProgressTasks.length !== 1 ? 's' : ''} in progress` 
        : 'No tasks in progress. Start working on a task!';

    if (!inProgressTasks.length) {
        processTaskList.innerHTML = '<div class="empty-state">🚀 No tasks in progress. Pick one to get started!</div>';
        return;
    }

    processTaskList.innerHTML = inProgressTasks.map(task => `
        <div class="task-item">
            <div>
                <strong>${task.title}</strong>
                ${task.description ? `<small style="display: block; margin-top: 6px; color: #64748b;">${task.description}</small>` : ''}
                <small>${task.dueDate ? `Due ${task.dueDate}` : 'No due date'}</small>
                <small>${task.priority} priority</small>
            </div>
            <div class="task-actions">
                <span class="pill pill-${task.priority.toLowerCase()}">${task.priority}</span>
                <button class="btn btn-secondary btn-sm" data-action="complete" data-id="${task.id}">Complete</button>
                <button class="btn btn-danger btn-sm" data-action="delete" data-id="${task.id}">Delete</button>
            </div>
        </div>
    `).join('');
}

function handleTaskActions(event) {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;
    const tasks = getTasks();

    if (action === 'complete') {
        const target = tasks.find(task => task.id === id);
        if (target && target.status === 'In Progress') {
            target.status = 'Completed';
            target.completed = true;
        }
    }

    if (action === 'delete') {
        const filtered = tasks.filter(task => task.id !== id);
        saveTasks(filtered);
        renderProcessTasks();
        return;
    }

    saveTasks(tasks);
    renderProcessTasks();
}

document.addEventListener('click', handleTaskActions);

document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem('user');
    window.location.href = 'index.html';
});

renderProcessTasks();
