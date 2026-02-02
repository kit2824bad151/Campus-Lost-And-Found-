import React, { useEffect, useState } from "react";
import axios from "axios";

function ItemList() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/items")
      .then(res => setItems(res.data));
  }, []);

  return (
    <div className="items-box">
      <h2>Lost & Found Items</h2>

      {items.map(item => (
        <div className="item-card" key={item._id}>
          <div className="item-title">
            {item.title} — 
            <span className={item.type === "Lost" ? "lost" : "found"}>
              {" "}{item.type}
            </span>
          </div>

          <p>{item.description}</p>
          <div className="contact">📞 {item.contact}</div>
        </div>
      ))}
    </div>
  );
}

export default ItemList;