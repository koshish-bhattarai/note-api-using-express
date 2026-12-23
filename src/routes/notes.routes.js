import express from "express";
const router = express.Router();
import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} from "../controllers/notes.controller.js";

// GET /notes — list all
router.get("/", getAllNotes);

// GET /notes/:id — get one
router.get("/:id", getNoteById);

// POST /notes — create
router.post("/", createNote);

// PUT /notes/:id — update
router.put("/:id", updateNote);

// DELETE /notes/:id — delete
router.delete("/:id", deleteNote);

export default router;
