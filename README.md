# Task Manager Application

A full-stack task management application built with Flask (Python) backend and React frontend.

## 📋 Overview

Task Manager is a productivity application that allows users to create, organize, and track their tasks. It features category-based organization, priority levels, due dates, and comprehensive filtering options.

## 🏗️ Architecture

### System Architecture
```
┌─────────────────┐     HTTP/REST      ┌─────────────────┐
│                 │  ◄───────────────► │                 │
│  React Frontend │                    │  Flask Backend  │
│   (Port 3000)   │                    │   (Port 5000)   │
│                 │                    │                 │
└─────────────────┘                    └────────┬────────┘
                                                │
                                                ▼
                                       ┌─────────────────┐
                                       │                 │
                                       │     SQLite      │
                                       │    Database     │
                                       │                 │
                                       └─────────────────┘
```

### Tech Stack
- **Backend**: Python 3.x + Flask 3.0
- **Frontend**: React 18 with Hooks
- **Database**: SQLite (easily switchable to PostgreSQL)
- **Styling**: Custom CSS with modern design patterns

## 🗂️ Project Structure

```
task-manager/
├── backend/
│   ├── app.py           # Main Flask application with all routes
│   ├── config.py        # Configuration classes for different environments
│   ├── models.py        # SQLAlchemy database models
│   ├── requirements.txt # Python dependencies
│   └── .env.example     # Environment variables template
├── frontend/
│   ├── public/
│   │   └── index.html   # HTML entry point
│   ├── src/
│   │   ├── App.js       # Main React component
│   │   ├── api.js       # API service layer
│   │   ├── index.js     # React entry point
│   │   └── index.css    # Global styles
│   └── package.json     # Node dependencies
├── README.md            # This file
├── CLAUDE.md            # AI guidance file
└── ARCHITECTURE.md      # Detailed architecture documentation
```

## ⚙️ Key Technical Decisions

### 1. Database Choice: SQLite
**Decision**: Using SQLite for development with easy migration path to PostgreSQL.

**Rationale**:
- Zero-configuration setup for development
- Single file storage simplifies deployment
- SQLAlchemy ORM makes database switching trivial
- Sufficient for demo/small-scale applications

### 2. State Management: React Hooks
**Decision**: Using React's built-in useState and useEffect hooks instead of Redux.

**Rationale**:
- Application state is relatively simple
- Reduces bundle size and complexity
- Hooks provide sufficient state management for this scale
- Easier to understand and maintain

### 3. API Design: RESTful Architecture
**Decision**: Standard REST endpoints with JSON responses.

**Rationale**:
- Industry standard, well-understood patterns
- Easy to test and debug
- Clear separation between frontend and backend
- Enables future mobile app integration

### 4. CSS Approach: Custom CSS
**Decision**: Custom CSS instead of UI frameworks like Tailwind or Bootstrap.

**Rationale**:
- Full control over styling
- No framework learning curve
- Smaller bundle size
- Demonstrates CSS proficiency

### 5. Flask Application Factory Pattern
**Decision**: Using `create_app()` factory function.

**Rationale**:
- Enables multiple configurations (dev/test/prod)
- Facilitates testing with different configs
- Standard Flask best practice
- Supports blueprint extensions

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the Flask server
python app.py
```

The backend will start at `http://localhost:5000`

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will start at `http://localhost:3000`

## 📡 API Endpoints

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (with filtering) |
| GET | `/api/tasks/:id` | Get specific task |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| PATCH | `/api/tasks/:id/toggle` | Toggle completion |

### Categories
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | Get all categories |
| POST | `/api/categories` | Create category |
| PUT | `/api/categories/:id` | Update category |
| DELETE | `/api/categories/:id` | Delete category |

### Statistics
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stats` | Get task statistics |

## 🎯 Features

- ✅ Create, read, update, delete tasks
- ✅ Task categorization with colors
- ✅ Priority levels (High, Medium, Low)
- ✅ Due date tracking with overdue indicators
- ✅ Task completion toggle
- ✅ Search and filter functionality
- ✅ Dashboard statistics
- ✅ Responsive design
- ✅ Toast notifications

## 🛡️ Security Considerations

- CORS enabled for development (restrict in production)
- Input validation on all endpoints
- SQL injection prevention via SQLAlchemy ORM
- Environment variables for sensitive configuration

## 🔄 Extension Approach

### Adding Authentication
1. Add Flask-Login or Flask-JWT-Extended
2. Create User model with relationship to Tasks
3. Protect routes with decorators
4. Add login/register UI components

### Adding Real-time Updates
1. Integrate Flask-SocketIO
2. Emit events on task changes
3. Subscribe to events in React
4. Update UI in real-time

### Scaling Database
1. Update DATABASE_URL to PostgreSQL connection string
2. Run migrations with Flask-Migrate
3. No code changes required due to ORM abstraction

## ⚠️ Known Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| SQLite concurrency limits | Use PostgreSQL for production |
| No authentication | Add JWT-based auth before production |
| No input sanitization for XSS | Add DOMPurify for user content |
| API rate limiting absent | Add Flask-Limiter |

## 🤖 AI Usage

This project was developed with AI assistance (GitHub Copilot/Claude). AI was used for:
- Generating boilerplate code structure
- Writing CSS styles
- Creating API endpoint handlers
- Code documentation
- Error handling patterns

All AI-generated code was reviewed and modified as needed.

## 📝 License

MIT License - feel free to use this project as a starting point for your own applications.
