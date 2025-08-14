import './App.css';
import React, { useState } from "react";

function App() {
  const [task, setTask] = useState(""); // state cho input
  const [todos, setTodos] = useState([]); // state cho danh sách công việc

  // Thêm công việc mới
  const addTodo = (e) => {
    e.preventDefault();
    if (!task.trim()) return; // tránh thêm công việc rỗng

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask(""); // clear input
  };

  // Đánh dấu hoàn thành
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Xóa công việc
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };



  return (
    <div className="App" style={{ padding: "20px" }}>
      <h1>Todo App</h1>

      {/* Form thêm công việc */}
      <form onSubmit={addTodo}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Nhập công việc..."
        />
        <button type="submit">Thêm</button>
      </form>

      {/* Danh sách công việc */}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              onClick={() => toggleComplete(todo.id)}
              style={{textDecoration: todo.completed ? "line-through" : "none", cursor: "pointer", }}>{todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}  >❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
