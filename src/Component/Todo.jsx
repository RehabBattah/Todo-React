import { useContext } from "react";
import TodoContext from "./Context/TodoContext";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";

function Todo() {
  const { toDoList } = useContext(TodoContext);

  return (
    <section className="container bg-light p-4 my-5 rounded ">
      <h2 className="text-center mb-4">To-Do List 📃</h2>
      <TodoForm />
      {toDoList.map((item, i) => (
        <TodoItem key={i} item={item} index={i} />
      ))}
    </section>
  );
}

export default Todo;
