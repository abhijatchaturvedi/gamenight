// Code Detective question bank: output prediction, runtime errors and bug hunting.
// Questions live in ./codeprep/*.js as tuples:
//   [difficulty, kind, language, code, answer, [3 wrong answers], explanation, question?]
//   kind 'output' → "What does this code print?"           (answer = exact stdout)
//   kind 'raises' → "What happens when this code runs?"    (answer = error type, or "It prints …")
//   kind 'bug'    → a question about what's wrong (the 8th field holds the question)
// Every output/raises answer is checked by running the snippet: node scripts/verify-codeprep.js

const ENTRIES = [
  ...require('./codeprep/output'),
  ...require('./codeprep/runtime'),
  ...require('./codeprep/bugs'),
];

const LANG_LABEL = { python: 'Python', javascript: 'JavaScript', java: 'Java', cpp: 'C++' };
const KIND_LABEL = { output: 'Output', raises: 'Runtime error', bug: 'Bug hunt' };
const KIND_QUESTION = { output: 'What does this code print?', raises: 'What happens when this code runs?' };

module.exports = ENTRIES.map(([difficulty, kind, language, code, answer, wrong, explanation, question]) => ({
  topic: `${LANG_LABEL[language]} · ${KIND_LABEL[kind]}`,
  kind, difficulty, language, code, answer, wrong, explanation,
  question: question || KIND_QUESTION[kind],
  mono: kind !== 'bug',
}));
