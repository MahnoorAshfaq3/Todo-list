import { useState } from "react";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setInput(e.target.value);
  };

  const addTodo = () => {
    if (!input.trim()) {
      alert("Todo is required");
      return;
    }
    setTodos([...todos, input]);
    setInput("");
  };

  const editTodo = (index) => {
    setInput(todos[index]);
    setEditIndex(index);
  };

  const updateTodo = () => {
    if (!input.trim()) {
      alert("Todo is required");
      return;
    }
    const updatedTodos = [...todos];
    updatedTodos[editIndex] = input;
    setTodos(updatedTodos);
    setInput("");
    setEditIndex(null);
  };

  const deleteTodo = (index) => {
    const updatedTodos = [...todos];
    updatedTodos.splice(index, 1);
    setTodos(updatedTodos);
  };

  return (
    <>
    <h1><center>TO DO LIST bY Mahnoor</center></h1>
    <div className="main-wrapper">
      
      <div className="panel add-panel">
        <h2>Add Task</h2>

        <input
          type="text"
          placeholder="Enter your todo..."
          value={input}
          onChange={handleChange}
        />

        {editIndex === null ? (
          <button onClick={addTodo}>Add Task</button>
        ) : (
          <button onClick={updateTodo}>Update Task</button>
        )}
      </div>

      
      <div className="panel list-panel">
        <h2>My Tasks</h2>

        <ul>
          {todos.map((todo, index) => (
            <li key={index}>
              <span>{todo}</span>
              <div className="actions">
                <button className="edit" onClick={() => editTodo(index)}>
                  Edit
                </button>
                <button className="delete" onClick={() => deleteTodo(index)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div></>
  );
}
