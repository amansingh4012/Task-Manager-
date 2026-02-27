# CLAUDE.md - AI Agent Guidance File

This file provides guidance for AI agents working on the Task Manager project.

## Project Context

This is a full-stack task management application designed as an assessment project. It demonstrates:
- RESTful API design with Flask
- React frontend with hooks
- Relational database modeling
- Clean code architecture

## Code Standards

### Python/Flask Backend

```python
# Follow PEP 8 style guidelines
# Use type hints where beneficial
# Document functions with docstrings

def create_task(data: dict) -> Task:
    """
    Create a new task from provided data.
    
    Args:
        data: Dictionary containing task fields
        
    Returns:
        Created Task instance
    """
    pass
```

**Patterns to follow:**
- Use Flask application factory pattern (`create_app()`)
- Keep routes in the main app file for simplicity (scale to blueprints if needed)
- Use SQLAlchemy ORM for all database operations
- Return JSON responses with appropriate HTTP status codes
- Handle errors with proper error handlers

**Avoid:**
- Raw SQL queries (use ORM)
- Hardcoded configuration values
- Global mutable state
- Circular imports

### JavaScript/React Frontend

```javascript
// Use functional components with hooks
// Destructure props
// Use async/await for API calls

const TaskItem = ({ task, onToggle, onDelete }) => {
  const handleToggle = async () => {
    await onToggle(task.id);
  };
  
  return (/* JSX */);
};
```

**Patterns to follow:**
- Functional components only (no class components)
- Custom hooks for reusable logic
- Centralized API calls in api.js
- CSS classes follow BEM-like naming (component-element-modifier)
- Handle loading and error states gracefully

**Avoid:**
- Inline styles (except for dynamic values)
- Direct DOM manipulation
- Prop drilling beyond 2 levels
- Unnecessary re-renders

## File Organization

```
backend/
├── app.py           # Entry point, routes, app factory
├── config.py        # Environment-specific configurations
├── models.py        # Database models only
└── requirements.txt # Pin major versions

frontend/src/
├── App.js           # Main component with state
├── api.js           # API service layer
├── index.js         # React entry point
└── index.css        # All styles (keep simple)
```

## API Design Principles

1. **Consistent Response Format**
```json
// Success
{ "id": 1, "title": "Task", ... }

// Error
{ "error": "Description of error" }
```

2. **HTTP Status Codes**
- 200: Success
- 201: Created
- 400: Bad Request
- 404: Not Found
- 500: Server Error

3. **Query Parameters for Filtering**
```
GET /api/tasks?completed=true&priority=high&category_id=1
```

## Database Schema

```
categories
├── id (PK)
├── name (UNIQUE)
├── color
└── created_at

tasks
├── id (PK)
├── title
├── description
├── completed
├── priority
├── due_date
├── category_id (FK -> categories.id)
├── created_at
└── updated_at
```

## Testing Guidelines

When adding tests:
- Backend: Use pytest with Flask test client
- Frontend: Use React Testing Library
- Test happy paths first, then edge cases

## Common Tasks

### Adding a New API Endpoint

1. Add route to `app.py`:
```python
@app.route('/api/new-endpoint', methods=['GET'])
def new_endpoint():
    # Implementation
    return jsonify(data)
```

2. Add API function to `frontend/src/api.js`:
```javascript
export const newAPI = {
  get: () => api.get('/new-endpoint'),
};
```

### Adding a New Database Field

1. Update model in `models.py`
2. Update `to_dict()` method
3. Delete `tasks.db` to regenerate (or use migrations)
4. Update relevant API endpoints
5. Update frontend form and display

### Adding a New React Component

1. Create component in `App.js` (or separate file if complex)
2. Use functional component with hooks
3. Add corresponding CSS classes
4. Handle loading/error states

## Constraints

- Keep the application simple and demonstrable
- Prioritize clarity over cleverness
- Use standard libraries (avoid exotic dependencies)
- Maintain separation between frontend and backend
- Ensure the application works offline with SQLite

## Extension Points

The codebase is designed for easy extension:

1. **Authentication**: Add Flask-JWT-Extended
2. **File Uploads**: Add Flask-Uploads for attachments
3. **Real-time**: Add Flask-SocketIO
4. **Caching**: Add Flask-Caching with Redis
5. **Search**: Add full-text search with Elasticsearch

## Prompting Tips for AI

When asking for help with this codebase:

- Specify the file you're working in
- Mention if you need frontend or backend changes
- Provide context about what you've tried
- Ask for explanations if patterns are unclear

Example good prompt:
> "Add a 'tags' feature to tasks. Tasks should support multiple tags. Update the backend models, API endpoints, and frontend UI."

Example poor prompt:
> "Make it better"
