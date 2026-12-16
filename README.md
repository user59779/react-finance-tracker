# React Finance Tracker

A responsive personal finance tracking application built with React, TypeScript, and Tailwind CSS.

The application allows users to manage their income, expenses, budgets, and financial goals through a clean dashboard with interactive charts and statistics.

## Features

- **Dashboard** — overview of income, expenses, balance, and recent transactions.
- **Transactions** — add, edit, delete, and browse income and expense records.
- **Categories** — organize transactions into customizable income and expense categories.
- **Budgets** — set monthly spending limits and track expenses against budgets.
- **Financial Goals** — create savings goals and track progress with contributions.
- **Statistics** — visualize financial data using interactive charts.
- **Date Filtering** — filter financial information by selected periods.
- **Pagination** — navigate through transaction records.
- **Dark and Light Themes** — switch between application themes.
- **Responsive Design** — optimized for desktop, tablet, and mobile devices.
- **Local Storage** — application data is persisted in the browser.

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- Zustand
- Tailwind CSS v4
- Recharts
- HTML5
- CSS3

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (a recent LTS version)
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/react-finance-tracker.git
```

1. Navigate to the project directory:

```bash
cd react-finance-tracker
```

1. Install dependencies:

```bash
npm install
```

1. Start the development server:

```bash
npm run dev
```

1. Open the local URL displayed in your terminal (usually `http://localhost:5173`).

### Production Build

To create an optimized production build:

```bash
npm run build
```

The generated files will be available in the `dist` directory.

To preview the production build locally:

```bash
npm run preview
```

## Data Storage

This application uses the browser's `localStorage` through Zustand persistence.

This means:

- Data remains available after refreshing the page.
- Data is stored locally in the user's browser.
- Different browsers and devices have separate data.
- Clearing browser storage may remove saved application data.

The application currently uses frontend-only data storage. It does not require a backend API or database.

## Project Structure

```text
src/
├── app/
├── components/
│   ├── ui/
│   └── layout/
├── pages/
├── features/
│   ├── transactions/
│   │   ├── components/
│   │   └── data/
│   ├── categories/
│   │   ├── components/
│   │   └── data/
│   ├── budgets/
│   │   ├── components/
│   │   ├── data/
│   │   └── utils/
│   └── goals/
│       ├── components/
│       └── utils/
├── stores/
├── hooks/
├── types/
├── utils/
└── lib/
```

## Future Improvements

- Backend API integration.
- User authentication.
- Cloud database storage.
- Synchronization across devices.
- Financial reports and data export.

## Author

Developed as a portfolio project to demonstrate frontend development skills with React and TypeScript.

## License

This project is available for educational and portfolio demonstration purposes.
