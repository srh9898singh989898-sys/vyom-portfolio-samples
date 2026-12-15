import { useState } from "react";
export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h2>My To-Do</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add task" />
      <button onClick={() => { if (text) { setTodos([...todos, text]); setText(""); } }}>Add</button>
      <ul>{todos.map((t, i) => <li key={i} onClick={() => setTodos(todos.filter((_, j) => j !== i))}>{t}</li>)}</ul>
    </div>
  );
}