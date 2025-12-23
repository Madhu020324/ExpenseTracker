# React Expense Tracker

A modern Expense Tracker application built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- **Tech Stack**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS with custom configuration
- **Routing**: React Router v6 with nested routes
- **Icons**: Lucide React
- **Modules**: Feature-based folder architecture
- **UI/UX**: Dark Mode support, Responsive Design, and Smooth Transitions
- **Accessibility**: Keyboard navigation, ARIA labels, and Screen Reader support
- **Data**: Excel Import/Export capability

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Folder Structure

```
src/
├─ app/                # App configuration, routes, and main entry component
├─ components/         # Reusable UI components
│   ├─ layout/         # Layout components (Sidebar, Main Layout)
│   └─ ui/             # Generic UI components
├─ features/           # Feature-specific modules (Dashboard, Expenses, etc.)
├─ main.tsx            # Application entry point
└─ index.css           # Global styles and Tailwind directives
```
