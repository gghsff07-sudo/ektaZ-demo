// Dashboard Module
// Quiet chrome, one blue accent, mono figures. The revenue chart is the moment.

const UP = `<svg viewBox="0 0 24 24"><path d="M4 17 10 11l4 4 6-6"/><path d="M14 5h6v6"/></svg>`;
const DOWN = `<svg viewBox="0 0 24 24"><path d="M4 7l6 6 4-4 6 6"/><path d="M14 19h6v-6"/></svg>`;

export function render() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">December 2026</h1>
                <p class="page-description">2 payments received, 6 open orders, 1 invoice overdue</p>
            </div>
            <button class="btn btn-secondary">
                <svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg>
                Export
            </button>
        </div>

        <!-- Stat row: numbers only -->
        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-label">Revenue this month</div>
                <div class="kpi-value">$124,563</div>
                <div class="kpi-change positive">${UP}+12.5% vs November</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Active customers</div>
                <div class="kpi-value">2,543</div>
                <div class="kpi-change positive">${UP}+8.2% vs November</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Active subscriptions</div>
                <div class="kpi-value">1,234</div>
                <div class="kpi-change positive">${UP}+5.7% vs November</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Conversion rate</div>
                <div class="kpi-value">24.8%</div>
                <div class="kpi-change negative">${DOWN}2.1 pt vs November</div>
            </div>
        </div>

        <!-- Main chart + side lists -->
        <div class="dashboard-grid">
            <!-- Revenue chart: the moment of this screen -->
            <div class="dashboard-card">
                <div class="card-header">
                    <div>
                        <h3 class="card-title">Revenue overview</h3>
                        <p class="card-subtitle">Monthly revenue, 2026 vs 2025</p>
                    </div>
                    <select class="select-input" aria-label="Period">
                        <option>Last 12 months</option>
                        <option>Last 6 months</option>
                        <option>Last 3 months</option>
                    </select>
                </div>
                <div class="card-content">
                    <div class="chart-placeholder">
                        <svg viewBox="0 0 720 300" role="img" aria-label="Monthly revenue for 2026 compared with 2025">
                            <!-- gridlines + y labels -->
                            ${[0, 1, 2, 3, 4].map(i => `
                                <line x1="52" y1="${20 + i * 60}" x2="704" y2="${20 + i * 60}" stroke="var(--hairline)" stroke-width="1"/>
                                <text x="44" y="${24 + i * 60}" fill="var(--ink-3)" font-size="11" text-anchor="end" font-family="JetBrains Mono, monospace">${140 - i * 20}K</text>
                            `).join('')}
                            <!-- 2025 comparison, quiet grey -->
                            <path d="M 60 240 L 117 234 L 174 226 L 231 228 L 288 216 L 345 212 L 402 206 L 459 200 L 516 196 L 573 188 L 630 184 L 687 178"
                                  fill="none" stroke="var(--ink-3)" stroke-width="1.6" stroke-dasharray="1 4" stroke-linecap="round" opacity="0.7"/>
                            <!-- 2026, the accent -->
                            <path d="M 60 218 L 117 206 L 174 190 L 230 196 L 287 172 L 344 156 L 401 146 L 458 134 L 515 128 L 572 112 L 629 102 L 687 92"
                                  fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                            <circle cx="687" cy="92" r="4" fill="var(--accent)"/>
                            <!-- x labels -->
                            ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map((m, i) => `
                                <text x="${60 + i * 57}" y="282" fill="var(--ink-3)" font-size="11" text-anchor="middle">${m}</text>
                            `).join('')}
                        </svg>
                    </div>
                </div>
            </div>

            <!-- Recent activity -->
            <div class="dashboard-card">
                <div class="card-header">
                    <h3 class="card-title">Recent activity</h3>
                </div>
                <div class="card-content">
                    <div class="activity-list">
                        ${activityRow('payment', 'Payment received', 'INV-1234 · $2,450.00', '14:32')}
                        ${activityRow('customer', 'Customer registered', 'Acme Corporation', '14:19')}
                        ${activityRow('order', 'Order shipped', 'ORD-5678', '13:05')}
                        ${activityRow('ticket', 'Ticket resolved', 'TKT-9012', '12:40')}
                        ${activityRow('renewal', 'Subscription renewed', 'Pro plan · $99/mo', '11:18')}
                    </div>
                </div>
            </div>

            <!-- Top products: ranked list with thin bars -->
            <div class="dashboard-card">
                <div class="card-header">
                    <h3 class="card-title">Top products</h3>
                    <span class="card-subtitle">by revenue, this quarter</span>
                </div>
                <div class="card-content">
                    <div class="product-list">
                        ${productRow('Enterprise plan', 'Subscription', '$45,320', '234 sales', 100)}
                        ${productRow('Professional services', 'Consulting', '$32,100', '87 projects', 71)}
                        ${productRow('Premium support', 'Support package', '$28,450', '156 subscriptions', 63)}
                        ${productRow('API access', 'Add-on', '$18,920', '421 licenses', 42)}
                    </div>
                </div>
            </div>

            <!-- Open orders mini table -->
            <div class="dashboard-card">
                <div class="card-header">
                    <h3 class="card-title">Open orders</h3>
                    <a href="#" class="table-link" data-module-link="orders">View all</a>
                </div>
                <div class="card-content flush">
                    <div class="table-scroll">
                        <table class="data-table">
                            <thead>
                                <tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="mono">ORD-1234</td>
                                    <td>Acme Corporation</td>
                                    <td class="table-value">$2,450</td>
                                    <td><span class="status-badge status-success">Ready</span></td>
                                </tr>
                                <tr>
                                    <td class="mono">ORD-1235</td>
                                    <td>TechStart Inc</td>
                                    <td class="table-value">$850</td>
                                    <td><span class="status-badge status-info">In progress</span></td>
                                </tr>
                                <tr>
                                    <td class="mono">ORD-1238</td>
                                    <td>Metro Systems</td>
                                    <td class="table-value">$3,100</td>
                                    <td><span class="status-badge status-warning">Attention</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;
}

const ACTIVITY_ICONS = {
    payment: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
    customer: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>',
    order: '<svg viewBox="0 0 24 24"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    ticket: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6"/><path d="m15 9-6 6"/></svg>',
    renewal: '<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>',
};

function activityRow(icon, title, meta, time) {
    return `
        <div class="activity-item">
            <div class="activity-icon">${ACTIVITY_ICONS[icon]}</div>
            <div class="activity-content">
                <div class="activity-title">${title}</div>
                <div class="activity-meta">${meta}</div>
            </div>
            <div class="activity-time">${time}</div>
        </div>
    `;
}

function productRow(name, category, amount, count, pct) {
    return `
        <div class="product-item">
            <div class="product-row">
                <div><span class="product-name">${name}</span><span class="product-category">${category}</span></div>
                <div class="product-amount">${amount}</div>
            </div>
            <div class="product-bar"><div class="product-bar-fill" style="width: ${pct}%"></div></div>
            <div class="product-row">
                <span class="product-count">${count}</span>
            </div>
        </div>
    `;
}

export function init() {
    // "View all" deep link to orders
    document.querySelector('[data-module-link="orders"]')?.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('.nav-item[data-module="orders"]')?.click();
    });
}
