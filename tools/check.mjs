// Checks the question bank. Run: node tools/check.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));
const files = ["bank", "questions-08", "questions-09", "questions-10", "questions-11", "pairs"];
const source = files.map((name) => readFileSync(`${root}data/${name}.js`, "utf8")).join("\n");
export const { BANK, PAIRS } = vm.runInNewContext(`${source};({ BANK, PAIRS })`);

// Last slide of each topic, last page of the tutorial that goes with it.
const LIMITS = { 8: { s: 87, t: 32 }, 9: { s: 86, t: 31 }, 10: { s: 86, t: 27 }, 11: { s: 111, t: 22 } };
const problems = [];
const stems = new Set();
let correctIsLongest = 0;

function checkRef(item) {
  const page = Number(item.ref.slice(1).replace(/\*$/, ""));
  const limit = LIMITS[item.topic]?.[item.ref[0]];
  if (!limit || !(page >= 1 && page <= limit)) problems.push(`${item.id}: bad ref ${item.ref}`);
}

for (const item of BANK) {
  checkRef(item);
  const key = item.stem + (item.code ?? "");
  if (stems.has(key)) problems.push(`${item.id}: duplicate question`);
  stems.add(key);
  if (item.options.length !== 4 || new Set(item.options).size !== 4) problems.push(`${item.id}: needs 4 different options`);
  if (item.reasons.length !== 4 || item.reasons.some((r) => !r)) problems.push(`${item.id}: needs 4 reasons`);
  if (!item.reasons[0].startsWith("Right")) problems.push(`${item.id}: first reason must start with Right`);
  if (item.reasons.slice(1).some((r) => r.startsWith("Right"))) problems.push(`${item.id}: a wrong option says Right`);
  if (item.options.some((o) => /\b(all|none) of the above\b/i.test(o))) problems.push(`${item.id}: all/none of the above`);
  const [correct, ...wrong] = item.options.map((o) => o.length);
  if (correct > Math.max(...wrong)) correctIsLongest++;
  if (correct > 1.45 * Math.max(...wrong) && correct > 30) problems.push(`${item.id}: correct option is much longer (${correct} vs ${Math.max(...wrong)})`);
}
for (const p of PAIRS) {
  if (!p.cluesA.length || !p.cluesB.length) problems.push(`${p.a}: a side without clues`);
  if (p.cluesA.some((c) => p.cluesB.includes(c))) problems.push(`${p.a}: same clue on both sides`);
}

const text = JSON.stringify({ BANK, PAIRS });
if (/[–—]/.test(text)) problems.push("long dash found");
for (const item of [...BANK, ...PAIRS]) {
  if ((JSON.stringify({ ...item, code: "" }).match(/`/g) ?? []).length % 2) problems.push(`${item.id ?? item.a}: unclosed backtick`);
}

const share = Math.round((100 * correctIsLongest) / BANK.length);
if (share > 40) problems.push(`correct option is the longest in ${share}% of questions`);

for (const t of [8, 9, 10, 11]) {
  const items = BANK.filter((i) => i.topic === t);
  const tutorial = items.filter((i) => i.ref[0] === "t").length;
  console.log(`Topic ${t}: ${items.length} questions (${tutorial} from the tutorial)`);
}
console.log(`Total: ${BANK.length} questions, ${PAIRS.length} pairs with ${PAIRS.flatMap((p) => [...p.cluesA, ...p.cluesB]).length} clues. Correct option is the longest in ${share}%.`);
console.log(problems.length ? `PROBLEMS\n${problems.join("\n")}` : "OK");
process.exitCode = problems.length ? 1 : 0;
