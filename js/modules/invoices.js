// Invoices Module
const sampleInvoices = [
    { id: 'INV-1234', customer: 'Acme Corporation', amount: '$2,450.00', date: '2026-12-01', dueDate: '2026-12-31', status: 'Paid', statusColor: 'success' },
    { id: 'INV-1235', customer: 'TechStart Inc', amount: '$1,850.00', date: '2026-12-03', dueDate: '2027-01-02', status: 'Pending', statusColor: 'warning' },
    { id: 'INV-1236', customer: 'Global Solutions', amount: '$5,230.00', date: '2026-11-28', dueDate: '2026-12-28', status: 'Paid', statusColor: 'success' },
    { id: 'INV-1237', customer: 'Innovation Labs', amount: '$3,100.00', date: '2026-12-05', dueDate: '2027-01-04', status: 'Sent', statusColor: 'info' },
    { id: 'INV-1238', customer: 'Metro Systems', amount: '$890.00', date: '2026-11-25', dueDate: '2026-12-25', status: 'Overdue', statusColor: 'error' },
    { id: 'INV-1239', customer: 'Digital Dynamics', amount: '$4,580.00', date: '2026-12-02', dueDate: '2027-01-01', status: 'Draft', statusColor: 'info' },
];

export function render() {
    const totalRevenue = sampleInvoices.reduce((sum, inv) => {
        return sum + parseFloat(inv.amount.replace(/[$,]/g, ''));
    }, 0);
    
    const paidInvoices = sampleInvoices.filter(inv => inv.status === 'Paid').length;
    const pendingInvoices = sampleInvoices.filter(inv => inv.status === 'Pending' || inv.status === 'Sent').length;
    
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Invoicing</h1>
                <p class="page-description">Create, send, and track invoices with automated billing</p>
            </div>
            <button class="btn btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Create Invoice
            </button>
        </div>

        <!-- Invoice Stats -->
        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-icon" style="background: #EEF2FF; color: #6366F1;">
                    💰
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Total Revenue</div>
                    <div class="kpi-value">$${totalRevenue.toLocaleString()}</div>
                    <div class="kpi-change positive">
                        +18% from last month
                    </div>
                </div>
            </div>

            <div class="kpi-card">
                <div class="kpi-icon" style="background: #ECFDF5; color: #10B981;">
                    ✅
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Paid Invoices</div>
                    <div class="kpi-value">${paidInvoices}</div>
                    <div class="kpi-change">
                        ${((paidInvoices/sampleInvoices.length)*100).toFixed(1)}% paid rate
                    </div>
                </div>
            </div>

            <div class="kpi-card">
                <div class="kpi-icon" style="background: #FEF3C7; color: #F59E0B;">
                    ⏳
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Pending</div>
                    <div class="kpi-value">${pendingInvoices}</div>
                    <div class="kpi-change">
                        $${sampleInvoices.filter(i => i.status === 'Pending' || i.status === 'Sent')
                            .reduce((s, i) => s + parseFloat(i.amount.replace(/[$,]/g, '')), 0).toLocaleString()} outstanding
                    </div>
                </div>
            </div>

            <div class="kpi-card">
                <div class="kpi-icon" style="background: #FEE2E2; color: #EF4444;">
                    ⚠️
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Overdue</div>
                    <div class="kpi-value">${sampleInvoices.filter(i => i.status === 'Overdue').length}</div>
                    <div class="kpi-change negative">
                        Requires attention
                    </div>
                </div>
            </div>
        </div>

        <!-- Filters -->
        <div class="filters-bar">
            <div class="filter-tabs">
                <button class="filter-tab active" data-status="all">All Invoices</button>
                <button class="filter-tab" data-status="paid">Paid</button>
                <button class="filter-tab" data-status="pending">Pending</button>
                <button class="filter-tab" data-status="overdue">Overdue</button>
                <button class="filter-tab" data-status="draft">Draft</button>
            </div>
            <div class="filter-actions">
                <div class="search-box">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="m21 21-4.35-4.35"/>
                    </svg>
                    <input type="text" placeholder="Search invoices..." class="search-box-input" id="invoiceSearch">
                </div>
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

        <!-- Invoices Table -->
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>
                            <input type="checkbox" class="checkbox">
                        </th>
                        <th>Invoice #</th>
                        <th>Customer</th>
                        <th>Issue Date</th>
                        <th>Due Date</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${renderInvoices(sampleInvoices)}
                </tbody>
            </table>
        </div>
    `;
}

function renderInvoices(invoices) {
    return invoices.map(invoice => `
        <tr>
            <td>
                <input type="checkbox" class="checkbox">
            </td>
            <td>
                <div class="table-primary">${invoice.id}</div>
            </td>
            <td>
                <div class="table-cell-with-avatar">
                    <div class="table-avatar">${invoice.customer.charAt(0)}</div>
                    <span>${invoice.customer}</span>
                </div>
            </td>
            <td class="table-secondary">${invoice.date}</td>
            <td class="table-secondary">${invoice.dueDate}</td>
            <td class="table-value">${invoice.amount}</td>
            <td>
                <span class="status-badge status-${invoice.statusColor}">${invoice.status}</span>
            </td>
            <td>
                <div class="table-actions">
                    <button class="icon-btn" title="View invoice">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                            <circle cx="12" cy="12" r="3"/>
                        </svg>
                    </button>
                    <button class="icon-btn" title="Download PDF">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                            <polyline points="7 10 12 15 17 10"/>
                            <line x1="12" y1="15" x2="12" y2="3"/>
                        </svg>
                    </button>
                    <button class="icon-btn" title="Send email">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                            <polyline points="22,6 12,13 2,6"/>
                        </svg>
                    </button>
                    <button class="icon-btn" title="More options">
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
    console.log('Invoices module initialized');
    
    // Filter functionality
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const status = tab.dataset.status;
            filterInvoices(status);
        });
    });
    
    // Search functionality
    const searchInput = document.getElementById('invoiceSearch');
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('.data-table tbody tr');
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(query) ? '' : 'none';
        });
    });
}

function filterInvoices(status) {
    const rows = document.querySelectorAll('.data-table tbody tr');
    
    rows.forEach(row => {
        const statusBadge = row.querySelector('.status-badge');
        const rowStatus = statusBadge ? statusBadge.textContent.toLowerCase() : '';
        
        if (status === 'all') {
            row.style.display = '';
        } else {
            row.style.display = rowStatus === status ? '' : 'none';
        }
    });
}
