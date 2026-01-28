import React, { useState } from "react";

function Task2_ColorChanger() {
  const colors = ["white", "lightblue", "lightgreen", "pink", "lavender"];
  const [color, setColor] = useState("white");

  const changeColor = () => {
    const randomColor =
      colors[Math.floor(Math.random() * colors.length)];
    setColor(randomColor);
  };

  return (
    <div
      style={{
        backgroundColor: color,
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <button
        onClick={changeColor}
        style={{ padding: "15px 30px", fontSize: "20px" }}
      >
        Change Color
      </button>
    </div>
  );
}

export default Task2_ColorChanger;
