# Architecture Documentation

## System Overview

The Task Manager is a three-tier web application following a client-server architecture with a relational database backend.

```
┌─────────────────────────────────────────────────────────────────────┐
│                        PRESENTATION TIER                             │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                     React Application                        │    │
│  │  ┌──────────┐  ┌───────────┐  ┌────────────┐  ┌──────────┐ │    │
│  │  │   App    │  │ TaskList  │  │ TaskForm   │  │ Sidebar  │ │    │
│  │  └────┬─────┘  └─────┬─────┘  └─────┬──────┘  └────┬─────┘ │    │
│  │       │              │              │              │        │    │
│  │       └──────────────┴──────────────┴──────────────┘        │    │
│  │                           │                                  │    │
│  │                    ┌──────┴──────┐                          │    │
│  │                    │   api.js    │  (Axios HTTP Client)     │    │
│  │                    └──────┬──────┘                          │    │
│  └───────────────────────────┼──────────────────────────────────┘    │
│                              │ HTTP/REST                             │
└──────────────────────────────┼───────────────────────────────────────┘
                               │
┌──────────────────────────────┼───────────────────────────────────────┐
│                        APPLICATION TIER                              │
│  ┌───────────────────────────┼──────────────────────────────────┐   │
│  │                     Flask Application                         │   │
│  │                           │                                   │   │
│  │  ┌────────────────────────┴────────────────────────────┐     │   │
│  │  │                   Route Handlers                     │     │   │
│  │  │  /api/tasks  /api/categories  /api/stats  /api/health│     │   │
│  │  └────────────────────────┬────────────────────────────┘     │   │
│  │                           │                                   │   │
│  │  ┌────────────────────────┴────────────────────────────┐     │   │
│  │  │               SQLAlchemy ORM Models                  │     │   │
│  │  │         Task Model    │    Category Model            │     │   │
│  │  └────────────────────────┬────────────────────────────┘     │   │
│  └───────────────────────────┼──────────────────────────────────┘   │
│                              │ SQL                                   │
└──────────────────────────────┼───────────────────────────────────────┘
                               │
┌──────────────────────────────┼───────────────────────────────────────┐
│                          DATA TIER                                   │
│  ┌───────────────────────────┼──────────────────────────────────┐   │
│  │                      SQLite Database                          │   │
│  │  ┌─────────────────┐    ┌─────────────────┐                  │   │
│  │  │   categories    │◄───│     tasks       │                  │   │
│  │  │  - id (PK)      │    │  - id (PK)      │                  │   │
│  │  │  - name         │    │  - title        │                  │   │
│  │  │  - color        │    │  - description  │                  │   │
│  │  │  - created_at   │    │  - completed    │                  │   │
│  │  └─────────────────┘    │  - priority     │                  │   │
│  │                         │  - due_date     │                  │   │
│  │                         │  - category_id  │                  │   │
│  │                         │  - created_at   │                  │   │
│  │                         │  - updated_at   │                  │   │
│  │                         └─────────────────┘                  │   │
│  └──────────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────────┘
```

## Component Details

### Frontend (React)

**State Management Flow:**
```
User Action → Event Handler → API Call → Update State → Re-render
```

**Component Hierarchy:**
```
App (State Container)
├── Header (Stats Display)
├── Sidebar
│   ├── Add Task Button
│   ├── Category List
│   └── Quick Stats
├── Task List Section
│   ├── Search Input
│   ├── Filter Buttons
│   └── Task Items (map)
│       └── TaskItem
├── TaskFormModal (conditional)
├── CategoryFormModal (conditional)
└── Toast Container
```

### Backend (Flask)

**Request Processing Flow:**
```
HTTP Request → CORS Check → Route Match → Handler → Database → JSON Response
```

**Error Handling Chain:**
```
try:
    Process Request
except ValidationError:
    400 Bad Request
except NotFound:
    404 Not Found
except Exception:
    500 Internal Server Error
```

## Data Flow

### Creating a Task
```
1. User fills TaskFormModal
2. Form submits → handleSaveTask()
3. taskAPI.create(data) sends POST to /api/tasks
4. Flask receives, validates, creates Task model
5. Database INSERT operation
6. Return JSON response with created task
7. Frontend fetchData() refreshes all lists
8. Toast notification shown
```

### Filtering Tasks
```
1. User clicks filter button or types search
2. filterStatus/searchQuery state updates
3. filteredTasks computed from tasks array
4. TaskItem components re-render with filtered data
5. No API call needed (client-side filtering)
```

## Database Design

### Entity Relationship Diagram
```
┌─────────────────┐       ┌─────────────────┐
│   CATEGORIES    │       │     TASKS       │
├─────────────────┤       ├─────────────────┤
│ * id (PK)       │───┐   │ * id (PK)       │
│   name          │   │   │   title         │
│   color         │   │   │   description   │
│   created_at    │   │   │   completed     │
└─────────────────┘   │   │   priority      │
                      │   │   due_date      │
                      └──►│   category_id   │
                          │   created_at    │
                          │   updated_at    │
                          └─────────────────┘
```

### Relationships
- **Category → Tasks**: One-to-Many
- Tasks can exist without a category (nullable FK)
- Deleting a category deletes all its tasks (CASCADE)

## API Design

### RESTful Conventions
| Operation | HTTP Method | Endpoint Pattern |
|-----------|-------------|------------------|
| List | GET | /api/resources |
| Read | GET | /api/resources/:id |
| Create | POST | /api/resources |
| Update | PUT | /api/resources/:id |
| Delete | DELETE | /api/resources/:id |
| Custom | PATCH | /api/resources/:id/action |

### Response Patterns
```json
// Single Resource
{
  "id": 1,
  "title": "Task Title",
  "completed": false,
  "category": { "id": 1, "name": "Work", "color": "#EF4444" }
}

// Collection
[
  { "id": 1, ... },
  { "id": 2, ... }
]

// Error
{
  "error": "Resource not found"
}
```

## Security Considerations

### Current Implementation
- CORS enabled for development
- Input validation via Flask/ORM
- SQL injection prevented by SQLAlchemy

### Production Recommendations
1. Add authentication (JWT/Session)
2. Implement rate limiting
3. Add CSRF protection
4. Restrict CORS origins
5. Use HTTPS only
6. Add input sanitization for XSS

## Scalability Path

### Horizontal Scaling
```
                    ┌─────────────────┐
                    │  Load Balancer  │
                    └────────┬────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
┌───────┴───────┐   ┌───────┴───────┐   ┌───────┴───────┐
│  Flask App 1  │   │  Flask App 2  │   │  Flask App 3  │
└───────┬───────┘   └───────┬───────┘   └───────┬───────┘
        │                    │                    │
        └────────────────────┼────────────────────┘
                             │
                    ┌────────┴────────┐
                    │   PostgreSQL    │
                    │   (Primary)     │
                    └────────┬────────┘
                             │
                    ┌────────┴────────┐
                    │   PostgreSQL    │
                    │   (Replica)     │
                    └─────────────────┘
```

### Recommended Upgrades
1. **SQLite → PostgreSQL**: Better concurrency, features
2. **Add Redis**: Caching, sessions, rate limiting
3. **Add Celery**: Background job processing
4. **Add Nginx**: Reverse proxy, static files
5. **Dockerize**: Container deployment

## Testing Strategy

### Backend Testing
```python
# test_app.py
def test_create_task(client):
    response = client.post('/api/tasks', json={'title': 'Test'})
    assert response.status_code == 201
    assert response.json['title'] == 'Test'
```

### Frontend Testing
```javascript
// App.test.js
test('renders task list', () => {
  render(<App />);
  expect(screen.getByText('Task Manager')).toBeInTheDocument();
});
```

## Deployment Options

### Option 1: Traditional VPS
- Deploy Flask with Gunicorn
- Serve React build with Nginx
- PostgreSQL on same server

### Option 2: Cloud Platform
- Backend: Heroku, Render, Railway
- Frontend: Vercel, Netlify
- Database: Managed PostgreSQL

### Option 3: Containerized
- Docker Compose for local
- Kubernetes for production
- Managed database service
