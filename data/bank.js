// The question bank. Each questions-XX.js file calls topic() once, then q() for every question.
// In the source the first option is always the correct one. The site shuffles them.
// ref: "s12" is slide 12 of that topic, "t11" is page 11 of the matching tutorial.
// A * after it ("s42*") means the December 2024 exam asked about the same idea.
// Ids come from the order, so add new questions at the end of a file to keep saved progress right.
const BANK = [];
const PAIRS = [];
let currentTopic = 0;

function topic(number) {
  currentTopic = number;
}

function q(ref, stem, options, reasons, code) {
  const count = BANK.filter((item) => item.topic === currentTopic).length;
  BANK.push({ id: `${currentTopic}-${count + 1}`, topic: currentTopic, ref, stem, options, reasons, code });
}

// Two terms that are easy to mix up, with clues that point to only one of them.
function pair(number, a, b, cluesA, cluesB) {
  PAIRS.push({ topic: number, a, b, cluesA, cluesB });
}
