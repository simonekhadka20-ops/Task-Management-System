
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

// Import middleware
const errorMiddleware = require("./middleware/errorMiddleware");
const authMiddleware = require("./routes/auth");

// Import routes
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/TaskRoutes");

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5000"
}));

app.use(express.json({ limit: "10kb" }));

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "To-Do List REST API is running!"
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Protected task routes
app.use("/api/tasks", authMiddleware, taskRoutes);

// 404 route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Error handling middleware
app.use(errorMiddleware);

// Server configuration
const PORT = process.env.PORT || 5000;

// Connect MongoDB and start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
