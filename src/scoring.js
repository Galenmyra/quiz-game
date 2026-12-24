export function calculateScore(answers, correct) {
  return answers.filter((answer, i) => answer === correct[i]).length;
}