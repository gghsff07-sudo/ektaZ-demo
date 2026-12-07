// Orders Module
const sampleOrders = [
    { id: 'ORD-1234', customer: 'Acme Corporation', channel: 'Online', date: '2026-12-07', time: '10:30 AM', items: 3, quantity: 12, price: '$2,450', status: 'Ready', statusColor: 'success' },
    { id: 'ORD-1235', customer: 'TechStart Inc', channel: 'Phone', date: '2026-12-07', time: '09:15 AM', items: 1, quantity: 5, price: '$850', status: 'In Progress', statusColor: 'info' },
    { id: 'ORD-1236', customer: 'Global Solutions', channel: 'Email', date: '2026-12-06', time: '04:45 PM', items: 7, quantity: 28, price: '$5,230', status: 'Completed', statusColor: 'success' },
    { id: 'ORD-1237', customer: 'Innovation Labs', channel: 'Online', date: '2026-12-06', time: '02:20 PM', items: 2, quantity: 8, price: '$1,340', status: 'Ready', statusColor: 'success' },
    { id: 'ORD-1238', customer: 'Metro Systems', channel: 'Phone', date: '2026-12-06', time: '11:50 AM', items: 4, quantity: 15, price: '$3,100', status: 'Attention Required', statusColor: 'warning' },
    { id: 'ORD-1239', customer: 'Digital Dynamics', channel: 'Online', date: '2026-12-05', time: '03:30 PM', items: 6, quantity: 22, price: '$4,580', status: 'Completed', statusColor: 'success' },
];

export function render() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Order Management</h1>
                <p class="page-description">Process and track customer orders and fulfillment</p>
            </div>
            <button class="btn btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Create Order
            </button>
        </div>

        <!-- Filters -->
        <div class="filters-bar">
            <div class="filter-tabs">
                <button class="filter-tab active" data-status="all">All Orders</button>
                <button class="filter-tab" data-status="in-progress">In Progress</button>
                <button class="filter-tab" data-status="completed">Completed</button>
                <button class="filter-tab" data-status="ready">Ready</button>
            </div>
            <div class="filter-actions">
                <div class="search-box">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="m21 21-4.35-4.35"/>
                    </svg>
                    <input type="text" placeholder="Search orders..." class="search-box-input" id="orderSearch">
                </div>
                <button class="btn btn-secondary">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="4" y1="21" x2="4" y2="14"/>
                        <line x1="4" y1="10" x2="4" y2="3"/>
                        <line x1="12" y1="21" x2="12" y2="12"/>
                        <line x1="12" y1="8" x2="12" y2="3"/>
                        <line x1="20" y1="21" x2="20" y2="16"/>
                        <line x1="20" y1="12" x2="20" y2="3"/>
                        <line x1="1" y1="14" x2="7" y2="14"/>
                        <line x1="9" y1="8" x2="15" y2="8"/>
                        <line x1="17" y1="16" x2="23" y2="16"/>
                    </svg>
                    Filters
                </button>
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
                    <div class="order-detail-label">Date & Time</div>
                    <div class="order-detail-value">${order.date} • ${order.time}</div>
                </div>
                <div class="order-detail-item">
                    <div class="order-detail-label">Items</div>
                    <div class="order-detail-value">${order.items} items (${order.quantity} qty)</div>
                </div>
                <div class="order-detail-item">
                    <div class="order-detail-label">Total</div>
                    <div class="order-detail-value order-price">${order.price}</div>
                </div>
            </div>
            <div class="order-actions">
                <button class="btn btn-secondary btn-sm">View Details</button>
                <button class="btn btn-primary btn-sm">Process Order</button>
            </div>
        </div>
    `).join('');
}

export function init() {
    console.log('Orders module initialized');
    
    // Filter tabs
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const status = tab.dataset.status;
            filterOrders(status);
        });
    });
    
    // Search functionality
    const searchInput = document.getElementById('orderSearch');
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const orders = document.querySelectorAll('.order-card');
        
        orders.forEach(order => {
            const text = order.textContent.toLowerCase();
            order.style.display = text.includes(query) ? '' : 'none';
        });
    });
}

function filterOrders(status) {
    const orders = document.querySelectorAll('.order-card');
    
    orders.forEach(order => {
        const orderStatus = order.querySelector('.status-badge').textContent.toLowerCase().replace(/\s+/g, '-');
        
        if (status === 'all') {
            order.style.display = '';
        } else {
            order.style.display = orderStatus === status ? '' : 'none';
        }
    });
}
