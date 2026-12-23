import Note from "../models/Note.js";

// GET /notes
async function getAllNotes(req, res, next) {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    next(err); // hand off to the error handler
  }
}

// GET /notes/:id
async function getNoteById(req, res, next) {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }
    res.json(note);
  } catch (err) {
    next(err);
  }
}

// POST /notes
async function createNote(req, res, next) {
  try {
    const { title, body } = req.body;
    const note = await Note.create({ title, body });
    res.status(201).json(note);
  } catch (err) {
    next(err);
  }
}

// PUT /notes/:id
async function updateNote(req, res, next) {
  try {
    const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }
    res.json(note);
  } catch (err) {
    next(err);
  }
}

// DELETE /notes/:id
async function deleteNote(req, res, next) {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }
    res.json({ deleted: note });
  } catch (err) {
    next(err);
  }
}

export { getAllNotes, getNoteById, createNote, updateNote, deleteNote };
