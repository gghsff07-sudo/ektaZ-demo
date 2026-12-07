# EKTAZECT ERP System

A comprehensive, modern ERP (Enterprise Resource Planning) web application with a modular architecture, built with vanilla JavaScript and CSS.

## 📁 Project Structure

```
ektazept/
├── ektazept-erp.html          # Main HTML file (application shell)
├── README.md                   # This file
├── erp plan.md                # Complete system requirements and architecture
├── design.skill.md            # UI/UX design guidelines
│
├── css/                       # Stylesheets
│   ├── modules.css           # Dashboard and common module styles
│   ├── orders.css            # Order management styles
│   ├── table.css             # Data table styles
│   └── employees.css         # Employee management styles
│
└── js/                        # JavaScript modules
    ├── app.js                # Main application controller
    └── modules/              # Feature modules
        ├── dashboard.js      # ✅ Dashboard with KPIs and charts
        ├── orders.js         # ✅ Order management
        ├── crm.js            # ✅ Customer relationship management
        ├── employees.js      # ✅ Employee management
        ├── analytics.js      # 🚧 To be implemented
        ├── leads.js          # 🚧 To be implemented
        ├── sales.js          # 🚧 To be implemented
        ├── marketing.js      # 🚧 To be implemented
        ├── inventory.js      # 🚧 To be implemented
        ├── purchasing.js     # 🚧 To be implemented
        ├── accounting.js     # 🚧 To be implemented
        ├── invoices.js       # 🚧 To be implemented
        ├── payments.js       # 🚧 To be implemented
        ├── projects.js       # 🚧 To be implemented
        ├── tasks.js          # 🚧 To be implemented
        ├── calendar.js       # 🚧 To be implemented
        ├── attendance.js     # 🚧 To be implemented
        ├── payroll.js        # 🚧 To be implemented
        ├── leave.js          # 🚧 To be implemented
        ├── subscriptions.js  # 🚧 To be implemented
        ├── plans.js          # 🚧 To be implemented
        ├── tickets.js        # 🚧 To be implemented
        ├── knowledge.js      # 🚧 To be implemented
        ├── reports.js        # 🚧 To be implemented
        ├── organization.js   # 🚧 To be implemented
        ├── settings.js       # 🚧 To be implemented
        └── help.js           # 🚧 To be implemented
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, but recommended for ES6 modules)

### Installation

1. **Clone or download the project**
   ```bash
   cd C:\Users\Hasitha_san_\Documents\@HTML\ektazept
   ```

2. **Start a local server** (required for ES6 modules)
   
   **Option 1: Python**
   ```bash
   python -m http.server 8000
   ```
   
   **Option 2: Node.js (using npx)**
   ```bash
   npx http-server -p 8000
   ```
   
   **Option 3: PHP**
   ```bash
   php -S localhost:8000
   ```

3. **Open in browser**
   ```
   http://localhost:8000/ektazept-erp.html
   ```

## 🏗️ Architecture

### Application Shell
- **Main HTML**: Single-page application shell with sidebar navigation
- **Dynamic Module Loading**: ES6 modules loaded on-demand
- **Responsive Design**: Mobile-first, tablet, and desktop layouts

### Module Structure
Each module follows this pattern:

```javascript
// js/modules/example.js

// Export render function - returns HTML string
export function render() {
    return `
        <div class="page-header">
            <h1 class="page-title">Module Title</h1>
            <p class="page-description">Module description</p>
        </div>
        
        <!-- Module content -->
    `;
}

// Export init function - called after module is rendered
export function init() {
    console.log('Module initialized');
    
    // Add event listeners
    // Initialize interactive features
    // Set up real-time updates
}
```

### App Controller (`js/app.js`)
- Handles navigation
- Loads modules dynamically
- Manages application state
- Handles keyboard shortcuts
- Mobile menu management

## 🎨 Design System

### Color Palette
```css
--color-canvas: #F5F6F8       /* Page background */
--color-surface: #FFFFFF      /* Cards, panels */
--color-text-primary: #20242B /* Primary text */
--color-text-secondary: #737B87 /* Secondary text */
--color-border: #E7E9ED       /* Borders, dividers */
--color-primary: #6366F1      /* Primary brand color */
--color-success: #10B981      /* Success states */
--color-warning: #F59E0B      /* Warning states */
--color-error: #EF4444        /* Error states */
--color-info: #3B82F6         /* Info states */
```

### Spacing Scale
```css
--space-xs: 4px
--space-sm: 8px
--space-md: 12px
--space-lg: 16px
--space-xl: 20px
--space-2xl: 24px
--space-3xl: 32px
```

### Border Radius
```css
--radius-sm: 8px
--radius-md: 10px
--radius-lg: 14px
--radius-xl: 16px
```

## ✅ Completed Modules

### 1. Dashboard (`dashboard.js`)
- **Features**:
  - 4 KPI cards with metrics
  - Revenue chart with SVG visualization
  - Recent activity feed
  - Top products list
- **Components**: KPI cards, charts, activity items

### 2. Orders (`orders.js`)
- **Features**:
  - Order card grid
  - Status filtering (All, In Progress, Completed, Ready)
  - Search functionality
  - Order details display
- **Components**: Order cards, filters, status badges

### 3. CRM (`crm.js`)
- **Features**:
  - Customer data table
  - CRM statistics
  - Search and filter
  - Customer contact information
- **Components**: Data table, KPI cards, action buttons

### 4. Employees (`employees.js`)
- **Features**:
  - Employee card grid
  - HR statistics
  - Department filtering
  - Search functionality
- **Components**: Employee cards, avatars, detail rows

## 🚧 Creating New Modules

### Step 1: Create Module File
```javascript
// js/modules/your-module.js

export function render() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Your Module Title</h1>
                <p class="page-description">Description here</p>
            </div>
            <button class="btn btn-primary">Primary Action</button>
        </div>
        
        <!-- Your module content here -->
    `;
}

export function init() {
    console.log('Your module initialized');
    // Add your initialization code
}
```

### Step 2: Create Module Styles (Optional)
```css
/* css/your-module.css */

.your-module-container {
    /* Your styles */
}
```

### Step 3: Link Stylesheet in HTML
```html
<link rel="stylesheet" href="css/your-module.css">
```

### Step 4: Test the Module
Navigate to your module using the sidebar - it should load automatically!

## 🎯 Available Components

### Buttons
```html
<button class="btn btn-primary">Primary Button</button>
<button class="btn btn-secondary">Secondary Button</button>
<button class="btn btn-sm">Small Button</button>
<button class="icon-btn">Icon Only</button>
```

### KPI Cards
```html
<div class="kpi-card">
    <div class="kpi-icon" style="background: #EEF2FF; color: #6366F1;">
        📊
    </div>
    <div class="kpi-content">
        <div class="kpi-label">Label</div>
        <div class="kpi-value">$124,563</div>
        <div class="kpi-change positive">+12.5%</div>
    </div>
</div>
```

### Status Badges
```html
<span class="status-badge status-success">Active</span>
<span class="status-badge status-info">In Progress</span>
<span class="status-badge status-warning">Pending</span>
<span class="status-badge status-error">Error</span>
```

### Data Table
```html
<div class="table-container">
    <table class="data-table">
        <thead>
            <tr>
                <th>Column 1</th>
                <th>Column 2</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Data 1</td>
                <td>Data 2</td>
            </tr>
        </tbody>
    </table>
</div>
```

### Filter Bar
```html
<div class="filters-bar">
    <div class="filter-tabs">
        <button class="filter-tab active">All</button>
        <button class="filter-tab">Active</button>
    </div>
    <div class="filter-actions">
        <div class="search-box">
            <input type="text" class="search-box-input" placeholder="Search...">
        </div>
    </div>
</div>
```

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile Behavior
- Sidebar collapses to hamburger menu
- Cards stack vertically
- Tables scroll horizontally
- Touch-optimized interactions

## ⌨️ Keyboard Shortcuts

- `Ctrl+K` / `Cmd+K`: Focus global search

## 🔧 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📋 Module Development Checklist

When creating a new module:

- [ ] Create module JS file in `js/modules/`
- [ ] Implement `render()` function
- [ ] Implement `init()` function
- [ ] Create module-specific CSS if needed
- [ ] Link CSS in main HTML file
- [ ] Add sample data for demonstration
- [ ] Implement search functionality (if applicable)
- [ ] Add filters and sorting (if applicable)
- [ ] Implement CRUD operations placeholders
- [ ] Add loading states
- [ ] Add empty states
- [ ] Add error handling
- [ ] Test on mobile, tablet, and desktop
- [ ] Test keyboard navigation
- [ ] Update this README

## 🎨 Design Guidelines

Refer to `design.skill.md` for comprehensive UI/UX guidelines including:
- Professional and calm design principles
- Structured layouts
- Consistent spacing and typography
- Accessible design patterns
- Component usage guidelines

## 📖 System Documentation

Refer to `erp plan.md` for complete system documentation including:
- Executive summary
- System architecture
- All module specifications
- Implementation roadmap
- Technical requirements
- Security considerations

## 🤝 Contributing

### Adding New Features

1. Create feature branch (if using Git)
2. Create module file following the pattern
3. Add styles if needed
4. Test thoroughly
5. Update documentation
6. Commit changes

### Code Style

- Use ES6+ features
- Follow consistent naming conventions
- Add comments for complex logic
- Keep functions small and focused
- Use semantic HTML
- Follow BEM naming for CSS classes

## 📝 TODO List

### High Priority
- [ ] Implement Calendar module with scheduling
- [ ] Implement Projects & Tasks modules
- [ ] Implement Invoicing & Payments
- [ ] Add authentication system
- [ ] Implement real API integration

### Medium Priority
- [ ] Add data export functionality
- [ ] Implement bulk actions
- [ ] Add advanced filtering
- [ ] Create report builder
- [ ] Add notification system

### Low Priority
- [ ] Dark mode support
- [ ] Customizable themes
- [ ] Drag-and-drop features
- [ ] Advanced charts library
- [ ] Print layouts

## 🐛 Known Issues

- Module lazy loading requires a local server (ES6 modules limitation)
- Some SVG charts are static (future: integrate chart library)
- Mobile menu needs refinement for very small screens

## 📄 License

Internal project - All rights reserved by EKTAZECT

## 👤 Author

**EKTAZECT Development Team**

---

**Version**: 1.0.0  
**Last Updated**: December 2026  
**Status**: Active Development

## 🆘 Support

For issues, questions, or feature requests:
- Review the documentation in `erp plan.md` and `design.skill.md`
- Check this README for common patterns
- Examine existing modules for examples
- Contact the development team

---

**Happy Coding! 🚀**
