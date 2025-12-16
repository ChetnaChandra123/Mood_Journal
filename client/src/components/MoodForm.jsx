// MoodForm.jsx
import { useState } from "react";
import { addMood } from "../services/mood";

const emotions = [
  { label: "Happy", emoji: "😊" },
  { label: "Sad", emoji: "😢" },
  { label: "Angry", emoji: "😡" },
  { label: "Anxious", emoji: "😰" },
  { label: "Excited", emoji: "🤩" },
  { label: "Tired", emoji: "😴" },
  { label: "Calm", emoji: "😌" },
  { label: "Stressed", emoji: "😫" },
];

const MoodForm = ({ onAdd }) => {
  const [mood, setMood] = useState("");
  const [note, setNote] = useState("");
  const [intensity, setIntensity] = useState(5);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!mood) return alert("Select a mood!");

    const newEntry = { mood, note, intensity };
    const res = await addMood(newEntry);
    onAdd(res.data);

    setMood("");
    setNote("");
    setIntensity(5);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-purple-900/50 backdrop-blur-md p-4 rounded-xl mb-6 text-white"
    >
      <div className="flex flex-wrap gap-2 mb-3">
        {emotions.map((e) => (
          <button
            type="button"
            key={e.label}
            className={`px-3 py-1 rounded-full border ${
              mood === e.label ? "bg-white text-purple-900" : "bg-purple-800/50"
            }`}
            onClick={() => setMood(e.label)}
          >
            {e.emoji} {e.label}
          </button>
        ))}
      </div>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write something (optional)"
        className="w-full p-2 rounded-md mb-3 text-black"
      />

      <div className="mb-3">
        <label className="block mb-1">Intensity: {intensity}</label>
        <input
          type="range"
          min="1"
          max="10"
          value={intensity}
          onChange={(e) => setIntensity(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <button
        type="submit"
        className="w-full py-2 bg-purple-600 hover:bg-purple-700 rounded-md font-semibold"
      >
        Add Mood
      </button>
    </form>
  );
};

export default MoodForm;
