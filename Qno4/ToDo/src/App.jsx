import React, { useEffect, useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  // load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("myTodos");
    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []);

  // save to localStorage
  useEffect(() => {
    localStorage.setItem("myTodos", JSON.stringify(todos));
  }, [todos]);

  // add or update
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    if (editId !== null) {
      // update
      const updated = todos.map((t) =>
        t.id === editId ? { ...t, text } : t
      );
      setTodos(updated);
      setEditId(null);
    } else {
      // add
      const newTodo = {
        id: Date.now(),
        text: text,
      };
      setTodos([...todos, newTodo]);
    }

    setText("");
  };

  // delete
  const handleDelete = (id) => {
    const filtered = todos.filter((t) => t.id !== id);
    setTodos(filtered);
  };

  // edit
  const handleEdit = (todo) => {
    setText(todo.text);
    setEditId(todo.id);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto" }}>
      <h2>Todo App</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      <ul style={{ marginTop: "20px" }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{ marginBottom: "10px" }}>
            {todo.text}

            <button
              onClick={() => handleEdit(todo)}
              style={{ marginLeft: "10px" }}
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(todo.id)}
              style={{ marginLeft: "5px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;