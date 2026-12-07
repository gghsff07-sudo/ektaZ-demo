// Employees Module
const sampleEmployees = [
    { id: 'EMP001', name: 'John Smith', role: 'Senior Developer', department: 'Engineering', email: 'john.smith@company.com', phone: '+1 (555) 123-4567', status: 'Active', joinDate: '2024-01-15', avatar: 'JS' },
    { id: 'EMP002', name: 'Sarah Johnson', role: 'Product Manager', department: 'Product', email: 'sarah.j@company.com', phone: '+1 (555) 234-5678', status: 'Active', joinDate: '2023-06-20', avatar: 'SJ' },
    { id: 'EMP003', name: 'Mike Chen', role: 'Sales Manager', department: 'Sales', email: 'mike.chen@company.com', phone: '+1 (555) 345-6789', status: 'Active', joinDate: '2023-03-10', avatar: 'MC' },
    { id: 'EMP004', name: 'Emily Davis', role: 'HR Specialist', department: 'Human Resources', email: 'emily.d@company.com', phone: '+1 (555) 456-7890', status: 'Active', joinDate: '2024-08-01', avatar: 'ED' },
    { id: 'EMP005', name: 'David Wilson', role: 'Marketing Lead', department: 'Marketing', email: 'david.w@company.com', phone: '+1 (555) 567-8901', status: 'Active', joinDate: '2023-11-15', avatar: 'DW' },
    { id: 'EMP006', name: 'Lisa Anderson', role: 'Finance Manager', department: 'Finance', email: 'lisa.a@company.com', phone: '+1 (555) 678-9012', status: 'On Leave', joinDate: '2022-05-20', avatar: 'LA' },
];

export function render() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Employee Management</h1>
                <p class="page-description">Manage employee profiles, onboarding, and HR records</p>
            </div>
            <button class="btn btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Add Employee
            </button>
        </div>

        <!-- Employee Stats -->
        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-icon" style="background: #EEF2FF; color: #6366F1;">
                    👥
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Total Employees</div>
                    <div class="kpi-value">248</div>
                    <div class="kpi-change positive">
                        +12 this quarter
                    </div>
                </div>
            </div>

            <div class="kpi-card">
                <div class="kpi-icon" style="background: #ECFDF5; color: #10B981;">
                    ✅
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Present Today</div>
                    <div class="kpi-value">234</div>
                    <div class="kpi-change">
                        94.4% attendance
                    </div>
                </div>
            </div>

            <div class="kpi-card">
                <div class="kpi-icon" style="background: #FEF3C7; color: #F59E0B;">
                    🌴
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">On Leave</div>
                    <div class="kpi-value">8</div>
                    <div class="kpi-change">
                        5 planned, 3 sick
                    </div>
                </div>
            </div>

            <div class="kpi-card">
                <div class="kpi-icon" style="background: #DBEAFE; color: #3B82F6;">
                    📋
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Open Positions</div>
                    <div class="kpi-value">12</div>
                    <div class="kpi-change">
                        5 departments
                    </div>
                </div>
            </div>
        </div>

        <!-- Filters -->
        <div class="filters-bar">
            <div class="filter-tabs">
                <button class="filter-tab active" data-filter="all">All Employees</button>
                <button class="filter-tab" data-filter="active">Active</button>
                <button class="filter-tab" data-filter="on-leave">On Leave</button>
                <button class="filter-tab" data-filter="new">New Hires</button>
            </div>
            <div class="filter-actions">
                <div class="search-box">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="m21 21-4.35-4.35"/>
                    </svg>
                    <input type="text" placeholder="Search employees..." class="search-box-input" id="employeeSearch">
                </div>
                <select class="select-input">
                    <option>All Departments</option>
                    <option>Engineering</option>
                    <option>Sales</option>
                    <option>Marketing</option>
                    <option>HR</option>
                    <option>Finance</option>
                </select>
                <button class="btn btn-secondary">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="7 10 12 15 17 10"/>
                        <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                    Export
                </button>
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
        <div class="employee-card">
            <div class="employee-card-header">
                <div class="employee-avatar-large">${emp.avatar}</div>
                <span class="status-badge status-${emp.status === 'Active' ? 'success' : 'warning'}">${emp.status}</span>
            </div>
            <div class="employee-info">
                <h3 class="employee-name">${emp.name}</h3>
                <p class="employee-role">${emp.role}</p>
                <p class="employee-department">${emp.department}</p>
            </div>
            <div class="employee-details">
                <div class="employee-detail-row">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    <span>${emp.email}</span>
                </div>
                <div class="employee-detail-row">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    <span>${emp.phone}</span>
                </div>
                <div class="employee-detail-row">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    <span>Joined ${emp.joinDate}</span>
                </div>
                <div class="employee-detail-row">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                    </svg>
                    <span>ID: ${emp.id}</span>
                </div>
            </div>
            <div class="employee-actions">
                <button class="btn btn-secondary btn-sm">View Profile</button>
                <button class="icon-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="1"/>
                        <circle cx="12" cy="5" r="1"/>
                        <circle cx="12" cy="19" r="1"/>
                    </svg>
                </button>
            </div>
        </div>
    `).join('');
}

export function init() {
    console.log('Employees module initialized');
    
    // Search functionality
    const searchInput = document.getElementById('employeeSearch');
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.employee-card');
        
        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = text.includes(query) ? '' : 'none';
        });
    });
}
