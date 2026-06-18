# Management Dashboard

A production-ready Full Stack CRUD Management Dashboard built with React, Express, and MySQL.

## Tech Stack

**Frontend:** React (Vite), JavaScript, HTML, CSS, Axios, React Router, Recharts, React Hot Toast
**Backend:** Node.js, Express.js
**Database:** MySQL 8.0

## Features

- **Dashboard:** Total Records, Active, Completed, Pending stats cards + charts
- **CRUD Operations:** Create, Read, Update, Delete records with confirmation modal
- **Search & Filters:** Search by name/ID, filter by status and category
- **Analytics:** Category Distribution (Pie), Status Distribution (Pie), Monthly Trend (Bar)
- **Responsive Design:** Mobile-friendly with collapsible sidebar
- **Toast Notifications:** Success/error feedback on all operations
- **Loading & Empty States:** Spinner, empty state icons, error retry buttons
- **Input Validation:** Client + server side validation with error messages

## Project Structure



## Quick Start

### Prerequisites
- Node.js v18+
- MySQL 8.0 running on localhost:3306
- npm

### 1. Database Setup

The MySQL root password is set to **root** by default. To change it, edit .

Run the schema to create the database, tables, and seed data:



### 2. Backend


Server runs on http://localhost:5000

### 3. Frontend


Frontend runs on http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Health check |
| GET | /api/categories | List categories |
| GET | /api/records | List records (search, filter) |
| GET | /api/records/:id | Get record by ID |
| POST | /api/records | Create record |
| PUT | /api/records/:id | Update record |
| DELETE | /api/records/:id | Delete record |
| GET | /api/dashboard/analytics | Dashboard analytics |

See [API Documentation](docs/api.md) for full details.

## Default Credentials

- **Database:** root / root (configurable in backend/src/config/db.js)
- No authentication required for API endpoints

## Screenshots

*Dashboard:* 4 stats cards (Total, Active, Completed, Pending), Category Pie Chart, Status Pie Chart, Monthly Trend Bar Chart
*Records:* Search bar, status/category filters, data table with edit/delete actions, create/edit modal, delete confirmation
*Analytics:* Full analytics view with summary cards and all charts
