// Projects Module
const sampleProjects = [
    {
        id: 1,
        name: 'Website redesign',
        client: 'Acme Corp',
        status: 'In progress',
        statusColor: 'info',
        progress: 65,
        team: ['JS', 'MC', 'ED'],
        dueDate: 'Jan 15, 2027',
        budget: '$45,000',
        spent: '$29,250',
    },
    {
        id: 2,
        name: 'Mobile app',
        client: 'TechStart',
        status: 'In progress',
        statusColor: 'info',
        progress: 40,
        team: ['SJ', 'DW'],
        dueDate: 'Feb 20, 2027',
        budget: '$85,000',
        spent: '$34,000',
    },
    {
        id: 3,
        name: 'API integration',
        client: 'Global Solutions',
        status: 'Completed',
        statusColor: 'success',
        progress: 100,
        team: ['JS', 'LA'],
        dueDate: 'Dec 1, 2026',
        budget: '$25,000',
        spent: '$24,500',
    },
    {
        id: 4,
        name: 'Cloud migration',
        client: 'Innovation Labs',
        status: 'Planning',
        statusColor: 'warning',
        progress: 15,
        team: ['MC', 'ED', 'DW'],
        dueDate: 'Mar 30, 2027',
        budget: '$120,000',
        spent: '$18,000',
    },
];

export function render() {
    const totalBudget = sampleProjects.reduce((sum, p) => sum + parseFloat(p.budget.replace(/[$,]/g, '')), 0);
    const totalSpent = sampleProjects.reduce((sum, p) => sum + parseFloat(p.spent.replace(/[$,]/g, '')), 0);
    const avgProgress = sampleProjects.reduce((sum, p) => sum + p.progress, 0) / sampleProjects.length;
    const active = sampleProjects.filter(p => p.status === 'In progress').length;

    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Projects</h1>
                <p class="page-description">Plan, track, and collaborate across teams</p>
            </div>
            <button class="btn btn-primary">
                <svg viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
                New project
            </button>
        </div>

        <!-- Project stats -->
        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-label">Active projects</div>
                <div class="kpi-value">${active}</div>
                <div class="kpi-change">${sampleProjects.length} total</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Average progress</div>
                <div class="kpi-value">${avgProgress.toFixed(0)}%</div>
                <div class="kpi-change">on track</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Budget</div>
                <div class="kpi-value">$${(totalBudget / 1000).toFixed(0)}K</div>
                <div class="kpi-change">$${(totalSpent / 1000).toFixed(0)}K spent · ${((totalSpent / totalBudget) * 100).toFixed(0)}%</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Team members</div>
                <div class="kpi-value">24</div>
                <div class="kpi-change">across all projects</div>
            </div>
        </div>

        <!-- Filters -->
        <div class="filters-bar">
            <div class="filter-tabs">
                <button class="filter-tab active" data-filter="all">All projects</button>
                <button class="filter-tab" data-filter="in progress">In progress</button>
                <button class="filter-tab" data-filter="planning">Planning</button>
                <button class="filter-tab" data-filter="completed">Completed</button>
            </div>
            <div class="filter-actions">
                <div class="search-box">
                    <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
                    <input type="text" placeholder="Search projects" class="search-box-input" id="projectSearch">
                </div>
                <select class="select-input" aria-label="Client">
                    <option>All clients</option>
                    <option>Acme Corp</option>
                    <option>TechStart</option>
                    <option>Global Solutions</option>
                    <option>Innovation Labs</option>
                </select>
            </div>
        </div>

        <!-- Projects Grid -->
        <div class="projects-grid">
            ${renderProjects(sampleProjects)}
        </div>
    `;
}

function renderProjects(projects) {
    return projects.map(project => `
        <div class="project-card" data-status="${project.status.toLowerCase()}">
            <div class="project-header">
                <div>
                    <h3 class="project-name">${project.name}</h3>
                    <p class="project-client">${project.client}</p>
                </div>
                <span class="status-badge status-${project.statusColor}">${project.status}</span>
            </div>

            <div class="project-progress-section">
                <div class="project-progress-header">
                    <span class="progress-label">Progress</span>
                    <span class="progress-value">${project.progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${project.progress}%"></div>
                </div>
            </div>

            <div class="project-details-grid">
                <div class="project-detail">
                    <div class="detail-label">Due</div>
                    <div class="detail-value mono">${project.dueDate}</div>
                </div>
                <div class="project-detail">
                    <div class="detail-label">Budget</div>
                    <div class="detail-value mono">${project.budget}</div>
                </div>
                <div class="project-detail">
                    <div class="detail-label">Spent</div>
                    <div class="detail-value mono">${project.spent}</div>
                </div>
                <div class="project-detail">
                    <div class="detail-label">Team</div>
                    <div class="detail-value">
                        <div class="team-avatars">
                            ${project.team.map(member => `<div class="team-avatar-sm" title="${member}">${member}</div>`).join('')}
                        </div>
                    </div>
                </div>
            </div>

            <div class="project-actions">
                <button class="btn btn-secondary btn-sm">View details</button>
                <button class="icon-btn" title="More options">
                    <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                </button>
            </div>
        </div>
    `).join('');
}

export function init() {
    // Status filter
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const filter = tab.dataset.filter;
            document.querySelectorAll('.project-card').forEach(card => {
                card.style.display = (filter === 'all' || card.dataset.status === filter) ? '' : 'none';
            });
        });
    });

    // Search
    const searchInput = document.getElementById('projectSearch');
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        document.querySelectorAll('.project-card').forEach(card => {
            card.style.display = card.textContent.toLowerCase().includes(query) ? '' : 'none';
        });
    });
}
