import { useEffect, useState } from "react";
import InputForm from "../components/InputForm";
import TodoStats from "../components/TodoStats";
import { error } from "console";
import TodoList from "../components/TodoList";
import { todoService } from "../services/todoService";

const Home = () => {
  const [todos, setTodos] = useState<TodoType[]>([]);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const getTodos = async () => {
    try {
      setLoading(true);
      const data = await todoService.getAllTodos();
      setTodos(data);
      setError("");
    } catch (error) {
      setError("Failed to fetch todos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  const addTodo: AddFn = async (text, priority) => {
    try {
      await todoService.addTodo(text, priority);
      getTodos();
      setError("");
    } catch (error) {
      setError("Failed to add todo");
    }
  };

  const toggleTodo: ToggleFn = async (item) => {
    try {
      await todoService.updateTodo(item.id, { ...item, isDone: !item.isDone });
      getTodos();
      setError("");
    } catch (error) {
      setError("Failed to update todo");
    }
  };

  const editTodo: EditFn = async (id, newTask) => {
    try {
      const todoToEdit = todos.find((todo) => todo.id === id);
      if (todoToEdit) {
        await todoService.updateTodo(id, { ...todoToEdit, task: newTask });
      }
      getTodos();
      setError("");
    } catch (error) {
      setError("Failed to update todo");
    }
  };

  const deleteTodo: DeleteFn = async (id) => {
    try {
      await todoService.deleteTodo(id);
      getTodos();
      setError("");
    } catch (error) {
      setError("Failed to delete todo");
    }
  };

  //Calculate Stats

  const stats = {
    total: todos.length,
    active: todos.filter((todo) => !todo.isDone).length,
    completed: todos.filter((todo) => todo.isDone).length,
  };

  return (
    <div className="main">
      <InputForm addTodo={addTodo} />
      {todos.length > 0 && (
        <>
          <TodoStats
            total={stats.total}
            active={stats.active}
            completed={stats.completed}
          />
        </>
      )}
      {error && <div className="error-message">{error}</div>}

      <div className="todo-list">
        {loading ? (
          <div className="loading">
            <div className="spinner">
              <p>Loading Todos...</p>
            </div>
          </div>
        ) : todos.length == 0 ? (
          <div className="empty-state">
            <p>No Todos Found. Add your first todo</p>
          </div>
        ) : (
          <TodoList
            todos={todos}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
          />
        )}
      </div>
    </div>
  );
};

export default Home;
