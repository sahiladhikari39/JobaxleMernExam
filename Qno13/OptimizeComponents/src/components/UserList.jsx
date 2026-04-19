import UserItem from "./UserItem";
import React from "react";

function UserList({ users, onUserClick }) {
  console.log("UserList rendered");

  return (
    <div>
      <h3>User List</h3>

      {users.map(user => (
        <UserItem
          key={user.id}
          user={user}
          onUserClick={onUserClick}
        />
      ))}
    </div>
  );
}

// ⚡ prevents unnecessary re-render
export default React.memo(UserList);