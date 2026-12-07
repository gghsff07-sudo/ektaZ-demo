// Invoices Module
const sampleInvoices = [
    { id: 'INV-1234', customer: 'Acme Corporation', amount: '$2,450', date: 'Dec 1', dueDate: 'Dec 31', status: 'Paid', statusColor: 'success' },
    { id: 'INV-1235', customer: 'TechStart Inc', amount: '$1,850', date: 'Dec 3', dueDate: 'Jan 2', status: 'Pending', statusColor: 'warning' },
    { id: 'INV-1236', customer: 'Global Solutions', amount: '$5,230', date: 'Nov 28', dueDate: 'Dec 28', status: 'Paid', statusColor: 'success' },
    { id: 'INV-1237', customer: 'Innovation Labs', amount: '$3,100', date: 'Dec 5', dueDate: 'Jan 4', status: 'Sent', statusColor: 'info' },
    { id: 'INV-1238', customer: 'Metro Systems', amount: '$890', date: 'Nov 25', dueDate: 'Dec 5', status: 'Overdue', statusColor: 'error' },
    { id: 'INV-1239', customer: 'Digital Dynamics', amount: '$4,580', date: 'Dec 2', dueDate: 'Jan 1', status: 'Draft', statusColor: 'neutral' },
];

export function render() {
    const totalRevenue = sampleInvoices.reduce((sum, inv) => sum + parseFloat(inv.amount.replace(/[$,]/g, '')), 0);
    const paidInvoices = sampleInvoices.filter(inv => inv.status === 'Paid').length;
    const pendingInvoices = sampleInvoices.filter(inv => inv.status === 'Pending' || inv.status === 'Sent').length;
    const overdueInvoices = sampleInvoices.filter(inv => inv.status === 'Overdue').length;
    const outstanding = sampleInvoices
        .filter(i => i.status === 'Pending' || i.status === 'Sent')
        .reduce((s, i) => s + parseFloat(i.amount.replace(/[$,]/g, '')), 0);

    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Invoices</h1>
                <p class="page-description">Create, send, and track invoices</p>
            </div>
            <button class="btn btn-primary">
                <svg viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
                Create invoice
            </button>
        </div>

        <!-- Invoice stats -->
        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-label">Billed this month</div>
                <div class="kpi-value">$${totalRevenue.toLocaleString()}</div>
                <div class="kpi-change">across ${sampleInvoices.length} invoices</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Paid</div>
                <div class="kpi-value">${paidInvoices}</div>
                <div class="kpi-change">${((paidInvoices / sampleInvoices.length) * 100).toFixed(1)}% paid rate</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Outstanding</div>
                <div class="kpi-value">$${outstanding.toLocaleString()}</div>
                <div class="kpi-change">${pendingInvoices} invoices pending</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Overdue</div>
                <div class="kpi-value">${overdueInvoices}</div>
                <div class="kpi-change">needs attention</div>
            </div>
        </div>

        <!-- Filters -->
        <div class="filters-bar">
            <div class="filter-tabs">
                <button class="filter-tab active" data-status="all">All invoices <span class="count">${sampleInvoices.length}</span></button>
                <button class="filter-tab" data-status="paid">Paid <span class="count">${paidInvoices}</span></button>
                <button class="filter-tab" data-status="pending">Pending <span class="count">${pendingInvoices}</span></button>
                <button class="filter-tab" data-status="overdue">Overdue <span class="count">${overdueInvoices}</span></button>
                <button class="filter-tab" data-status="draft">Draft</button>
            </div>
            <div class="filter-actions">
                <div class="search-box">
                    <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
                    <input type="text" placeholder="Search invoices" class="search-box-input" id="invoiceSearch">
                </div>
            </div>
        </div>

        <!-- Invoice Table -->
        <div class="table-container">
            <div class="table-scroll">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Invoice</th>
                            <th>Customer</th>
                            <th>Issued</th>
                            <th>Due</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${renderInvoices(sampleInvoices)}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderInvoices(invoices) {
    return invoices.map(invoice => `
        <tr>
            <td class="mono table-primary">${invoice.id}</td>
            <td>
                <div class="table-cell-with-avatar">
                    <div class="table-avatar">${invoice.customer.charAt(0)}</div>
                    <span>${invoice.customer}</span>
                </div>
            </td>
            <td class="table-secondary mono">${invoice.date}</td>
            <td class="table-secondary mono">${invoice.dueDate}</td>
            <td class="table-value">${invoice.amount}</td>
            <td><span class="status-badge status-${invoice.statusColor}">${invoice.status}</span></td>
            <td>
                <div class="table-actions">
                    <button class="icon-btn" title="View invoice">
                        <svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                    <button class="icon-btn" title="Download PDF">
                        <svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg>
                    </button>
                    <button class="icon-btn" title="Send email">
                        <svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

export function init() {
    // Filter tabs
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            filterInvoices(tab.dataset.status);
        });
    });

    // Search
    const searchInput = document.getElementById('invoiceSearch');
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        document.querySelectorAll('.data-table tbody tr').forEach(row => {
            row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
        });
    });
}

function filterInvoices(status) {
    document.querySelectorAll('.data-table tbody tr').forEach(row => {
        const badge = row.querySelector('.status-badge');
        const rowStatus = badge ? badge.textContent.toLowerCase() : '';
        if (status === 'all') { row.style.display = ''; return; }
        // "Pending" tab shows Pending + Sent
        const isPending = ['pending', 'sent'].includes(rowStatus);
        const show = status === 'pending' ? isPending : rowStatus === status;
        row.style.display = show ? '' : 'none';
    });
}
