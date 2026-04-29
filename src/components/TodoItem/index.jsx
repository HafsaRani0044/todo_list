/**
 * TodoItem Component
 *
 * Props:
 *  - todo        : { id, text, completed, priority, createdAt }
 *  - onToggle(id)          : toggles completed state
 *  - onDelete(id)          : removes the item
 *  - onEdit(id, newText)   : saves an edited text
 */

import { useState } from 'react';
import './TodoItem.css';

const PRIORITY_LABELS = { high: 'High', medium: 'Medium', low: 'Low' };

function formatDate(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);

  const handleSave = () => {
    const trimmed = editValue.trim();
    if (!trimmed) return;
    onEdit(todo.id, trimmed);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter')  handleSave();
    if (e.key === 'Escape') handleCancel();
  };

  return (
    <div
      className={`todo-item${todo.completed ? ' todo-item--completed' : ''}`}
      data-priority={todo.priority}
      role="listitem"
    >
      {/* Checkbox */}
      <label className="todo-item__checkbox-wrap" title={todo.completed ? 'Mark incomplete' : 'Mark complete'}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={`Toggle: ${todo.text}`}
        />
        <span className="todo-item__check">
          <span className="todo-item__check-icon" aria-hidden="true">✓</span>
        </span>
      </label>

      {/* Body */}
      <div className="todo-item__body">
        {isEditing ? (
          <input
            className="todo-item__edit-field"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            maxLength={200}
            aria-label="Edit task text"
          />
        ) : (
          <span className="todo-item__text">{todo.text}</span>
        )}

        <div className="todo-item__meta">
          <span className={`todo-item__badge todo-item__badge--${todo.priority}`}>
            {PRIORITY_LABELS[todo.priority]}
          </span>
          <span className="todo-item__timestamp">
            {formatDate(todo.createdAt)}
          </span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="todo-item__actions" aria-label="Task actions">
        {isEditing ? (
          <>
            <button
              id={`todo-save-${todo.id}`}
              className="todo-item__btn todo-item__btn--save"
              onClick={handleSave}
              title="Save"
              type="button"
            >
              ✓
            </button>
            <button
              id={`todo-cancel-${todo.id}`}
              className="todo-item__btn todo-item__btn--cancel"
              onClick={handleCancel}
              title="Cancel"
              type="button"
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              id={`todo-edit-${todo.id}`}
              className="todo-item__btn todo-item__btn--edit"
              onClick={() => { setIsEditing(true); setEditValue(todo.text); }}
              title="Edit task"
              type="button"
              disabled={todo.completed}
            >
              ✏️
            </button>
            <button
              id={`todo-delete-${todo.id}`}
              className="todo-item__btn todo-item__btn--delete"
              onClick={() => onDelete(todo.id)}
              title="Delete task"
              type="button"
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TodoItem;
