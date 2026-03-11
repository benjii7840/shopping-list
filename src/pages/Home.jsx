import { useEffect, useState } from "react";
import ShoppingListInput from "../components/ShoppingListInput";
import ShoppingList from "../components/ShoppingList";

export default function Home() {
  const [lists, setLists] = useState(() => {
    const saved = localStorage.getItem("lists");
    return saved ? JSON.parse(saved) : [];
  });

  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("lists", JSON.stringify(lists));
  }, [lists]);

  function handleAddListItem() {
    if (inputValue.trim() === "") return;
    setLists([
      ...lists,
      { id: Date.now(), text: inputValue, completed: false },
    ]);
    setInputValue("");
  }

  function handleTogglelist(id) {
    setLists(
      lists.map((list) =>
        list.id === id ? { ...list, completed: !list.completed } : list,
      ),
    );
  }

  function handleDeleteList(id) {
    setLists(lists.filter((list) => list.id !== id));
  }

  function handleClearCompleted() {
    setLists(lists.filter((list) => !list.completed));
  }

  const filterdList = lists.filter((list) => {
    if (filter === "active") return !list.completed;
    if (filter === "completed") return list.completed;
    return true;
  });

  const remainingCount = lists.filter((list) => !list.completed).length;
  const hasCompleted = lists.some((list) => list.completed);

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center pt-16 px-4">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Shopping List</h1>
        <ShoppingListInput
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onAdd={handleAddListItem}
        />
        <ShoppingList
          lists={filterdList}
          filter={filter}
          setFilter={setFilter}
          onToggle={handleTogglelist}
          onDelete={handleDeleteList}
        />
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-400">
            {remainingCount} No item{remainingCount !== 1 ? "s" : ""} left
          </p>
          {hasCompleted && (
            <button
              onClick={handleClearCompleted}
              className="text-sm text-red-400 hover:text-red-500 transition"
            >
              Clear Completed
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
