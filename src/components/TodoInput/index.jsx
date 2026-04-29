/**
 * TodoInput Component
 *
 * Props:
 *  - onAdd(text, priority) : called when user submits a new task
 */

import { useState } from 'react';
import './TodoInput.css';

function TodoInput({ onAdd }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, priority);
    setText('');
    setPriority('medium');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit(e);
  };

  return (
    <div className="todo-input">
      <label htmlFor="todo-text-field" className="todo-input__label">
        New Task
      </label>
      <div className="todo-input__row">
        <input
          id="todo-text-field"
          className="todo-input__field"
          type="text"
          placeholder="What needs to be done?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          maxLength={200}
        />
        <select
          id="todo-priority-select"
          className="todo-input__priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          title="Priority"
        >
          <option value="high">🔴 High</option>
          <option value="medium">🟡 Medium</option>
          <option value="low">🟢 Low</option>
        </select>
        <button
          id="todo-add-btn"
          className="todo-input__btn"
          onClick={handleSubmit}
          disabled={!text.trim()}
          type="button"
        >
          <span>＋</span> Add
        </button>
      </div>
    </div>
  );
}

export default TodoInput;
