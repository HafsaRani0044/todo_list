/**
 * TodoList Component
 *
 * Props:
 *  - todos       : array of todo objects
 *  - onToggle(id)
 *  - onDelete(id)
 *  - onEdit(id, newText)
 *  - onClearCompleted()
 */

import { useState, useMemo } from 'react';
import TodoItem from '../TodoItem';
import './TodoList.css';

const FILTERS = ['All', 'Active', 'Completed'];

function TodoList({ todos, onToggle, onDelete, onEdit, onClearCompleted }) {
  const [filter, setFilter]   = useState('All');
  const [sortBy, setSortBy]   = useState('newest');

  /* ---- Derived list ---- */
  const filtered = useMemo(() => {
    let list = [...todos];

    // Filter
    if (filter === 'Active')    list = list.filter(t => !t.completed);
    if (filter === 'Completed') list = list.filter(t =>  t.completed);

    // Sort
    if (sortBy === 'newest')   list.sort((a, b) => b.createdAt - a.createdAt);
    if (sortBy === 'oldest')   list.sort((a, b) => a.createdAt - b.createdAt);
    if (sortBy === 'alpha')    list.sort((a, b) => a.text.localeCompare(b.text));
    if (sortBy === 'priority') {
      const rank = { high: 0, medium: 1, low: 2 };
      list.sort((a, b) => rank[a.priority] - rank[b.priority]);
    }

    return list;
  }, [todos, filter, sortBy]);

  const completedCount = todos.filter(t => t.completed).length;
  const activeCount    = todos.filter(t => !t.completed).length;

  /* ---- Empty state messages ---- */
  const emptyMeta = {
    All:       { icon: '📋', title: 'No tasks yet',        sub: 'Add your first task above to get started!' },
    Active:    { icon: '✨', title: 'Nothing active',      sub: 'All tasks are done — great work!' },
    Completed: { icon: '🎉', title: 'No completed tasks',  sub: 'Finish some tasks and they will appear here.' },
  };

  return (
    <>
      {/* Filter / sort controls */}
      <div className="todo-list__controls">
        <div className="todo-list__filters" role="group" aria-label="Filter tasks">
          {FILTERS.map(f => (
            <button
              key={f}
              id={`filter-btn-${f.toLowerCase()}`}
              className={`filter-btn${filter === f ? ' filter-btn--active' : ''}`}
              onClick={() => setFilter(f)}
              type="button"
            >
              {f}
            </button>
          ))}
        </div>

        <select
          id="todo-sort-select"
          className="todo-list__sort"
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          title="Sort tasks"
          aria-label="Sort tasks"
        >
          <option value="newest">↓ Newest</option>
          <option value="oldest">↑ Oldest</option>
          <option value="alpha">A → Z</option>
          <option value="priority">Priority</option>
        </select>
      </div>

      {/* List */}
      <div className="todo-list" role="list" aria-label="Todo items">
        {filtered.length === 0 ? (
          <div className="todo-list__empty" role="status">
            <span className="todo-list__empty-icon" aria-hidden="true">
              {emptyMeta[filter].icon}
            </span>
            <p className="todo-list__empty-title">{emptyMeta[filter].title}</p>
            <p className="todo-list__empty-sub">{emptyMeta[filter].sub}</p>
          </div>
        ) : (
          filtered.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))
        )}
      </div>

      {/* Footer */}
      {todos.length > 0 && (
        <div className="todo-list__footer">
          <span className="todo-list__count">
            {activeCount} task{activeCount !== 1 ? 's' : ''} left
          </span>
          {completedCount > 0 && (
            <button
              id="clear-completed-btn"
              className="todo-list__clear-btn"
              onClick={onClearCompleted}
              type="button"
            >
              Clear {completedCount} completed
            </button>
          )}
        </div>
      )}
    </>
  );
}

export default TodoList;
