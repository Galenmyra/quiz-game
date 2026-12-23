let questions = [];
let current = 0;

async function loadQuestions() {
  const res = await fetch("/api/questions");
  questions = await res.json();
  showQuestion();
}

function showQuestion() {
  const q = questions[current];
  document.getElementById("result").textContent = "";
  document.getElementById("next").hidden = true;

  if (!q) {
    document.getElementById("question").textContent = "Klart!";
    document.getElementById("options").innerHTML = "";
    return;
  }

  document.getElementById("question").textContent = q.text;
  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => answer(q.id, index);
    optionsDiv.appendChild(btn);
  });
}

async function answer(questionId, choice) {
  const res = await fetch("/api/answer", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ questionId, choice }),
  });
  const data = await res.json();
  document.getElementById("result").textContent = data.correct ? "Rätt! ✅" : "Fel ❌";
  document.getElementById("next").hidden = false;
}

document.getElementById("next").onclick = () => {
  current++;
  showQuestion();
};

loadQuestions();