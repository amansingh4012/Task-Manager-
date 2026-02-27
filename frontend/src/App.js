import React, { useState, useEffect, useCallback } from 'react';
import { taskAPI, categoryAPI, statsAPI } from './api';
import {
  CheckSquare,
  Plus,
  Search,
  Calendar,
  Trash2,
  Edit,
  X,
  Check,
  AlertCircle,
  FolderOpen,
  Clock,
} from 'lucide-react';

// Toast Component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast toast-${type}`}>
      {type === 'success' ? <Check size={16} /> : <AlertCircle size={16} />}
      {message}
    </div>
  );
};

// Task Form Modal Component
const TaskFormModal = ({ task, categories, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: task?.title || '',
    description: task?.description || '',
    priority: task?.priority || 'medium',
    category_id: task?.category_id || '',
    due_date: task?.due_date ? task.due_date.split('T')[0] : '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    setLoading(true);
    try {
      await onSave({
        ...formData,
        category_id: formData.category_id || null,
        due_date: formData.due_date || null,
      });
      onClose();
    } catch (error) {
      console.error('Error saving task:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{task ? 'Edit Task' : 'New Task'}</h2>
          <button className="btn btn-icon btn-secondary" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="task-form">
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter task title"
                  autoFocus
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter task description"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={formData.category_id}
                    onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                  >
                    <option value="">No Category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Due Date</label>
                <input
                  type="date"
                  value={formData.due_date}
                  onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                />
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Category Form Modal Component
const CategoryFormModal = ({ category, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: category?.name || '',
    color: category?.color || '#3B82F6',
  });
  const [loading, setLoading] = useState(false);

  const colors = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#6B7280'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    setLoading(true);
    try {
      await onSave(formData);
      onClose();
    } catch (error) {
      console.error('Error saving category:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{category ? 'Edit Category' : 'New Category'}</h2>
          <button className="btn btn-icon btn-secondary" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="task-form">
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter category name"
                  autoFocus
                  required
                />
              </div>
              <div className="form-group">
                <label>Color</label>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                  {colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setFormData({ ...formData, color })}
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        backgroundColor: color,
                        border: formData.color === color ? '3px solid #1f2937' : '3px solid transparent',
                        cursor: 'pointer',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : category ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Task Item Component
const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  const isOverdue = task.due_date && new Date(task.due_date) < new Date() && !task.completed;

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div
        className={`task-checkbox ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
      >
        {task.completed && <Check size={14} />}
      </div>
      <div className="task-content">
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span className={`task-badge priority-${task.priority}`}>{task.priority}</span>
          {task.category && (
            <span className="task-category">
              <span
                className="category-color"
                style={{ backgroundColor: task.category.color }}
              />
              {task.category.name}
            </span>
          )}
          {task.due_date && (
            <span className={`task-due ${isOverdue ? 'overdue' : ''}`}>
              <Clock size={12} />
              {formatDate(task.due_date)}
            </span>
          )}
        </div>
      </div>
      <div className="task-actions">
        <button className="btn btn-icon btn-secondary btn-sm" onClick={() => onEdit(task)}>
          <Edit size={14} />
        </button>
        <button className="btn btn-icon btn-danger btn-sm" onClick={() => onDelete(task.id)}>
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const fetchData = useCallback(async () => {
    try {
      const [tasksRes, categoriesRes, statsRes] = await Promise.all([
        taskAPI.getAll(),
        categoryAPI.getAll(),
        statsAPI.get(),
      ]);
      setTasks(tasksRes.data);
      setCategories(categoriesRes.data);
      setStats(statsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      showToast('Failed to load data', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Task operations
  const handleToggleTask = async (taskId) => {
    try {
      await taskAPI.toggle(taskId);
      await fetchData();
      showToast('Task updated');
    } catch (error) {
      showToast('Failed to update task', 'error');
    }
  };

  const handleSaveTask = async (taskData) => {
    try {
      if (editingTask) {
        await taskAPI.update(editingTask.id, taskData);
        showToast('Task updated successfully');
      } else {
        await taskAPI.create(taskData);
        showToast('Task created successfully');
      }
      await fetchData();
      setEditingTask(null);
    } catch (error) {
      showToast('Failed to save task', 'error');
      throw error;
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await taskAPI.delete(taskId);
      await fetchData();
      showToast('Task deleted');
    } catch (error) {
      showToast('Failed to delete task', 'error');
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskModal(true);
  };

  // Category operations
  const handleSaveCategory = async (categoryData) => {
    try {
      if (editingCategory) {
        await categoryAPI.update(editingCategory.id, categoryData);
        showToast('Category updated successfully');
      } else {
        await categoryAPI.create(categoryData);
        showToast('Category created successfully');
      }
      await fetchData();
      setEditingCategory(null);
    } catch (error) {
      showToast('Failed to save category', 'error');
      throw error;
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (!window.confirm('Delete this category and all its tasks?')) return;
    try {
      await categoryAPI.delete(categoryId);
      if (filterCategory === categoryId) setFilterCategory(null);
      await fetchData();
      showToast('Category deleted');
    } catch (error) {
      showToast('Failed to delete category', 'error');
    }
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    // Search filter
    if (searchQuery && !task.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    // Status filter
    if (filterStatus === 'completed' && !task.completed) return false;
    if (filterStatus === 'pending' && task.completed) return false;
    // Category filter
    if (filterCategory && task.category_id !== filterCategory) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <div className="spinner" />
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1>
            <CheckSquare size={28} />
            Task Manager
          </h1>
          {stats && (
            <div className="header-stats">
              <div className="stat-item">
                <div className="stat-value">{stats.total_tasks}</div>
                <div className="stat-label">Total</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{stats.completed_tasks}</div>
                <div className="stat-label">Done</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{stats.completion_rate}%</div>
                <div className="stat-label">Complete</div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="dashboard">
          {/* Sidebar */}
          <aside className="sidebar">
            {/* Add Task Button */}
            <button
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => {
                setEditingTask(null);
                setShowTaskModal(true);
              }}
            >
              <Plus size={18} />
              Add New Task
            </button>

            {/* Categories */}
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Categories</h2>
                <button
                  className="btn btn-icon btn-secondary btn-sm"
                  onClick={() => {
                    setEditingCategory(null);
                    setShowCategoryModal(true);
                  }}
                >
                  <Plus size={16} />
                </button>
              </div>
              <div className="category-list">
                <div
                  className={`category-item ${filterCategory === null ? 'active' : ''}`}
                  onClick={() => setFilterCategory(null)}
                >
                  <FolderOpen size={16} style={{ color: '#6b7280' }} />
                  <span className="category-name">All Tasks</span>
                  <span className="category-count">{tasks.length}</span>
                </div>
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className={`category-item ${filterCategory === category.id ? 'active' : ''}`}
                    onClick={() => setFilterCategory(category.id)}
                  >
                    <span className="category-color" style={{ backgroundColor: category.color }} />
                    <span className="category-name">{category.name}</span>
                    <span className="category-count">{category.task_count}</span>
                    <button
                      className="btn btn-icon btn-danger btn-sm"
                      style={{ marginLeft: 'auto' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteCategory(category.id);
                      }}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            {stats && (
              <div className="card">
                <h2 className="card-title" style={{ marginBottom: '1rem' }}>
                  Quick Stats
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>High Priority</span>
                    <span
                      style={{
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#dc2626',
                      }}
                    >
                      {stats.high_priority}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>Overdue</span>
                    <span
                      style={{
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: stats.overdue_tasks > 0 ? '#dc2626' : '#10b981',
                      }}
                    >
                      {stats.overdue_tasks}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>Pending</span>
                    <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>
                      {stats.pending_tasks}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </aside>

          {/* Task List */}
          <section className="card">
            <div className="task-list-header">
              <div className="search-input">
                <Search />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="filter-buttons">
                <button
                  className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
                  onClick={() => setFilterStatus('all')}
                >
                  All
                </button>
                <button
                  className={`filter-btn ${filterStatus === 'pending' ? 'active' : ''}`}
                  onClick={() => setFilterStatus('pending')}
                >
                  Pending
                </button>
                <button
                  className={`filter-btn ${filterStatus === 'completed' ? 'active' : ''}`}
                  onClick={() => setFilterStatus('completed')}
                >
                  Completed
                </button>
              </div>
            </div>
            <p className="task-count" style={{ marginBottom: '1rem' }}>
              {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}
            </p>

            {filteredTasks.length === 0 ? (
              <div className="empty-state">
                <Calendar size={64} />
                <h3>No tasks found</h3>
                <p>
                  {searchQuery || filterCategory || filterStatus !== 'all'
                    ? 'Try adjusting your filters'
                    : 'Create your first task to get started'}
                </p>
              </div>
            ) : (
              <div className="task-list">
                {filteredTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={handleToggleTask}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Modals */}
      {showTaskModal && (
        <TaskFormModal
          task={editingTask}
          categories={categories}
          onClose={() => {
            setShowTaskModal(false);
            setEditingTask(null);
          }}
          onSave={handleSaveTask}
        />
      )}

      {showCategoryModal && (
        <CategoryFormModal
          category={editingCategory}
          onClose={() => {
            setShowCategoryModal(false);
            setEditingCategory(null);
          }}
          onSave={handleSaveCategory}
        />
      )}

      {/* Toast Notifications */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
