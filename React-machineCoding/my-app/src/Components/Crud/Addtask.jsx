import React, { useState } from "react";

const Addtask = () => {
  const [inputText, setInputText] = useState("");
  const [task, setTask] = useState([]);
  const [activeEditIndex, setActiveEditIndex] = useState(null);
  const [editInput, setEditInput] = useState("");

  const handleAdd = () => {
    const trimmedText = inputText.trim();
    if (!trimmedText) {
      return;
    }
    setTask((prevItem) => [...prevItem, trimmedText]);
    setInputText("");
  };

  const handleKey = (e) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  const startEditing = (index, currentText) => {
    setActiveEditIndex(index);
    setEditInput(currentText);
  };

  const handleEdit = (targetIndex) => {
    const cleanText = editInput.trim();
    if (!cleanText) {
      return;
    }

    setTask((prev) => {
     return prev.map((task, idx) => {
        if (idx === targetIndex) {
          return cleanText;
        }
        return task;
      });
    });
    setActiveEditIndex(null);
    setEditInput("");
  };

  const handleDelete = (targetIndex) => {
   setTask((prev)=> {
    return prev.filter((_ , idx)=> idx !== targetIndex);
   })
   if(activeEditIndex === targetIndex){
    setActiveEditIndex(null);
    setEditInput("")
   }
  }

  return (
    <>
      <div>Addtask</div>
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyDown={handleKey}
      />
      <button onClick={handleAdd}>Add Item</button>
      {task.map((item, id) => (
        <li key={id}>
          {activeEditIndex === id ? (
            <>
              <input
                type="text"
                value={editInput}
                onChange={(e) => setEditInput(e.target.value)}
              />
              <button onClick={() => handleEdit(id)}>Save</button>
            </>
          ) : (
            <>
              <span>{item}</span>
              <button onClick={() => startEditing(id, item)}>Edit</button>
            </>
          )}
          <>
          <button onClick={() => handleDelete(id)}>
            Delete
          </button>
          </>
        </li>
      ))}
    </>
  );
};

export default Addtask;
