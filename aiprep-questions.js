// AI / ML interview-prep question bank for the "AI Interview Prep" game.
// Questions live in ./aiprep/<topic>.js as compact tuples:
//   [difficulty, question, correctAnswer, [3 wrong answers], explanation]
// Kept server-side so clients never see the answers before the reveal.

const TOPICS = [
  ['ML Fundamentals',  require('./aiprep/ml-fundamentals')],
  ['Deep Learning',    require('./aiprep/deep-learning')],
  ['LLMs & GenAI',     require('./aiprep/llms-genai')],
  ['Model Evaluation', require('./aiprep/model-evaluation')],
  ['Statistics',       require('./aiprep/statistics')],
  ['MLOps',            require('./aiprep/mlops')],
];

module.exports = TOPICS.flatMap(([topic, entries]) =>
  entries.map(([difficulty, question, answer, wrong, explanation]) =>
    ({ topic, difficulty, question, answer, wrong, explanation })));
