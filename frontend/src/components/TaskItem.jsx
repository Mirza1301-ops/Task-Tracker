function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

function TaskItem({ task, onEdit, onDelete, onToggleStatus }) {
  const isOverdue =
    task.dueDate && task.status !== 'completed' && new Date(task.dueDate) < new Date();

  return (
    <li className={`task-item priority-${task.priority} ${task.status === 'completed' ? 'completed' : ''}`}>
      <div className="task-main">
        <input
          type="checkbox"
          checked={task.status === 'completed'}
          onChange={() => onToggleStatus(task)}
          title="Toggle complete"
        />
        <div className="task-content">
          <div className="task-title-row">
            <h3>{task.title}</h3>
            <span className={`badge badge-priority-${task.priority}`}>{task.priority}</span>
            <span className={`badge badge-status-${task.status}`}>{task.status}</span>
          </div>
          {task.description && <p className="task-description">{task.description}</p>}
          {task.dueDate && (
            <p className={`task-due ${isOverdue ? 'overdue' : ''}`}>
              Due: {formatDate(task.dueDate)} {isOverdue && '(Overdue)'}
            </p>
          )}
        </div>
      </div>
      <div className="task-actions">
        <button className="btn btn-small" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-small btn-danger" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
