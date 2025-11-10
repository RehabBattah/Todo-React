import React, { useContext } from "react";
import TodoContext from "./Context/TodoContext";

function TodoForm() {
  const { toDo, setToDo, toDoList, setToDoList } = useContext(TodoContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!toDo.trim()) return alert("Please enter your task :)");
    setToDoList([...toDoList, toDo]);
    setToDo("");
  };
  

  return (
    <form onSubmit={handleSubmit} className="d-flex  gap-2 w-100 mb-3">
      <input type="text" value={toDo}  onChange={(e) => setToDo(e.target.value)}
        className="form-control "
        placeholder="Enter your task"
      />
      <button className="btn btn-success" type="submit">Add</button>
    </form>
  );
}

export default TodoForm;
