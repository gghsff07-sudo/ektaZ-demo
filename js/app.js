// EKTAZECT ERP - Main Application Controller
class ERPApp {
    constructor() {
        this.currentModule = 'dashboard';
        this.modules = {};
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupKeyboardShortcuts();
        this.setupMobileMenu();
        this.loadModule('dashboard');
    }

    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const module = item.dataset.module;
                
                if (module) {
                    this.loadModule(module);
                    this.setActiveNav(item);
                    
                    // Close mobile menu
                    if (window.innerWidth <= 768) {
                        document.getElementById('sidebar').classList.remove('mobile-open');
                    }
                    
                    // Smooth scroll to top
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            });
        });
    }

    setActiveNav(activeItem) {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        activeItem.classList.add('active');
    }

    async loadModule(moduleName) {
        const contentArea = document.querySelector('.content-area');
        
        // Show loading state
        contentArea.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; min-height: 400px;">
                <div style="text-align: center; color: var(--color-text-secondary);">
                    <div style="font-size: 24px; margin-bottom: 12px;">⏳</div>
                    <div>Loading ${moduleName}...</div>
                </div>
            </div>
        `;

        try {
            // Dynamically import the module
            const module = await import(`./modules/${moduleName}.js`);
            
            // Store module instance
            this.modules[moduleName] = module;
            this.currentModule = moduleName;
            
            // Render the module
            if (module.render) {
                contentArea.innerHTML = module.render();
                
                // Initialize module if it has init function
                if (module.init) {
                    module.init();
                }
            }
        } catch (error) {
            console.error(`Error loading module ${moduleName}:`, error);
            this.showUnderConstruction(moduleName);
        }
    }

    showUnderConstruction(moduleName) {
        const contentArea = document.querySelector('.content-area');
        const moduleInfo = this.getModuleInfo(moduleName);
        
        contentArea.innerHTML = `
            <div class="page-header">
                <h1 class="page-title">${moduleInfo.title}</h1>
                <p class="page-description">${moduleInfo.description}</p>
            </div>
            <div class="construction-container">
                <div class="construction-card">
                    <div class="construction-icon">🚧</div>
                    <h2 class="construction-title">Module Under Construction</h2>
                    <p class="construction-message">
                        This module is currently being developed. We're building an intelligent, 
                        comprehensive ERP system with AI-powered insights, automation, and seamless integration.
                    </p>
                    <div class="status-badge">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"/>
                            <polyline points="12 6 12 12 16 14"/>
                        </svg>
                        Coming Soon
                    </div>
                </div>
            </div>
        `;
    }

    getModuleInfo(moduleName) {
        const moduleData = {
            dashboard: { title: 'Dashboard', description: 'Real-time business analytics and key performance indicators' },
            analytics: { title: 'Analytics', description: 'Advanced analytics and predictive insights' },
            crm: { title: 'Customer Relationship Management', description: 'Manage customers, leads, and sales pipeline with AI-powered automation' },
            leads: { title: 'Lead Management', description: 'Smart lead scoring, qualification, and automated follow-ups' },
            sales: { title: 'Sales Management', description: 'Sales pipeline, opportunities, and revenue tracking' },
            marketing: { title: 'Marketing', description: 'Campaign management, email automation, and marketing analytics' },
            orders: { title: 'Order Management', description: 'Process and track customer orders and fulfillment' },
            inventory: { title: 'Inventory Management', description: 'Stock tracking, warehouse management, and inventory optimization' },
            purchasing: { title: 'Purchasing & Procurement', description: 'Supplier management, purchase orders, and procurement workflow' },
            accounting: { title: 'Accounting', description: 'General ledger, accounts payable/receivable, and financial reporting' },
            invoices: { title: 'Invoicing', description: 'Create, send, and track invoices with automated billing' },
            payments: { title: 'Payment Processing', description: 'Multi-gateway payment processing and reconciliation' },
            projects: { title: 'Project Management', description: 'Project planning, tracking, and team collaboration' },
            tasks: { title: 'Task Management', description: 'Task assignment, tracking, and workflow automation' },
            calendar: { title: 'Calendar & Scheduling', description: 'Event scheduling, meeting management, and calendar integration' },
            employees: { title: 'Employee Management', description: 'Employee profiles, onboarding, and HR records' },
            attendance: { title: 'Attendance Tracking', description: 'Time tracking, shift scheduling, and attendance analytics' },
            payroll: { title: 'Payroll Management', description: 'Automated payroll processing, tax calculations, and compliance' },
            leave: { title: 'Leave Management', description: 'Leave requests, approvals, and balance tracking' },
            subscriptions: { title: 'Subscription Management', description: 'Manage customer subscriptions and recurring billing' },
            plans: { title: 'Subscription Plans', description: 'Configure pricing tiers and subscription plans' },
            tickets: { title: 'Support Tickets', description: 'Multi-channel customer support and ticket management' },
            knowledge: { title: 'Knowledge Base', description: 'Self-service portal and documentation management' },
            reports: { title: 'Reports & Analytics', description: 'Custom reports, dashboards, and business intelligence' },
            organization: { title: 'Organization Management', description: 'Multi-tenant organization structure and department management' },
            settings: { title: 'System Settings', description: 'Configuration, permissions, and system preferences' },
            help: { title: 'Help & Support', description: 'Documentation, tutorials, and support resources' }
        };
        
        return moduleData[moduleName] || { title: moduleName, description: '' };
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl+K for search
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                document.querySelector('.search-input')?.focus();
            }
        });
    }

    setupMobileMenu() {
        const sidebar = document.getElementById('sidebar');
        const sidebarToggle = document.getElementById('sidebarToggle');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');

        sidebarToggle?.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
        });

        mobileMenuBtn?.addEventListener('click', () => {
            sidebar.classList.toggle('mobile-open');
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                if (!sidebar.contains(e.target) && !mobileMenuBtn?.contains(e.target)) {
                    sidebar.classList.remove('mobile-open');
                }
            }
        });

        // Responsive handling
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                if (window.innerWidth > 768) {
                    sidebar.classList.remove('mobile-open');
                }
            }, 250);
        });
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.erpApp = new ERPApp();
});
