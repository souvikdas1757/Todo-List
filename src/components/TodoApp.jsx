import { useState } from "react";
import TodoItem from "./TodoItem";
import "./TodoApp.css";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="todo-container">
      <div className="todo-card">
        <div className="todo-header">
          <div>
            <p className="subtitle">MY TASKS</p>
            <h1>Todo List</h1>
          </div>

          <div className="task-count">
            {completedCount}/{todos.length}
          </div>
        </div>

        <form className="todo-form" onSubmit={addTodo}>
          <input
            type="text"
            placeholder="What needs to be done?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button type="submit">Add Task</button>
        </form>

        <div className="todo-list">
          {todos.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">✓</div>
              <h2>You're all caught up!</h2>
              <p>Add a task to get started.</p>
            </div>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))
          )}
        </div>

        {todos.length > 0 && (
          <div className="todo-footer">
            <span>
              {todos.length - completedCount} tasks remaining
            </span>

            <span>
              {completedCount === todos.length
                ? "🎉 All done!"
                : "Keep going!"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default TodoApp;