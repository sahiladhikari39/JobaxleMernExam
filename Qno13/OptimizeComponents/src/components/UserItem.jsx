import React from "react";

function UserItem({ user, onUserClick }) {
  console.log("UserItem rendered:", user.name);

  return (
    <div style={{ margin: "5px" }}>
      <span>{user.name}</span>

      <button onClick={() => onUserClick(user.name)}>
        Click
      </button>
    </div>
  );
}

export default React.memo(UserItem);