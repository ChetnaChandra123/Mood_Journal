import mongoose from "mongoose";

const moodEntrySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    mood: {
      type: String,
      required: true,
      enum: ["happy", "sad", "angry", "neutral", "excited", "anxious", "tired"],
    },
    note: {
      type: String,
      default: "",
    },
    intensity: {
      type: Number,
      min: 1,
      max: 10,
      default: 5,
    },
    tags: {
      type: [String],
      default: [],
    },
    activities: {
      type: [String],
      default: [],
    },
    sentimentScore: {
      type: Number,
      default: null, // for future AI analysis
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const MoodEntry = mongoose.model("MoodEntry", moodEntrySchema);

export default MoodEntry;
