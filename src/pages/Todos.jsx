import { useEffect, useState } from 'react';
import TodoItem from '../components/TodoItem';

function Todos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [newTodoTitle, setNewTodoTitle] = useState("");

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then((response) => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
      })
      .then((data) => {
        setTodos(data.slice(0, 10)); // Initial 10 ta dekhano hocche
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!newTodoTitle.trim()) return;
    const newTodo = { id: Date.now(), title: newTodoTitle, completed: false };
    setTodos([newTodo, ...todos]);
    setNewTodoTitle("");
  };

  const filteredTodos = todos.filter((todo) =>
    todo.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const completedCount = todos.filter(t => t.completed).length;

  if (loading) return <div style={{ color: '#fff', textAlign: 'center', marginTop: '5rem' }}>Loading Workspace...</div>;

  return (
    <div className="todos-container" style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      
      {/* Header Section with Stats */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
        <div style={{ textAlign: 'left' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#f8fafc', margin: 0 }}>Task Master</h1>
          <p style={{ color: '#94a3b8', marginTop: '0.5rem' }}>Stay focused, be productive.</p>
        </div>
        <div style={{ background: 'rgba(56, 189, 248, 0.1)', padding: '0.5rem 1.5rem', borderRadius: '12px', border: '1px solid rgba(56, 189, 248, 0.2)' }}>
          <span style={{ color: '#38bdf8', fontWeight: 'bold' }}>{completedCount}</span>
          <span style={{ color: '#94a3b8' }}> / {todos.length} Done</span>
        </div>
      </header>

      {/* Control Panel (Search & Add) */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
        
        {/* Add Todo Input */}
        <form onSubmit={handleAddTodo} style={{ position: 'relative' }}>
          <input
            type="text"
            placeholder="Add a new task..."
            value={newTodoTitle}
            onChange={(e) => setNewTodoTitle(e.target.value)}
            style={{
              width: '100%',
              padding: '1.2rem 1.5rem',
              borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(30, 41, 59, 0.5)',
              color: '#fff',
              fontSize: '1rem',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
          <button type="submit" style={{
            position: 'absolute',
            right: '10px',
            top: '10px',
            padding: '0.7rem 1.2rem',
            background: '#38bdf8',
            border: 'none',
            borderRadius: '10px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}>Add</button>
        </form>

        {/* Search Input */}
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '1.2rem',
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(30, 41, 59, 0.5)',
            color: '#fff',
            outline: 'none'
          }}
        />
      </div>

      {/* Todo Items List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredTodos.map((todo) => (
          <div key={todo.id} style={{ 
            transition: 'all 0.3s ease',
            transform: todo.completed ? 'scale(0.98)' : 'scale(1)',
            opacity: todo.completed ? 0.7 : 1
          }}>
            <TodoItem todo={todo} toggleTodo={toggleTodo} />
          </div>
        ))}

        {filteredTodos.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '2px dashed rgba(255,255,255,0.05)' }}>
            <p fontSize="1.2rem">No tasks found. Relax or add a new one!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Todos;