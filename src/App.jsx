import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todo from './Component/Todo';
import TodoForm from './Component/TodoForm';
import TodoItem from './Component/TodoItem';
import { TodoProvider } from './Component/Context/TodoContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {

  return (
    <>
      <TodoProvider>
        <Todo />
      </TodoProvider>
    </>
  )
}

export default App
