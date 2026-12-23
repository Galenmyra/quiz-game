import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import db from "./db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/questions", (req, res) => {
  const rows = db.prepare("SELECT id, text, options FROM questions").all();
  res.json(rows.map((q) => ({ ...q, options: JSON.parse(q.options) })));
});

app.post("/api/answer", (req, res) => {
  const { questionId, choice } = req.body;
  const q = db.prepare("SELECT correct FROM questions WHERE id = ?").get(Number(questionId));
  if (!q) return res.status(404).json({ error: "Frågan finns inte" });
  res.json({ correct: q.correct === choice });
});

app.listen(PORT, () => {
  console.log(`Servern körs på http://localhost:${PORT}`);
});