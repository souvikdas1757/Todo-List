function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <button
        className="check-button"
        onClick={() => onToggle(todo.id)}
        aria-label="Toggle task"
      >
        {todo.completed && "✓"}
      </button>

      <span className="todo-text">{todo.text}</span>

      <button
        className="delete-button"
        onClick={() => onDelete(todo.id)}
        aria-label="Delete task"
      >
        ×
      </button>
    </div>
  );
}

export default TodoItem;