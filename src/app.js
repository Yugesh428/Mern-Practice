import express from "express";
import cors from "cors";
import taskRoutes from "./features/task/task.route.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/tasks", taskRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

export default app;
