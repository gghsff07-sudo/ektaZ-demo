// Projects Module
const sampleProjects = [
    { 
        id: 1, 
        name: 'Website Redesign', 
        client: 'Acme Corp', 
        status: 'In Progress', 
        statusColor: 'info',
        progress: 65, 
        team: ['JS', 'MC', 'ED'], 
        dueDate: '2027-01-15',
        budget: '$45,000',
        spent: '$29,250'
    },
    { 
        id: 2, 
        name: 'Mobile App Development', 
        client: 'TechStart', 
        status: 'In Progress', 
        statusColor: 'info',
        progress: 40, 
        team: ['SJ', 'DW'], 
        dueDate: '2027-02-20',
        budget: '$85,000',
        spent: '$34,000'
    },
    { 
        id: 3, 
        name: 'API Integration', 
        client: 'Global Solutions', 
        status: 'Completed', 
        statusColor: 'success',
        progress: 100, 
        team: ['JS', 'LA'], 
        dueDate: '2026-12-01',
        budget: '$25,000',
        spent: '$24,500'
    },
    { 
        id: 4, 
        name: 'Cloud Migration', 
        client: 'Innovation Labs', 
        status: 'Planning', 
        statusColor: 'warning',
        progress: 15, 
        team: ['MC', 'ED', 'DW'], 
        dueDate: '2027-03-30',
        budget: '$120,000',
        spent: '$18,000'
    },
];

export function render() {
    const totalBudget = sampleProjects.reduce((sum, p) => sum + parseFloat(p.budget.replace(/[$,]/g, '')), 0);
    const totalSpent = sampleProjects.reduce((sum, p) => sum + parseFloat(p.spent.replace(/[$,]/g, '')), 0);
    const avgProgress = sampleProjects.reduce((sum, p) => sum + p.progress, 0) / sampleProjects.length;
    
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Project Management</h1>
                <p class="page-description">Plan, track, and collaborate on projects across teams</p>
            </div>
            <button class="btn btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                New Project
            </button>
        </div>

        <!-- Project Stats -->
        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-icon" style="background: #EEF2FF; color: #6366F1;">
                    🚀
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Active Projects</div>
                    <div class="kpi-value">${sampleProjects.filter(p => p.status === 'In Progress').length}</div>
                    <div class="kpi-change">
                        ${sampleProjects.length} total projects
                    </div>
                </div>
            </div>

            <div class="kpi-card">
                <div class="kpi-icon" style="background: #ECFDF5; color: #10B981;">
                    📊
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Avg. Progress</div>
                    <div class="kpi-value">${avgProgress.toFixed(0)}%</div>
                    <div class="kpi-change positive">
                        On track
                    </div>
                </div>
            </div>

            <div class="kpi-card">
                <div class="kpi-icon" style="background: #FEF3C7; color: #F59E0B;">
                    💰
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Budget</div>
                    <div class="kpi-value">$${(totalBudget/1000).toFixed(0)}K</div>
                    <div class="kpi-change">
                        $${(totalSpent/1000).toFixed(0)}K spent (${((totalSpent/totalBudget)*100).toFixed(0)}%)
                    </div>
                </div>
            </div>

            <div class="kpi-card">
                <div class="kpi-icon" style="background: #DBEAFE; color: #3B82F6;">
                    👥
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Team Members</div>
                    <div class="kpi-value">24</div>
                    <div class="kpi-change">
                        Across all projects
                    </div>
                </div>
            </div>
        </div>

        <!-- Filters -->
        <div class="filters-bar">
            <div class="filter-tabs">
                <button class="filter-tab active" data-filter="all">All Projects</button>
                <button class="filter-tab" data-filter="in-progress">In Progress</button>
                <button class="filter-tab" data-filter="planning">Planning</button>
                <button class="filter-tab" data-filter="completed">Completed</button>
            </div>
            <div class="filter-actions">
                <div class="search-box">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="m21 21-4.35-4.35"/>
                    </svg>
                    <input type="text" placeholder="Search projects..." class="search-box-input" id="projectSearch">
                </div>
                <select class="select-input">
                    <option>All Clients</option>
                    <option>Acme Corp</option>
                    <option>TechStart</option>
                    <option>Global Solutions</option>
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
        <div class="project-card">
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
                    <div class="detail-label">Due Date</div>
                    <div class="detail-value">${project.dueDate}</div>
                </div>
                <div class="project-detail">
                    <div class="detail-label">Budget</div>
                    <div class="detail-value">${project.budget}</div>
                </div>
                <div class="project-detail">
                    <div class="detail-label">Spent</div>
                    <div class="detail-value">${project.spent}</div>
                </div>
                <div class="project-detail">
                    <div class="detail-label">Team</div>
                    <div class="detail-value">
                        <div class="team-avatars">
                            ${project.team.map(member => `
                                <div class="team-avatar-sm">${member}</div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>

            <div class="project-actions">
                <button class="btn btn-secondary btn-sm">View Details</button>
                <button class="icon-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="1"/>
                        <circle cx="12" cy="5" r="1"/>
                        <circle cx="12" cy="19" r="1"/>
                    </svg>
                </button>
            </div>
        </div>
    `).join('');
}

export function init() {
    console.log('Projects module initialized');
    
    // Search functionality
    const searchInput = document.getElementById('projectSearch');
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.project-card');
        
        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = text.includes(query) ? '' : 'none';
        });
    });
}
