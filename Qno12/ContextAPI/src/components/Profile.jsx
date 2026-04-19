import { useApp } from "../context/AppContext";

export default function Profile() {
  const { user, setUser } = useApp();

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Profile Page</h2>
      <p>User: {user}</p>

      <button onClick={() => setUser("Updated User")}>
        Change User
      </button>
    </div>
  );
}