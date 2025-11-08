import express from "express";
import Story from "../models/Story.js";

const router = express.Router();

// Get all stories
router.get("/", async (req, res) => {
  const stories = await Story.find().sort({ createdAt: -1 });
  res.json(stories);
});

// Create new story
router.post("/", async (req, res) => {
  const { title, content, tags } = req.body;
  const story = new Story({ title, content, tags });
  await story.save();
  res.json(story);
});

// Relate (Like)
router.put("/:id/relate", async (req, res) => {
  const story = await Story.findByIdAndUpdate(
    req.params.id,
    { $inc: { relates: 1 } },
    { new: true }
  );
  res.json(story);
});

export default router;
