// MoodCard.jsx
import { deleteMood } from "../services/mood";

export default function MoodCard({ item, onDelete }) {
  const handleDelete = async () => {
    try {
      await deleteMood(item._id);
      onDelete(item._id); // notify parent to remove from state
    } catch (err) {
      console.error("Failed to delete mood:", err);
    }
  };

  return (
    <div className="bg-purple-900/60 backdrop-blur-md rounded-xl shadow p-4 text-white relative">
      <h3 className="font-semibold capitalize">{item.mood}</h3>
      {item.note && <p className="text-gray-300">{item.note}</p>}
      <p className="text-xs text-gray-400 mt-2">
        {new Date(item.createdAt).toLocaleString()}
      </p>

      {/* Delete button */}
      <button
        onClick={handleDelete}
        className="absolute top-2 right-2 text-red-500 hover:text-red-400"
      >
        🗑️
      </button>
    </div>
  );
}
