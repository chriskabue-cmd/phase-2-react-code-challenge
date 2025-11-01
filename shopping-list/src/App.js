import React, { useState, useEffect } from "react";
import ShoppingList from "./components/ShoppingList";
import ItemForm from "./components/ItemForm";

function App() {
  const [items, setItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    fetch("http://localhost:3000/items")
      .then((res) => res.json())
      .then((data) => setItems(data));
  }, []);

  function handleAddItem(newItem) {
    setItems([...items, newItem]);
  }

  function handleDeleteItem(id) {
    const updatedItems = items.filter((item) => item.id !== id);
    setItems(updatedItems);
  }

  function handleToggleCart(id) {
    const updatedItems = items.map((item) =>
      item.id === id ? { ...item, inCart: !item.inCart } : item
    );
    setItems(updatedItems);
  }

  const itemsToDisplay =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div className="App">
      <h1>Shopping List 🛒</h1>

      <ItemForm onAddItem={handleAddItem} />

      {/* Filter Dropdown */}
      <div>
        <label>Filter by Category: </label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Produce">Produce</option>
          <option value="Dairy">Dairy</option>
          <option value="Bakery">Bakery</option>
          <option value="Household">Household</option>
        </select>
      </div>

      <ShoppingList
        items={itemsToDisplay}
        onDeleteItem={handleDeleteItem}
        onToggleCart={handleToggleCart}
      />
    </div>
  );
}

export default App;
