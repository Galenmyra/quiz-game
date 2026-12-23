import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('quiz.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY,
    text TEXT NOT NULL,
    options TEXT NOT NULL,
    correct INTEGER NOT NULL
  )
`);

const { n } = db.prepare('SELECT COUNT(*) AS n FROM questions').get();
if (n === 0) {
  const insert = db.prepare('INSERT INTO questions (text, options, correct) VALUES (?, ?, ?)');
  insert.run('Vad är Sveriges huvudstad?', JSON.stringify(['Göteborg', 'Stockholm', 'Malmö', 'Uppsala']), 1);
  insert.run('Hur många ben har en spindel?', JSON.stringify(['6', '8', '10', '12']), 1);
}

export default db;