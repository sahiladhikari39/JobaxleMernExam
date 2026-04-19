import { Link } from "react-router-dom";

const users = [
  { id: 1, name: "Sahil" },
  { id: 2, name: "Aarav" },
  { id: 3, name: "Riya" },
];

export default function Users() {
  return (
    <div>
      <h2>Users</h2>

      {users.map((user) => (
        <div key={user.id}>
          <Link to={`/users/${user.id}`}>
            {user.name}
          </Link>
        </div>
      ))}
    </div>
  );
}