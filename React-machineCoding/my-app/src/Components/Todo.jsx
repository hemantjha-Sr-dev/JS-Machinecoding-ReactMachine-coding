import { useState } from "react";

const TodoApp = () => {
  // 1. Main State: todos array
  const [todo, setTodo] = useState([]);
  // 2. Input State for Add/Edit
  const [text, setText] = useState("");
  // 3. Edit State: Jab kisi todo ko edit karna ho toh uski ID store karenge
  const [editId, setEditId] = useState(null);

  const handleAdd = (e) => {
    if (!text.trim()) return; // Edge case: empty input check

    if (editId) {
      setTodo(
        todo.map((to) =>
          to.id === editId ? { ...to, title: !text.trim() } : to,
        ),
      );
      setEditId(null);
    } else {
      const newTodo = {
        id: Date.now(),
        title: text.trim(),
        compelted: false,
      };
    }

    setTodo([newTodo, ...todo]);
    setText("");
  };

  const handleClick = (to) => {
   setEditId(to.id)
   setText(to.title)
  }

  return (
    <div>
      <h2>TodoApp</h2>

      <form onSubmit={handleAdd}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </form>
      {todo.map((tt) => {
        return <li>{tt.title}</li>;
      })}
    </div>
  );
};

export default TodoApp;
