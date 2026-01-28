import React, { useState } from "react";

function Task3_TextDisplay() {
  // 1. State to store input text
  const [text, setText] = useState("");

  return (
    <div style={{ padding: "30px" }}>
      <h2>Task 3: Live Text Display</h2>

      {/* Input Field */}
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
        style={{ padding: "10px", fontSize: "18px", width: "300px" }}
      />

      {/* Display Text */}
      <p style={{ marginTop: "20px", fontSize: "20px" }}>
        You typed: <strong>{text}</strong>
      </p>
    </div>
  );
}

export default Task3_TextDisplay;
