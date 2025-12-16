import MoodEntry from "../models/MoodEntry.js";

// Create a new mood entry, and attach userId from auth middleware
export const addMood = async (req, res) => {
  try {
    const payload = { ...req.body, user: req.user.id };
    const moodEntry = new MoodEntry(payload);
    const saved = await moodEntry.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all mood entries for the logged-in user
export const getAllMoods = async (req, res) => {
  try {
    const entries = await MoodEntry.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(entries); // send array directly (frontend expects array)
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete a mood entry (only if it belongs to the user)
export const deleteMood = async (req, res) => {
  try {
    const { id } = req.params;
    // ensure entry belongs to user
    const entry = await MoodEntry.findById(id);
    if (!entry) return res.status(404).json({ message: "Not found" });
    if (entry.user.toString() !== req.user.id)
      return res.status(403).json({ message: "Forbidden" });

    await MoodEntry.findByIdAndDelete(id);
    res.json({ message: "Entry deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
