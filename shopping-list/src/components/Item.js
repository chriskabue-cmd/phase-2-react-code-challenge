import React from "react";

function Item({ item, onDeleteItem, onToggleCart }) {
  const { id, name, category, inCart } = item;

  function handleDelete() {
    fetch(`http://localhost:3000/items/${id}`, {
      method: "DELETE",
    }).then(() => onDeleteItem(id));
  }

  function handleToggle() {
    fetch(`http://localhost:3000/items/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ inCart: !inCart }),
    })
      .then((r) => r.json())
      .then(() => onToggleCart(id));
  }

  return (
    <li
      style={{
        textDecoration: inCart ? "line-through" : "none",
        color: inCart ? "gray" : "black",
      }}
    >
      <span>
        {name} — <em>{category}</em>
      </span>
      <button onClick={handleToggle}>
        {inCart ? "Remove from Cart" : "Add to Cart"}
      </button>
      <button onClick={handleDelete}>Delete</button>
    </li>
  );
}

export default Item;
