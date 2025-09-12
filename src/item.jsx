import React from "react";

export default function Item() {
  return (
    <div>
      <h2>Item Page</h2>
      <p>This is where you will build your item form or list.</p>
      <button onClick={() => alert("Add New Item!")}>Add Item</button>
    </div>
  );
}