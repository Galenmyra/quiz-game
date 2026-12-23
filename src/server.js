import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

const questions = [
  {
    id: 1,
    text: "Vad är Sveriges huvudstad?",
    options: ["Göteborg", "Stockholm", "Malmö", "Uppsala"],
    correct: 1,
  },
  {
    id: 2,
    text: "Hur många ben har en spindel?",
    options: ["6", "8", "10", "12"],
    correct: 1,
  },
];

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/questions", (req, res) => {
  const safe = questions.map(({ correct, ...rest }) => rest);
  res.json(safe);
});

app.post("/api/answer", (req, res) => {
  const { questionId, choice } = req.body;
  const q = questions.find((q) => q.id === questionId);
  if (!q) return res.status(404).json({ error: "Frågan finns inte" });
  res.json({ correct: q.correct === choice });
});

app.listen(PORT, () => {
  console.log(`Servern körs på http://localhost:${PORT}`);
});