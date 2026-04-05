# Zorvyn Finance Dashboard

A clean, interactive finance dashboard built with **Next.js 16**, **Tailwind CSS 4**, and **Recharts**. Track your financial activity, explore transactions, and discover spending insights — all in a beautiful, responsive interface.

![Dashboard Preview](https://img.shields.io/badge/Next.js-16.2-black?style=flat-square&logo=next.js) ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwindcss) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)

---

## ✨ Features

### 📊 Dashboard Overview
- **Summary Cards** — Total Balance, Income, Expenses, and Savings Rate with percentage change indicators
- **Balance Trend** — Interactive area chart showing 6-month balance progression
- **Spending Breakdown** — Donut chart with top category legend
- **Income vs Expense** — Monthly comparison bar chart

### 💳 Transactions
- Full transaction table with 60+ mock entries
- **Search** by description or category
- **Filter** by category and type (income/expense)
- **Sort** by date or amount (ascending/descending)
- **Pagination** — 10 items per page
- **Desktop table** + **mobile card** responsive layouts
- **Empty state** for no-results scenarios

### 👤 Role-Based UI
- Toggle between **Admin** and **Viewer** roles via header dropdown
- **Admin**: Add, edit, and delete transactions with modal forms
- **Viewer**: Read-only — all action buttons hidden
- Visual role badge indicator

### 💡 Insights
- Highest spending category identification
- Month-over-month expense change percentage
- Average transaction amount
- Top income source
- Savings rate with contextual feedback
- Best savings month identification
- Summary bar with transaction counts and net position

### 🎨 Design & UX
- **Dark mode first** with light mode toggle
- **Glassmorphism** card design with backdrop blur
- **Smooth animations** — slide-up, fade-in, modal transitions
- **Fully responsive** — sidebar collapses on mobile with slide-in menu
- **Custom scrollbar** styling
- **Focus-visible** accessibility rings

### 🔧 Technical
- **React Context + useReducer** for state management
- **LocalStorage persistence** — transactions, role, and theme survive page refreshes
- **CSV & JSON export** functionality
- **TypeScript** throughout with strict typing
- Clean component architecture with separation of concerns

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repo
git clone <repo-url>
cd zorvyn-task

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the dashboard.

### Build for Production

```bash
pnpm build
pnpm start
```

---

## 📁 Project Structure

```
app/
├── components/
│   ├── providers/
│   │   └── AppProvider.tsx       # React Context + useReducer state management
│   ├── layout/
│   │   ├── Sidebar.tsx           # Responsive navigation sidebar
│   │   └── Header.tsx            # Header with role switcher + theme toggle
│   ├── dashboard/
│   │   ├── SummaryCards.tsx       # Balance, Income, Expense, Savings cards
│   │   ├── BalanceTrend.tsx       # Area chart — balance over time
│   │   ├── SpendingBreakdown.tsx  # Donut chart — spending by category
│   │   └── IncomeVsExpense.tsx    # Bar chart — monthly comparison
│   ├── transactions/
│   │   ├── TransactionTable.tsx   # Full table with pagination + CRUD
│   │   ├── TransactionFilters.tsx # Search, filter, sort controls
│   │   ├── TransactionModal.tsx   # Add/Edit form modal
│   │   └── EmptyState.tsx         # No-results placeholder
│   ├── insights/
│   │   └── InsightsPanel.tsx      # Financial insight cards
│   └── ui/
│       ├── Card.tsx               # Glassmorphism card
│       ├── Badge.tsx              # Category/type badges
│       ├── Button.tsx             # Multi-variant button
│       ├── Modal.tsx              # Accessible dialog
│       └── ThemeToggle.tsx        # Dark/light switcher
├── data/
│   └── mockData.ts               # 60 realistic transactions
├── hooks/
│   └── useLocalStorage.ts        # LocalStorage persistence hook
├── lib/
│   ├── types.ts                  # TypeScript interfaces
│   ├── constants.ts              # Categories, colors, config
│   └── utils.ts                  # Formatters, aggregators, exporters
├── globals.css                   # Design system + animations
├── layout.tsx                    # Root layout with SEO metadata
└── page.tsx                      # Main dashboard page
```

---

## 🏗️ Architecture Decisions

### State Management
Chose **React Context + useReducer** over Redux Toolkit for this scale. The app has a single global store with clearly defined actions. This avoids the boilerplate overhead of Redux while maintaining predictable state updates through the reducer pattern.

### Component Architecture  
Components are organized by feature domain (dashboard, transactions, insights) with shared UI primitives. Each component is self-contained with its own hooks into the global context.

### Styling Approach
**Tailwind CSS 4** with CSS custom properties for theming. Glassmorphism effects use `backdrop-filter` and semi-transparent backgrounds. Dark mode is implemented via CSS class toggling with CSS variable overrides.

### Data Flow
Mock data initializes the store → User interactions dispatch actions → Reducer produces new state → Components re-render → LocalStorage persists on changes → Hydrates on next visit.

---

## 🎯 Approach Overview

1. **Foundation First** — Established the type system, design tokens, and utilities before any components
2. **State Architecture** — Built the Context provider with localStorage integration for data persistence
3. **UI Primitives** — Created reusable Card, Badge, Button, and Modal components with consistent styling
4. **Feature Modules** — Built each section (dashboard, transactions, insights) as independent modules consuming shared state
5. **Polish** — Added animations, responsive breakpoints, empty states, and accessibility features

---

## 📝 Notes

- All data is static/mock — no backend required
- Charts use Recharts with custom tooltips and responsive containers
- The app works entirely client-side with `'use client'` directives
- LocalStorage is used for optional persistence (gracefully handled if unavailable)
- The build produces SSR warnings for chart dimensions — this is expected and charts render correctly in the browser
