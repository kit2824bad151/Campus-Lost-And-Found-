import React, { useState } from "react";
import axios from "axios";

function ItemForm() {
  const [item, setItem] = useState({
    title: "",
    description: "",
    type: "Lost",
    contact: ""
  });

  const submitItem = async () => {
    await axios.post("http://localhost:5000/items", item);
    alert("Item added successfully");
  };

  return (
    <div className="form-box">
      <h2>Add Lost / Found Item</h2>

      <input
        placeholder="Item name"
        onChange={e => setItem({ ...item, title: e.target.value })}
      />

      <input
        placeholder="Description"
        onChange={e => setItem({ ...item, description: e.target.value })}
      />

      <select
        onChange={e => setItem({ ...item, type: e.target.value })}
      >
        <option>Lost</option>
        <option>Found</option>
      </select>

      <input
        placeholder="Contact details"
        onChange={e => setItem({ ...item, contact: e.target.value })}
      />

      <button onClick={submitItem}>Submit</button>
    </div>
  );
}

export default ItemForm;