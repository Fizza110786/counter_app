import React, { useState } from "react";

function Task1_Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Task 1: Counter</h2>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default Task1_Counter;
