import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css"; // 👈 include css file

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [showPending, setShowPending] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:5000/todos")
      .then(res => setTodos(res.data))
      .catch(err => console.error("Fetch error:", err));
  }, []);

  const addTodo = () => {
    if (!text.trim()) return;
    axios.post("http://localhost:5000/todos", { text })
      .then(res => {
        setTodos([...todos, res.data]);
        setText("");
      })
      .catch(err => console.error("Add error:", err));
  };

  const toggleTodo = (id, done) => {
    axios.put(`http://localhost:5000/todos/${id}`, { done: !done })
      .then(res => {
        setTodos(todos.map(t => (t._id === id ? res.data : t)));
      })
      .catch(err => console.error("Toggle error:", err));
  };

  const deleteTodo = (id) => {
    axios.delete(`http://localhost:5000/todos/${id}`)
      .then(() => {
        setTodos(todos.filter(t => t._id !== id));
      })
      .catch(err => console.error("Delete error:", err));
  };

  const visibleTodos = showPending ? todos.filter(t => !t.done) : todos;

  return (
    <div className="app-container">
      <h1 className="title">✅ Todo List</h1>

      <div className="input-container">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Enter todo"
          className="todo-input"
        />
        <button onClick={addTodo} className="btn add-btn">Add</button>
       
      </div>

      <ul className="todo-list">
        {visibleTodos.map(todo => (
          <li key={todo._id} className={`todo-item ${todo.done ? "done" : ""}`}>
            <span
              onClick={() => toggleTodo(todo._id, todo.done)}
              className="todo-text"
            >
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo._id)} className="btn delete-btn">❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
