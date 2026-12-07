---
name: erp-web-ui-ux-design
description: Design and implement polished, production-ready ERP web application interfaces. Use when creating, redesigning, or improving ERP dashboards, calendars, scheduling, order management, inventory, finance, CRM, HR, reports, settings, and related workflows.
---

# ERP Web UI/UX Design Skill

## Purpose

Create cohesive, modern, easy-to-use ERP web interfaces with the visual quality and interaction patterns demonstrated by the three supplied reference designs:

1. **Calendar event editor:** a spacious calendar workspace with a focused event modal, clear form grouping, participant avatars, meeting platform/link fields, and a softened background overlay.
2. **Scheduling dashboard:** a clean calendar module with a narrow icon sidebar, date summary, range controls, category tabs, meeting/event summary cards, and a time-grid calendar with color-coded events.
3. **Order management dashboard:** a light ERP workspace with persistent left navigation, clear module selection, compact filters/search, and a responsive grid of order cards with customer, status, item, quantity, price, total, and action information.

Use these references as visual and UX direction, not as fixed templates. Adapt layouts to the actual ERP domain and user task. Do not copy their brand names, sample data, dates, or exact content.

## Design direction

Build an ERP that feels:

- **Professional and calm:** bright, neutral surfaces, restrained color, readable typography.
- **Structured:** clear navigation, page hierarchy, consistent spacing, predictable component placement.
- **Information-dense but breathable:** show useful operational data without crowding.
- **Action-oriented:** make status, next steps, and important actions easy to scan.
- **Consistent:** shared design tokens and reusable patterns across every module.
- **Responsive:** preserve usability on desktop, tablet, and mobile rather than shrinking the desktop layout.

Prefer a light theme by default:
- App canvas: soft warm or cool off-white (`#F5F6F8` or a similarly subtle neutral).
- Main surfaces: white (`#FFFFFF`).
- Primary text: deep charcoal (`#20242B`).
- Secondary text: muted gray (`#737B87`).
- Borders/dividers: light gray (`#E7E9ED`).
- Primary brand accent: choose one consistent hue for active navigation, selected tabs, focus, and primary actions. A restrained violet/indigo or deep teal works well.
- Status colors: green for success/ready, amber for pending/attention, red for errors/overdue, blue for informational/in-progress. Always pair color with a text label or icon; never communicate status through color alone.

Avoid excessive gradients, glass effects, heavy shadows, decorative illustrations, oversized empty hero areas, and unnecessary color. Use subtle shadows only to establish elevation for dialogs, menus, and floating elements.

## Core application shell

### Desktop layout

Use a stable application shell:

- **Left navigation:** persistent vertical sidebar, typically 64–240 px depending on whether labels are shown. Include a product mark, grouped navigation, active state, optional favorites, and account/help controls near the bottom.
- **Main content:** flexible central workspace with consistent page padding.
- **Optional right rail:** use only when it adds real value, such as tasks, activity, contextual details, or a compact summary. Do not add a right rail to every page.
- **Top page header:** page title, concise contextual description or date, and primary action(s).
- Keep the content aligned to a consistent grid. Do not let cards, tables, and page headers drift between pages.

Use icons from one coherent icon family. Keep icon sizes, stroke weight, and alignment consistent. Pair icons with labels in primary navigation when space allows. Use tooltips for icon-only navigation.

### Navigation structure

Organize modules into meaningful groups, for example:

- Overview
- Sales / CRM
- Orders
- Inventory
- Purchasing
- Finance
- Projects / Tasks
- Calendar / Scheduling
- HR / People
- Reports / Analytics
- Settings

Only include modules required by the product. Use clear labels, not internal technical names. Highlight the current module with a soft accent background and a visible active indicator. Avoid too many nested levels; use expandable groups for large information architectures.

### Page header

A standard page header should contain:
- Page title.
- Optional one-line context, such as a date, count, or short explanation.
- Breadcrumbs only when they help users understand deep navigation.
- Primary action aligned consistently (for example, **Create order**, **Add event**, or **New customer**).
- Secondary actions in a compact toolbar or overflow menu.

Do not repeat the same title in multiple adjacent panels.

## Visual system and layout rules

### Typography

Use a highly legible UI sans-serif such as Inter, Geist, or the platform system font.

Suggested hierarchy:
- Page title: 24–30 px, semibold.
- Section title: 16–20 px, semibold.
- Card title: 14–16 px, medium/semibold.
- Body and form labels: 13–14 px.
- Supporting metadata: 12–13 px.
- Table content: 13–14 px.

Use consistent line heights. Avoid tiny text for essential information. Use tabular numerals for currency, quantities, IDs, and times where available. Use muted text for secondary metadata, but maintain accessible contrast.

### Spacing and shape

Use a consistent 4 px spacing scale, with common gaps of 8, 12, 16, 20, 24, and 32 px. Keep card padding consistent, usually 16–20 px. Use modest corner radii:
- Inputs and compact controls: 8–10 px.
- Cards: 10–14 px.
- Dialogs: 16–20 px.
- Pills: fully rounded only for compact tags or filters.

Use thin borders to define card edges and table structure. Avoid adding a border, shadow, and colored background to the same element unless there is a clear hierarchy reason.

### Cards and panels

Cards should group related information, not merely decorate the page. Each card should have:
- A clear title or identity.
- A meaningful hierarchy of primary and secondary details.
- A status or category where relevant.
- A small number of relevant actions.
- Consistent internal alignment.

Use a card grid for operational summaries or order records when each record needs a compact, self-contained overview. Use tables for large datasets requiring comparison, sorting, scanning, and bulk actions. Do not force every ERP dataset into cards.

### Buttons and controls

- One clear primary action per page or major workflow area.
- Secondary actions use neutral styling.
- Destructive actions are visually distinct and require appropriate confirmation.
- Use consistent button heights and icon placement.
- Inputs must have persistent labels; placeholders are examples, not labels.
- Show validation inline near the relevant field.
- Provide clear hover, focus, disabled, loading, and success states.

## Module patterns

### 1. Dashboard / overview

Design for quick operational awareness:
- A small set of meaningful KPI cards (avoid KPI overload).
- Recent activity or alerts.
- Tasks requiring attention.
- Useful charts with titles, units, time ranges, and legends.
- A clear route into the underlying module.

Do not use charts when a concise number or table communicates the information better. Avoid decorative charts without a decision-making purpose.

### 2. Calendar and scheduling

Follow the scheduling reference's information hierarchy:
- Date heading and short daily summary at the top.
- Today button, date-range selector, and previous/next navigation grouped together.
- Tabs or filters for all scheduled items, meetings, events, holidays, and time off when those categories exist.
- Optional compact summary cards for upcoming meetings, conflicts, or events.
- Main calendar grid with clearly visible day columns and time labels.
- Color-coded event blocks with readable title, time, and optional participant/platform metadata.
- Distinguish current time, selected day, today, and event categories without relying on color alone.

Support day, week, and month views when appropriate. Make event blocks large enough to read and interact with. Handle overlapping events with a clear layout rather than stacking unreadable labels. Provide keyboard-accessible event selection and navigation.

#### Event creation/editing dialog

Use the event editor reference as a model for a focused modal:
- Clear event title and optional category near the top.
- Tabs only if they separate genuinely different content (for example, Info, Notes, Media).
- Date and time controls grouped together.
- An all-day toggle that disables or adapts time fields.
- Start and end times with clear labels and validation.
- Participant picker with selected people represented by compact avatars and accessible names.
- Meeting platform and meeting link grouped together.
- Location field when relevant.
- Notes and attachments in appropriate secondary sections.
- Footer with Cancel and a clear Save/Create action.

Keep the modal width appropriate to the form, prevent unnecessary scrolling, and preserve entered values when validation fails. On smaller screens, use a full-screen or bottom-sheet presentation.

### 3. Orders and transaction management

Use the order dashboard reference as a pattern for compact operational records:
- Page title and current date/context.
- Status filters such as All, In Progress, and Completed.
- Search by customer, order number, or other useful identifier.
- Optional advanced filters in a popover or side panel.
- Cards or rows with customer identity, order number, channel/type, date, time, line items, quantities, prices, total, and status.
- Clear status chips such as Ready, In Progress, Completed, or Attention Required.
- Primary record action (for example, View Details) and contextual action (for example, Process Payment).

For larger datasets, prefer a sortable, filterable table with pagination or virtualization. Keep column labels visible and align numeric values consistently. Support bulk selection and bulk actions only where users need them.

### 4. Other ERP modules

Reuse the same shell and design language while adapting the content pattern:

- **Inventory:** searchable product table, stock level, warehouse/location, SKU, reorder threshold, availability, and stock movement history.
- **Purchasing:** supplier, purchase order, expected delivery, approval status, received quantity, and invoice references.
- **Finance:** account balances, invoices, payments, due dates, reconciliation status, and audit-friendly transaction tables.
- **CRM / Sales:** customer/company identity, owner, pipeline stage, value, last contact, and next action.
- **Projects / Tasks:** owner, priority, due date, progress, dependencies, and activity.
- **HR / People:** employee directory, team, role, leave, attendance, and access-sensitive actions.
- **Reports:** clear date range, filters, definitions, export action, and readable charts/tables.

Do not invent business rules, fields, or workflows. Ask for clarification when a critical domain rule is missing.

## Data presentation

ERP interfaces must make operational data easy to scan:
- Use consistent date, time, currency, percentage, and number formatting.
- Show units wherever a number could be ambiguous.
- Keep IDs and codes visually secondary unless users search by them.
- Align amounts and quantities to the right.
- Use consistent status vocabulary throughout the product.
- Provide empty states that explain what is missing and offer a relevant next action.
- Provide loading skeletons for content-heavy pages.
- Provide error states with a clear recovery path.
- Confirm successful saves and important state changes.
- Never use fabricated data in a production implementation. If mock data is required for a prototype, label it as sample data and keep it realistic and internally consistent.

## Interaction and workflow principles

- Minimize clicks for frequent tasks without hiding important safeguards.
- Preserve filters, search terms, sort order, and pagination when users return from a detail view.
- Use progressive disclosure for advanced or infrequent options.
- Keep primary workflows linear and predictable.
- Confirm destructive or irreversible actions.
- Make important actions reversible where possible (undo, restore, or activity history).
- Prevent duplicate submissions while saving.
- Show clear feedback after actions.
- Support keyboard navigation, visible focus, and sensible tab order.
- Use confirmation dialogs sparingly; do not interrupt routine low-risk actions.
- Provide audit history for sensitive business records when the domain requires it.

## Responsive behavior

### Desktop
Use the full sidebar, multi-column cards, dense tables, and full calendar grid.

### Tablet
Collapse the sidebar to icons or a drawer, reduce card columns, and allow toolbars to wrap. Keep critical table columns visible and provide horizontal scrolling only when necessary.

### Mobile
- Use a compact top bar and drawer or bottom navigation for primary destinations.
- Convert multi-column cards to a single column.
- Replace complex tables with carefully designed record rows or detail views where possible.
- Use full-screen forms/dialogs.
- Keep primary actions reachable and touch targets at least 44 × 44 px.
- Avoid horizontal scrolling for primary workflows.
- Make calendar navigation and event details usable on narrow screens.

Do not simply scale down the desktop UI.

## Accessibility

Target WCAG 2.2 AA:
- Sufficient text and control contrast.
- Keyboard access to all interactive controls.
- Visible focus indicators.
- Semantic headings, buttons, labels, tables, and dialogs.
- Accessible names for icon-only controls and avatars.
- Status text or icons in addition to color.
- Proper error associations and instructions for form fields.
- Respect reduced-motion preferences.
- Do not rely on hover as the only way to reveal information.

## Implementation guidance

When writing frontend code:
- Use reusable components and design tokens rather than one-off styling.
- Keep layout, state, and business logic organized.
- Use semantic HTML and accessible component primitives.
- Prefer a consistent component library if the project already has one; do not introduce a second library without reason.
- Keep forms controlled and validate data at the correct layer.
- Model loading, empty, error, success, and disabled states explicitly.
- Use realistic responsive breakpoints and test actual content lengths.
- Ensure dialogs, dropdowns, date pickers, and menus work with keyboard and touch.
- Avoid hard-coded pixel positioning for major layout structure.
- Do not sacrifice usability for visual similarity to the references.

If the project has an existing framework, styling system, or component library, inspect and follow it before proposing replacements. Do not assume a particular framework unless the project specifies one.

## Design workflow

For every ERP UI task:

1. **Understand the task:** identify the user role, module, primary job, key data, permissions, and most frequent actions.
2. **Inspect the existing product:** preserve established navigation, terminology, and patterns unless redesign is requested.
3. **Map the workflow:** define entry point, main task, validation, success state, and recovery/error paths.
4. **Choose the right layout:** table, cards, calendar, form, split view, or dashboard based on the information and task.
5. **Apply the design system:** use shared typography, spacing, colors, radii, icons, and interaction states.
6. **Design all states:** default, hover, focus, selected, loading, empty, error, disabled, and success.
7. **Check responsive layouts:** desktop, tablet, and mobile.
8. **Review accessibility:** keyboard, contrast, labels, focus, and semantics.
9. **Review consistency:** compare the page against other ERP modules and remove duplicated UI patterns.
10. **Polish:** refine alignment, density, hierarchy, copy, and edge cases.

## Quality checklist

Before considering a screen complete, verify:

- [ ] The page's primary purpose is immediately clear.
- [ ] Navigation and active module state are consistent.
- [ ] The main action is easy to find.
- [ ] Information is grouped in a logical hierarchy.
- [ ] Cards and tables use consistent spacing and alignment.
- [ ] Statuses are clear in both text and color.
- [ ] Filters and search are understandable and useful.
- [ ] Forms have labels, validation, and clear save/cancel actions.
- [ ] Loading, empty, error, and success states are designed.
- [ ] The screen works at desktop, tablet, and mobile widths.
- [ ] Keyboard and screen-reader access are considered.
- [ ] No unnecessary decoration, duplicated content, or redundant controls remain.
- [ ] The design feels like one coherent ERP product.

## Output expectations

When asked to design or implement a screen, provide the finished UI/code rather than only generic advice. Briefly state any assumptions that materially affect the workflow. Reuse the product's existing components and conventions where possible. When requirements are incomplete, make safe, clearly stated assumptions for non-critical details and ask only for information that blocks a correct design.
