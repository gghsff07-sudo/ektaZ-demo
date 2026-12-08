// Ektazept ERP — main application controller
import CommandPalette from './components/command-palette.js';
import Notifications from './components/notifications.js';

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
        CommandPalette.mount();
        Notifications.mount();
        document.getElementById('navSearchBtn')?.addEventListener('click', () => CommandPalette.open());
        // Long sidebar (27 modules) can restore a stale scroll offset — start at top
        document.querySelector('.sidebar-nav')?.scrollTo(0, 0);
        this.loadModule('dashboard');
    }

    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const module = item.dataset.module;

                if (module) {
                    // Jump to top instantly BEFORE loading so the skeleton
                    // renders at the top of the page (no scroll jump after)
                    window.scrollTo({ top: 0, behavior: 'instant' });

                    this.loadModule(module);
                    this.setActiveNav(item);

                    // Close mobile menu
                    if (window.innerWidth <= 768) {
                        document.getElementById('sidebar').classList.remove('mobile-open');
                    }
                }
            });

            // Phase 3 optimization: preload a module on hover/focus so the
            // switch feels instant. The import is cached by the browser.
            const module = item.dataset.module;
            if (module) {
                item.addEventListener('mouseenter', () => this.preloadModule(module), { once: true });
                item.addEventListener('focus', () => this.preloadModule(module), { once: true });
            }
        });
    }

    /** Warm the module cache without rendering (hover/focus preloading). */
    preloadModule(moduleName) {
        if (this.modules[moduleName]) return;
        import(`./modules/${moduleName}.js`)
            .then(m => { this.modules[moduleName] = m; })
            .catch(() => { /* surfaced on real load */ });
    }

    setActiveNav(activeItem) {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        activeItem.classList.add('active');
        // Keep the active item fully visible inside the scrollable nav
        activeItem.scrollIntoView({ block: 'nearest' });
    }

    async loadModule(moduleName) {
        const contentArea = document.querySelector('.content-area');
        if (!contentArea) return;

        // 1. Lock the current height so the page never collapses mid-switch
        const currentHeight = contentArea.offsetHeight;
        contentArea.style.minHeight = `${Math.max(currentHeight, 500)}px`;

        // 2. Show a skeleton that matches the incoming module's shape
        contentArea.classList.add('module-loading');
        contentArea.innerHTML = this.renderSkeletonForModule(moduleName);

        try {
            const module = await import(`./modules/${moduleName}.js`);

            this.modules[moduleName] = module;
            this.currentModule = moduleName;
            Notifications.refresh();

            if (module.render) {
                // 3. Render the real content, then let the DOM settle before
                //    measuring/animating so the layout is stable
                contentArea.innerHTML = module.render();
                await new Promise(resolve => setTimeout(resolve, 50));

                if (module.init) {
                    module.init();
                }

                // 4. Unlock the height after the entrance animation runs
                const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                requestAnimationFrame(() => {
                    contentArea.classList.remove('module-loading');
                    setTimeout(() => {
                        // Only clear if another module load hasn't re-locked it
                        if (!contentArea.classList.contains('module-loading')) {
                            contentArea.style.minHeight = '';
                        }
                    }, 250);
                });

                // 5. Short entrance: fade and rise, once
                if (!reducedMotion) {
                    contentArea.animate(
                        [
                            { opacity: 0, transform: 'translateY(6px)' },
                            { opacity: 1, transform: 'translateY(0)' },
                        ],
                        { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
                    );
                }
            }
        } catch (error) {
            console.error(`Error loading module ${moduleName}:`, error);
            contentArea.classList.remove('module-loading');
            contentArea.style.minHeight = '';
            this.showUnderConstruction(moduleName);
        }
    }

    /* ---------- Skeletons (shape-matched placeholders while a module loads) ---------- */

    renderSkeletonForModule(moduleName) {
        switch (moduleName) {
            case 'dashboard':
            case 'analytics':
                return this.renderKpiSkeleton();
            case 'orders':
            case 'employees':
            case 'inventory':
            case 'invoices':
            case 'attendance':
            case 'payroll':
            case 'purchasing':
            case 'accounting':
            case 'payments':
            case 'tickets':
            case 'knowledge':
            case 'subscriptions':
            case 'crm':
                return this.renderTableSkeleton();
            case 'projects':
            case 'tasks':
            case 'leads':
            case 'sales':
            case 'marketing':
            case 'plans':
                return this.renderCardSkeleton();
            default:
                return this.renderGenericSkeleton();
        }
    }

    renderKpiSkeleton() {
        return `
            <div class="skeleton-dashboard">
                <div class="skeleton-kpi-row">
                    ${'<div class="skeleton-kpi-card"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div>'.repeat(4)}
                </div>
                <div class="module-loader">
                    <div class="loader-spinner"></div>
                    <p>Loading…</p>
                </div>
            </div>
        `;
    }

    renderTableSkeleton() {
        return `
            <div class="skeleton-table">
                ${'<div class="skeleton-table-row"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div>'.repeat(8)}
            </div>
            <div class="module-loader">
                <div class="loader-spinner"></div>
                <p>Loading…</p>
            </div>
        `;
    }

    renderCardSkeleton() {
        return `
            <div class="skeleton-cards">
                ${'<div class="skeleton-card"><div class="skeleton" style="height:16px;width:60%;margin-bottom:14px;"></div><div class="skeleton" style="height:12px;width:90%;margin-bottom:8px;"></div><div class="skeleton" style="height:12px;width:40%;"></div></div>'.repeat(4)}
            </div>
            <div class="module-loader">
                <div class="loader-spinner"></div>
                <p>Loading…</p>
            </div>
        `;
    }

    renderGenericSkeleton() {
        return `
            <div class="skeleton" style="height:32px;width:220px;margin-bottom:20px;"></div>
            <div class="skeleton" style="height:280px;width:100%;"></div>
            <div class="module-loader">
                <div class="loader-spinner"></div>
                <p>Loading…</p>
            </div>
        `;
    }

    /** Navigate to another module (usable from inside any module). */
    navigate(moduleName) {
        const navItem = document.querySelector(`.nav-item[data-module="${moduleName}"]`);
        if (navItem) {
            navItem.click();
        } else {
            this.loadModule(moduleName);
        }
    }

    /** Re-render the currently active module (after data changes). */
    reload() {
        this.loadModule(this.currentModule);
    }

    showUnderConstruction(moduleName) {
        const contentArea = document.querySelector('.content-area');
        const moduleInfo = this.getModuleInfo(moduleName);

        contentArea.innerHTML = `
            <div class="page-header">
                <div>
                    <h1 class="page-title">${moduleInfo.title}</h1>
                    <p class="page-description">${moduleInfo.description}</p>
                </div>
            </div>
            <div style="display:flex;align-items:center;justify-content:center;min-height:400px;">
                <div style="background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-l);padding:48px;max-width:440px;text-align:center;">
                    <div style="width:48px;height:48px;margin:0 auto 20px;border-radius:var(--radius-m);background:var(--raised);display:flex;align-items:center;justify-content:center;color:var(--ink-2);">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 8v4"/><path d="M12 16h.01"/>
                            <path d="M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.7 3.86a2 2 0 0 0-3.4 0z"/>
                        </svg>
                    </div>
                    <h2 style="font-size:18px;font-weight:600;margin-bottom:8px;">In development</h2>
                    <p style="color:var(--ink-2);font-size:14px;line-height:1.6;">
                        ${moduleInfo.title} is being built. It will appear here with the rest of the workspace.
                    </p>
                    <span class="status-badge status-neutral" style="margin-top:20px;">Coming soon</span>
                </div>
            </div>
        `;
    }

    getModuleInfo(moduleName) {
        const moduleData = {
            dashboard: { title: 'Dashboard', description: 'Real-time business analytics and key performance indicators' },
            analytics: { title: 'Analytics', description: 'Advanced analytics and predictive insights' },
            crm: { title: 'CRM', description: 'Manage customers, leads, and the sales pipeline' },
            leads: { title: 'Leads', description: 'Lead scoring, qualification, and follow-ups' },
            sales: { title: 'Sales', description: 'Sales pipeline, opportunities, and revenue tracking' },
            marketing: { title: 'Marketing', description: 'Campaign management and marketing analytics' },
            orders: { title: 'Orders', description: 'Process and track customer orders and fulfillment' },
            inventory: { title: 'Inventory', description: 'Stock tracking, warehouse management, and inventory optimization' },
            purchasing: { title: 'Purchasing', description: 'Supplier management, purchase orders, and procurement workflow' },
            accounting: { title: 'Accounting', description: 'General ledger, accounts payable/receivable, and financial reporting' },
            invoices: { title: 'Invoices', description: 'Create, send, and track invoices' },
            payments: { title: 'Payments', description: 'Multi-gateway payment processing and reconciliation' },
            projects: { title: 'Projects', description: 'Project planning, tracking, and team collaboration' },
            tasks: { title: 'Tasks', description: 'Task assignment, tracking, and workflow automation' },
            calendar: { title: 'Calendar', description: 'Event scheduling, meeting management, and calendar integration' },
            employees: { title: 'Employees', description: 'Employee profiles, onboarding, and HR records' },
            attendance: { title: 'Attendance', description: 'Time tracking, shift scheduling, and attendance analytics' },
            payroll: { title: 'Payroll', description: 'Payroll processing, tax calculations, and compliance' },
            leave: { title: 'Leave', description: 'Leave requests, approvals, and balance tracking' },
            subscriptions: { title: 'Subscriptions', description: 'Customer subscriptions and recurring billing' },
            plans: { title: 'Plans', description: 'Pricing tiers and subscription plans' },
            tickets: { title: 'Tickets', description: 'Multi-channel customer support and ticket management' },
            knowledge: { title: 'Knowledge base', description: 'Self-service portal and documentation management' },
            reports: { title: 'Reports', description: 'Custom reports, dashboards, and business intelligence' },
            organization: { title: 'Organization', description: 'Multi-tenant organization structure and department management' },
            settings: { title: 'Settings', description: 'Configuration, permissions, and system preferences' },
            help: { title: 'Help & support', description: 'Documentation, tutorials, and support resources' },
        };

        return moduleData[moduleName] || { title: moduleName, description: '' };
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl+K / Cmd+K toggles the command palette
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                CommandPalette.toggle();
            }
            // "/" opens the palette too (when not typing in a field)
            if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
                e.preventDefault();
                CommandPalette.open();
            }
        });
    }

    setupMobileMenu() {
        const sidebar = document.getElementById('sidebar');
        const sidebarToggle = document.getElementById('sidebarToggle');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');

        sidebarToggle?.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            document.body.classList.toggle('sidebar-collapsed', sidebar.classList.contains('collapsed'));
        });

        mobileMenuBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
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
