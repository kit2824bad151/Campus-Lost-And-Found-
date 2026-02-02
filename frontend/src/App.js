import React from "react";
import "./App.css";
import ItemForm from "./ItemForm";
import ItemList from "./ItemList";

function App() {
  return (
    <div className="container">
      <h1>Campus Lost & Found Portal</h1>
      <ItemForm />
      <ItemList />
    </div>
  );
}

export default App;