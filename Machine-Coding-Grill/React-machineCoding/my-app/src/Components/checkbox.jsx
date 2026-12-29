import { useState } from "react";

const CheckboxGroup = () => {
  // 1. Initial State (Items ki list)
  const [items, setItems] = useState([
    { id: 1, label: "React", checked: false },
    { id: 2, label: "Vue", checked: false },
    { id: 3, label: "Angular", checked: false },
    { id: 4, label: "Svelte", checked: false },
  ]);

  // 2. Check karna ki kya saare items select ho chuke hain
  const allChecked = items.every((item) => item.checked);

  // 3. Sirf checked items ko filter karna
  const selectedItems = items.filter((item) => item.checked);

  // 4. Single Checkbox ko Toggle (Select/Unselect) karne ka function

  const toggleItem = (id) => {
    const updatedItems = items.map((item) => {
      if (item.id === id) {
        return { ...items, checked: !items.checked };
      }
      return items;
    });
    setItems(updatedItems);
  };

  // 5. Select All aur Reset/Deselect All ka function
  const toggleAll = () => {
    // Agar sab select hain toh target false hoga (Reset), nahi toh true (Select All)
    const targetState = !allChecked;

    const updatedItems = items.map((item) => {
      return { ...item, checked: targetState };
    });

    setItems(updatedItems);
  };

  // Selected items ke naam comma se join karke nikalna
  const selectedNames = selectedItems.map((item) => item.label).join(", ");

  return (
    <div style={{ padding: "20px" }}>
      {/* Checkboxes List */}
      {items.map((item) => (
        <label key={item.id} style={{ display: "block", marginBottom: "8px" }}>
          <input
            type="checkbox"
            checked={item.checked}
            onChange={() => toggleItem(item.id)}
          />{" "}
          {item.label}
        </label>
      ))}

      <br />
      <button onClick={toggleAll}>
        {allChecked ? "Reset" : "Select All"}
      </button>
      <p>
        <strong>Selected ({selectedItems.length}):</strong>{" "}
        {selectedNames || "None"}
      </p>
    </div>
  );
};

export default CheckboxGroup;
