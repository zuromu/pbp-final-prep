// Tests the study rules. Run: node tools/test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { BANK } from "./check.mjs";

const source = readFileSync(new URL("../study.js", import.meta.url), "utf8");
const study = vm.runInThisContext(`(() => { ${source}; return { statusOf, recordFirstTry, pickRound, afterAnswer, pickExam }; })()`);
const all = [8, 9, 10, 11];
const topicOf = (id) => Number(id.split("-")[0]);

// A wrong card goes three down, a right card leaves.
assert.deepEqual(study.afterAnswer(["a", "b", "c", "d", "e"], false), ["b", "c", "d", "a", "e"]);
assert.deepEqual(study.afterAnswer(["a", "b"], false), ["b", "a"]);
assert.deepEqual(study.afterAnswer(["a"], false), ["a"]);
assert.deepEqual(study.afterAnswer(["a", "b"], true), ["b"]);

// Learned needs two first-try hits, and a miss starts over.
const p = {};
study.recordFirstTry(p, "x", true, 1);
assert.equal(study.statusOf(p, "x"), "once");
study.recordFirstTry(p, "x", true, 3);
assert.equal(study.statusOf(p, "x"), "learned");
study.recordFirstTry(p, "x", false, 4);
assert.equal(study.statusOf(p, "x"), "missed");

// The first round has 10 different cards from all topics. A filter is respected.
const first = study.pickRound(BANK, all, {}, 1);
assert.equal(new Set(first).size, 10);
assert.equal(new Set(first.map(topicOf)).size, 4);
assert.ok(study.pickRound(BANK, [10], {}, 1).every((id) => topicOf(id) === 10));

// Missed cards come back in the next round.
const missed = {};
first.slice(0, 3).forEach((id) => study.recordFirstTry(missed, id, false, 1));
const second = study.pickRound(BANK, all, missed, 2);
assert.ok(first.slice(0, 3).every((id) => second.includes(id)));

// A student starts at 60% and gets better each time a question comes up.
// Every run must see the whole bank and then learn it, without a round that runs dry.
function simulate() {
  const progress = {};
  const seen = {};
  let round = 0;
  let sawAll = 0;
  while (BANK.some((item) => study.statusOf(progress, item.id) !== "learned")) {
    round++;
    assert.ok(round < 200, "a learning student should finish within 200 rounds");
    const ids = study.pickRound(BANK, all, progress, round);
    assert.equal(new Set(ids).size, 10);
    for (const id of ids) {
      seen[id] = (seen[id] ?? 0) + 1;
      study.recordFirstTry(progress, id, Math.random() < Math.min(0.97, 0.45 + 0.15 * seen[id]), round);
    }
    if (!sawAll && Object.keys(seen).length === BANK.length) sawAll = round;
  }
  assert.equal(study.pickRound(BANK, all, progress, round + 1).length, 10);
  return { round, sawAll };
}
const runs = Array.from({ length: 200 }, simulate);
const middle = (key) => runs.map((run) => run[key]).sort((a, b) => a - b)[100];

// The mock exam has 100 different questions in the planned split.
const examCounts = {};
const exam = study.pickExam(BANK, examCounts);
assert.equal(new Set(exam).size, 100);
assert.deepEqual(all.map((t) => exam.filter((id) => topicOf(id) === t).length), [28, 24, 20, 28]);

// Three mock exams in a row share no question. A fourth still has 100.
const three = [...exam, ...study.pickExam(BANK, examCounts), ...study.pickExam(BANK, examCounts)];
assert.equal(new Set(three).size, 300);
assert.equal(new Set(study.pickExam(BANK, examCounts)).size, 100);

console.log(`Study rules OK over 200 runs. Every question seen after about ${middle("sawAll")} rounds, all learned after about ${middle("round")} (slowest ${Math.max(...runs.map((run) => run.round))}).`);
