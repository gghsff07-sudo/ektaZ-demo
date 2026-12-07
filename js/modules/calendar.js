// Calendar Module
const sampleEvents = [
    { id: 1, title: 'Team Meeting', time: '09:00 AM', duration: '1h', type: 'meeting', color: '#6366F1' },
    { id: 2, title: 'Project Review', time: '11:00 AM', duration: '2h', type: 'meeting', color: '#10B981' },
    { id: 3, title: 'Client Call', time: '02:00 PM', duration: '30m', type: 'call', color: '#F59E0B' },
    { id: 4, title: 'Product Demo', time: '03:30 PM', duration: '1h', type: 'demo', color: '#3B82F6' },
];

export function render() {
    const today = new Date();
    const dateString = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Calendar & Scheduling</h1>
                <p class="page-description">${dateString}</p>
            </div>
            <button class="btn btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Create Event
            </button>
        </div>

        <div class="calendar-container">
            <!-- Calendar Header -->
            <div class="calendar-header">
                <div class="calendar-nav">
                    <button class="btn btn-secondary btn-sm">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="15 18 9 12 15 6"/>
                        </svg>
                    </button>
                    <button class="btn btn-secondary btn-sm">Today</button>
                    <button class="btn btn-secondary btn-sm">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="9 18 15 12 9 6"/>
                        </svg>
                    </button>
                </div>
                <div class="calendar-views">
                    <button class="filter-tab active">Day</button>
                    <button class="filter-tab">Week</button>
                    <button class="filter-tab">Month</button>
                </div>
            </div>

            <div class="calendar-grid-container">
                <!-- Left: Today's Events -->
                <div class="calendar-sidebar">
                    <h3 class="calendar-sidebar-title">Today's Schedule</h3>
                    <div class="calendar-event-summary">
                        <div class="event-count">${sampleEvents.length} events</div>
                        <div class="event-time-range">09:00 AM - 04:30 PM</div>
                    </div>
                    
                    <div class="calendar-events-list">
                        ${renderEventsList(sampleEvents)}
                    </div>

                    <div class="calendar-filters">
                        <h4 class="filter-title">Event Types</h4>
                        <label class="checkbox-label">
                            <input type="checkbox" class="checkbox" checked>
                            <span>Meetings</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" class="checkbox" checked>
                            <span>Calls</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" class="checkbox" checked>
                            <span>Demos</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" class="checkbox" checked>
                            <span>Tasks</span>
                        </label>
                    </div>
                </div>

                <!-- Right: Calendar View -->
                <div class="calendar-main">
                    <div class="calendar-day-header">
                        <div class="calendar-day-title">Monday, December 7</div>
                        <div class="calendar-day-meta">4 events scheduled</div>
                    </div>

                    <div class="calendar-timeline">
                        ${renderTimeline(sampleEvents)}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderEventsList(events) {
    return events.map(event => `
        <div class="event-list-item" style="border-left-color: ${event.color}">
            <div class="event-time">${event.time}</div>
            <div class="event-details">
                <div class="event-title">${event.title}</div>
                <div class="event-meta">
                    <span class="event-duration">${event.duration}</span>
                    <span class="event-type">${event.type}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function renderTimeline(events) {
    const hours = [];
    for (let i = 8; i <= 18; i++) {
        const hour12 = i > 12 ? i - 12 : i;
        const ampm = i >= 12 ? 'PM' : 'AM';
        hours.push(`${hour12}:00 ${ampm}`);
    }
    
    return `
        <div class="timeline-grid">
            <div class="timeline-hours">
                ${hours.map(hour => `
                    <div class="timeline-hour">
                        <span class="hour-label">${hour}</span>
                    </div>
                `).join('')}
            </div>
            <div class="timeline-events">
                ${hours.map((hour, index) => `
                    <div class="timeline-slot">
                        ${renderEventInSlot(events, index + 8)}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderEventInSlot(events, hour) {
    // Simple mapping - in real app, calculate actual time overlaps
    const eventMapping = {
        9: events[0],
        11: events[1],
        14: events[2],
        15: events[3]
    };
    
    const event = eventMapping[hour];
    if (!event) return '';
    
    return `
        <div class="timeline-event" style="background: ${event.color}15; border-left-color: ${event.color}">
            <div class="timeline-event-time">${event.time}</div>
            <div class="timeline-event-title">${event.title}</div>
            <div class="timeline-event-duration">${event.duration}</div>
        </div>
    `;
}

export function init() {
    console.log('Calendar module initialized');
    
    // Event listeners for interactive features
    const viewButtons = document.querySelectorAll('.calendar-views .filter-tab');
    viewButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            viewButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}
