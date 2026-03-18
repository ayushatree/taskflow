import React, { useEffect, useState, useCallback } from 'react';
import { useTasks } from '../context/TaskContext';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import SkeletonCard from '../components/SkeletonCard';
import './Dashboard.css';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'done', label: 'Done' },
];

export default function Dashboard() {
  const { filteredTasks, isLoading, error, filter, fetchTasks, createTask, updateTask, deleteTask, setFilter } = useTasks();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const handleOpenCreate = () => { setEditingTask(null); setModalOpen(true); };
  const handleOpenEdit = (task) => { setEditingTask(task); setModalOpen(true); };
  const handleCloseModal = () => { setModalOpen(false); setEditingTask(null); };

  const handleSubmit = async (data) => {
    if (editingTask) {
      await updateTask(editingTask._id, data);
      showToast('Task updated successfully!');
    } else {
      await createTask(data);
      showToast('Task created!');
    }
  };

  const handleDeleteConfirm = (id) => setDeleteConfirm(id);

  const handleDelete = async () => {
    if (!deleteConfirm) return;
    try {
      await deleteTask(deleteConfirm);
      showToast('Task deleted.', 'info');
    } catch {
      showToast('Failed to delete task.', 'error');
    } finally {
      setDeleteConfirm(null);
    }
  };

  const taskCounts = {
    all: filteredTasks.length,
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <main className="dashboard-main">
        <div className="dashboard-container">

          {/* Header */}
          <div className="dashboard-header">
            <div>
              <h1 className="dashboard-title">My Tasks</h1>
              <p className="dashboard-subtitle">
                {isLoading ? 'Loading...' : `${filteredTasks.length} task${filteredTasks.length !== 1 ? 's' : ''}`}
              </p>
            </div>
            <button className="add-task-btn" onClick={handleOpenCreate}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              New Task
            </button>
          </div>

          {/* Filters */}
          <div className="filter-bar">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                className={`filter-btn ${filter === f.key ? 'active' : ''}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Error State */}
          {error && !isLoading && (
            <div className="error-state">
              <div className="error-icon">⚠</div>
              <p>{error}</p>
              <button onClick={fetchTasks} className="retry-btn">Try Again</button>
            </div>
          )}

          {/* Loading Skeletons */}
          {isLoading && (
            <div className="task-grid">
              {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !error && filteredTasks.length === 0 && (
            <div className="empty-state">
              <div className="empty-illustration">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <rect x="8" y="12" width="48" height="40" rx="6" stroke="var(--border)" strokeWidth="2"/>
                  <path d="M8 22h48" stroke="var(--border)" strokeWidth="2"/>
                  <rect x="16" y="30" width="16" height="3" rx="1.5" fill="var(--text-muted)"/>
                  <rect x="16" y="37" width="24" height="3" rx="1.5" fill="var(--text-muted)"/>
                  <circle cx="46" cy="44" r="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2"/>
                  <path d="M46 40v4M46 44h4" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <h3>
                {filter === 'all' ? 'No tasks yet' : `No ${filter.replace('_', ' ')} tasks`}
              </h3>
              <p>
                {filter === 'all'
                  ? 'Create your first task to get started'
                  : 'Try a different filter or create a new task'}
              </p>
              {filter === 'all' && (
                <button className="add-task-btn" onClick={handleOpenCreate}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                  Create Task
                </button>
              )}
            </div>
          )}

          {/* Task Grid */}
          {!isLoading && !error && filteredTasks.length > 0 && (
            <div className="task-grid">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={handleOpenEdit}
                  onDelete={handleDeleteConfirm}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Task Modal */}
      <TaskModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        editingTask={editingTask}
      />

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setDeleteConfirm(null)}>
          <div className="confirm-box slide-up">
            <div className="confirm-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                <path d="M10 11v6M14 11v6"/>
              </svg>
            </div>
            <h3>Delete Task</h3>
            <p>This action cannot be undone. Are you sure?</p>
            <div className="confirm-actions">
              <button className="btn-secondary" onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button className="btn-danger" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.type === 'success' && '✓ '}
          {toast.type === 'error' && '✕ '}
          {toast.type === 'info' && '· '}
          {toast.message}
        </div>
      )}
    </div>
  );
}
