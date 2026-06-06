# Next-Gen Learning Dashboard

A futuristic student learning dashboard built as part of a Frontend Intern Challenge.

## Overview

This project demonstrates a modern educational dashboard with a Bento Grid layout, animated interactions, and live course data fetched from Supabase.

The application focuses on performance, modularity, and user experience through the use of Server Components, reusable UI architecture, and Framer Motion animations.

## Tech Stack

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Framer Motion
* Supabase
* Lucide React

## Features

### Dashboard Layout

* Dark theme UI
* Bento Grid architecture
* Responsive design
* Sidebar navigation
* Hero welcome section
* Activity visualization tile

### Dynamic Course Cards

* Data fetched from Supabase
* Dynamic Lucide icon rendering
* Animated progress indicators
* Hover elevation effects
* Gradient card backgrounds

### Animations

* Framer Motion powered interactions
* Spring-based hover animations
* Animated progress bars
* Sidebar active-item transitions

### Loading & Error Handling

* Loading skeletons
* Error boundary support
* Graceful fallback UI

## Database Schema

Table: courses

| Column     | Type               |
| ---------- | ------------------ |
| id         | UUID / Primary Key |
| title      | Text               |
| progress   | Integer            |
| icon_name  | Text               |
| created_at | Timestamp          |

## Environment Variables

Create a `.env.local` file:

NEXT_PUBLIC_SUPABASE_URL=

NEXT_PUBLIC_SUPABASE_ANON_KEY=

## Installation

```bash
npm install
npm run dev
```

## Architectural Decisions

* Components were separated into reusable UI modules.
* Supabase is used as the backend database.
* Course cards are dynamically generated from database records.
* Framer Motion is used for all interactive animations.
* Tailwind CSS provides utility-first styling and responsive layouts.

## Challenges

* Integrating Supabase with Next.js.
* Dynamically rendering Lucide icons from database values.
* Creating reusable animated components.
* Maintaining responsiveness across different screen sizes.
