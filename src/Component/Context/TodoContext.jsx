import React, { createContext, useState } from "react";

const TodoContext = createContext();

export function TodoProvider({ children }) {
  const [toDo, setToDo] = useState("");
  const [toDoList, setToDoList] = useState([]);

  return (
    <TodoContext.Provider value={{ toDo, setToDo, toDoList, setToDoList }}>
      {children}
    </TodoContext.Provider>
  );
}

export default TodoContext;
