import express from "express";
import notesRoutes from "./routes/notes.routes.js";
import authRoutes from "./routes/auth.routes.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/errorHandler.js";
import helmet from "helmet";
import cors from "cors";
import config from "./config/index.js";

const app = express();

app.set("trust proxy", 1);

//Secutiry headers
app.use(helmet());

//CORS - only allow requests from the client origin
app.use(cors({ origin: config.clientOrigin, credentials: true }));

app.use(express.json({ limit: "10kb" })); // Limit JSON payload size to 10kb
app.use(logger);

// Root route for health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", env: config.env });
});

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
