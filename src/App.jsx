import "./App.css";
import { Counter } from "./Counter";
import { TodoList } from "./todolist";
import { useState } from "react";

function Hover({ children }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        padding: "20px",
        border: "1px solid black",
        display: "inline-block",
      }}
    >
      {typeof children === "function" ? children(isHovered) : children}
    </div>
  );
}

function App() {
  return (
    <>
      <div style={{ margin: "100px" }}>
        <Hover>{(isHovered) => <p style={{ color: isHovered ? "red" : "black" }}>Hover qiling</p>}</Hover>
      </div>

      <div className="app m-[100px]">
        <Counter />
      </div>

      <div className="m-[100px]">
        <TodoList />
      </div>
    </>
  );
}

export default App;
