# Trading Journal Web App - Design Guidelines

## Design Approach
**Reference-Based: Notion-Inspired Design System**

This productivity application draws heavily from Notion's design philosophy: clean, efficient, content-focused interface with sophisticated data management capabilities. The design prioritizes information density, quick data entry, and seamless navigation between different view types.

## Core Design Principles
1. **Content-First Architecture**: Maximize workspace area, minimize UI chrome
2. **Consistent Data Density**: Maintain readable information hierarchy across all view types
3. **Frictionless Editing**: Support inline editing, keyboard shortcuts, and quick actions
4. **Visual Hierarchy Through Typography**: Not color or decoration

## Layout System

### Spacing Primitives
Use Tailwind units: **2, 3, 4, 6, 8, 12, 16** for consistent rhythm
- Tight spacing (2-3): Table cells, inline elements
- Standard spacing (4-6): Component padding, form fields
- Section spacing (8-12): Between major UI sections
- Page margins (12-16): Outer containers

### Application Structure
```
[Sidebar: 240px] | [Main Content: flex-1]
```

**Sidebar:**
- Fixed width: 240px
- Collapsible to icon-only (64px)
- Sticky positioning
- Organized sections with nested navigation
- Icon + label pattern for each item

**Main Content Area:**
- max-width: 1400px for table views
- max-width: 900px for document pages (Trading Reflection, Strategy Model, Indicator Usage)
- Full-width for calendar and gallery views
- Generous top padding (12-16)

## Typography

### Font Stack
- **Primary**: Inter (via Google Fonts CDN)
- **Monospace**: JetBrains Mono (for P/L, RR values)

### Hierarchy
- **Page Titles**: text-3xl, font-semibold, tracking-tight
- **Section Headers**: text-xl, font-semibold
- **Table Headers**: text-sm, font-medium, uppercase tracking-wide
- **Body Text**: text-sm, font-normal
- **Data/Numbers**: text-sm, font-mono
- **Labels**: text-xs, font-medium, uppercase tracking-wider

## Component Library

### Sidebar Navigation
- **Section Groups**: Small heading (text-xs, uppercase, tracking-wide), pb-2
- **Nav Items**: Full-width buttons with icon (20px) + label, px-3, py-2, rounded-md, hover state
- **Active State**: Subtle background distinction
- **Collapse Button**: Icon button at bottom of sidebar

### Table Database View (Trading Records)
- **Table Container**: w-full, rounded-lg border
- **Header Row**: Sticky top, slightly elevated appearance, py-3, px-4
- **Data Rows**: py-2.5, px-4, hover state, clickable
- **Cell Alignment**: 
  - Left: Text fields (Market, Session, Direction, Comments)
  - Center: Status badges, TF
  - Right: Numbers (P/L, RR, RRx)
- **Inline Editing**: Click to edit, input appears in-cell
- **Add Row**: Prominent "+ New Trade" button at table bottom
- **Column Widths**: 
  - Date: 120px
  - Market: 100px
  - Session: 80px
  - Status: 80px
  - P/L, RR, RRx: 100px each
  - Comments: flex-1 (expandable)
  - Chart links: 80px each

### Status Badges
- **Win**: Rounded-full, px-3, py-1, text-xs, font-medium
- **Loss**: Same styling, different semantic treatment

### Calendar View (Trading Calendar)
- **Grid Layout**: 7 columns (days of week)
- **Day Cell**: Aspect-square, p-2, rounded-lg
- **Date Number**: Top-left, text-sm
- **Trade Indicators**: Small dots/badges showing trade outcomes
- **Month Navigation**: Large arrows, month/year display

### Gallery View
- **Grid**: grid-cols-2 md:grid-cols-3 lg:grid-cols-4, gap-4
- **Card**: Aspect-video or aspect-square, rounded-lg, overflow-hidden
- **Image Container**: w-full, h-full, object-cover
- **Overlay Info**: Absolute positioned, bottom, p-3
- **Trade Details**: Small text showing market, date, P/L

### Rich Text Pages (Reflection, Strategy, Indicators)
- **Document Container**: max-w-3xl, mx-auto, px-8
- **Title Input**: Large text input, text-4xl, font-bold, border-none, mb-8
- **Content Area**: Generous line-height (1.7), comfortable reading width
- **Block Elements**: Consistent mb-4 spacing between paragraphs
- **Heading Styles**: Clear size hierarchy (h2: text-2xl, h3: text-xl)

### Statistics Panel (Top of Trading Records)
- **Layout**: Grid of 4-6 stat cards, grid-cols-2 lg:grid-cols-4, gap-4, mb-8
- **Stat Card**: Rounded-lg, p-4
- **Label**: text-xs, uppercase, tracking-wide, mb-1
- **Value**: text-2xl, font-semibold, font-mono for numbers
- **Stats Include**: Total Trades, Win Rate, Total P/L, Average RR

### Filter & Sort Controls
- **Toolbar**: Sticky below page header, py-3, flex gap-3
- **Filter Buttons**: Small rounded buttons with icons
- **Dropdowns**: Market selector, Session selector, Date range picker
- **Search**: Icon input, w-64, rounded-md

### Top Bar (Main Content Area)
- **Breadcrumb**: text-sm, flex items-center, gap-2, mb-4
- **Page Header**: Flex justify-between, items-center, mb-6
- **Title + Actions**: Title on left, action buttons (filters, new entry) on right

## Interaction Patterns

### Hover States
- Subtle background changes on interactive elements
- No color shifts, maintain consistent visual weight
- Cursor changes appropriately (pointer for clickable, text for editable)

### Focus States
- Clear keyboard focus indicators (ring-2)
- Tab order follows logical reading flow

### Loading States
- Skeleton loaders for tables and cards
- Inline spinners for button actions

### Modals/Dialogs
- **Trade Entry Modal**: Centered, max-w-2xl, rounded-lg, p-6
- **Form Layout**: Two-column grid for compact data entry
- **Actions**: Right-aligned, gap-3 between buttons

## Responsive Behavior
- **Desktop (>1024px)**: Full sidebar + table layout
- **Tablet (768-1024px)**: Collapsible sidebar, maintain table structure
- **Mobile (<768px)**: Hidden sidebar (menu button), card-based list instead of table

## Icons
**Heroicons** (outline style) via CDN:
- Navigation items
- Status indicators  
- Action buttons
- Empty states

## Accessibility
- Semantic HTML throughout
- ARIA labels for icon-only buttons
- Keyboard navigation for all interactive elements
- Focus management in modals
- Sufficient contrast ratios (handled by visual treatment)

This design creates a professional, efficient trading journal that feels familiar to Notion users while being optimized for financial data entry and analysis.