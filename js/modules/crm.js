// CRM Module
const sampleCustomers = [
    { id: 1, name: 'Acme Corporation', contact: 'John Smith', email: 'john@acme.com', phone: '+1 (555) 123-4567', value: '$125,000', status: 'Active', stage: 'Customer', lastContact: 'Dec 5' },
    { id: 2, name: 'TechStart Inc', contact: 'Sarah Johnson', email: 'sarah@techstart.com', phone: '+1 (555) 234-5678', value: '$85,000', status: 'Active', stage: 'Negotiation', lastContact: 'Nov 30' },
    { id: 3, name: 'Global Solutions', contact: 'Mike Chen', email: 'mike@global.com', phone: '+1 (555) 345-6789', value: '$250,000', status: 'Active', stage: 'Customer', lastContact: 'Dec 4' },
    { id: 4, name: 'Innovation Labs', contact: 'Emily Davis', email: 'emily@innovation.com', phone: '+1 (555) 456-7890', value: '$45,000', status: 'Lead', stage: 'Qualification', lastContact: 'Dec 2' },
];

const stageBadge = {
    'Customer': 'status-success',
    'Negotiation': 'status-info',
    'Qualification': 'status-warning',
};

export function render() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">CRM</h1>
                <p class="page-description">Manage customers, leads, and the sales pipeline</p>
            </div>
            <button class="btn btn-primary">
                <svg viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
                Add customer
            </button>
        </div>

        <!-- Pipeline stats -->
        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-label">Total customers</div>
                <div class="kpi-value">2,543</div>
                <div class="kpi-change">+127 this month</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Active leads</div>
                <div class="kpi-value">456</div>
                <div class="kpi-change">+34 this week</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Pipeline value</div>
                <div class="kpi-value">$1.2M</div>
                <div class="kpi-change">+18.5% vs last month</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Conversion rate</div>
                <div class="kpi-value">28.4%</div>
                <div class="kpi-change">+3.2 pt vs last month</div>
            </div>
        </div>

        <!-- Filters -->
        <div class="filters-bar">
            <div class="filter-tabs">
                <button class="filter-tab active" data-filter="all">All contacts</button>
                <button class="filter-tab" data-filter="customer">Customers</button>
                <button class="filter-tab" data-filter="lead">Leads</button>
            </div>
            <div class="filter-actions">
                <div class="search-box">
                    <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
                    <input type="text" placeholder="Search customers" class="search-box-input" id="crmSearch">
                </div>
            </div>
        </div>

        <!-- CRM Table -->
        <div class="table-container">
            <div class="table-scroll">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Company</th>
                            <th>Contact person</th>
                            <th>Email</th>
                            <th>Value</th>
                            <th>Stage</th>
                            <th>Last contact</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${renderCustomers(sampleCustomers)}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderCustomers(customers) {
    return customers.map(c => `
        <tr>
            <td>
                <div class="table-cell-with-avatar">
                    <div class="table-avatar">${c.name.charAt(0)}</div>
                    <span class="table-primary">${c.name}</span>
                </div>
            </td>
            <td>${c.contact}</td>
            <td class="table-secondary">${c.email}</td>
            <td class="table-value">${c.value}</td>
            <td><span class="status-badge ${stageBadge[c.stage] || 'status-neutral'}">${c.stage}</span></td>
            <td class="table-secondary mono">${c.lastContact}</td>
            <td>
                <div class="table-actions">
                    <button class="icon-btn" title="Open customer">
                        <svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                    <button class="icon-btn" title="More options">
                        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

export function init() {
    // Filter tabs: match stage column
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const filter = tab.dataset.filter;
            document.querySelectorAll('.data-table tbody tr').forEach(row => {
                if (filter === 'all') { row.style.display = ''; return; }
                // The stage badge holds "Customer" / "Qualification"; leads are Qualification/Negotiation
                const stage = (row.querySelector('.status-badge')?.textContent || '').toLowerCase();
                const isLead = ['qualification', 'negotiation'].includes(stage);
                const show = filter === 'customer' ? stage === 'customer' : isLead;
                row.style.display = show ? '' : 'none';
            });
        });
    });

    // Search
    const searchInput = document.getElementById('crmSearch');
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        document.querySelectorAll('.data-table tbody tr').forEach(row => {
            row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
        });
    });
}
