# EKTAZECT ERP - Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Step 1: Start a Local Server

The application uses ES6 modules which require a web server. Choose one method:

#### Method A: Python (Recommended)
```bash
cd C:\Users\Hasitha_san_\Documents\@HTML\ektazept
python -m http.server 8000
```

#### Method B: Node.js
```bash
cd C:\Users\Hasitha_san_\Documents\@HTML\ektazept
npx http-server -p 8000
```

#### Method C: PHP
```bash
cd C:\Users\Hasitha_san_\Documents\@HTML\ektazept
php -S localhost:8000
```

### Step 2: Open in Browser
```
http://localhost:8000/ektazept-erp.html
```

### Step 3: Explore
- Click on any module in the sidebar
- Try the search bar (Ctrl+K)
- Test on mobile by resizing your browser
- Explore the 4 completed modules:
  - 📊 Dashboard
  - 📦 Orders
  - 👥 CRM
  - 👤 Employees

---

## 🔨 Create Your First Module

### 1. Create the Module File

Create `js/modules/inventory.js`:

```javascript
export function render() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Inventory Management</h1>
                <p class="page-description">Track stock, manage warehouses, and optimize inventory</p>
            </div>
            <button class="btn btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Add Product
            </button>
        </div>

        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-icon" style="background: #EEF2FF; color: #6366F1;">
                    📦
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Total Products</div>
                    <div class="kpi-value">1,234</div>
                </div>
            </div>
        </div>
    `;
}

export function init() {
    console.log('Inventory module loaded!');
}
```

### 2. Test It

1. Save the file
2. Click "Inventory" in the sidebar
3. Your module loads automatically!

---

## 📁 File Structure Quick Reference

```
ektazept/
├── ektazept-erp.html          # Main app file
├── js/
│   ├── app.js                 # App controller (don't edit)
│   └── modules/
│       ├── dashboard.js       # ✅ Example module
│       └── your-module.js     # Create new modules here
└── css/
    ├── modules.css            # Common styles
    └── your-styles.css        # Optional: custom styles
```

---

## 🎨 Common Components

### Button
```html
<button class="btn btn-primary">Click Me</button>
```

### KPI Card
```html
<div class="kpi-card">
    <div class="kpi-icon" style="background: #EEF2FF; color: #6366F1;">📊</div>
    <div class="kpi-content">
        <div class="kpi-label">Revenue</div>
        <div class="kpi-value">$124,563</div>
    </div>
</div>
```

### Status Badge
```html
<span class="status-badge status-success">Active</span>
```

### Search Box
```html
<div class="search-box">
    <input type="text" class="search-box-input" placeholder="Search...">
</div>
```

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+K` | Focus search |
| `Esc` | Close mobile menu |

---

## 📱 Testing Responsive Design

1. Open DevTools (F12)
2. Click device toolbar icon
3. Test on:
   - iPhone (375px)
   - iPad (768px)
   - Desktop (1920px)

---

## 🐛 Troubleshooting

### "Module not found" error
- **Cause**: Not using a web server
- **Fix**: Start a local server (see Step 1)

### Sidebar doesn't work on mobile
- **Cause**: JavaScript error
- **Fix**: Check browser console (F12)

### Styles not loading
- **Cause**: CSS file path incorrect
- **Fix**: Check `<link>` tags in HTML

### Module shows "Under Construction"
- **Cause**: Module file doesn't exist yet
- **Fix**: Create the module file in `js/modules/`

---

## 🎯 Next Steps

1. ✅ Get the app running
2. 📖 Read the full README.md
3. 🎨 Review design.skill.md for UI guidelines
4. 📋 Check erp plan.md for feature specs
5. 🔨 Build your first module
6. 🚀 Start building the full ERP!

---

## 💡 Pro Tips

- Use existing modules as templates
- Copy component HTML from working modules
- Keep modules simple and focused
- Test on mobile early and often
- Use browser DevTools to debug

---

## 📞 Need Help?

- Check the full README.md
- Look at existing module code
- Review the design guidelines
- Test in different browsers

---

**Happy Building! 🎉**
