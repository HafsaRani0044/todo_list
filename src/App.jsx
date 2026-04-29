/**
 * App.jsx – Root component
 *
 * State lives here and flows down via props:
 *
 *   App
 *   ├── TodoInput  (onAdd)
 *   └── TodoList   (todos, onToggle, onDelete, onEdit, onClearCompleted)
 *       └── TodoItem × n  (todo, onToggle, onDelete, onEdit)
 */

import { useState, useCallback } from 'react';
import TodoInput from './components/TodoInput';
import TodoList  from './components/TodoList';
import VoiceGuide from './components/VoiceGuide';
import './App.css';

/* Seed data so the app looks great on first load */
const SEED_TODOS = [
  { id: 1, text: 'Design the component hierarchy',       completed: true,  priority: 'high',   createdAt: Date.now() - 3600000 * 5 },
  { id: 2, text: 'Build TodoItem with inline editing',   completed: true,  priority: 'high',   createdAt: Date.now() - 3600000 * 3 },
  { id: 3, text: 'Implement filter & sort in TodoList',  completed: false, priority: 'medium', createdAt: Date.now() - 3600000 * 2 },
  { id: 4, text: 'Polish CSS animations & micro-UX',     completed: false, priority: 'low',    createdAt: Date.now() - 3600000 },
  { id: 5, text: 'Write component documentation',        completed: false, priority: 'medium', createdAt: Date.now() - 900000 },
];

let nextId = SEED_TODOS.length + 1;

function App() {
  const [todos, setTodos] = useState(SEED_TODOS);

  /* ---- Handlers ---- */
  const handleAdd = useCallback((text, priority) => {
    setTodos(prev => [
      ...prev,
      { id: nextId++, text, priority, completed: false, createdAt: Date.now() },
    ]);
  }, []);

  const handleToggle = useCallback((id) => {
    setTodos(prev =>
      prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  }, []);

  const handleDelete = useCallback((id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const handleEdit = useCallback((id, newText) => {
    setTodos(prev =>
      prev.map(t => t.id === id ? { ...t, text: newText } : t)
    );
  }, []);

  const handleClearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(t => !t.completed));
  }, []);

  /* ---- Derived stats ---- */
  const totalCount     = todos.length;
  const activeCount    = todos.filter(t => !t.completed).length;
  const completedCount = todos.filter(t =>  t.completed).length;

  return (
    <div className="app">
      <div className="app__container">

        {/* ── Header ── */}
        <header className="app__header">
          <div className="app__logo" aria-hidden="true">✅</div>
          <h1 className="app__title">TodoFlow</h1>
          <p className="app__subtitle">Stay focused. Get things done.</p>

          {/* Stats chips */}
          <div className="app__stats" role="status" aria-label="Task summary">
            <span className="stat-chip stat-chip--total">
              <span className="stat-chip__dot" />
              <strong>{totalCount}</strong>&nbsp;Total
            </span>
            <span className="stat-chip stat-chip--active">
              <span className="stat-chip__dot" />
              <strong>{activeCount}</strong>&nbsp;Active
            </span>
            <span className="stat-chip stat-chip--done">
              <span className="stat-chip__dot" />
              <strong>{completedCount}</strong>&nbsp;Done
            </span>
          </div>
        </header>

        {/* ── Input ── */}
        <TodoInput onAdd={handleAdd} />

        {/* ── List ── */}
        <main>
          <TodoList
            todos={todos}
            onToggle={onToggle => handleToggle(onToggle)}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onClearCompleted={handleClearCompleted}
          />
        </main>

      </div>
      
      {/* Voice Guide Assistant */}
      <VoiceGuide />
    </div>
  );
}

export default App;
