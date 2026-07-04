const user = JSON.parse(sessionStorage.getItem('user') || 'null');

if (!user) {
    window.location.href = 'Form.html';
}

const welcomeHeading = document.getElementById('welcomeHeading');
const welcomeMessage = document.getElementById('welcomeMessage');
const progressPill = document.getElementById('progressPill');
const totalTasks = document.getElementById('totalTasks');
const completedTasks = document.getElementById('completedTasks');
const pendingTasks = document.getElementById('pendingTasks');
const inProgressTasks = document.getElementById('inProgressTasks');
const taskForm = document.getElementById('taskForm');
const pendingList = document.getElementById('pendingList');
const inProgressList = document.getElementById('inProgressList');
const completedList = document.getElementById('completedList');

const USER_TASKS_KEY = `tasks_${user.fullname}`;

function getTasks() {
    return JSON.parse(localStorage.getItem(USER_TASKS_KEY) || '[]');
}

function saveTasks(tasks) {
    localStorage.setItem(USER_TASKS_KEY, JSON.stringify(tasks));
}

function renderTasks() {
    const tasks = getTasks();
    const completed = tasks.filter(task => task.status === 'Completed').length;
    const pending = tasks.filter(task => task.status === 'To Do').length;
    const inProgress = tasks.filter(task => task.status === 'In Progress').length;
    const progressPercent = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

    totalTasks.textContent = tasks.length;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;
    inProgressTasks.textContent = inProgress;
    progressPill.textContent = `${progressPercent}% done`;
    welcomeHeading.textContent = `Welcome back, ${user.fullname || 'friend'}!`;
    welcomeMessage.textContent = tasks.length
        ? `You have ${tasks.length} task${tasks.length > 1 ? 's' : ''} in your plan today.`
        : 'Your personal plan is ready. Add your first task to start building momentum.';

    const renderColumn = (column, status) => {
        const filtered = tasks.filter(task => task.status === status);
        if (!filtered.length) {
            column.innerHTML = '<div class="empty-state">No tasks here.</div>';
            return;
        }

        column.innerHTML = filtered.map(task => `
            <div class="task-item">
                <div>
                    <strong>${task.title}</strong>
                    ${task.description ? `<small style="display: block; margin-top: 6px; color: #64748b;">${task.description}</small>` : ''}
                    <small>${task.dueDate ? `Due ${task.dueDate}` : 'No due date'}</small>
                    <small>${task.priority} priority</small>
                </div>
                <div class="task-actions">
                    <span class="pill pill-${task.priority.toLowerCase()}">${task.priority}</span>
                    <button class="btn btn-secondary btn-sm" data-action="move" data-id="${task.id}" data-status="${status}">${status === 'Completed' ? 'Reopen' : 'Advance'}</button>
                    <button class="btn btn-danger btn-sm" data-action="delete" data-id="${task.id}">Delete</button>
                </div>
            </div>
        `).join('');
    };

    renderColumn(pendingList, 'To Do');
    renderColumn(inProgressList, 'In Progress');
    renderColumn(completedList, 'Completed');
}

function addTask(event) {
    event.preventDefault();
    const title = document.getElementById('taskTitle').value.trim();
    const description = document.getElementById('taskDescription').value.trim();
    const priority = document.getElementById('taskPriority').value;
    const status = document.getElementById('taskStatus').value;
    const dueDate = document.getElementById('taskDueDate').value;

    if (!title) {
        alert('Please enter a task name.');
        return;
    }

    const tasks = getTasks();
    tasks.unshift({
        id: Date.now(),
        title,
        description,
        priority,
        dueDate,
        completed: status === 'Completed',
        status: status
    });

    saveTasks(tasks);
    taskForm.reset();
    renderTasks();
}

function handleTaskActions(event) {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;
    const tasks = getTasks();

    if (action === 'move') {
        const target = tasks.find(task => task.id === id);
        if (target) {
            if (target.status === 'Completed') {
                target.status = 'In Progress';
                target.completed = false;
            } else if (target.status === 'In Progress') {
                target.status = 'Completed';
                target.completed = true;
            } else {
                target.status = 'In Progress';
                target.completed = false;
            }
        }
    }

    if (action === 'delete') {
        const filtered = tasks.filter(task => task.id !== id);
        saveTasks(filtered);
        renderTasks();
        return;
    }

    saveTasks(tasks);
    renderTasks();
}

taskForm.addEventListener('submit', addTask);
document.addEventListener('click', handleTaskActions);

document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem('user');
    window.location.href = 'index.html';
});

renderTasks();