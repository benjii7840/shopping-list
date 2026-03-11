import ShoppingListItem from "./ShoppingListItem";

export default function ShoppingList({
  lists,
  filter,
  setFilter,
  onToggle,
  onDelete,
}) {
  return (
    <div>
      <div className="flex gap-2 mb-4">
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              filter === f
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-500 hover:bg-gray-200"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      {lists.length === 0 && (
        <p className="text-gray-400 text-sm text-center mt-8">No Items letf!</p>
      )}
      <div className="flex flex-col gap-2">
        {lists.map((list) => (
          <ShoppingListItem
            key={list.id}
            list={list}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}
