// Employees Module
const sampleEmployees = [
    { id: 'EMP001', name: 'John Smith', role: 'Senior Developer', department: 'Engineering', email: 'john.smith@ektazept.io', phone: '+1 (555) 123-4567', status: 'Active', joinDate: 'Jan 2024', avatar: 'JS' },
    { id: 'EMP002', name: 'Sarah Johnson', role: 'Product Manager', department: 'Product', email: 'sarah.j@ektazept.io', phone: '+1 (555) 234-5678', status: 'Active', joinDate: 'Jun 2023', avatar: 'SJ' },
    { id: 'EMP003', name: 'Mike Chen', role: 'Sales Manager', department: 'Sales', email: 'mike.chen@ektazept.io', phone: '+1 (555) 345-6789', status: 'Active', joinDate: 'Mar 2023', avatar: 'MC' },
    { id: 'EMP004', name: 'Emily Davis', role: 'HR Specialist', department: 'Human Resources', email: 'emily.d@ektazept.io', phone: '+1 (555) 456-7890', status: 'Active', joinDate: 'Aug 2024', avatar: 'ED' },
    { id: 'EMP005', name: 'David Wilson', role: 'Marketing Lead', department: 'Marketing', email: 'david.w@ektazept.io', phone: '+1 (555) 567-8901', status: 'Active', joinDate: 'Nov 2023', avatar: 'DW' },
    { id: 'EMP006', name: 'Lisa Anderson', role: 'Finance Manager', department: 'Finance', email: 'lisa.a@ektazept.io', phone: '+1 (555) 678-9012', status: 'On leave', joinDate: 'May 2022', avatar: 'LA' },
];

const MAIL = '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>';
const PHONE = '<svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.27a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z"/></svg>';
const CALENDAR = '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>';

export function render() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Employees</h1>
                <p class="page-description">Profiles, onboarding, and HR records</p>
            </div>
            <button class="btn btn-primary">
                <svg viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
                Add employee
            </button>
        </div>

        <!-- HR stats -->
        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-label">Total employees</div>
                <div class="kpi-value">248</div>
                <div class="kpi-change">+12 this quarter</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Present today</div>
                <div class="kpi-value">234</div>
                <div class="kpi-change">94.4% attendance</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">On leave</div>
                <div class="kpi-value">8</div>
                <div class="kpi-change">5 planned, 3 sick</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Open positions</div>
                <div class="kpi-value">12</div>
                <div class="kpi-change">across 5 departments</div>
            </div>
        </div>

        <!-- Filters -->
        <div class="filters-bar">
            <div class="filter-tabs">
                <button class="filter-tab active" data-filter="all">All employees</button>
                <button class="filter-tab" data-filter="active">Active</button>
                <button class="filter-tab" data-filter="on leave">On leave</button>
            </div>
            <div class="filter-actions">
                <div class="search-box">
                    <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
                    <input type="text" placeholder="Search employees" class="search-box-input" id="employeeSearch">
                </div>
                <select class="select-input" aria-label="Department">
                    <option>All departments</option>
                    <option>Engineering</option>
                    <option>Product</option>
                    <option>Sales</option>
                    <option>Marketing</option>
                    <option>Human Resources</option>
                    <option>Finance</option>
                </select>
            </div>
        </div>

        <!-- Employee Cards -->
        <div class="employee-grid">
            ${renderEmployees(sampleEmployees)}
        </div>
    `;
}

function renderEmployees(employees) {
    return employees.map(emp => `
        <div class="employee-card" data-status="${emp.status.toLowerCase()}">
            <div class="employee-card-header">
                <div class="employee-avatar-large">${emp.avatar}</div>
                <span class="status-badge ${emp.status === 'Active' ? 'status-success' : 'status-warning'}">${emp.status}</span>
            </div>
            <div class="employee-info">
                <h3 class="employee-name">${emp.name}</h3>
                <p class="employee-role">${emp.role}</p>
                <p class="employee-department">${emp.department} · joined ${emp.joinDate}</p>
            </div>
            <div class="employee-details">
                <div class="employee-detail-row">${MAIL}<span class="mono">${emp.email}</span></div>
                <div class="employee-detail-row">${PHONE}<span class="mono">${emp.phone}</span></div>
                <div class="employee-detail-row">${CALENDAR}<span class="mono">${emp.id}</span></div>
            </div>
            <div class="employee-card-actions">
                <button class="btn btn-secondary btn-sm">View profile</button>
                <button class="btn btn-secondary btn-sm">Message</button>
            </div>
        </div>
    `).join('');
}

export function init() {
    // Status filter
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const filter = tab.dataset.filter;
            document.querySelectorAll('.employee-card').forEach(card => {
                card.style.display = (filter === 'all' || card.dataset.status === filter) ? '' : 'none';
            });
        });
    });

    // Search
    const searchInput = document.getElementById('employeeSearch');
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        document.querySelectorAll('.employee-card').forEach(card => {
            card.style.display = card.textContent.toLowerCase().includes(query) ? '' : 'none';
        });
    });
}
