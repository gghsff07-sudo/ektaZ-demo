// Calendar Module
// Week grid with pastel event blocks (ref2) + tasks rail (ref1).
// Week of Mon Dec 7 – Fri Dec 11, 2026. Today = Mon Dec 7.

const HOURS = [9, 10, 11, 12, 13, 14, 15, 16];          // 9:00 → 17:00
const ROW_H = 56;                                        // px per hour
const GRID_TOP = 0;

// dayIndex: 0 = Mon … 4 = Fri
const weekEvents = [
    { day: 0, start: 9,  end: 10.5, title: 'Board meeting',      type: 'blue'  },
    { day: 0, start: 12, end: 13,   title: 'Lunch break',        type: 'green' },
    { day: 0, start: 15, end: 16,   title: 'Client call',        type: 'peach' },
    { day: 1, start: 10, end: 11.5, title: 'Weekly team sync',   type: 'blue'  },
    { day: 1, start: 14, end: 15,   title: 'Product demo',       type: 'lilac' },
    { day: 2, start: 9,  end: 10,   title: 'Pipeline review',    type: 'blue'  },
    { day: 2, start: 13, end: 14.5, title: 'Design workshop',    type: 'peach' },
    { day: 3, start: 11, end: 12,   title: '1:1 with Sarah',     type: 'green' },
    { day: 3, start: 15, end: 16,   title: 'Sprint planning',    type: 'blue'  },
    { day: 4, start: 10, end: 11,   title: 'Chores',             type: 'peach' },
    { day: 4, start: 14, end: 15.5, title: 'Retro',              type: 'lilac' },
];

const mondayEvents = [
    { time: '09:00', title: 'Board meeting',   meta: '1h 30m · Essentials' },
    { time: '12:00', title: 'Lunch break',     meta: '1h · Personal' },
    { time: '15:00', title: 'Client call',     meta: '1h · Acme Corp' },
];

const taskGroups = [
    {
        name: 'This week', count: '1/6', dot: 'var(--positive)',
        items: [
            { label: 'Shop for groceries', done: true },
            { label: 'Finalize portfolio', done: false },
            { label: 'Prepare goals for January', done: false },
            { label: 'Buy client gifts', done: false },
        ],
    },
    {
        name: 'Team tasks', count: '9/17', dot: 'var(--accent)',
        items: [
            { label: 'Review Q1 roadmap draft', done: false },
            { label: 'Send invoice to Metro Systems', done: true },
        ],
    },
    {
        name: 'Books to read', count: '2/5', dot: 'var(--warning)',
        items: [
            { label: 'Shape Up', done: true },
            { label: 'Steal Like an Artist', done: false },
            { label: 'Lean UX', done: false },
        ],
    },
];

const DAYS = [
    { label: 'Mon', num: '07', today: true },
    { label: 'Tue', num: '08', today: false },
    { label: 'Wed', num: '09', today: false },
    { label: 'Thu', num: '10', today: false },
    { label: 'Fri', num: '11', today: false },
];

export function render() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">December 7, 2026</h1>
                <p class="page-description">11 events this week · 3 today</p>
            </div>
            <button class="btn btn-primary">
                <svg viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
                Create event
            </button>
        </div>

        <div class="calendar-container">
            <!-- Toolbar -->
            <div class="calendar-header">
                <div class="calendar-nav">
                    <span class="calendar-title">Dec 7 – 11, 2026</span>
                    <button class="btn btn-secondary btn-sm" aria-label="Previous week">
                        <svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>
                    </button>
                    <button class="btn btn-secondary btn-sm">Today</button>
                    <button class="btn btn-secondary btn-sm" aria-label="Next week">
                        <svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>
                    </button>
                </div>
                <div class="calendar-views">
                    <button class="filter-tab active">Week</button>
                    <button class="filter-tab">Month</button>
                </div>
            </div>

            <div class="calendar-grid-container">
                <!-- Left rail: today + tasks -->
                <div class="calendar-sidebar">
                    <div>
                        <h3 class="calendar-sidebar-title">Today <span class="sidebar-sub">3 events</span></h3>
                        <div class="calendar-events-list">
                            ${renderTodayList()}
                        </div>
                    </div>

                    <div class="calendar-filters">
                        <h4 class="filter-title">Tasks <span class="sidebar-sub">2 done today</span></h4>
                        ${renderTasks()}
                    </div>
                </div>

                <!-- Week grid -->
                <div class="calendar-main">
                    <div class="week-head">
                        <div class="week-head-cell"></div>
                        ${DAYS.map(d => `
                            <div class="week-head-cell ${d.today ? 'today' : ''}">
                                <span class="day-num">${d.num}</span>${d.label}
                            </div>
                        `).join('')}
                    </div>
                    <div class="week-scroll">
                        <div class="week-grid">
                            <div class="week-gutter">
                                ${HOURS.map(h => `<div class="gutter-cell"><span>${fmtHour(h)}</span></div>`).join('')}
                            </div>
                            ${DAYS.map((d, i) => renderDayColumn(i, d.today)).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function fmtHour(h) {
    const hour = Math.floor(h);
    const minutes = Math.round((h - hour) * 60);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hr12 = hour % 12 === 0 ? 12 : hour % 12;
    return minutes ? `${hr12}:${String(minutes).padStart(2, '0')} ${ampm}` : `${hr12} ${ampm}`;
}

function renderTodayList() {
    return mondayEvents.map(ev => `
        <div class="event-list-item">
            <div class="event-time">${ev.time}</div>
            <div class="event-details">
                <div class="event-title">${ev.title}</div>
                <div class="event-meta"><span>${ev.meta}</span></div>
            </div>
        </div>
    `).join('');
}

function renderTasks() {
    return taskGroups.map(group => `
        <div class="task-group">
            <div class="task-group-header">
                <span class="task-dot" style="background: ${group.dot}"></span>
                ${group.name}
                <span class="task-count">${group.count}</span>
            </div>
            ${group.items.map(item => `
                <div class="task-item ${item.done ? 'done' : ''}" role="checkbox" aria-checked="${item.done}" tabindex="0">
                    <span class="task-check"><svg viewBox="0 0 24 24"><path d="m5 13 4 4L19 7"/></svg></span>
                    <span class="task-label">${item.label}</span>
                </div>
            `).join('')}
        </div>
    `).join('');
}

function renderDayColumn(dayIndex, isToday) {
    const events = weekEvents.filter(e => e.day === dayIndex);
    return `
        <div class="week-col ${isToday ? 'today-col' : ''}">
            ${HOURS.map(h => `<div class="week-cell" data-hour="${h}"></div>`).join('')}
            ${events.map(e => {
                const top = GRID_TOP + (e.start - HOURS[0]) * ROW_H;
                const height = (e.end - e.start) * ROW_H - 4;
                return `
                    <div class="week-event ev-${e.type}" style="top: ${top}px; height: ${height}px;">
                        <span class="ev-title">${e.title}</span>
                        <span class="ev-time">${fmtHour(e.start)} – ${fmtHour(e.end)}</span>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

export function init() {
    // Toggle tasks on click / keyboard
    document.querySelectorAll('.task-item').forEach(item => {
        const toggle = () => {
            item.classList.toggle('done');
            item.setAttribute('aria-checked', item.classList.contains('done'));
        };
        item.addEventListener('click', toggle);
        item.addEventListener('keydown', (e) => {
            if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); }
        });
    });
}
