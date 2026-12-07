# EKTAZECT ERP - Folder Structure Guide

Complete guide to the organized project structure.

---

## 📁 Project Structure

```
ektazept/
│
├── 📄 ektazept-erp.html .................. MAIN APPLICATION (open this!)
├── 📄 FOLDER_STRUCTURE.md ................ This file
│
├── 📂 docs/ .............................. All Documentation
│   ├── START_HERE.md ..................... ⭐ START HERE FIRST
│   ├── QUICKSTART.md ..................... 5-minute setup guide
│   ├── INDEX.md .......................... Project navigation
│   ├── PROJECT_SUMMARY.md ................ Progress & status
│   ├── README.md ......................... Complete developer guide
│   ├── DEVELOPMENT_CHECKLIST.md .......... Progress tracking
│   ├── erp plan.md ....................... Full system spec (1,400 lines)
│   └── design.skill.md ................... UI/UX design guidelines
│
├── 📂 js/ ................................ JavaScript Code
│   ├── app.js ............................ Main application controller
│   └── modules/ .......................... Feature Modules
│       ├── dashboard.js .................. ✅ Dashboard module
│       ├── orders.js ..................... ✅ Orders module
│       ├── crm.js ........................ ✅ CRM module
│       ├── employees.js .................. ✅ Employees module
│       ├── calendar.js ................... ✅ Calendar module
│       ├── invoices.js ................... ✅ Invoices module
│       ├── projects.js ................... ✅ Projects module
│       └── [future modules] .............. 🚧 20 more to build
│
├── 📂 css/ ............................... Stylesheets
│   ├── modules.css ....................... Shared component styles
│   ├── orders.css ........................ Orders module styles
│   ├── table.css ......................... Data table styles
│   ├── employees.css ..................... Employee card styles
│   ├── calendar.css ...................... Calendar view styles
│   └── projects.css ...................... Projects module styles
│
├── 📂 assets/ ............................ Static Assets
│   ├── images/ ........................... Images & logos
│   │   ├── logo1 tp.png .................. Logo file
│   │   ├── ref1.jpg ...................... Reference image 1
│   │   └── ref2.jpg ...................... Reference image 2
│   │
│   └── reference/ ........................ Reference HTML files
│       ├── dashboard-v3.html ............. Design reference
│       └── Ektazept admin – Environments.html .. Design reference
│
└── 📂 archive/ ........................... Archived Files
    └── erp.txt ........................... Original requirements
```

---

## 🎯 Quick Navigation

### To Start Development
1. Open: `docs/START_HERE.md`
2. Read: `docs/QUICKSTART.md`
3. Run: `ektazept-erp.html`

### To Build Features
1. Reference: `docs/README.md`
2. Check: `docs/erp plan.md`
3. Follow: `docs/design.skill.md`
4. Create: `js/modules/your-module.js`
5. Style: `css/your-module.css`

### To Track Progress
1. View: `docs/PROJECT_SUMMARY.md`
2. Update: `docs/DEVELOPMENT_CHECKLIST.md`
3. Navigate: `docs/INDEX.md`

---

## 📂 Folder Descriptions

### Root Level
- **ektazept-erp.html** - Main application entry point
- **FOLDER_STRUCTURE.md** - This documentation

### `/docs/` - Documentation
Contains all project documentation, guides, and specifications.

**Purpose**: Keep all documentation organized and easily accessible

**Files**:
- Technical specs
- User guides
- Development docs
- Project planning

### `/js/` - JavaScript Code
Contains all JavaScript application code.

**Structure**:
```
js/
├── app.js              # Main controller, navigation, module loader
└── modules/            # Individual feature modules (ES6 modules)
```

**Purpose**: Modular JavaScript architecture with dynamic loading

### `/css/` - Stylesheets
Contains all CSS styling files.

**Organization**:
- `modules.css` - Shared components (buttons, cards, KPIs)
- `[module].css` - Module-specific styles
- `table.css` - Data table components

**Purpose**: Modular, maintainable styling with minimal duplication

### `/assets/` - Static Assets
Contains images, logos, and reference materials.

**Subfolders**:
- `images/` - Project images, logos, icons
- `reference/` - Design references, HTML mockups

**Purpose**: Organize non-code assets separately

### `/archive/` - Archived Files
Contains old or reference files no longer actively used.

**Purpose**: Keep project root clean while preserving history

---

## 🗂️ File Naming Conventions

### Documentation Files
- **ALL_CAPS.md** - Main documentation (README.md, QUICKSTART.md)
- **lowercase.md** - Specifications (erp plan.md, design.skill.md)

### JavaScript Files
- **lowercase-hyphen.js** - Modules (dashboard.js, employee-management.js)
- **camelCase.js** - Utilities (appController.js, dataService.js)

### CSS Files
- **lowercase-hyphen.css** - Modules (dashboard.css, data-tables.css)

### HTML Files
- **lowercase-hyphen.html** - Pages (ektazept-erp.html)

---

## 📋 Working with the Structure

### Adding a New Module

1. **Create JavaScript**
   ```
   js/modules/analytics.js
   ```

2. **Create CSS (if needed)**
   ```
   css/analytics.css
   ```

3. **Link CSS in HTML**
   ```html
   <link rel="stylesheet" href="css/analytics.css">
   ```

4. **Test**
   - Save files
   - Refresh browser
   - Click module in sidebar

### Adding Documentation

1. **Create in `/docs/`**
   ```
   docs/YOUR_GUIDE.md
   ```

2. **Update INDEX.md**
   Add reference to your new document

3. **Link from Other Docs**
   Cross-reference as needed

### Adding Assets

1. **Images**
   ```
   assets/images/your-image.png
   ```

2. **Reference Files**
   ```
   assets/reference/your-reference.html
   ```

---

## 🔍 Finding Files Quickly

### Need to Find...

**Documentation?**
→ Check `/docs/` folder

**Module Code?**
→ Check `/js/modules/` folder

**Styles?**
→ Check `/css/` folder

**Images?**
→ Check `/assets/images/` folder

**Reference Materials?**
→ Check `/assets/reference/` folder

**Old Files?**
→ Check `/archive/` folder

---

## 📊 Folder Size Overview

### Current Distribution

| Folder | Files | Purpose | Priority |
|--------|-------|---------|----------|
| `/docs/` | 8 | Documentation | 📚 High |
| `/js/` | 8 | Application code | 💻 Critical |
| `/css/` | 6 | Styling | 🎨 Critical |
| `/assets/` | 5 | Static files | 🖼️ Medium |
| `/archive/` | 1 | Old files | 📦 Low |

---

## 🛠️ Maintenance

### Keep It Clean

**Do**:
- ✅ Put docs in `/docs/`
- ✅ Put modules in `/js/modules/`
- ✅ Put styles in `/css/`
- ✅ Put images in `/assets/images/`
- ✅ Archive old files in `/archive/`

**Don't**:
- ❌ Mix code and docs in root
- ❌ Create random folders
- ❌ Store assets in code folders
- ❌ Keep unused files in main folders

### Regular Cleanup

**Monthly**:
- Review `/archive/` - delete old files
- Check root folder - move misplaced files
- Update documentation links
- Remove unused CSS/JS

**Before Release**:
- Clean up comments
- Remove console.logs
- Archive old versions
- Update all documentation

---

## 🔄 Migration Guide

### From Old Structure
If you have files in the old flat structure:

1. **Documentation** → Move to `/docs/`
2. **Images/Assets** → Move to `/assets/`
3. **Old Files** → Move to `/archive/`
4. **Keep in Root**:
   - ektazept-erp.html
   - FOLDER_STRUCTURE.md

### Updating Links
After moving files, update references in:
- README.md links
- HTML `<link>` tags
- JavaScript imports
- Documentation cross-references

---

## 🎯 Best Practices

### Folder Organization

1. **Keep Root Clean**
   - Only essential files in root
   - Main HTML file
   - This structure guide

2. **Group by Type**
   - Docs together
   - Code together
   - Assets together

3. **Use Subfolders**
   - `/js/modules/` for feature modules
   - `/assets/images/` for images
   - `/assets/reference/` for references

4. **Archive Old Files**
   - Don't delete, archive
   - Keep project history
   - Easy to restore if needed

### File Naming

1. **Be Consistent**
   - Use same naming pattern
   - Lowercase for code
   - ALL_CAPS for main docs

2. **Be Descriptive**
   - `employee-management.js` not `emp.js`
   - `data-tables.css` not `dt.css`

3. **Be Organized**
   - Group related files
   - Use meaningful subfolders

---

## 📱 Path References

### In HTML
```html
<!-- CSS -->
<link rel="stylesheet" href="css/modules.css">

<!-- JavaScript (ES6 Module) -->
<script type="module" src="js/app.js"></script>
```

### In JavaScript
```javascript
// Module imports (relative to js/ folder)
import { render } from './modules/dashboard.js';
```

### In Documentation
```markdown
<!-- Relative links -->
[README](docs/README.md)
[Quick Start](docs/QUICKSTART.md)
```

---

## 🚀 Quick Commands

### View Structure
```bash
# Windows
tree /F /A

# PowerShell
Get-ChildItem -Recurse | Select-Object FullName
```

### Find Files
```bash
# Find all JS files
dir /s /b *.js

# Find all CSS files
dir /s /b *.css

# Find all documentation
dir /s /b docs\*.md
```

---

## ✅ Structure Checklist

Use this to verify your structure is correct:

- [ ] Root has only essential files
- [ ] All docs in `/docs/` folder
- [ ] All modules in `/js/modules/` folder
- [ ] All styles in `/css/` folder
- [ ] All images in `/assets/images/` folder
- [ ] Reference files in `/assets/reference/`
- [ ] Old files in `/archive/` folder
- [ ] No loose files in root
- [ ] All paths working correctly
- [ ] Documentation links updated

---

## 📞 Need Help?

### Structure Issues
1. Check this guide
2. Review folder purposes
3. Follow examples
4. Keep it organized

### File Locations
1. Use Quick Navigation section
2. Check "Finding Files Quickly"
3. Use search functionality

---

## 🎉 Benefits of This Structure

✅ **Clean Root Directory** - Easy to navigate  
✅ **Organized Documentation** - All in one place  
✅ **Modular Code** - Easy to maintain  
✅ **Separated Assets** - Better performance  
✅ **Clear Hierarchy** - Easy to understand  
✅ **Scalable** - Grows with project  
✅ **Professional** - Industry standard  

---

**Keep this structure as your project grows!**

---

**Last Updated**: December 2026  
**Version**: 1.0.0  
**Status**: Organized ✅
