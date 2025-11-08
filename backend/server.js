import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import storyRoutes from "./routes/storyRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/anonymous_voices")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("MongoDB error:", err));

// Use routes
app.use("/api/stories", storyRoutes);

// Start server
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
