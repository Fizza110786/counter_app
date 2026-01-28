import React, { useState } from "react";

function Task6_ToggleTheme() {
  // 1. Boolean state for theme
  const [isDark, setIsDark] = useState(false);

  // 2. Toggle function
  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div
      style={{
        backgroundColor: isDark ? "black" : "white",
        color: isDark ? "white" : "black",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h2>Task 6: Toggle Theme</h2>

      <button
        onClick={toggleTheme}
        style={{
          padding: "12px 24px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        {isDark ? "🌞 Light Mode" : "🌙 Dark Mode"}
      </button>
    </div>
  );
}

export default Task6_ToggleTheme;
