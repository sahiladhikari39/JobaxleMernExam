import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { user, theme } = useApp();

  return (
    <div
      style={{
        padding: "10px",
        background: theme === "light" ? "#eee" : "#222",
        color: theme === "light" ? "#000" : "#fff",
      }}
    >
      <h3>Welcome {user}</h3>
    </div>
  );
}