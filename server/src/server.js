import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import moodRoutes from "./routes/moodRoutes.js";
import authMiddleware from "./middleware/authMiddleware.js";

dotenv.config();
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Connect DB first
await connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/moods", authMiddleware, moodRoutes);

app.get("/", (req, res) => {
  res.send("Mood Journal API is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
