# AGENTS.md

## Project

Lead Management System Admin Dashboard

This is an internal business dashboard used by sales teams and administrators to manage leads, monitor lead status, track performance, and perform operational activities.

The dashboard must prioritize clarity, speed, readability, and business usability over visual creativity.

---

## Design Principles

Always prefer:

* Professional appearance
* High information density
* Fast navigation
* Clean layouts
* Business-focused UI


## Technology Stack

Frontend:

* React
* JavaScript
* React Router
* Fetch API
* CSS Variables from index.css

Do not use:

* TypeScript
* Axios

---

## API Communication

Use Fetch API.

Authenticated requests must use:

credentials: "include"

Example:

fetch("/api/leads", {
credentials: "include"
})

Authentication uses HttpOnly Cookies.

Never store JWT in:

* localStorage
* sessionStorage

---

## Theme System

Use color tokens defined in:

src/index.css

Never hardcode colors inside components.

Always use CSS variables from index.css.

All components, charts, badges, cards, tables, sidebar, and authentication pages must follow the design system defined in index.css.

---

## Sidebar

Collapsible sidebar.

Menu:

* Dashboard
* Leads

Bottom Section:

* User Name

No email.
No role.
No extra navigation items.

---

## Dashboard Purpose

Dashboard is an analytics page.

Leads page is a management page.

Do not mix analytics and CRUD operations.

Analytics belong only in Dashboard.

Search and Filters belong only in Leads page.


## Layout

Use:

Sidebar + Content Layout

Sidebar Width:
240px

Top Navbar Height:
64px

Content Area:
Responsive

Use dashboard cards and data tables.

---

## Spacing Rules

Padding:
12px to 16px

Card Padding:
16px

Grid Gap:
12px

Section Gap:
16px

Avoid excessive whitespace.

Dashboard should feel information-rich.

---

## Typography

Font:
Inter

Heading:
600 Weight

Body:
400 Weight

Small Labels:
500 Weight

No decorative fonts.

---

## Components

Required Components:

* Sidebar Navigation
* Top Navigation
* KPI Cards
* Lead Table
* Search
* Filters
* Pagination
* Status Badges
* Modals
* Forms
* Confirmation Dialogs

---

## KPI Cards

Display:

* Total Leads
* New Leads
* Qualified Leads
* Converted Leads
* Lost Leads

Cards should be compact.

---

## Tables

Primary focus of dashboard.

Requirements:

* Sortable columns
* Search
* Pagination
* Filters
* Row actions

Tables should occupy most of the page.

---

## Status Colors

New:
Blue

Contacted:
Yellow

Qualified:
Green

Converted:
Green

Lost:
Red

---

## Animations

Keep minimal.

Allowed:

* Hover transitions
* Button feedback
* Modal transitions

Avoid:

* Scroll animations
* Parallax
* Complex motion effects

---

## Security Requirements

Authentication uses HttpOnly Cookies.

Never store JWT in:

* localStorage
* sessionStorage

All API requests must include credentials.

Axios Configuration:

withCredentials: true

Authentication state should be determined by backend validation and protected route checks.

Prefer secure cookie-based authentication.

---

## Dashboard Analytics

Dashboard is not a CRUD page.

Dashboard is an analytics page.

Display:

KPI Cards
Lead Status Pie Chart
Lead Status Bar Chart
Conversion Funnel
Recent Leads

Analytics should be calculated from API data.

## Leads Module

The Leads page is responsible for:

List Leads
Create Lead
Edit Lead
Delete Lead
Update Status
Filter Leads

This page contains the primary data table.

---

## Mobile

Tablet Friendly

Desktop First

Sidebar collapses into drawer on mobile.

---

## AI Workflow

Before generating UI:

1. Understand available APIs.
2. Understand user roles.
3. Design information architecture.
4. Generate page structure.
5. Connect frontend with backend APIs.
6. Optimize for business workflows.

Never redesign without business justification.
