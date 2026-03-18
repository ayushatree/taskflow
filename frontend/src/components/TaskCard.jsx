import React from 'react';
import './TaskCard.css';

const STATUS_CONFIG = {
  pending: { label: 'Pending', className: 'status-pending' },
  in_progress: { label: 'In Progress', className: 'status-progress' },
  done: { label: 'Done', className: 'status-done' },
};

function formatDate(dateStr) {
  if (!dateStr) return null;
  const date = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(date);
  due.setHours(0, 0, 0, 0);
  const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

  const formatted = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  let urgency = '';
  if (diffDays < 0) urgency = 'overdue';
  else if (diffDays === 0) urgency = 'today';
  else if (diffDays <= 2) urgency = 'soon';

  return { formatted, urgency, diffDays };
}

export default function TaskCard({ task, onEdit, onDelete }) {
  const status = STATUS_CONFIG[task.status] || STATUS_CONFIG.pending;
  const dateInfo = formatDate(task.dueDate);

  return (
    <div className="task-card fade-in">
      <div className="task-card-header">
        <span className={`status-badge ${status.className}`}>{status.label}</span>
        <div className="task-actions">
          <button className="action-btn edit-btn" onClick={() => onEdit(task)} title="Edit task">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
          <button className="action-btn delete-btn" onClick={() => onDelete(task._id)} title="Delete task">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
          </button>
        </div>
      </div>

      <h3 className="task-title">{task.title}</h3>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      {dateInfo && (
        <div className={`task-due-date due-${dateInfo.urgency}`}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          <span>
            {dateInfo.urgency === 'overdue'
              ? `Overdue · ${dateInfo.formatted}`
              : dateInfo.urgency === 'today'
              ? 'Due today'
              : dateInfo.formatted}
          </span>
        </div>
      )}
    </div>
  );
}
