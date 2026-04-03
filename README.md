# Finance Dashboard UI

Finance Dashboard UI for the Frontend Developer Intern assignment at Zorvyn.

## Documentation

This README includes:

- Clear setup instructions
- Overview of approach
- Explanation of implemented features

## Setup Instructions

### Prerequisites

- Node.js (LTS recommended)
- npm

### Install Dependencies

```bash
npm install
```

### Run in Development

```bash
npm run dev
```

Open the local URL shown in the terminal.

### Build for Production

```bash
npm run build
npm run preview
```

## Overview of Approach

- Built with React + TypeScript and Vite for fast development/build workflow.
- Used Tailwind CSS for responsive UI and consistent design tokens.
- Used Zustand as a centralized store for transactions, filters, role, and theme.
- Used Recharts for trend and category visualizations.
- Kept all dashboard modules connected to one shared state so updates propagate instantly.
- Added localStorage persistence for key user-facing state (role, theme, transactions).

## Features

### Dashboard Overview

- Summary cards:
  - Total Balance
  - Total Income
  - Total Expenses
- Monthly trend chart (income vs expenses over time)
- Spending-by-category chart

### Transactions Section

- Transactions table with date, title, category, type, and amount
- Search by text
- Filter by type and category
- Date range filtering (from/to)
- Sort by date or amount

### Role-Based UI (Frontend Simulation)

- Role switcher: Viewer/Admin
- Viewer:
  - Can only view dashboard and transactions
  - Creation/editing actions are hidden
- Admin:
  - Can add, edit, and delete transactions

### Insights Section

- Highest spending category
- Current month vs previous month expense comparison
- Textual spending pattern insight

### UI/UX

- Responsive layout for desktop and mobile
- Distinct visual treatment for income and expenses
- Empty states for charts and table
- Dark and light mode toggle

### Optional Enhancements Implemented

- Dark mode with persisted preference
- localStorage persistence for transactions and role
- Export transactions as CSV and JSON
- Date-range filter
- Subtle animations/transitions

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Zustand
- Recharts

## Project Structure

```text
src/
  components/
    charts/
      FinanceCharts.tsx
    insights/
      InsightsPanel.tsx
    layout/
      Header.tsx
      Sidebar.tsx
    summary/
      SummaryCards.tsx
    transactions/
      TransactionFilters.tsx
      TransactionForm.tsx
      TransactionsTable.tsx
    ui/
      EmptyState.tsx
  data/
    mockTransactions.ts
  store/
    useFinanceStore.ts
  types/
    finance.ts
  App.tsx
  index.css
  main.tsx
```

## Notes

- Data is frontend mock data.
- Role behavior is simulated for UI demonstration.
