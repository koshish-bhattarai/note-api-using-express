import express from "express";
import notesRouter from "./routes/notes.routes.js";

const app = express();

//Parse JSON bodies
app.use(express.json());

//Simple request logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

//Health check
app.get("/", (req, res) => {
  res.json({ message: "ok" });
});

//Mount the notes routes under /notes
app.use("/notes", notesRouter);

export default app;
