const user = JSON.parse(sessionStorage.getItem('user') || 'null');

if (!user) {
    window.location.href = 'Form.html';
}

const pendingTaskList = document.getElementById('pendingTaskList');
const pendingMessage = document.getElementById('pendingMessage');
const pendingCount = document.getElementById('pendingCount');

const USER_TASKS_KEY = `tasks_${user.fullname}`;

function getTasks() {
    return JSON.parse(localStorage.getItem(USER_TASKS_KEY) || '[]');
}

function saveTasks(tasks) {
    localStorage.setItem(USER_TASKS_KEY, JSON.stringify(tasks));
}

function renderPendingTasks() {
    const tasks = getTasks();
    const pendingTasks = tasks.filter(task => task.status === 'To Do');

    pendingCount.textContent = `${pendingTasks.length} task${pendingTasks.length !== 1 ? 's' : ''}`;
    pendingMessage.textContent = pendingTasks.length 
        ? `You have ${pendingTasks.length} pending task${pendingTasks.length !== 1 ? 's' : ''}` 
        : 'All caught up! No pending tasks.';

    if (!pendingTasks.length) {
        pendingTaskList.innerHTML = '<div class="empty-state">🎉 No pending tasks. Great job!</div>';
        return;
    }

    pendingTaskList.innerHTML = pendingTasks.map(task => `
        <div class="task-item">
            <div>
                <strong>${task.title}</strong>
                ${task.description ? `<small style="display: block; margin-top: 6px; color: #64748b;">${task.description}</small>` : ''}
                <small>${task.dueDate ? `Due ${task.dueDate}` : 'No due date'}</small>
                <small>${task.priority} priority</small>
            </div>
            <div class="task-actions">
                <span class="pill pill-${task.priority.toLowerCase()}">${task.priority}</span>
                <button class="btn btn-secondary btn-sm" data-action="move" data-id="${task.id}">Start</button>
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

    if (action === 'move') {
        const target = tasks.find(task => task.id === id);
        if (target && target.status === 'To Do') {
            target.status = 'In Progress';
            target.completed = false;
        }
    }

    if (action === 'delete') {
        const filtered = tasks.filter(task => task.id !== id);
        saveTasks(filtered);
        renderPendingTasks();
        return;
    }

    saveTasks(tasks);
    renderPendingTasks();
}

document.addEventListener('click', handleTaskActions);

document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem('user');
    window.location.href = 'index.html';
});

renderPendingTasks();
