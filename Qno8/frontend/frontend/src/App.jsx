import { useEffect, useState } from "react";
import { getTasks, addTask, deleteTask } from "./api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await getTasks();
      setTasks(res.data);
    } catch (err) {
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAdd = async () => {
    if (!text) return;

    try {
      const res = await addTask({ title: text });
      setTasks([...tasks, res.data]);
      setText("");
    } catch {
      setError("Failed to add task");
    }
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks(tasks.filter(t => t._id !== id));
  };

  return (
    <div style={{ width: "400px", margin: "50px auto" }}>
      <h2>Task Manager</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={handleAdd}>Add</button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {tasks.map((t) => (
        <div key={t._id}>
          {t.title}
          <button onClick={() => handleDelete(t._id)}>X</button>
        </div>
      ))}
    </div>
  );
}

export default App;