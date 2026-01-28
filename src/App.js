import { useState } from "react";

import Task1_Counter from "./tasks/Task1_Counter";
import Task2_ColorChanger from "./tasks/Task2_ColorChanger";
import Task3_TextDisplay from "./tasks/Task3_TextDisplay";
import Task4_ShowHideText from "./tasks/Task4_ShowHideText";
import Task5_ClickTracker from "./tasks/Task5_ClickTracker";
import Task6_ToggleTheme from "./tasks/Task6_ToggleTheme"; 
import Task7_CharacterCounter from "./tasks/Task7_CharacterCounter";
import Task8_SimpleLogin from "./tasks/Task8_SimpleLogin";




function App() {
  const [activeTask, setActiveTask] = useState(null);

  return (
    <div style={{ padding: "20px" }}>
      <h1>My React Tasks</h1>

      {/* MENU */}
      <button onClick={() => setActiveTask(1)}>Task 1</button>
      <button onClick={() => setActiveTask(2)}>Task 2</button>
      <button onClick={() => setActiveTask(3)}>Task 3</button>
      <button onClick={() => setActiveTask(4)}>Task 4</button>
      <button onClick={() => setActiveTask(5)}>Task 5</button>
      <button onClick={() => setActiveTask(6)}>Task 6</button>
      <button onClick={() => setActiveTask(7)}>Task 7</button>
      <button onClick={() => setActiveTask(8)}>Task 8</button>


      <hr />

      {/* ONLY ONE TASK RENDERS */}
      {activeTask === 1 && <Task1_Counter />}
      {activeTask === 2 && <Task2_ColorChanger />}
      {activeTask === 3 && <Task3_TextDisplay />}
      {activeTask === 4 && <Task4_ShowHideText />}
      {activeTask === 5 && <Task5_ClickTracker />}
      {activeTask === 6 && <Task6_ToggleTheme />}
      {activeTask === 7 && <Task7_CharacterCounter />}
      {activeTask === 8 && <Task8_SimpleLogin />}
    </div>
  );
}

export default App;
