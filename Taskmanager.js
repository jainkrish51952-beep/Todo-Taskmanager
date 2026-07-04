
const user = JSON.parse(sessionStorage.getItem('user') || 'null');

if (!user) {
    window.location.href = 'Form.html';
}

const USER_TASKS_KEY = `tasks_${user.fullname}`;
const taskListContainer = document.getElementById('taskList');
const taskModalOverlay = document.getElementById('taskModalOverlay');
const openTaskModalBtn = document.getElementById('openTaskModalBtn');
const closeTaskModalBtn = document.getElementById('closeTaskModalBtn');
const cancelTaskModalBtn = document.getElementById('cancelTaskModalBtn');
const taskModalForm = document.getElementById('taskModalForm');

const state = {
    search: localStorage.getItem('task_manager_search') || '',
    status: localStorage.getItem('task_manager_status') || 'All',
    sort: localStorage.getItem('task_manager_sort') || 'none'
};

function initializeInputs() {
    const searchBar = document.getElementById('searchBar');
    const filterStatus = document.getElementById('filterStatus');
    const sortBy = document.getElementById('sortBy');

    if (searchBar) searchBar.value = state.search;
    if (filterStatus) filterStatus.value = state.status;
    if (sortBy) sortBy.value = state.sort;
}

function getStoredTasks() {
    const savedTasks = JSON.parse(localStorage.getItem(USER_TASKS_KEY) || '[]');
    return savedTasks.map(task => ({
        id: task.id,
        name: task.title,
        status: task.completed ? 'Completed' : (task.status || 'To Do'),
        dueDate: task.dueDate || '',
        priority: task.priority || 'Medium',
        category: task.category || '',
        assignedTo: task.assignedTo || ''
    }));
}

function renderTasks() {
    const searchBar = document.getElementById('searchBar');
    const filterStatus = document.getElementById('filterStatus');
    const sortBy = document.getElementById('sortBy');
    let filteredTasks = getStoredTasks().filter(task => {
        const matchesSearch = task.name.toLowerCase().includes(state.search.toLowerCase());
        const matchesStatus = state.status === 'All' || task.status === state.status;

        return matchesSearch && matchesStatus;
    });

    if (state.sort === 'name-asc') {
        filteredTasks.sort((a, b) => a.name.localeCompare(b.name));
    } else if (state.sort === 'name-desc') {
        filteredTasks.sort((a, b) => b.name.localeCompare(a.name));
    } else if (state.sort === 'priority-desc') {
        filteredTasks.sort((a, b) => priorityValue(b.priority) - priorityValue(a.priority));
    } else if (state.sort === 'priority-asc') {
        filteredTasks.sort((a, b) => priorityValue(a.priority) - priorityValue(b.priority));
    }

    taskListContainer.innerHTML = '';

    if (filteredTasks.length === 0) {
        taskListContainer.innerHTML = '<div class="empty-state">No Tasks Found</div>';
        return;
    }

    filteredTasks.forEach(task => {
        const taskElement = document.createElement('div');
        taskElement.className = 'task-item';
        const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'No due date';
        taskElement.innerHTML = `
            <div>
                <strong>${task.name}</strong>
                <div style="font-size:12px;color:var(--muted);margin-top:4px;">${dueDate}</div>
                <div style="font-size:12px;color:var(--muted);margin-top:4px;">
                    ${task.category ? `Category: ${task.category}` : ''}
                    ${task.assignedTo ? ` • Assigned: ${task.assignedTo}` : ''}
                </div>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                <span class="pill pill-${task.priority.toLowerCase()}">${task.priority}</span>
                <span class="pill pill-todo">${task.status}</span>
            </div>
        `;
        taskListContainer.appendChild(taskElement);
    });
}

function priorityValue(priority) {
    const ranks = { Low: 1, Medium: 2, High: 3 };
    return ranks[priority] || 2;
}

function openTaskModal() {
    if (taskModalOverlay) {
        taskModalOverlay.classList.remove('hidden');
        document.getElementById('taskTitle')?.focus();
    }
}

function closeTaskModal() {
    if (taskModalOverlay) {
        taskModalOverlay.classList.add('hidden');
        taskModalForm?.reset();
    }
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

    const savedTasks = JSON.parse(localStorage.getItem(USER_TASKS_KEY) || '[]');
    savedTasks.unshift({
        id: Date.now(),
        title,
        description,
        priority,
        dueDate,
        completed: status === 'Completed',
        status
    });

    localStorage.setItem(USER_TASKS_KEY, JSON.stringify(savedTasks));
    closeTaskModal();
    renderTasks();
}

const searchBar = document.getElementById('searchBar');
const filterStatus = document.getElementById('filterStatus');
const sortBy = document.getElementById('sortBy');

if (searchBar) {
    searchBar.addEventListener('input', (e) => {
        state.search = e.target.value;
        localStorage.setItem('task_manager_search', state.search);
        renderTasks();
    });
}

if (filterStatus) {
    filterStatus.addEventListener('change', (e) => {
        state.status = e.target.value;
        localStorage.setItem('task_manager_status', state.status);
        renderTasks();
    });
}

if (sortBy) {
    sortBy.addEventListener('change', (e) => {
        state.sort = e.target.value;
        localStorage.setItem('task_manager_sort', state.sort);
        renderTasks();
    });
}

openTaskModalBtn?.addEventListener('click', openTaskModal);
closeTaskModalBtn?.addEventListener('click', closeTaskModal);
cancelTaskModalBtn?.addEventListener('click', closeTaskModal);
taskModalOverlay?.addEventListener('click', (event) => {
    if (event.target === taskModalOverlay) {
        closeTaskModal();
    }
});
taskModalForm?.addEventListener('submit', addTask);

initializeInputs();
renderTasks();

// Logout functionality
document.getElementById('logoutBtn')?.addEventListener('click', () => {
    sessionStorage.removeItem('user');
    window.location.href = 'index.html';
});
// Logout functionality
document.getElementById('logoutBtn')?.addEventListener('click', () => {
    sessionStorage.removeItem('user');
    window.location.href = 'index.html';
});