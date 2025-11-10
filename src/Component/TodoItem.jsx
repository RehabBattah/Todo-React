import React, { useContext } from "react";
import TodoContext from "./Context/TodoContext";

function TodoItem({ item, index }) {
  const { toDoList, setToDoList, setToDo } = useContext(TodoContext);

  const handleDelete = () => {
    const updated = toDoList.filter((e, i) => i !== index);
    setToDoList(updated);
  };

  const handleEdit = () => {
    setToDo(toDoList[index]);
    const updated = [...toDoList];
    updated.splice(index, 1);
    setToDoList(updated);
  };

  return (
    <div className="d-flex justify-content-between align-items-center mt-2">
      <input type="text" value={item} readOnly className="form-control me-3" />
      <button className="btn btn-warning me-2 text-white" onClick={handleEdit}>Edit</button>
      <button className="btn btn-danger " onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default TodoItem;
