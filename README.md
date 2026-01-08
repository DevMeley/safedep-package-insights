# SafeDep Public Package Scan Report

This project is a Next.js application that displays security insights for open-source packages using SafeDep APIs.  
It implements the UI as per the provided Figma design and supports dynamic routing for package ecosystem, name, and version.

---

## URL Structure

/p/{ecosystem}/{name}/{version}

Example:
http://localhost:3000/p/npm/nextjs/15.5.4

---

## Tech Stack

- Next.js (App Router, Server Components, Server Actions)
- TypeScript
- Tailwind CSS
- shadcn/ui
- SafeDep Insights & Malysis APIs

> Note: The application is built using the latest stable version of Next.js App Router and follows patterns compatible with Next.js 16 features such as Server Actions.

---

## Features

- Dynamic package routing
- Server Actions for secure API communication
- Graceful handling of missing or unavailable package data
- Modular, reusable UI components
- Tabs for Overview, Insights, Malysis, and Dependencies
- Clean UI aligned with the provided Figma design

---

## Environment Variables

Create a `.env.local` file in the project root:

```env
SAFEDEP_TENANT_ID=<your-tenant-id>
SAFEDEP_API_KEY=<your-api-key>
```
--- 

## Running the Application

```
npm install

npm run dev
```
---

## Handling Missing Data

- SafeDep may not have security data available for all packages or versions.

If no data is found:
- The application displays a clear, user-friendly empty state
- The UI does not crash or degrade
- This behavior is intentional and aligns with the task requirements.


