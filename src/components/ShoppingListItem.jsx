export default function ShoppingListItem({ list, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between bg-gray-50 border border-gray-100 rounded-lg px-4 py-3">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={list.completed}
          onChange={() => onToggle(list.id)}
          className="w-4 h-4 accent-blue-500 cursor-pointer"
        />
        <span
          className={`text-gray-700 ${list.completed ? "line-through text-gray-400" : ""}`}
        >
          {list.text}
        </span>
      </div>
      <button
        onClick={() => onDelete(list.id)}
        className="text-gray-300 hover:text-red-400 transition text-sm font-medium"
      >
        ✕
      </button>
    </div>
  );
}
