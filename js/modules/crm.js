// CRM Module
const sampleCustomers = [
    { id: 1, name: 'Acme Corporation', contact: 'John Smith', email: 'john@acme.com', phone: '+1 (555) 123-4567', value: '$125,000', status: 'Active', stage: 'Customer', lastContact: '2 days ago' },
    { id: 2, name: 'TechStart Inc', contact: 'Sarah Johnson', email: 'sarah@techstart.com', phone: '+1 (555) 234-5678', value: '$85,000', status: 'Active', stage: 'Negotiation', lastContact: '1 week ago' },
    { id: 3, name: 'Global Solutions', contact: 'Mike Chen', email: 'mike@global.com', phone: '+1 (555) 345-6789', value: '$250,000', status: 'Active', stage: 'Customer', lastContact: '3 days ago' },
    { id: 4, name: 'Innovation Labs', contact: 'Emily Davis', email: 'emily@innovation.com', phone: '+1 (555) 456-7890', value: '$45,000', status: 'Lead', stage: 'Qualification', lastContact: '5 days ago' },
];

export function render() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Customer Relationship Management</h1>
                <p class="page-description">Manage customers, leads, and sales pipeline with AI-powered automation</p>
            </div>
            <button class="btn btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Add Customer
            </button>
        </div>

        <!-- CRM Stats -->
        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-icon" style="background: #EEF2FF; color: #6366F1;">
                    👥
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Total Customers</div>
                    <div class="kpi-value">2,543</div>
                    <div class="kpi-change positive">
                        +127 this month
                    </div>
                </div>
            </div>

            <div class="kpi-card">
                <div class="kpi-icon" style="background: #ECFDF5; color: #10B981;">
                    🎯
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Active Leads</div>
                    <div class="kpi-value">456</div>
                    <div class="kpi-change positive">
                        +34 this week
                    </div>
                </div>
            </div>

            <div class="kpi-card">
                <div class="kpi-icon" style="background: #FEF3C7; color: #F59E0B;">
                    💰
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Pipeline Value</div>
                    <div class="kpi-value">$1.2M</div>
                    <div class="kpi-change positive">
                        +18.5% growth
                    </div>
                </div>
            </div>

            <div class="kpi-card">
                <div class="kpi-icon" style="background: #DBEAFE; color: #3B82F6;">
                    📈
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Conversion Rate</div>
                    <div class="kpi-value">28.4%</div>
                    <div class="kpi-change positive">
                        +3.2% improved
                    </div>
                </div>
            </div>
        </div>

        <!-- Filters -->
        <div class="filters-bar">
            <div class="filter-tabs">
                <button class="filter-tab active" data-filter="all">All Contacts</button>
                <button class="filter-tab" data-filter="customers">Customers</button>
                <button class="filter-tab" data-filter="leads">Leads</button>
                <button class="filter-tab" data-filter="prospects">Prospects</button>
            </div>
            <div class="filter-actions">
                <div class="search-box">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="m21 21-4.35-4.35"/>
                    </svg>
                    <input type="text" placeholder="Search customers..." class="search-box-input" id="crmSearch">
                </div>
                <button class="btn btn-secondary">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="4" y1="21" x2="4" y2="14"/>
                        <line x1="4" y1="10" x2="4" y2="3"/>
                        <line x1="12" y1="21" x2="12" y2="12"/>
                        <line x1="12" y1="8" x2="12" y2="3"/>
                        <line x1="20" y1="21" x2="20" y2="16"/>
                        <line x1="20" y1="12" x2="20" y2="3"/>
                    </svg>
                    Advanced Filters
                </button>
            </div>
        </div>

        <!-- CRM Table -->
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>
                            <input type="checkbox" class="checkbox">
                        </th>
                        <th>Company</th>
                        <th>Contact Person</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Value</th>
                        <th>Stage</th>
                        <th>Last Contact</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${renderCustomers(sampleCustomers)}
                </tbody>
            </table>
        </div>
    `;
}

function renderCustomers(customers) {
    return customers.map(customer => `
        <tr>
            <td>
                <input type="checkbox" class="checkbox">
            </td>
            <td>
                <div class="table-cell-with-avatar">
                    <div class="table-avatar">${customer.name.charAt(0)}</div>
                    <div>
                        <div class="table-primary">${customer.name}</div>
                        <div class="table-secondary">${customer.status}</div>
                    </div>
                </div>
            </td>
            <td>${customer.contact}</td>
            <td><a href="mailto:${customer.email}" class="table-link">${customer.email}</a></td>
            <td>${customer.phone}</td>
            <td class="table-value">${customer.value}</td>
            <td><span class="status-badge status-${customer.stage === 'Customer' ? 'success' : 'info'}">${customer.stage}</span></td>
            <td class="table-secondary">${customer.lastContact}</td>
            <td>
                <div class="table-actions">
                    <button class="icon-btn" title="View details">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                            <circle cx="12" cy="12" r="3"/>
                        </svg>
                    </button>
                    <button class="icon-btn" title="Edit">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                    </button>
                    <button class="icon-btn" title="More">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="1"/>
                            <circle cx="12" cy="5" r="1"/>
                            <circle cx="12" cy="19" r="1"/>
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

export function init() {
    console.log('CRM module initialized');
    
    // Search functionality
    const searchInput = document.getElementById('crmSearch');
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('.data-table tbody tr');
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(query) ? '' : 'none';
        });
    });
}
