# doHub API Documentation

## Overview

The doHub API provides a complete backend for the task management application. It supports all the features available in the frontend including task management, filtering, timers, and analytics.

## Base URL

```
http://localhost:5000/api
```

## Authentication

Currently, the API does not require authentication. All endpoints are publicly accessible.

## Task Model

```typescript
interface Task {
  id: string;
  title: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  category: string;
  tags: string[];
  dueDate?: string; // ISO date string
  estimatedTime?: number; // minutes
  actualTime?: number; // minutes
  timeStarted?: string; // ISO date string
  isRecurring?: boolean;
  recurringPattern?: 'daily' | 'weekly' | 'monthly';
  subtasks?: SubTask[];
  notes?: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

interface SubTask {
  id: string;
  text: string;
  completed: boolean;
}
```

## Endpoints

### Get All Tasks

**GET** `/tasks`

Get all tasks with optional filtering, sorting, and pagination.

**Query Parameters:**
- `searchText` (string): Search across title, text, category, and tags
- `priority` (string): Filter by priority ('low', 'medium', 'high')
- `category` (string): Filter by category
- `status` (string): Filter by status ('completed', 'pending', 'overdue')
- `tags` (string|string[]): Filter by tags
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 50, max: 100)
- `sortBy` (string): Field to sort by (default: 'createdAt')
- `sortOrder` (string): Sort order ('asc' or 'desc', default: 'desc')

**Example:**
```bash
GET /api/tasks?searchText=react&priority=high&status=pending&page=1&limit=10
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "total": 15,
  "page": 1,
  "pages": 2,
  "data": [...]
}
```

### Get Task Statistics

**GET** `/tasks/stats`

Get overall task statistics and analytics.

**Response:**
```json
{
  "success": true,
  "data": {
    "total": 25,
    "completed": 10,
    "overdue": 3,
    "highPriority": 5,
    "recent": 8,
    "dueSoon": 2,
    "pending": 15
  }
}
```

### Get Single Task

**GET** `/tasks/:id`

Get a single task by ID.

**Response:**
```json
{
  "success": true,
  "data": {...}
}
```

### Create Task

**POST** `/tasks`

Create a new task.

**Body:**
```json
{
  "title": "Complete project",
  "text": "Finish the main functionality",
  "priority": "high",
  "category": "Development",
  "tags": ["react", "javascript"],
  "dueDate": "2024-12-31",
  "estimatedTime": 120,
  "subtasks": [
    {"text": "Setup", "completed": false},
    {"text": "Implementation", "completed": false}
  ],
  "notes": "Important task"
}
```

**Response:**
```json
{
  "success": true,
  "data": {...}
}
```

### Update Task

**PUT** `/tasks/:id`

Update an existing task.

**Body:** (Same as create, partial updates supported)

**Response:**
```json
{
  "success": true,
  "data": {...}
}
```

### Delete Task

**DELETE** `/tasks/:id`

Delete a task.

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

### Start Timer

**POST** `/tasks/:id/timer/start`

Start the timer for a task.

**Response:**
```json
{
  "success": true,
  "data": {...},
  "message": "Timer started"
}
```

### Stop Timer

**POST** `/tasks/:id/timer/stop`

Stop the timer and record time spent.

**Response:**
```json
{
  "success": true,
  "data": {...},
  "message": "Timer stopped and time recorded"
}
```

### Clear All Tasks

**DELETE** `/tasks`

Clear all tasks (development only).

**Response:**
```json
{
  "success": true,
  "message": "All tasks cleared",
  "data": {}
}
```

## Error Handling

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "fieldName",
      "message": "Validation error message",
      "value": "invalidValue"
    }
  ],
  "statusCode": 400
}
```

## Common Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (Validation errors)
- `404` - Not Found
- `500` - Internal Server Error

## Running the Server

1. Install dependencies:
```bash
cd doHub-serverside
npm install
```

2. Start MongoDB locally

3. Set up environment variables (copy .env.example to .env if needed)

4. Run the server:
```bash
# Development with auto-reload
npm run dev

# Production
npm start

# Seed database with sample data
npm run seed
```

## Environment Variables

- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `MONGODB_URI` - MongoDB connection string
- `FRONTEND_URL` - CORS origin for frontend
- `API_PREFIX` - API route prefix (default: /api)

## Features Supported

- ✅ Task CRUD operations
- ✅ Advanced filtering and search
- ✅ Priority levels (low, medium, high)
- ✅ Categories and tags
- ✅ Due dates and overdue detection
- ✅ Time tracking with start/stop timers
- ✅ Subtasks with completion tracking
- ✅ Recurring tasks
- ✅ Task statistics and analytics
- ✅ Input validation
- ✅ Error handling
- ✅ CORS support
- ✅ Pagination
- ✅ Sorting