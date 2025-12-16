import express from "express";
import { addMood, getAllMoods, deleteMood } from "../controllers/moodController.js";
import authenticate from "../middleware/authMiddleware.js";   // ADD THIS

const router = express.Router();

router.post("/", authenticate, addMood);       // protect
router.get("/", authenticate, getAllMoods);    // protect
router.delete("/:id", authenticate, deleteMood); // protect

export default router;
