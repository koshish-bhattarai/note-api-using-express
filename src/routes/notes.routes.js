import express from "express";
import protect from "../middleware/protect.js";
import validate from "../middleware/validate.js";
import { createNoteSchema, updateNoteSchema } from "../schemas/note.schema.js";
import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} from "../controllers/notes.controller.js";

const router = express.Router();

router.use(protect); //this middleware applies to all routes below

// GET /notes — list all
router.get("/", getAllNotes);

// GET /notes/:id — get one
router.get("/:id", getNoteById);

// POST /notes — create
router.post("/", validate(createNoteSchema), createNote);

// PUT /notes/:id — update
router.put("/:id", validate(updateNoteSchema), updateNote);

// DELETE /notes/:id — delete
router.delete("/:id", deleteNote);

export default router;
