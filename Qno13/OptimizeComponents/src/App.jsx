import { useState, useMemo, useCallback } from "react";
import UserList from "./components/UserList";
import Counter from "./components/Counter";

function App() {
  const [count, setCount] = useState(0);
  const [search, setSearch] = useState("");

  const users = [
    { id: 1, name: "Sahil" },
    { id: 2, name: "Aarav" },
    { id: 3, name: "Riya" },
    { id: 4, name: "John" },
  ];

  // ⚡ useMemo: expensive filtering
  const filteredUsers = useMemo(() => {
    console.log("Filtering users...");
    return users.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  // ⚡ useCallback: stable function reference
  const handleUserClick = useCallback((name) => {
    console.log("User clicked:", name);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Performance Optimization Demo</h2>

      <Counter count={count} setCount={setCount} />

      <input
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <UserList users={filteredUsers} onUserClick={handleUserClick} />
    </div>
  );
}

export default App;