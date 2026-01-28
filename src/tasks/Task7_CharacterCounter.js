import React, { useState } from "react";

function Task7_CharacterCounter() {
  // 1. State to store text
  const [text, setText] = useState("");

  return (
    <div style={{ padding: "30px" }}>
      <h2>Task 7: Character Counter</h2>

      {/* Input Field */}
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
        style={{
          padding: "10px",
          fontSize: "16px",
          width: "300px",
        }}
      />

      {/* Character Count */}
      <p style={{ marginTop: "15px", fontSize: "18px" }}>
        Characters typed: <strong>{text.length}</strong>
      </p>
    </div>
  );
}

export default Task7_CharacterCounter;
