# FinFlow — Personal Finance Dashboard

> A clean, modern, and highly polished finance dashboard built as a frontend engineering evaluation submission. Designed to feel like a real SaaS product.

**Live Demo:** [https://finflow-dashboard-three.vercel.app](https://finflow-dashboard-three.vercel.app)

---

## Overview

FinFlow is a personal finance management dashboard that lets users track income, expenses, and spending patterns through intuitive visualizations and a clean, minimal interface. It supports role-based access control, dark mode, and persists all data to localStorage — making it feel like a real application rather than a prototype.

---

## Features

### Core
- **Dashboard Overview** — Summary cards for balance, income, and expenses with trend indicators
- **Balance Trend Chart** — Line chart showing monthly income, expenses, and net balance over time
- **Spending Donut Chart** — Categorical breakdown of expenses by spending category
- **Transactions Table** — Sortable, searchable, and filterable transaction list with clean UI
- **Insights Page** — Savings rate, top spending category, month-over-month comparison, and animated category progress bars

### Role-Based UI
- **Admin mode** — Full CRUD: add, edit, and delete transactions via modal
- **Viewer mode** — Read-only interface; all action controls hidden; contextual notice shown
- Role switched instantly via the topbar dropdown with toast confirmation

### UX & Polish
- **Dark mode** — Full theme switch via CSS custom properties; preference persisted to localStorage
- **Toast notifications** — Non-blocking feedback on every user action (add, edit, delete, role switch)
- **Form validation** — Inline error states on the add/edit modal
- **Empty state** — Clean empty state when search/filter yields no results
- **Smooth animations** — Staggered card entrances, chart animations, modal/toast transitions
- **Fully responsive** — Adapts gracefully from mobile (320px) to wide desktop (1440px+)
- **localStorage persistence** — Transaction data survives page refresh; resets to seed data on first visit

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | React 18 + Vite | Fast HMR, modern tooling |
| Styling | Tailwind CSS + CSS Variables | Utility classes for layout; CSS vars for theming |
| Charts | Recharts | Composable, well-maintained, React-native |
| Icons | Lucide React | Consistent, lightweight icon system |
| State | React `useState` / custom hooks | Simple, no overengineering |
| Persistence | localStorage | Zero-dependency, appropriate for this scope |
| Typography | DM Sans + DM Mono | Humanist sans for UI text; monospace for financial numbers |

---

## Project Structure

```
src/
├── main.jsx                          # Entry point
├── App.jsx                           # Root — state wiring, routing, modal/toast orchestration
├── index.css                         # Global styles, CSS variables, dark mode, animations
│
├── data/
│   └── mockData.js                   # 37 realistic INR transactions + category config
│
├── utils/
│   └── finance.js                    # Pure functions: formatting, aggregations, insights
│
├── hooks/
│   ├── useTransactions.js            # Central CRUD state + localStorage sync
│   └── useToast.js                   # Toast queue management
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx               # Navigation sidebar
│   │   └── Topbar.jsx                # Header with role selector and theme toggle
│   │
│   ├── charts/
│   │   ├── BalanceTrendChart.jsx     # Recharts line chart with custom tooltip
│   │   └── SpendingDonutChart.jsx    # Recharts donut chart with custom legend
│   │
│   ├── transactions/
│   │   ├── TransactionTable.jsx      # Sortable table with action buttons
│   │   └── TransactionModal.jsx      # Add/edit form with validation
│   │
│   ├── insights/
│   │   └── InsightCard.jsx           # Reusable insight metric card
│   │
│   └── ui/
│       ├── StatCard.jsx              # Summary stat card with trend indicator
│       ├── CategoryBadge.jsx         # Colored category pill badge
│       ├── EmptyState.jsx            # Reusable empty state display
│       └── ToastContainer.jsx        # Toast notification system
│
└── pages/
    ├── Dashboard.jsx                 # Overview: stats + charts + insights preview
    ├── Transactions.jsx              # Full transactions management
    └── Insights.jsx                  # Detailed analytics + category breakdown
```

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Install and run

```bash
# Clone the repository
git clone https://github.com/yourusername/finflow-dashboard.git
cd finflow-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (follow prompts)
vercel
```

---

## Design Decisions

### Typography: DM Sans + DM Mono
Instead of the overused Inter/Roboto, DM Sans brings warmth and clarity while remaining professional. DM Mono is used exclusively for all financial numbers — a pattern common in real fintech products like Revolut and Monzo, creating an immediate visual distinction between UI text and data.

### CSS Custom Properties over Tailwind for Theming
Dark mode requires runtime color switching. CSS custom properties propagate instantly across all elements when toggled on the root, without any JavaScript re-rendering or class toggling overhead on individual components. Tailwind utilities handle spacing and layout; CSS vars handle color semantics.

### Single `useTransactions` Hook
All transaction state — the full list, filtering, sorting — lives in one hook. This makes `App.jsx` a clean orchestration layer with no logic, and every page component receives only what it needs as props. No Redux, no Zustand — the problem doesn't warrant it.

### Role-Based UI via State (Not Routes)
Switching between Admin and Viewer is a UI concern, not a navigation concern. Both roles see the same pages; the role state simply controls whether action buttons render. This is simpler, more intuitive, and mirrors how real RBAC typically works in production dashboards.

### INR / Indian Financial Context
The mock data uses Indian Rupee amounts, Indian payment terminology (Swiggy, Zomato, Ola, Metro Pass, etc.), and Indian number formatting. This makes the dashboard feel grounded and purposeful rather than generic.

### Recharts over Chart.js
Recharts is built specifically for React, meaning chart components are declarative JSX. Custom tooltips and legends are just React components — no imperative canvas API needed. The result is charts that naturally inherit the app's theme variables.

---

## Mock Data

37 transactions across 3 months (January–March 2024) for a salaried professional in India:
- Monthly salary credits (₹85,000)
- Freelance income (variable)
- Investment returns
- Housing, food, transport, health, entertainment, and shopping expenses

All data is seeded on first load and persisted to localStorage — clearing browser storage resets to seed data.

---

## Screenshots

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Transactions
![Transactions](./screenshots/transactions.png)

### Insights
![Insights](./screenshots/insights.png)

---

## Author

Built as part of a frontend engineering evaluation, with a focus on
clean UI, usability, and product thinking.


---

This project reflects my approach to frontend development — combining
clean UI, strong UX principles, and maintainable code structure.