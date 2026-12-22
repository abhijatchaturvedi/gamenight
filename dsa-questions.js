// DSA Prep question bank (data structures & algorithms interview questions).
// Questions live in ./dsa/<topic>.js as tuples:
//   [difficulty, question, correctAnswer, [3 wrong answers], explanation, code?]
// The optional code snippet (Python) is shown under the question.

const TOPICS = [
  ['Complexity',                    require('./dsa/complexity')],
  ['Arrays & Hashing',              require('./dsa/arrays-hashing')],
  ['Linked Lists, Stacks & Queues', require('./dsa/lists-stacks-queues')],
  ['Trees & Heaps',                 require('./dsa/trees-heaps')],
  ['Graphs',                        require('./dsa/graphs')],
  ['Sorting & Searching',           require('./dsa/sorting-searching')],
  ['DP, Greedy & Recursion',        require('./dsa/dp-greedy-recursion')],
];

module.exports = TOPICS.flatMap(([topic, entries]) =>
  entries.map(([difficulty, question, answer, wrong, explanation, code]) =>
    ({ topic, difficulty, question, answer, wrong, explanation, ...(code ? { code, language: 'python' } : {}) })));
