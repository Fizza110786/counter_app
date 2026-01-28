import React, { useState } from "react";

function Task8_SimpleLogin() {
  // 1. States for inputs and login status
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 2. Handle form submit
  const handleLogin = (e) => {
    e.preventDefault(); // prevent page reload
    setIsLoggedIn(true);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Task 8: Simple Login UI</h2>

      {/* Conditional Rendering */}
      {!isLoggedIn ? (
        // LOGIN FORM
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "10px" }}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{ padding: "8px", fontSize: "16px" }}
            />
          </div>

          <div style={{ marginBottom: "10px" }}>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ padding: "8px", fontSize: "16px" }}
            />
          </div>

          <button type="submit" style={{ padding: "8px 16px" }}>
            Login
          </button>
        </form>
      ) : (
        // WELCOME MESSAGE
        <h3>Welcome, {username} 🎉</h3>
      )}
    </div>
  );
}

export default Task8_SimpleLogin;
