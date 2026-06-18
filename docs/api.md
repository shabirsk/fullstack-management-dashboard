# Management Dashboard API Documentation

Base URL: `http://localhost:5000/api`

## Authentication
No authentication required.

## Endpoints

### Categories

#### GET /api/categories
Returns all categories.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Technology"
    }
  ]
}
```

### Records

#### GET /api/records
List records with optional search/filter.

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| search | string | Search by name or ID |
| status | string | Filter by status (active, completed, pending) |
| category_id | int | Filter by category ID |

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Alice Johnson",
      "email": "alice@example.com",
      "category_id": 1,
      "category_name": "Technology",
      "status": "active",
      "description": "Senior software engineer...",
      "created_at": "2026-06-18T12:00:00.000Z",
      "updated_at": "2026-06-18T12:00:00.000Z"
    }
  ]
}
```

#### GET /api/records/:id
Get a single record by ID.

#### POST /api/records
Create a new record.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "category_id": 1,
  "status": "active",
  "description": "Description text"
}
```

#### PUT /api/records/:id
Update an existing record.

#### DELETE /api/records/:id
Delete a record.

### Dashboard

#### GET /api/dashboard/analytics
Get dashboard statistics and chart data.

**Response:**
```json
{
  "success": true,
  "data": {
    "stats": {
      "total": 20,
      "active": 8,
      "completed": 6,
      "pending": 6
    },
    "category_distribution": [
      { "name": "Technology", "count": 4 }
    ],
    "status_distribution": [
      { "status": "active", "count": 8 }
    ],
    "monthly_trend": [
      { "month": "2026-06", "count": 20 }
    ]
  }
}
```

## Error Responses

All errors return:
```json
{
  "success": false,
  "error": {
    "message": "Error description"
  }
}
```
