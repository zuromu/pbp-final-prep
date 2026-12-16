// The rules for what you see next. No page code in here, so tools/test.mjs can test it.

const ROUND_SIZE = 10;
const HITS_TO_LEARN = 2; // right on the first try, in two different rounds
const COMES_BACK_AFTER = 3; // a missed card goes under the next three cards
const EXAM_SPLIT = { 8: 28, 9: 24, 10: 20, 11: 28 }; // my guess, based on how long each slide deck is

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// progress[id] = { hits, round }: hits in a row on the first try, and the round of the last answer.
function statusOf(progress, id) {
  const entry = progress[id];
  if (!entry) return "new";
  if (entry.hits >= HITS_TO_LEARN) return "learned";
  return entry.hits === 1 ? "once" : "missed";
}

function recordFirstTry(progress, id, wasRight, round) {
  const hits = wasRight ? (progress[id]?.hits ?? 0) + 1 : 0;
  progress[id] = { hits, round };
}

// Takes turns between topics, so a round is mixed and not all from one topic.
function mixTopics(items) {
  const groups = new Map();
  for (const item of shuffle(items)) {
    if (!groups.has(item.topic)) groups.set(item.topic, []);
    groups.get(item.topic).push(item);
  }
  const lists = shuffle([...groups.values()]);
  const mixed = [];
  while (mixed.length < items.length) {
    for (const list of lists) if (list.length) mixed.push(list.pop());
  }
  return mixed;
}

// A round: some missed ones, some to see a second time, and the rest new.
function pickRound(bank, topics, progress, round) {
  const pool = bank.filter((item) => topics.includes(item.topic));
  const oldestFirst = (a, b) => progress[a.id].round - progress[b.id].round;
  const withStatus = (status) => pool.filter((item) => statusOf(progress, item.id) === status);

  const missed = withStatus("missed").sort(oldestFirst);
  const once = withStatus("once").sort(oldestFirst);
  const rested = once.filter((item) => round - progress[item.id].round >= 2);
  const fresh = mixTopics(withStatus("new"));
  const learned = withStatus("learned").sort(oldestFirst);

  const wanted = [...missed.slice(0, 4), ...rested.slice(0, 2), ...fresh, ...missed, ...once, ...learned];
  return shuffle([...new Set(wanted)].slice(0, ROUND_SIZE)).map((item) => item.id);
}

// Right: the card leaves the stack. Wrong: it goes back in, a few cards down.
function afterAnswer(stack, wasRight) {
  const [current, ...rest] = stack;
  if (wasRight) return rest;
  return [...rest.slice(0, COMES_BACK_AFTER), current, ...rest.slice(COMES_BACK_AFTER)];
}

// examCounts[id] = how many mock exams had this question. The least used ones go first,
// so a new exam has new questions until a topic runs out.
function pickExam(bank, examCounts) {
  const used = (item) => examCounts[item.id] ?? 0;
  const ids = Object.entries(EXAM_SPLIT).flatMap(([topicNumber, count]) =>
    shuffle(bank.filter((item) => item.topic === Number(topicNumber)))
      .sort((a, b) => used(a) - used(b))
      .slice(0, count)
      .map((item) => item.id)
  );
  ids.forEach((id) => (examCounts[id] = (examCounts[id] ?? 0) + 1));
  return shuffle(ids);
}
