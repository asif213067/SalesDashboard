# Superstore Sales Dashboard

A Next.js sales dashboard for exploring mock monthly sales from 2022 to 2024 with interactive charts, KPI summaries, and filters.

![Next.js 15.5.31](https://img.shields.io/badge/Next.js-15.5.31-000000?logo=nextdotjs&logoColor=white)
![React 19.1.0](https://img.shields.io/badge/React-19.1.0-20232A?logo=react&logoColor=61DAFB)
![TypeScript 5.9.3](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS 4.3.5](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?logo=tailwindcss&logoColor=white)
![Recharts 3.11.3](https://img.shields.io/badge/Recharts-3.11.3-4F46E5)

## Overview

The Superstore Sales Dashboard is a front-end assessment project that presents monthly sales data for 2022, 2023, and 2024 in an interactive dashboard. It includes a landing page, a responsive dashboard shell, KPI cards, year and chart-type controls, a minimum-sales threshold filter, and loading, error, and empty states.

The project is intended for assessment reviewers, recruiters, and developers reviewing front-end implementation skills, as well as anyone exploring the sample dataset. The interface adapts from mobile phones to wide desktops and requires no account or sign-in.

## Project Links

| Resource | Link |
| --- | --- |
| Live site | [https://salesdashboard-by-asif.vercel.app](https://salesdashboard-by-asif.vercel.app) |
| GitHub repository | [https://github.com/asif213067/SalesDashboard](https://github.com/asif213067/SalesDashboard) |

## Table of Contents

- [Overview](#overview)
- [Project Links](#project-links)
- [Features](#features)
- [Assessment Requirements Checklist](#assessment-requirements-checklist)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Data Source](#data-source)
- [API Reference](#api-reference)
- [Application Routes](#application-routes)
- [Installation and Setup](#installation-and-setup)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Design Decisions](#design-decisions)
- [Known Limitations](#known-limitations)
- [Troubleshooting](#troubleshooting)
- [Author](#author)
- [License](#license)

## Features

- **Dashboard layout:** A desktop sidebar from the `lg` breakpoint upward, a sticky top bar, and a responsive mobile drawer with an overlay. The drawer closes with Escape, closes after navigation, locks background scrolling while open, and returns focus to the menu button when closed.
- **KPI cards:** Four summary cards show total sales, average sales per month, the best month, and year-over-year growth. The 2022 view shows no previous-year comparison because there is no 2021 data.
- **Interactive charts:** Separate Recharts components render monthly sales as a bar chart, line chart, or donut-style pie chart, each with a tooltip.
- **Chart and year controls:** A chart-type switcher toggles between Bar, Line, and Pie, and a year selector switches between 2022, 2023, and 2024. The default view is the 2024 bar chart.
- **Minimum-sales filter:** A labelled number input filters the chart to months meeting or exceeding the threshold, includes a Clear button when a value is present, and displays a live "Showing X of N months" count. If no months match, the chart is replaced by an empty state with a Clear action.
- **Loading and error states:** The dashboard shows pulsing skeleton placeholders for the KPI cards and chart while data loads. If loading fails, an alert panel displays the error and a "Try again" button that retries the request.
- **Landing page:** A responsive landing page presents the dashboard with a hero section, a decorative chart preview built from plain elements, feature cards, and links to `/dashboard`.

## Assessment Requirements Checklist

| Requirement | Status | How it was met |
| --- | --- | --- |
| Next.js 15 | Met | Uses Next.js 15.5.31 with the App Router under `src/app`. |
| TypeScript | Met | Uses TypeScript 5.9.3 with strict mode enabled and typed sales models. |
| Tailwind CSS | Met | Uses Tailwind CSS 4.3.5 through `@tailwindcss/postcss`. |
| Atomic component structure | Met | Components are organized into `atoms`, `molecules`, `organisms`, and `templates`. |
| Multiple chart components | Met | Separate `SalesBarChart`, `SalesLineChart`, and `SalesPieChart` components. |
| Dashboard page | Met | `/dashboard` renders `SalesDashboard` inside `DashboardTemplate`. |
| Kaggle sales data for 2022 to 2024 | Not fully met (mock data used) | Mock sales data was used for 2022 to 2024 because the suggested Kaggle Superstore Sales dataset covers 2015 to 2018. |
| Custom filter input | Met | `ThresholdFilter` provides a labelled minimum-sales input, Clear action, month count, and empty state. |
| API integration | Met | `GET /api/sales` serves the data and `useSalesData` fetches it with loading, error, and retry handling. |
| Multiple chart types | Met | The chart switcher supports bar, line, and pie views. |
| README | Met | This README documents the features, architecture, data, API, setup, and usage. |
| GitHub repository | Met | The source is hosted at [asif213067/SalesDashboard](https://github.com/asif213067/SalesDashboard). |

## Technology Stack

| Tool | Installed version | Purpose |
| --- | --- | --- |
| Next.js | 15.5.31 | App Router pages, route handler, fonts, and production builds. |
| React | 19.1.0 | Component runtime and client-side interactivity. |
| React DOM | 19.1.0 | DOM rendering for React components. |
| TypeScript | 5.9.3 | Typed source code with strict checking. |
| Tailwind CSS | 4.3.5 | Utility-first styling. |
| `@tailwindcss/postcss` | 4.3.5 | Tailwind CSS PostCSS integration. |
| Recharts | 3.11.3 | Bar, line, and pie charts. |
| ESLint | 9.39.5 | JavaScript and TypeScript linting. |
| `eslint-config-next` | 15.5.31 | Next.js-specific ESLint rules. |

## Project Architecture

### Folder Structure

```text
src/
├── app/
│   ├── api/
│   │   └── sales/
│   │       └── route.ts              # GET handler that returns the full sales dataset as JSON.
│   ├── dashboard/
│   │   └── page.tsx                  # Dashboard route that composes DashboardTemplate and SalesDashboard.
│   ├── favicon.ico                   # Browser tab icon.
│   ├── globals.css                   # Tailwind import, theme variables, and base body styles.
│   ├── layout.tsx                    # Root layout with Geist fonts and site metadata.
│   └── page.tsx                      # Landing page route that composes LandingTemplate, Hero, and FeatureGrid.
├── components/
│   ├── atoms/
│   │   ├── Button.tsx                # Shared button with active, disabled, and focus styles.
│   │   ├── ButtonLink.tsx            # Next.js link styled as a primary or secondary button.
│   │   ├── Card.tsx                  # Shared rounded, bordered surface container.
│   │   ├── Icon.tsx                  # Inline SVG icon set and IconName type.
│   │   ├── Input.tsx                 # Shared input styling and native input props.
│   │   └── Skeleton.tsx              # Pulsing placeholder block for loading states.
│   ├── molecules/
│   │   ├── ChartTypeSwitcher.tsx     # Accessible group of bar, line, and pie toggle buttons.
│   │   ├── ErrorState.tsx            # Alert card with an error message and retry button.
│   │   ├── FeatureCard.tsx           # Landing card with an icon, title, and description.
│   │   ├── SidebarNavItem.tsx        # Sidebar link or disabled navigation placeholder.
│   │   ├── StatCard.tsx              # KPI card with optional change indicator and hint.
│   │   ├── ThresholdFilter.tsx       # Labelled minimum-sales number input and Clear button.
│   │   └── YearSelector.tsx          # Accessible group of year toggle buttons.
│   ├── organisms/
│   │   ├── DashboardShell.tsx        # Client shell that manages the mobile drawer and dashboard frame.
│   │   ├── FeatureGrid.tsx           # Landing section containing the three feature cards.
│   │   ├── Hero.tsx                  # Landing hero text, CTA, and decorative CSS bar preview.
│   │   ├── MobileDrawer.tsx          # Accessible slide-in navigation drawer for smaller screens.
│   │   ├── SalesBarChart.tsx         # Recharts monthly sales bar chart.
│   │   ├── SalesDashboard.tsx        # Client dashboard orchestrating data, KPIs, filters, and chart switching.
│   │   ├── SalesLineChart.tsx        # Recharts monthly sales line chart.
│   │   ├── SalesPieChart.tsx         # Recharts monthly sales pie chart.
│   │   ├── Sidebar.tsx               # Desktop sidebar wrapper.
│   │   ├── SidebarContent.tsx        # Shared sidebar branding and navigation for desktop and drawer.
│   │   └── Topbar.tsx                # Dashboard top bar with menu trigger, mock data badge, and avatar.
│   └── templates/
│       ├── DashboardTemplate.tsx     # Wraps dashboard pages in DashboardShell.
│       └── LandingTemplate.tsx       # Landing page header, main content area, and footer.
├── data/
│   └── sales.ts                      # Mock monthly sales for 2022, 2023, and 2024.
├── hooks/
│   └── useSalesData.ts               # Client hook that fetches `/api/sales` with abort and retry support.
├── lib/
│   ├── format.ts                     # Compact number and percentage formatters.
│   └── sales.ts                      # KPI, growth, threshold parsing, and threshold filtering helpers.
└── types/
    └── sales.ts                      # SalesYear, ChartType, MonthlySale, and SalesData types.
```

### Atomic Design Layers

- **Atoms:** Small, reusable UI primitives with no business logic: `Button`, `ButtonLink`, `Card`, `Icon`, `Input`, and `Skeleton`.
- **Molecules:** Focused combinations of atoms: `ChartTypeSwitcher`, `ErrorState`, `FeatureCard`, `SidebarNavItem`, `StatCard`, `ThresholdFilter`, and `YearSelector`.
- **Organisms:** Larger interface sections and interactive containers: `DashboardShell`, `FeatureGrid`, `Hero`, `MobileDrawer`, `SalesBarChart`, `SalesDashboard`, `SalesLineChart`, `SalesPieChart`, `Sidebar`, `SidebarContent`, and `Topbar`.
- **Templates:** Page-level layout frames that place content without owning data: `DashboardTemplate` and `LandingTemplate`.

## Data Source

All sales figures in this project are mock data created for this assessment. They are not real company figures and should not be used for business analysis.

The assessment task suggested Kaggle sales data. The Kaggle "Superstore Sales" dataset (`rohitsahoo/sales-forecasting`, [https://www.kaggle.com/datasets/rohitsahoo/sales-forecasting](https://www.kaggle.com/datasets/rohitsahoo/sales-forecasting)) covers 2015 to 2018, so it could not provide data for 2022 to 2024. Mock monthly values were created for those three years instead.

The data shape in `src/types/sales.ts` is:

```ts
export type SalesYear = 2022 | 2023 | 2024;

export type ChartType = "bar" | "line" | "pie";

export interface MonthlySale {
  month: string;
  sales: number;
}

export type SalesData = Record<SalesYear, MonthlySale[]>;
```

The data lives in `src/data/sales.ts`, which exports `salesByYear` as a `Record<SalesYear, MonthlySale[]>`. Each year contains 12 entries, from January through December. Only the `/api/sales` route handler imports this file; the dashboard receives the data through the API.

## API Reference

### `GET /api/sales`

Returns the complete sales dataset for all three years. The endpoint takes no request body or query parameters.

**Success response:** `200 OK` with a JSON body matching `SalesData`.

Abbreviated example (each year contains 12 monthly entries in the actual response):

```json
{
  "2022": [
    { "month": "Jan", "sales": 18400 },
    { "month": "Feb", "sales": 12100 }
  ],
  "2023": [
    { "month": "Jan", "sales": 20100 },
    { "month": "Feb", "sales": 14800 }
  ],
  "2024": [
    { "month": "Jan", "sales": 24300 },
    { "month": "Feb", "sales": 17600 }
  ]
}
```

**Error response:** `500 Internal Server Error` when the handler fails.

```json
{
  "message": "Unable to load sales data."
}
```

## Application Routes

| Route | Method | Description |
| --- | --- | --- |
| `/` | GET | Landing page with the hero section, feature cards, and links to the dashboard. |
| `/dashboard` | GET | Interactive sales dashboard with KPIs, filters, and charts. |
| `/api/sales` | GET | JSON endpoint returning the full mock sales dataset. |

## Installation and Setup

### Prerequisites

- Node.js 18.18 or later (20 LTS recommended)
- npm
- Git

### Steps

1. Clone the repository. This creates a directory named `SalesDashboard`.

   ```bash
   git clone https://github.com/asif213067/SalesDashboard.git
   cd SalesDashboard
   ```

2. Install dependencies.

   ```bash
   npm install
   ```

3. Start the development server.

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in a browser. The dashboard is available at [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

No environment variables or `.env` file are required.

## Available Scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `npm run dev` | `next dev --turbopack` | Start the development server with Turbopack. |
| `npm run build` | `next build --turbopack` | Create a production build. |
| `npm run start` | `next start` | Serve the production build. |
| `npm run lint` | `eslint` | Run ESLint checks. |

## Deployment

The project is deployed on Vercel at [https://salesdashboard-by-asif.vercel.app](https://salesdashboard-by-asif.vercel.app).

To deploy a copy:

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Keep the detected Next.js settings and default build settings.
4. Deploy. No environment variables are required.

## Design Decisions

- **Fetch all years once:** `/api/sales` returns 2022, 2023, and 2024 in a single response, and `useSalesData` stores the complete dataset. Changing the year, chart type, or threshold operates on already-loaded data without additional requests, and year-over-year growth can be calculated from the adjacent year.
- **Threshold filters only the chart:** KPI cards always summarize the full selected year, while the minimum-sales threshold narrows only the chart dataset and the visible-month count. This keeps headline metrics stable while users explore subsets of the chart.
- **Server landing page, client charts:** The landing page uses server components because it needs no hooks, state, or chart library. Client directives are confined to the interactive dashboard pieces that require state, effects, browser APIs, or Recharts, keeping the charting code scoped to `/dashboard`.

## Known Limitations

- **Mock data only:** The dataset contains 36 monthly records across 2022 to 2024. There is no database, persistence layer, or live data source.
- **Disabled navigation placeholders:** Analytics, Reports, and Settings appear in the sidebar as disabled items and do not link to pages.
- **Single dashboard page:** `/dashboard` is the only dashboard view. There are no additional analytics or reports pages and no authentication or user accounts.
- **Audit advisories left unchanged:** `npm audit` currently reports two advisories: moderate for Next.js via PostCSS and high for PostCSS. The suggested fix requires a major upgrade to Next.js 16, so they were left unchanged to avoid breaking upgrades.

## Troubleshooting

### Port 3000 is already in use

Stop the other process using port 3000, or start the app on another port and open that address:

```bash
npm run dev -- -p 3001
```

Then visit [http://localhost:3001](http://localhost:3001).

### Node.js version is too old

Run `node -v` and confirm the version is Node.js 18.18 or later (20 LTS recommended). Upgrade Node.js if the installed version is older.

### Chart area is blank

Recharts uses `ResponsiveContainer`, which requires a parent with an explicit height. Each chart is wrapped in a container with `h-80 w-full`; keep that height if you change the chart wrapper.

### `/api/sales` returns a 500 error

The route returns a 500 response with `{ "message": "Unable to load sales data." }` when the handler throws. Check the terminal or server logs for the underlying error, confirm `src/data/sales.ts` and the route handler are intact, and request `/api/sales` directly. On the dashboard, use the "Try again" button to retry after resolving the issue.

## Author

**Asif Hosen** — Full-Stack Developer

- Portfolio: [https://asif-hosen.vercel.app/](https://asif-hosen.vercel.app/)
- GitHub: [https://github.com/asif213067](https://github.com/asif213067)
- LinkedIn: [https://www.linkedin.com/in/asif-hosen/](https://www.linkedin.com/in/asif-hosen/)

## License

This project was built for an assessment and portfolio demonstration.
