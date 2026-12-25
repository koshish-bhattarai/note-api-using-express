import express from "express";
import notesRoutes from "./routes/notes.routes.js";
import authRoutes from "./routes/auth.routes.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.json({ message: "ok" });
});

app.use("/auth", authRoutes);
app.use("/notes", notesRoutes);

// 404 for unmatched routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler — MUST be last, and MUST have 4 args
app.use(errorHandler);

export default app;
