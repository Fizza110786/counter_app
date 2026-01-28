import React, { useState } from "react";

function Task4_ShowHideText() {
  // 1. Boolean state
  const [show, setShow] = useState(false);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Task 4: Show / Hide Text</h2>

      {/* Button */}
      <button
        onClick={() => setShow(!show)}
        style={{ padding: "10px 20px", fontSize: "16px" }}
      >
        {show ? "Hide Text" : "Show Text"}
      </button>

      {/* Conditional Rendering */}
      {show && (
        <p style={{ marginTop: "20px", fontSize: "18px" }}>
          Hiii FIZZA here !
        </p>
      )}
    </div>
  );
}

export default Task4_ShowHideText;
