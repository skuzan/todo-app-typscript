import TodoListItem from "./TodoListItem";

interface ITodoList {
    todos: TodoType[];
    toggleTodo: ToggleFn;
    editTodo: EditFn;
    deleteTodo: DeleteFn;
}

const TodoList = ({todos, toggleTodo, editTodo, deleteTodo} : ITodoList) => {
  return (
    <ul className="fade-in">
        {todos.map((todo, index)=>(
            <TodoListItem key={todo.id} item={todo} index={index} toggleTodo={toggleTodo} editTodo={editTodo} deleteTodo={deleteTodo}/>
        ))}
    </ul>
  )
}

export default TodoList