from flask import Flask, jsonify, request
from flask_cors import CORS
from config import config
from models import db, Task, Category
from datetime import datetime
import os

def create_app(config_name=None):
    """Application factory for creating Flask app instance."""
    if config_name is None:
        config_name = os.environ.get('FLASK_ENV', 'development')
    
    app = Flask(__name__)
    app.config.from_object(config[config_name])
    
    # Initialize extensions
    db.init_app(app)
    CORS(app, resources={r"/api/*": {"origins": "*"}})
    
    # Create database tables
    with app.app_context():
        db.create_all()
        # Seed default categories if none exist
        if Category.query.count() == 0:
            default_categories = [
                Category(name='Work', color='#EF4444'),
                Category(name='Personal', color='#10B981'),
                Category(name='Shopping', color='#F59E0B'),
                Category(name='Health', color='#8B5CF6'),
            ]
            db.session.add_all(default_categories)
            db.session.commit()
    
    # =====================
    # Health Check Endpoint
    # =====================
    @app.route('/api/health', methods=['GET'])
    def health_check():
        """Health check endpoint for monitoring."""
        return jsonify({'status': 'healthy', 'message': 'Task Manager API is running'})
    
    # =====================
    # Task Endpoints
    # =====================
    @app.route('/api/tasks', methods=['GET'])
    def get_tasks():
        """Get all tasks with optional filtering."""
        # Query parameters for filtering
        completed = request.args.get('completed')
        priority = request.args.get('priority')
        category_id = request.args.get('category_id')
        search = request.args.get('search')
        
        query = Task.query
        
        # Apply filters
        if completed is not None:
            query = query.filter(Task.completed == (completed.lower() == 'true'))
        if priority:
            query = query.filter(Task.priority == priority)
        if category_id:
            query = query.filter(Task.category_id == int(category_id))
        if search:
            query = query.filter(Task.title.ilike(f'%{search}%'))
        
        # Order by created date (newest first)
        tasks = query.order_by(Task.created_at.desc()).all()
        return jsonify([task.to_dict() for task in tasks])
    
    @app.route('/api/tasks/<int:task_id>', methods=['GET'])
    def get_task(task_id):
        """Get a specific task by ID."""
        task = Task.query.get_or_404(task_id)
        return jsonify(task.to_dict())
    
    @app.route('/api/tasks', methods=['POST'])
    def create_task():
        """Create a new task."""
        data = request.get_json()
        
        if not data or not data.get('title'):
            return jsonify({'error': 'Title is required'}), 400
        
        task = Task(
            title=data['title'],
            description=data.get('description'),
            priority=data.get('priority', 'medium'),
            category_id=data.get('category_id'),
            due_date=datetime.fromisoformat(data['due_date']) if data.get('due_date') else None
        )
        
        db.session.add(task)
        db.session.commit()
        
        return jsonify(task.to_dict()), 201
    
    @app.route('/api/tasks/<int:task_id>', methods=['PUT'])
    def update_task(task_id):
        """Update an existing task."""
        task = Task.query.get_or_404(task_id)
        data = request.get_json()
        
        if 'title' in data:
            task.title = data['title']
        if 'description' in data:
            task.description = data['description']
        if 'completed' in data:
            task.completed = data['completed']
        if 'priority' in data:
            task.priority = data['priority']
        if 'category_id' in data:
            task.category_id = data['category_id']
        if 'due_date' in data:
            task.due_date = datetime.fromisoformat(data['due_date']) if data['due_date'] else None
        
        db.session.commit()
        return jsonify(task.to_dict())
    
    @app.route('/api/tasks/<int:task_id>', methods=['DELETE'])
    def delete_task(task_id):
        """Delete a task."""
        task = Task.query.get_or_404(task_id)
        db.session.delete(task)
        db.session.commit()
        return jsonify({'message': 'Task deleted successfully'}), 200
    
    @app.route('/api/tasks/<int:task_id>/toggle', methods=['PATCH'])
    def toggle_task(task_id):
        """Toggle task completion status."""
        task = Task.query.get_or_404(task_id)
        task.completed = not task.completed
        db.session.commit()
        return jsonify(task.to_dict())
    
    # =====================
    # Category Endpoints
    # =====================
    @app.route('/api/categories', methods=['GET'])
    def get_categories():
        """Get all categories."""
        categories = Category.query.order_by(Category.name).all()
        return jsonify([category.to_dict() for category in categories])
    
    @app.route('/api/categories/<int:category_id>', methods=['GET'])
    def get_category(category_id):
        """Get a specific category by ID."""
        category = Category.query.get_or_404(category_id)
        return jsonify(category.to_dict())
    
    @app.route('/api/categories', methods=['POST'])
    def create_category():
        """Create a new category."""
        data = request.get_json()
        
        if not data or not data.get('name'):
            return jsonify({'error': 'Name is required'}), 400
        
        # Check if category already exists
        if Category.query.filter_by(name=data['name']).first():
            return jsonify({'error': 'Category already exists'}), 400
        
        category = Category(
            name=data['name'],
            color=data.get('color', '#3B82F6')
        )
        
        db.session.add(category)
        db.session.commit()
        
        return jsonify(category.to_dict()), 201
    
    @app.route('/api/categories/<int:category_id>', methods=['PUT'])
    def update_category(category_id):
        """Update an existing category."""
        category = Category.query.get_or_404(category_id)
        data = request.get_json()
        
        if 'name' in data:
            # Check if new name already exists
            existing = Category.query.filter_by(name=data['name']).first()
            if existing and existing.id != category_id:
                return jsonify({'error': 'Category name already exists'}), 400
            category.name = data['name']
        if 'color' in data:
            category.color = data['color']
        
        db.session.commit()
        return jsonify(category.to_dict())
    
    @app.route('/api/categories/<int:category_id>', methods=['DELETE'])
    def delete_category(category_id):
        """Delete a category and all associated tasks."""
        category = Category.query.get_or_404(category_id)
        db.session.delete(category)
        db.session.commit()
        return jsonify({'message': 'Category deleted successfully'}), 200
    
    # =====================
    # Statistics Endpoint
    # =====================
    @app.route('/api/stats', methods=['GET'])
    def get_stats():
        """Get task statistics."""
        total_tasks = Task.query.count()
        completed_tasks = Task.query.filter_by(completed=True).count()
        pending_tasks = Task.query.filter_by(completed=False).count()
        
        # Tasks by priority
        high_priority = Task.query.filter_by(priority='high', completed=False).count()
        medium_priority = Task.query.filter_by(priority='medium', completed=False).count()
        low_priority = Task.query.filter_by(priority='low', completed=False).count()
        
        # Overdue tasks
        overdue_tasks = Task.query.filter(
            Task.due_date < datetime.utcnow(),
            Task.completed == False
        ).count()
        
        return jsonify({
            'total_tasks': total_tasks,
            'completed_tasks': completed_tasks,
            'pending_tasks': pending_tasks,
            'completion_rate': round((completed_tasks / total_tasks * 100), 1) if total_tasks > 0 else 0,
            'high_priority': high_priority,
            'medium_priority': medium_priority,
            'low_priority': low_priority,
            'overdue_tasks': overdue_tasks
        })
    
    # Error handlers
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({'error': 'Resource not found'}), 404
    
    @app.errorhandler(500)
    def internal_error(error):
        db.session.rollback()
        return jsonify({'error': 'Internal server error'}), 500
    
    return app

# Create the application instance
app = create_app()

if __name__ == '__main__':
    app.run(debug=True, port=5000)
