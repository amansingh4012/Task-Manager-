# AI Prompting Rules & Coding Standards

## General Prompting Guidelines

When using AI assistance for this project, follow these rules to get better results:

### 1. Be Specific About Context
```
❌ "Fix the bug"
✅ "The task toggle in TaskItem component isn't updating the UI. The API returns success but the checkbox doesn't change."
```

### 2. Specify File and Function
```
❌ "Add validation"
✅ "Add validation to the create_task() function in backend/app.py to ensure title is not empty and priority is one of: low, medium, high"
```

### 3. Include Expected Behavior
```
❌ "Make search work"
✅ "Search should filter tasks by title (case-insensitive) and update the list in real-time as the user types"
```

## Coding Standards

### Python (Backend)

#### Naming Conventions
```python
# Classes: PascalCase
class TaskManager:
    pass

# Functions/Variables: snake_case
def get_all_tasks():
    task_count = 0

# Constants: UPPER_SNAKE_CASE
MAX_TITLE_LENGTH = 200
```

#### Docstrings
```python
def create_task(data):
    """
    Create a new task in the database.
    
    Args:
        data (dict): Task data containing:
            - title (str): Task title (required)
            - description (str): Task description (optional)
            - priority (str): Priority level (optional, default: 'medium')
    
    Returns:
        Task: The created task instance
    
    Raises:
        ValueError: If title is missing or empty
    """
    pass
```

#### Error Handling
```python
# Always handle specific exceptions
try:
    task = Task.query.get_or_404(task_id)
except SQLAlchemyError as e:
    db.session.rollback()
    return jsonify({'error': 'Database error'}), 500
```

### JavaScript/React (Frontend)

#### Naming Conventions
```javascript
// Components: PascalCase
const TaskItem = () => {};

// Functions/Variables: camelCase
const handleSubmit = () => {};
const taskCount = 0;

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = 'http://localhost:5000';
```

#### Component Structure
```javascript
// 1. Imports
import React, { useState, useEffect } from 'react';

// 2. Component Definition
const MyComponent = ({ prop1, prop2 }) => {
  // 3. State/Hooks
  const [state, setState] = useState(null);
  
  // 4. Effects
  useEffect(() => {
    // Effect logic
  }, []);
  
  // 5. Handlers
  const handleClick = () => {};
  
  // 6. Render helpers
  const renderItem = (item) => <div>{item.name}</div>;
  
  // 7. Main render
  return (
    <div className="my-component">
      {/* JSX */}
    </div>
  );
};

// 8. Export
export default MyComponent;
```

#### CSS Class Naming
```css
/* Component-based naming */
.task-item { }
.task-item-title { }
.task-item-actions { }

/* State modifiers */
.task-item.completed { }
.task-item.selected { }

/* Utility classes */
.text-center { }
.mt-1 { }  /* margin-top */
```

## API Response Standards

### Success Responses
```json
// Single item
{
  "id": 1,
  "title": "Task title",
  "completed": false
}

// Collection
[
  { "id": 1, "title": "Task 1" },
  { "id": 2, "title": "Task 2" }
]

// With metadata
{
  "data": [...],
  "meta": {
    "total": 50,
    "page": 1,
    "per_page": 10
  }
}
```

### Error Responses
```json
// Simple error
{
  "error": "Task not found"
}

// Validation errors
{
  "error": "Validation failed",
  "details": {
    "title": "Title is required",
    "priority": "Invalid priority value"
  }
}
```

## Git Commit Standards

```bash
# Format: <type>: <description>

# Types:
feat: Add task filtering by priority
fix: Correct task toggle state update
docs: Update README with API examples
style: Format code with prettier
refactor: Extract TaskItem component
test: Add unit tests for task API
chore: Update dependencies
```

## Testing Standards

### Backend Tests
```python
class TestTaskAPI:
    def test_create_task_success(self, client):
        """Test creating a task with valid data."""
        pass
    
    def test_create_task_missing_title(self, client):
        """Test that creating a task without title returns 400."""
        pass
```

### Frontend Tests
```javascript
describe('TaskItem', () => {
  it('should render task title', () => {});
  it('should call onToggle when checkbox clicked', () => {});
  it('should show completed styling when completed', () => {});
});
```

## PR Review Checklist

When reviewing or generating code:

- [ ] No hardcoded values (use constants/config)
- [ ] Error handling present
- [ ] Loading states handled
- [ ] Edge cases considered
- [ ] No console.logs in production code
- [ ] No commented-out code
- [ ] Consistent naming conventions
- [ ] No magic numbers
- [ ] Proper HTTP status codes
- [ ] Input validation present

## Security Checklist

- [ ] User input sanitized
- [ ] SQL injection prevented (use ORM)
- [ ] XSS prevention (escape output)
- [ ] CSRF tokens (for forms)
- [ ] Sensitive data not logged
- [ ] Environment variables for secrets
- [ ] CORS properly configured
- [ ] Rate limiting considered
