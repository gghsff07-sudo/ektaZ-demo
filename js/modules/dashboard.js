// Dashboard Module
export function render() {
    return `
        <div class="page-header">
            <h1 class="page-title">Dashboard</h1>
            <p class="page-description">Real-time business analytics and key performance indicators</p>
        </div>

        <!-- KPI Cards -->
        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-icon" style="background: #EEF2FF; color: #6366F1;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="1" x2="12" y2="23"/>
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                    </svg>
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Total Revenue</div>
                    <div class="kpi-value">$124,563</div>
                    <div class="kpi-change positive">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                            <polyline points="17 6 23 6 23 12"/>
                        </svg>
                        +12.5% from last month
                    </div>
                </div>
            </div>

            <div class="kpi-card">
                <div class="kpi-icon" style="background: #ECFDF5; color: #10B981;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                        <circle cx="9" cy="7" r="4"/>
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Active Customers</div>
                    <div class="kpi-value">2,543</div>
                    <div class="kpi-change positive">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                            <polyline points="17 6 23 6 23 12"/>
                        </svg>
                        +8.2% from last month
                    </div>
                </div>
            </div>

            <div class="kpi-card">
                <div class="kpi-icon" style="background: #FEF3C7; color: #F59E0B;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                        <line x1="1" y1="10" x2="23" y2="10"/>
                    </svg>
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Active Subscriptions</div>
                    <div class="kpi-value">1,234</div>
                    <div class="kpi-change positive">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                            <polyline points="17 6 23 6 23 12"/>
                        </svg>
                        +5.7% from last month
                    </div>
                </div>
            </div>

            <div class="kpi-card">
                <div class="kpi-icon" style="background: #DBEAFE; color: #3B82F6;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                    </svg>
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Conversion Rate</div>
                    <div class="kpi-value">24.8%</div>
                    <div class="kpi-change negative">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
                            <polyline points="17 18 23 18 23 12"/>
                        </svg>
                        -2.1% from last month
                    </div>
                </div>
            </div>
        </div>

        <!-- Charts Section -->
        <div class="dashboard-grid">
            <!-- Revenue Chart -->
            <div class="dashboard-card full-width">
                <div class="card-header">
                    <div class="card-title-section">
                        <h3 class="card-title">Revenue Overview</h3>
                        <p class="card-subtitle">Monthly revenue trend for 2026</p>
                    </div>
                    <div class="card-actions">
                        <select class="select-input">
                            <option>Last 12 months</option>
                            <option>Last 6 months</option>
                            <option>Last 3 months</option>
                        </select>
                    </div>
                </div>
                <div class="card-content">
                    <div class="chart-placeholder">
                        <svg width="100%" height="300" viewBox="0 0 800 300">
                            <defs>
                                <linearGradient id="revenueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" style="stop-color:#6366F1;stop-opacity:0.3" />
                                    <stop offset="100%" style="stop-color:#6366F1;stop-opacity:0" />
                                </linearGradient>
                            </defs>
                            <!-- Grid lines -->
                            <line x1="50" y1="250" x2="750" y2="250" stroke="#E7E9ED" stroke-width="1"/>
                            <line x1="50" y1="190" x2="750" y2="190" stroke="#E7E9ED" stroke-width="1"/>
                            <line x1="50" y1="130" x2="750" y2="130" stroke="#E7E9ED" stroke-width="1"/>
                            <line x1="50" y1="70" x2="750" y2="70" stroke="#E7E9ED" stroke-width="1"/>
                            <line x1="50" y1="10" x2="750" y2="10" stroke="#E7E9ED" stroke-width="1"/>
                            
                            <!-- Revenue line -->
                            <path d="M 50 200 L 110 180 L 170 160 L 230 140 L 290 150 L 350 120 L 410 100 L 470 90 L 530 85 L 590 70 L 650 60 L 710 50" 
                                  fill="url(#revenueGradient)" stroke="#6366F1" stroke-width="3"/>
                            <path d="M 50 200 L 110 180 L 170 160 L 230 140 L 290 150 L 350 120 L 410 100 L 470 90 L 530 85 L 590 70 L 650 60 L 710 50 L 710 250 L 50 250 Z" 
                                  fill="url(#revenueGradient)" stroke="none"/>
                            
                            <!-- Month labels -->
                            <text x="50" y="275" fill="#737B87" font-size="12" text-anchor="middle">Jan</text>
                            <text x="110" y="275" fill="#737B87" font-size="12" text-anchor="middle">Feb</text>
                            <text x="170" y="275" fill="#737B87" font-size="12" text-anchor="middle">Mar</text>
                            <text x="230" y="275" fill="#737B87" font-size="12" text-anchor="middle">Apr</text>
                            <text x="290" y="275" fill="#737B87" font-size="12" text-anchor="middle">May</text>
                            <text x="350" y="275" fill="#737B87" font-size="12" text-anchor="middle">Jun</text>
                            <text x="410" y="275" fill="#737B87" font-size="12" text-anchor="middle">Jul</text>
                            <text x="470" y="275" fill="#737B87" font-size="12" text-anchor="middle">Aug</text>
                            <text x="530" y="275" fill="#737B87" font-size="12" text-anchor="middle">Sep</text>
                            <text x="590" y="275" fill="#737B87" font-size="12" text-anchor="middle">Oct</text>
                            <text x="650" y="275" fill="#737B87" font-size="12" text-anchor="middle">Nov</text>
                            <text x="710" y="275" fill="#737B87" font-size="12" text-anchor="middle">Dec</text>
                        </svg>
                    </div>
                </div>
            </div>

            <!-- Recent Activity -->
            <div class="dashboard-card">
                <div class="card-header">
                    <h3 class="card-title">Recent Activity</h3>
                </div>
                <div class="card-content">
                    <div class="activity-list">
                        <div class="activity-item">
                            <div class="activity-icon" style="background: #EEF2FF; color: #6366F1;">💰</div>
                            <div class="activity-content">
                                <div class="activity-title">New payment received</div>
                                <div class="activity-meta">Invoice #INV-1234 • $2,450.00</div>
                            </div>
                            <div class="activity-time">2m ago</div>
                        </div>
                        <div class="activity-item">
                            <div class="activity-icon" style="background: #ECFDF5; color: #10B981;">👤</div>
                            <div class="activity-content">
                                <div class="activity-title">New customer registered</div>
                                <div class="activity-meta">Acme Corporation</div>
                            </div>
                            <div class="activity-time">15m ago</div>
                        </div>
                        <div class="activity-item">
                            <div class="activity-icon" style="background: #FEF3C7; color: #F59E0B;">📦</div>
                            <div class="activity-content">
                                <div class="activity-title">Order shipped</div>
                                <div class="activity-meta">Order #ORD-5678</div>
                            </div>
                            <div class="activity-time">1h ago</div>
                        </div>
                        <div class="activity-item">
                            <div class="activity-icon" style="background: #DBEAFE; color: #3B82F6;">🎫</div>
                            <div class="activity-content">
                                <div class="activity-title">Support ticket resolved</div>
                                <div class="activity-meta">Ticket #TKT-9012</div>
                            </div>
                            <div class="activity-time">2h ago</div>
                        </div>
                        <div class="activity-item">
                            <div class="activity-icon" style="background: #F3E8FF; color: #A855F7;">🔄</div>
                            <div class="activity-content">
                                <div class="activity-title">Subscription renewed</div>
                                <div class="activity-meta">Pro Plan • $99/month</div>
                            </div>
                            <div class="activity-time">3h ago</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Top Products -->
            <div class="dashboard-card">
                <div class="card-header">
                    <h3 class="card-title">Top Products</h3>
                </div>
                <div class="card-content">
                    <div class="product-list">
                        <div class="product-item">
                            <div class="product-info">
                                <div class="product-name">Enterprise Plan</div>
                                <div class="product-category">SaaS Subscription</div>
                            </div>
                            <div class="product-sales">
                                <div class="product-amount">$45,320</div>
                                <div class="product-count">234 sales</div>
                            </div>
                        </div>
                        <div class="product-item">
                            <div class="product-info">
                                <div class="product-name">Professional Services</div>
                                <div class="product-category">Consulting</div>
                            </div>
                            <div class="product-sales">
                                <div class="product-amount">$32,100</div>
                                <div class="product-count">87 projects</div>
                            </div>
                        </div>
                        <div class="product-item">
                            <div class="product-info">
                                <div class="product-name">Premium Support</div>
                                <div class="product-category">Support Package</div>
                            </div>
                            <div class="product-sales">
                                <div class="product-amount">$28,450</div>
                                <div class="product-count">156 subscriptions</div>
                            </div>
                        </div>
                        <div class="product-item">
                            <div class="product-info">
                                <div class="product-name">API Access</div>
                                <div class="product-category">Add-on</div>
                            </div>
                            <div class="product-sales">
                                <div class="product-amount">$18,920</div>
                                <div class="product-count">421 licenses</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

export function init() {
    console.log('Dashboard module initialized');
    
    // Add any interactive functionality here
    // For example: chart interactions, real-time updates, etc.
}
