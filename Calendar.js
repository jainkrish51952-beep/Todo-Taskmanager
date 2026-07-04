const user = JSON.parse(sessionStorage.getItem('user') || 'null');

if (!user) {
    window.location.href = 'Form.html';
}

const USER_TASKS_KEY = `tasks_${user.fullname}`;
let currentDate = new Date();
let selectedDate = null;

const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const monthYearDisplay = document.getElementById('monthYear');
const calendarDaysContainer = document.getElementById('calendarDays');
const selectedDateTitle = document.getElementById('selectedDateTitle');
const dateTasksList = document.getElementById('dateTasksList');

function getTasks() {
    return JSON.parse(localStorage.getItem(USER_TASKS_KEY) || '[]');
}

function getTasksByDate(date) {
    const tasks = getTasks();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;
    return tasks.filter(task => task.dueDate === dateStr);
}

function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Update header
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    monthYearDisplay.textContent = `${monthNames[month]} ${year}`;

    // Clear previous calendar
    calendarDaysContainer.innerHTML = '';

    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Add empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day empty';
        calendarDaysContainer.appendChild(emptyDay);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayCell = document.createElement('div');
        const date = new Date(year, month, day);
        const tasksForDay = getTasksByDate(date);

        dayCell.className = 'calendar-day';
        dayCell.textContent = day;

        // Highlight if today
        const today = new Date();
        if (
            date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear()
        ) {
            dayCell.classList.add('today');
        }

        // Highlight if has tasks
        if (tasksForDay.length > 0) {
            dayCell.classList.add('has-tasks');
            const badge = document.createElement('span');
            badge.className = 'task-badge';
            badge.textContent = tasksForDay.length;
            dayCell.appendChild(badge);
        }

        dayCell.addEventListener('click', () => selectDate(date, tasksForDay));
        calendarDaysContainer.appendChild(dayCell);
    }
}

function selectDate(date, tasks) {
    selectedDate = date;
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = date.toLocaleDateString('en-US', options);
    selectedDateTitle.textContent = dateStr;

    renderDateTasks(tasks);
}

function renderDateTasks(tasks) {
    if (tasks.length === 0) {
        dateTasksList.innerHTML = '<div class="empty-state">No tasks scheduled for this date.</div>';
        return;
    }

    dateTasksList.innerHTML = tasks.map(task => `
        <div class="task-item">
            <div>
                <strong>${task.title}</strong>
                ${task.description ? `<small style="display: block; margin-top: 6px; color: #64748b;">${task.description}</small>` : ''}
                <small>${task.priority} priority</small>
            </div>
            <div class="task-actions">
                <span class="pill pill-${task.priority.toLowerCase()}">${task.priority}</span>
                <span class="pill pill-${task.status === 'Completed' ? 'done' : 'todo'}">${task.status}</span>
            </div>
        </div>
    `).join('');
}

prevMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    selectedDate = null;
    selectedDateTitle.textContent = 'Select a date';
    dateTasksList.innerHTML = '';
    renderCalendar();
});

nextMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    selectedDate = null;
    selectedDateTitle.textContent = 'Select a date';
    dateTasksList.innerHTML = '';
    renderCalendar();
});

document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem('user');
    window.location.href = 'index.html';
});

// Initial render
renderCalendar();
