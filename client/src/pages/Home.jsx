// Home.jsx
import MoodForm from "../components/MoodForm";
import MoodCard from "../components/MoodCard";
import { fetchMoods as fetchMoodsAPI } from "../services/mood";
import { useEffect, useState } from "react";

const Home = () => {
  const [moods, setMoods] = useState([]);

  const loadMoods = async () => {
    try {
      const res = await fetchMoodsAPI();
      setMoods(res.data);
    } catch (err) {
      console.error("Failed to fetch moods", err);
    }
  };

  useEffect(() => {
    loadMoods();
  }, []);

  const handleAdd = (newEntry) => setMoods([newEntry, ...moods]);
  const handleDelete = (id) => setMoods(moods.filter((m) => m._id !== id));

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-900 via-purple-700 to-purple-500 p-6">
      <h1 className="text-3xl font-bold text-white mb-6 text-center">
        🌙 Mood Journal
      </h1>
      <MoodForm onAdd={handleAdd} />
      <div className="grid md:grid-cols-2 gap-4">
        {moods.map((item) => (
          <MoodCard key={item._id} item={item} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
};

export default Home;

