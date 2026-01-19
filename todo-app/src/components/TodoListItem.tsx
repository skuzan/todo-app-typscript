import { useState } from "react";

interface ITodoListItem {
  item: TodoType;
  index: number;
  toggleTodo: ToggleFn;
  editTodo: EditFn;
  deleteTodo: DeleteFn;
}

const TodoListItem = ({ item, index, toggleTodo, editTodo, deleteTodo}: ITodoListItem) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(item.task);

  const handleEdit = () => {
    if (editText.trim() !== "" && editText !== item.task) {
      editTodo(item.id, editText);
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleEdit();
    } else if (e.key === "Escape") {
      setIsEditing(false);
      setEditText(item.task);
    }
  };

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={item.isDone}
        onChange={() => toggleTodo(item)}
        title={item.isDone ? "Mark as Incomplete" : "Mark as Complete"}
      />
      {isEditing ? (
        <input
          className="edit-input"
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          autoFocus
          onKeyDown={handleKeyPress}
          onBlur={handleEdit}
        />
      ) : (
        <div className="todo-content" onDoubleClick={() => setIsEditing(true)}>
          {item.isDone ? (
            <p className="checked">{item.task}</p>
          ) : (
            <p>{item.task}</p>
          )}
        </div>
      )}

      <div className="todo-actions">
        {!isEditing && (
          <span
            className="task-icon edit-icon"
            onClick={() => setIsEditing(true)}
          >
            ✏️
          </span>
        )}

        <span className="task-icon delete-icon" onClick={() => deleteTodo(item.id)}>
          ❌
        </span>
      </div>
    </li>
  );
};

export default TodoListItem;
