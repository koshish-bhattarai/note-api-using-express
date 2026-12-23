import express from "express";
const router = express.Router();

let notes = [
  { id: "1", title: "First note", body: "Hello" },
  { id: "2", title: "Second note", body: "World" },
];

let nextId = 3;

router.get("/", (req, res) => {
  res.json(notes);
});

router.get("/:id", (req, res) => {
  const note = notes.find((n) => n.id === req.params.id);
  if (!note) {
    return res.status(404).json({ error: "Note not found" });
  }
  res.json(note);
});

router.post("/", (req, res) => {
  const { title, body } = req.body;
  if (!title || !body) {
    return res.status(400).json({ error: "title or body is missing" });
  }
  const newNote = { id: String(nextId++), title, body };
  notes.push(newNote);
  res.status(201).json(newNote);
});

router.put("/:id", (req, res) => {
  const note = notes.find((n) => n.id === req.params.id);
  if (!note) {
    return res.status(404).json({ error: "Note not found" });
  }

  const { title, body } = req.body;
  if (title !== undefined) {
    note.title = title;
  }
  if (body !== undefined) {
    note.body = body;
  }
  res.json(note);
});

router.delete("/:id", (req, res) => {
  const index = notes.findIndex((n) => n.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "Note not found" });
  }
  const [deletedNote] = notes.splice(index, 1);
  res.json({ deletedNote });
});

export default router;
