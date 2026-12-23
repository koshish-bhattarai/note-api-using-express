import express from "express";

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
  res.json({ message: "ok" });
});

app.get("/hello", (req, res) => {
  res.json({ message: "hello world" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
