import React from "react";
import Item from "./Item";

function ShoppingList({ items, onDeleteItem, onToggleCart }) {
  return (
    <ul>
      {items.map((item) => (
        <Item
          key={item.id}
          item={item}
          onDeleteItem={onDeleteItem}
          onToggleCart={onToggleCart}
        />
      ))}
    </ul>
  );
}

export default ShoppingList;
