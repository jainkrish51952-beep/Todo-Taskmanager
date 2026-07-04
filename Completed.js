const user = JSON.parse(sessionStorage.getItem('user') || 'null');

if (!user) {
    window.location.href = 'Form.html';
}

const completedTaskList = document.getElementById('completedTaskList');
const completedMessage = document.getElementById('completedMessage');
const completedCount = document.getElementById('completedCount');

const USER_TASKS_KEY = `tasks_${user.fullname}`;

function getTasks() {
    return JSON.parse(localStorage.getItem(USER_TASKS_KEY) || '[]');
}

function saveTasks(tasks) {
    localStorage.setItem(USER_TASKS_KEY, JSON.stringify(tasks));
}

function renderCompletedTasks() {
    const tasks = getTasks();
    const completedTasks = tasks.filter(task => task.status === 'Completed');

    completedCount.textContent = `${completedTasks.length} task${completedTasks.length !== 1 ? 's' : ''}`;
    completedMessage.textContent = completedTasks.length 
        ? `You've completed ${completedTasks.length} task${completedTasks.length !== 1 ? 's' : ''}!` 
        : 'No completed tasks yet. Start working on your goals!';

    if (!completedTasks.length) {
        completedTaskList.innerHTML = '<div class="empty-state">📝 Complete your first task to see it here!</div>';
        return;
    }

    completedTaskList.innerHTML = completedTasks.map(task => `
        <div class="task-item">
            <div>
                <strong style="text-decoration: line-through; color: var(--muted);">${task.title}</strong>
                ${task.description ? `<small style="display: block; margin-top: 6px; color: #64748b; text-decoration: line-through;">${task.description}</small>` : ''}
                <small>${task.dueDate ? `Due ${task.dueDate}` : 'No due date'}</small>
                <small>${task.priority} priority</small>
            </div>
            <div class="task-actions">
                <span class="pill pill-done">${task.priority}</span>
                <button class="btn btn-secondary btn-sm" data-action="reopen" data-id="${task.id}">Reopen</button>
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

    if (action === 'reopen') {
        const target = tasks.find(task => task.id === id);
        if (target && target.status === 'Completed') {
            target.status = 'In Progress';
            target.completed = false;
        }
    }

    if (action === 'delete') {
        const filtered = tasks.filter(task => task.id !== id);
        saveTasks(filtered);
        renderCompletedTasks();
        return;
    }

    saveTasks(tasks);
    renderCompletedTasks();
}

document.addEventListener('click', handleTaskActions);

document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem('user');
    window.location.href = 'index.html';
});

renderCompletedTasks();
