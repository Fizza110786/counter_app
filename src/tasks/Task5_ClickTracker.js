import React, { useState } from "react";

function Task5_ClickTracker() {
  // 1. State to track total clicks
  const [clicks, setClicks] = useState(0);

  // 2. Function to handle button click
  const handleClick = () => {
    setClicks((prev) => prev + 1);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Task 5: Click Tracker</h2>

      <button
        onClick={handleClick}
        style={{ padding: "10px 20px", fontSize: "16px" }}
      >
        Click Me
      </button>

      <p style={{ marginTop: "20px", fontSize: "18px" }}>
        Total Clicks: <strong>{clicks}</strong>
      </p>
    </div>
  );
}

export default Task5_ClickTracker;
