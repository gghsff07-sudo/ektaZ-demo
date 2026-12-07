// Orders Module
const sampleOrders = [
    { id: 'ORD-1234', customer: 'Acme Corporation', channel: 'Online', date: 'Dec 7', time: '10:30', items: 3, quantity: 12, price: '$2,450', status: 'Ready', statusColor: 'success' },
    { id: 'ORD-1235', customer: 'TechStart Inc', channel: 'Phone', date: 'Dec 7', time: '09:15', items: 1, quantity: 5, price: '$850', status: 'In progress', statusColor: 'info' },
    { id: 'ORD-1236', customer: 'Global Solutions', channel: 'Email', date: 'Dec 6', time: '16:45', items: 7, quantity: 28, price: '$5,230', status: 'Completed', statusColor: 'success' },
    { id: 'ORD-1237', customer: 'Innovation Labs', channel: 'Online', date: 'Dec 6', time: '14:20', items: 2, quantity: 8, price: '$1,340', status: 'Ready', statusColor: 'success' },
    { id: 'ORD-1238', customer: 'Metro Systems', channel: 'Phone', date: 'Dec 6', time: '11:50', items: 4, quantity: 15, price: '$3,100', status: 'Attention', statusColor: 'warning' },
    { id: 'ORD-1239', customer: 'Digital Dynamics', channel: 'Online', date: 'Dec 5', time: '15:30', items: 6, quantity: 22, price: '$4,580', status: 'Completed', statusColor: 'success' },
];

const counts = {
    all: sampleOrders.length,
    'in-progress': sampleOrders.filter(o => o.status === 'In progress').length,
    completed: sampleOrders.filter(o => o.status === 'Completed').length,
    ready: sampleOrders.filter(o => o.status === 'Ready').length,
};

export function render() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Orders</h1>
                <p class="page-description">Process and track customer orders and fulfillment</p>
            </div>
            <button class="btn btn-primary">
                <svg viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
                Create order
            </button>
        </div>

        <!-- Filters -->
        <div class="filters-bar">
            <div class="filter-tabs">
                <button class="filter-tab active" data-status="all">All orders <span class="count">${counts.all}</span></button>
                <button class="filter-tab" data-status="in-progress">In progress <span class="count">${counts['in-progress']}</span></button>
                <button class="filter-tab" data-status="completed">Completed <span class="count">${counts.completed}</span></button>
                <button class="filter-tab" data-status="ready">Ready <span class="count">${counts.ready}</span></button>
            </div>
            <div class="filter-actions">
                <div class="search-box">
                    <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
                    <input type="text" placeholder="Search orders" class="search-box-input" id="orderSearch">
                </div>
            </div>
        </div>

        <!-- Orders Grid -->
        <div class="orders-grid" id="ordersGrid">
            ${renderOrders(sampleOrders)}
        </div>
    `;
}

function renderOrders(orders) {
    return orders.map(order => `
        <div class="order-card" data-order-id="${order.id}">
            <div class="order-header">
                <div class="order-customer">
                    <div class="customer-avatar">${order.customer.charAt(0)}</div>
                    <div>
                        <div class="customer-name">${order.customer}</div>
                        <div class="order-id">${order.id}</div>
                    </div>
                </div>
                <span class="status-badge status-${order.statusColor}">${order.status}</span>
            </div>
            <div class="order-details">
                <div class="order-detail-item">
                    <div class="order-detail-label">Channel</div>
                    <div class="order-detail-value">${order.channel}</div>
                </div>
                <div class="order-detail-item">
                    <div class="order-detail-label">Placed</div>
                    <div class="order-detail-value">${order.date} · ${order.time}</div>
                </div>
                <div class="order-detail-item">
                    <div class="order-detail-label">Items</div>
                    <div class="order-detail-value">${order.items} · ${order.quantity} units</div>
                </div>
                <div class="order-detail-item">
                    <div class="order-detail-label">Total</div>
                    <div class="order-detail-value order-price">${order.price}</div>
                </div>
            </div>
            <div class="order-actions">
                <button class="btn btn-secondary btn-sm">View</button>
                <button class="btn btn-primary btn-sm">Process</button>
            </div>
        </div>
    `).join('');
}

export function init() {
    // Filter tabs
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            filterOrders(tab.dataset.status);
        });
    });

    // Search
    const searchInput = document.getElementById('orderSearch');
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        document.querySelectorAll('.order-card').forEach(card => {
            card.style.display = card.textContent.toLowerCase().includes(query) ? '' : 'none';
        });
    });
}

function filterOrders(status) {
    document.querySelectorAll('.order-card').forEach(card => {
        const badge = card.querySelector('.status-badge');
        const rowStatus = badge ? badge.textContent.toLowerCase() : '';
        card.style.display = (status === 'all' || rowStatus === status) ? '' : 'none';
    });
}
