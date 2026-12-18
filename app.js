const TOPICS = {
  8: "Django REST Framework",
  9: "Dart and Flutter",
  10: "Layouts and forms",
  11: "Navigation and networking",
};
const ALL_TOPICS = Object.keys(TOPICS).map(Number);
const LETTERS = ["A", "B", "C", "D"];
const EXAM_MINUTES = 150;
const SPRINT_SECONDS = 60;
const SPRINT_PENALTY = 3;
const EXAM_DAY = new Date(2026, 11, 18);
const STORAGE_KEY = "popstack";

const stage = document.getElementById("stage");
const side = document.getElementById("side");
const byId = Object.fromEntries(BANK.map((item) => [item.id, item]));

// ---------- Saved data ----------

const save = { progress: {}, round: 0, topics: ALL_TOPICS, sound: true, best: 0, game: null, exam: null, examCounts: {} };
try {
  Object.assign(save, JSON.parse(localStorage.getItem(STORAGE_KEY)));
} catch {
  // Broken or blocked storage: start fresh.
}
// Drop a saved round or exam that points to questions that are gone.
if (save.game?.stack.some((id) => !byId[id])) save.game = null;
if (save.exam?.ids.some((id) => !byId[id])) save.exam = null;

function store() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Private mode or full storage: the page still works, it just forgets.
  }
}

// ---------- Small helpers ----------

// All text goes through here, so "<" in code is safe. `code` becomes <code>.
function text(value) {
  const safe = value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return safe.replace(/`([^`]+)`/g, "<code>$1</code>");
}

function icon(name) {
  const paths = {
    right: '<path d="m4 9.5 3.5 3.5L14 5.5"/>',
    wrong: '<path d="m5 5 8 8M13 5l-8 8"/>',
    soundOn: '<path d="M3 7v4h3l4 3V4L6 7H3ZM12.5 6.5a3.5 3.5 0 0 1 0 5M14.5 4.5a6.4 6.4 0 0 1 0 9"/>',
    soundOff: '<path d="M3 7v4h3l4 3V4L6 7H3ZM13 7l4 4M17 7l-4 4"/>',
  };
  return `<svg viewBox="0 0 18 18" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}

const color = (topicNumber) => `--color: var(--topic-${topicNumber})`;
const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

function where(item) {
  const page = parseInt(item.ref.slice(1));
  const source = item.ref[0] === "s" ? `Topic ${item.topic}, slide ${page}` : `Tutorial ${item.topic - 1}, page ${page}`;
  return item.ref.endsWith("*") ? `${source}. The 2024 exam had one like this` : source;
}

// The reason without "Right." in front, for lists where the answer is already shown.
function whyRight(item) {
  const reason = item.reasons[0].replace(/^Right[.,:]? ?/, "");
  return reason.charAt(0).toUpperCase() + reason.slice(1);
}

function announce(message) {
  document.getElementById("announce").textContent = message.replaceAll("`", "");
}

function ask(title, message, yes) {
  const dialog = document.createElement("dialog");
  dialog.innerHTML = `<h2>${title}</h2><p>${message}</p>
    <form method="dialog"><button class="quiet" value="no">Cancel</button><button class="button" value="yes">${yes}</button></form>`;
  document.body.append(dialog);
  dialog.showModal();
  return new Promise((resolve) => {
    dialog.addEventListener("close", () => {
      dialog.remove();
      resolve(dialog.returnValue === "yes");
    });
  });
}

// ---------- Sound ----------

let audio;

function note(frequency, delay, length, type = "triangle", volume = 0.08) {
  const start = audio.currentTime + delay;
  const tone = audio.createOscillator();
  const gain = audio.createGain();
  tone.type = type;
  tone.frequency.value = frequency * (0.99 + Math.random() * 0.02);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  tone.connect(gain).connect(audio.destination);
  tone.start(start);
  tone.stop(start + length);
}

// The "right" sound climbs a scale while you keep getting them right.
function play(kind, run = 0) {
  if (!save.sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  audio.resume();
  const scale = [392, 440, 494, 587, 659, 784, 880, 988];
  if (kind === "right") {
    const base = scale[Math.min(run, scale.length) - 1] ?? scale[0];
    note(base, 0, 0.12);
    note(base * 1.5, 0.06, 0.18);
  } else if (kind === "wrong") {
    note(165, 0, 0.16, "sine", 0.14);
  } else {
    [392, 494, 587, 784].forEach((frequency, i) => note(frequency, i * 0.08, 0.3));
  }
}

// ---------- Question card, used by practice and the mock exam ----------

function optionHtml(item, optionIndex, position, look = "", reason = "") {
  const mark = look === "is-right" ? icon("right") : look === "is-wrong" ? icon("wrong") : LETTERS[position];
  return `<li><button type="button" class="option ${look}" data-do="answer" data-option="${optionIndex}">
    <span class="letter">${mark}</span><span>${text(item.options[optionIndex])}</span>
    ${reason && `<span class="reason">${text(reason)}</span>`}
  </button></li>`;
}

function cardHtml(item, options, info) {
  return `<article class="card enter" style="${color(item.topic)}">
    <div class="card-top"><span>${TOPICS[item.topic]}</span><span class="info">${info}</span></div>
    <h1 class="stem" tabindex="-1">${text(item.stem)}</h1>
    ${item.code ? `<pre tabindex="0"><code>${text(item.code)}</code></pre>` : ""}
    <ul class="options">${options}</ul>
  </article>`;
}

function reviewHtml(rows) {
  return `<ul class="review">${rows
    .map(({ item, chosen }) => `<li>${text(item.stem)}
      ${chosen === undefined ? "" : `<span class="yours">${chosen === null ? "No answer" : `You: ${text(item.options[chosen])}`}</span>`}
      <strong>${text(item.options[0])}</strong><small>${text(whyRight(item))} ${where(item)}</small></li>`)
    .join("")}</ul>`;
}

// ---------- Practice ----------

const practice = {
  order: [],
  answered: false,

  open() {
    if (!save.game) this.newRound();
    this.show();
  },

  newRound() {
    save.round++;
    const ids = pickRound(BANK, save.topics, save.progress, save.round);
    // stack: cards still to pop. tries: first result for each card. run: right answers in a row.
    save.game = { stack: ids, size: ids.length, tries: {}, run: 0, bestRun: 0 };
    store();
  },

  strips(stack, cameBack) {
    const under = stack.slice(1).map((id, i) =>
      `<li class="${id === cameBack ? "came-back" : ""}" style="--i:${i};${color(byId[id].topic)}"></li>`);
    return `<ul class="strips" aria-hidden="true">${under.join("")}</ul>`;
  },

  show(cameBack) {
    const { stack } = save.game;
    this.answered = false;
    sideTopics();
    if (!stack.length) return this.showEnd();

    const item = byId[stack[0]];
    const again = save.game.tries[item.id] !== undefined;
    this.order = shuffle([0, 1, 2, 3]);
    stage.innerHTML = `${this.strips(stack, cameBack)}
      ${cardHtml(item, this.order.map((option, i) => optionHtml(item, option, i)).join(""), again ? "Second look" : `${stack.length} left`)}
      <div class="bar"><span class="message"></span><button type="button" class="quiet" data-do="answer" data-option="none">I don't know</button></div>`;
  },

  answer(option) {
    if (this.answered || !save.game.stack.length) return;
    this.answered = true;
    const game = save.game;
    const item = byId[game.stack[0]];
    const right = option === 0;
    const firstTry = game.tries[item.id] === undefined;

    if (firstTry) {
      game.tries[item.id] = right;
      recordFirstTry(save.progress, item.id, right, save.round);
    }
    game.run = right ? game.run + 1 : 0;
    game.bestRun = Math.max(game.bestRun, game.run);
    game.stack = afterAnswer(game.stack, right);
    store();
    play(right ? "right" : "wrong", game.run);

    this.current = { item, option, right, firstTry };
    this.showAnswer(false);
    sideTopics();
    stage.querySelector("[data-do=next]").focus({ preventScroll: true });
  },

  showAnswer(allReasons) {
    const { item, option, right, firstTry } = this.current;
    stage.querySelector(".options").innerHTML = this.order
      .map((index, position) => {
        const look = index === 0 ? "is-right" : index === option ? "is-wrong" : "is-quiet";
        const showReason = allReasons || look !== "is-quiet";
        return optionHtml(item, index, position, look, showReason ? item.reasons[index] : "");
      })
      .join("");
    stage.querySelectorAll(".option").forEach((button) => button.setAttribute("aria-disabled", "true"));
    stage.querySelector(".info").textContent = where(item);
    stage.querySelector(".why")?.remove();
    if (!allReasons) {
      stage.querySelector(".card").insertAdjacentHTML("beforeend", '<button type="button" class="text-button why" data-do="why">Why not the others</button>');
    }

    const { run, stack } = save.game;
    const title = right ? (run > 2 ? `${run} in a row` : "Popped") : "Back in the stack";
    const detail = right ? (stack.length ? `${stack.length} left` : "Stack empty") : "You get another go at it";
    stage.querySelector(".bar").innerHTML = `
      <span class="message ${right ? "good" : "bad"}">${title}<small>${detail}</small></span>
      ${right && firstTry ? '<button type="button" class="quiet" data-do="guess">I guessed</button>' : ""}
      <button type="button" class="button" data-do="next">Continue</button>`;
    announce(`${right ? "Right" : `Wrong. The answer is ${item.options[0]}`}. ${detail}.`);
  },

  // A lucky guess counts as a miss, so the card comes back.
  guessed() {
    const { item } = this.current;
    const { game } = save;
    game.tries[item.id] = false;
    game.run = 0;
    game.stack = afterAnswer([item.id, ...game.stack], false);
    recordFirstTry(save.progress, item.id, false, save.round);
    store();
    this.current.right = false;
    this.next();
  },

  next() {
    if (!this.answered || this.leaving) return;
    const { item, right } = this.current;
    const card = stage.querySelector(".card");
    card.classList.remove("enter");
    card.classList.add(right ? "pop" : "tuck");
    this.leaving = true;
    setTimeout(() => {
      this.leaving = false;
      if (mode() !== "practice") return;
      this.show(right ? undefined : item.id);
      scrollTo({ top: 0 });
      stage.querySelector("h1").focus({ preventScroll: true });
    }, 180);
  },

  showEnd() {
    const { tries, size, bestRun } = save.game;
    const missed = Object.keys(tries).filter((id) => !tries[id]).map((id) => ({ item: byId[id] }));
    const rightCount = size - missed.length;
    if (!save.game.celebrated) play("done");
    save.game.celebrated = true;
    store();

    stage.innerHTML = `<ul class="strips"></ul><article class="card screen enter">
      <h1 tabindex="-1">Stack empty</h1>
      <p>${rightCount} of ${size} right on the first try. Longest run: ${bestRun}. ${this.nearestGoal()}</p>
      ${missed.length ? `<h2>These come back next round</h2>${reviewHtml(missed)}` : ""}
    </article>
    <div class="bar"><span class="message"></span><button type="button" class="button" data-do="round">Next ${ROUND_SIZE}</button></div>`;
  },

  // Points at the topic that is closest to its next 10%.
  nearestGoal() {
    const goals = save.topics.map((number) => {
      const { points, total, percent } = topicStats(number);
      const next = Math.min(100, 10 * Math.floor(percent / 10) + 10);
      return { number, next, missing: Math.ceil((next * total) / 50) - points };
    });
    const goal = goals.filter((g) => g.missing > 0).sort((a, b) => a.missing - b.missing)[0];
    if (!goal) return "You have learned every question in these topics.";
    return `${plural(goal.missing, "more right answer")} and ${TOPICS[goal.number]} is at ${goal.next}%.`;
  },

  key(key) {
    const position = "1234".includes(key) ? Number(key) - 1 : "abcd".indexOf(key);
    if (position >= 0 && !this.answered && save.game.stack.length) this.answer(this.order[position]);
  },
};

// ---------- Side panel with topics ----------

function topicStats(number) {
  const items = BANK.filter((item) => item.topic === number);
  const count = (status) => items.filter((item) => statusOf(save.progress, item.id) === status).length;
  const [total, learned, once] = [items.length, count("learned"), count("once")];
  // Every first right answer is one point. A question is full at two points.
  const points = 2 * learned + once;
  return { total, learned, once, missed: count("missed"), points, percent: Math.floor((50 * points) / total) };
}

function daysLeft() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((EXAM_DAY - today) / 86400000);
  if (days < 0) return "The final was on Friday 18 December";
  return `Final ${days === 0 ? "today" : days === 1 ? "tomorrow" : `in ${days} days`}, Friday 18 December, 13:30`;
}

function sideTopics() {
  const stats = ALL_TOPICS.map((number) => ({ number, ...topicStats(number) }));
  const missed = stats.reduce((sum, s) => sum + s.missed, 0);
  side.innerHTML = `<h2>Topics</h2>
    <ul class="topics">${stats
      .map((s) => `<li><button type="button" class="topic" data-do="topic" data-topic="${s.number}" aria-pressed="${save.topics.includes(s.number)}" style="${color(s.number)}">
        <span>${TOPICS[s.number]}</span><span>${s.percent}%</span>
        <span class="track"><i style="width:${(100 * s.learned) / s.total}%"></i><i style="width:${(100 * s.once) / s.total}%"></i></span>
      </button></li>`)
      .join("")}</ul>
    <div class="facts">
      <p>${missed ? `${plural(missed, "question")} to fix, mixed into your next rounds` : "Tap a topic to leave it out"}</p>
      <p>${daysLeft()}</p>
      <div><button type="button" class="text-button" data-do="reset">Reset progress</button></div>
    </div>`;
}

function toggleTopic(number) {
  const on = save.topics.includes(number);
  if (on && save.topics.length === 1) return announce("Keep at least one topic on.");
  save.topics = ALL_TOPICS.filter((n) => (n === number ? !on : save.topics.includes(n)));
  if (mode() === "practice") {
    practice.newRound();
    practice.show();
  }
  store();
  sideTopics();
  side.querySelector(`[data-topic="${number}"]`).focus();
}

// ---------- Sprint ----------

const sprint = {
  game: null,

  open() {
    this.stop();
    sideTopics();
    stage.innerHTML = `<div class="no-stack"></div><article class="card screen enter">
      <h1 tabindex="-1">One clue, two terms, 60 seconds</h1>
      <p>Pick the term that fits the clue. These are the pairs that are easy to mix up. A wrong pick costs ${SPRINT_SECONDS / 20} seconds.</p>
      ${save.best ? `<p>Your best is ${save.best}.</p>` : ""}
    </article>
    <div class="bar"><span class="message"></span><button type="button" class="button" data-do="sprint">Start</button></div>`;
  },

  start() {
    const pairs = PAIRS.filter((p) => save.topics.includes(p.topic));
    const clues = pairs.flatMap((p) => [
      ...p.cluesA.map((clue) => ({ clue, right: p.a, other: p.b, topic: p.topic })),
      ...p.cluesB.map((clue) => ({ clue, right: p.b, other: p.a, topic: p.topic })),
    ]);
    this.game = { deck: shuffle(clues), at: 0, score: 0, run: 0, misses: [], endsAt: Date.now() + SPRINT_SECONDS * 1000 };
    this.show();
    this.timer = setInterval(() => this.tick(), 100);
  },

  stop() {
    clearInterval(this.timer);
    this.game = null;
  },

  show() {
    const { deck, at, score } = this.game;
    const question = deck[at % deck.length];
    this.sides = shuffle([question.right, question.other]);
    this.locked = false;
    stage.innerHTML = `<div class="no-stack"></div><article class="card sprint" style="${color(question.topic)}">
      <div class="card-top"><span>${TOPICS[question.topic]}</span><span>${score} right</span></div>
      <div class="time"><i></i></div>
      <p class="clue">${text(question.clue)}</p>
      <div class="sides">${this.sides.map((term, i) => `<button type="button" class="side-button" data-do="side" data-side="${i}">${text(term)}</button>`).join("")}</div>
    </article>`;
    this.tick();
  },

  tick() {
    const left = this.game.endsAt - Date.now();
    if (left <= 0) return this.end();
    stage.querySelector(".time i").style.transform = `scaleX(${Math.min(1, left / (SPRINT_SECONDS * 1000))})`;
  },

  pick(i) {
    if (!this.game || this.locked) return;
    this.locked = true;
    const { game } = this;
    const question = game.deck[game.at % game.deck.length];
    const right = this.sides[i] === question.right;
    game.at++;
    if (right) {
      game.score++;
      game.run++;
    } else {
      game.run = 0;
      game.misses.push(question);
      game.endsAt -= SPRINT_PENALTY * 1000;
    }
    play(right ? "right" : "wrong", game.run);
    stage.querySelectorAll(".side-button").forEach((button, n) => {
      if (this.sides[n] === question.right) button.classList.add("is-right");
      else if (n === i) button.classList.add("is-wrong");
    });
    setTimeout(() => this.game === game && this.show(), right ? 160 : 900);
  },

  end() {
    const { score, misses } = this.game;
    const isBest = score > save.best;
    save.best = Math.max(save.best, score);
    store();
    this.stop();
    play("done");
    const unique = [...new Map(misses.map((m) => [m.clue, m])).values()];
    stage.innerHTML = `<div class="no-stack"></div><article class="card screen enter">
      <h1 tabindex="-1">${score} right</h1>
      <p>${isBest ? "That is your new best." : `Your best is ${save.best}.`}</p>
      ${unique.length ? `<h2>You mixed these up</h2><ul class="review">${unique.map((m) => `<li>${text(m.clue)}<strong>${text(m.right)}</strong><small>not ${text(m.other)}</small></li>`).join("")}</ul>` : ""}
    </article>
    <div class="bar"><span class="message"></span><button type="button" class="button" data-do="sprint">Go again</button></div>`;
    announce(`Time is up. ${score} right.`);
  },

  key(key) {
    if (key === "arrowleft" || key === "1") this.pick(0);
    if (key === "arrowright" || key === "2") this.pick(1);
  },
};

// ---------- Mock exam ----------

const exam = {
  open() {
    clearInterval(this.timer);
    if (!save.exam) return this.showStart();
    if (save.exam.done) return this.showResult();
    this.timer = setInterval(() => this.tick(), 1000);
    if (this.tick()) this.show();
  },

  showStart() {
    sideTopics();
    stage.innerHTML = `<div class="no-stack"></div><article class="card screen enter">
      <h1 tabindex="-1">100 questions, 150 minutes</h1>
      <p>Same size and time as the real final. You see the results at the end, or press Check to see one right away. A new exam has new questions, up to three times. You can skip, mark and go back. If you close the page, your answers are kept and the clock keeps running.</p>
      <p>It takes ${Object.entries(EXAM_SPLIT).map(([n, count]) => `${count} from topic ${n}`).join(", ")}. The real split is not known. Slides are allowed in the real exam, so keep them open.</p>
    </article>
    <div class="bar"><span class="message"></span><button type="button" class="button" data-do="exam-start">Start the exam</button></div>`;
  },

  start() {
    const ids = pickExam(BANK, save.examCounts);
    save.exam = {
      ids,
      orders: ids.map(() => shuffle([0, 1, 2, 3])),
      picks: ids.map(() => null),
      marks: ids.map(() => false),
      checked: ids.map(() => false),
      at: 0,
      endsAt: Date.now() + EXAM_MINUTES * 60000,
    };
    store();
    this.open();
  },

  timeLeft() {
    const seconds = Math.max(0, Math.ceil((save.exam.endsAt - Date.now()) / 1000));
    const pad = (n) => String(n).padStart(2, "0");
    return `${Math.floor(seconds / 3600)}:${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}`;
  },

  // Returns false when the time is up.
  tick() {
    if (Date.now() >= save.exam.endsAt) {
      this.finish();
      return false;
    }
    const clock = side.querySelector(".clock");
    if (clock) clock.textContent = this.timeLeft();
    return true;
  },

  show() {
    const { ids, orders, picks, marks, at } = save.exam;
    const item = byId[ids[at]];
    const checked = save.exam.checked?.[at];
    const right = picks[at] === 0;
    // Once checked, the answer is locked and shown like in practice.
    const look = (option) => (!checked ? (picks[at] === option ? "is-chosen" : "") : option === 0 ? "is-right" : option === picks[at] ? "is-wrong" : "is-quiet");
    const reason = (option) => (checked && look(option) !== "is-quiet" ? item.reasons[option] : "");
    const options = orders[at].map((option, i) => optionHtml(item, option, i, look(option), reason(option))).join("");
    stage.innerHTML = `<div class="no-stack"></div>${cardHtml(item, options, checked ? where(item) : `${at + 1} of ${ids.length}`)}
      <div class="bar">
        <button type="button" class="quiet" data-do="mark" aria-pressed="${marks[at]}">${marks[at] ? "Marked" : "Mark"}</button>
        <span class="message ${checked ? (right ? "good" : "bad") : ""}">${checked ? (right ? "Right" : "Wrong") : ""}</span>
        <button type="button" class="quiet" data-do="exam-go" data-to="${at - 1}" ${at === 0 ? "hidden" : ""}>Back</button>
        <button type="button" class="quiet" data-do="exam-check" ${picks[at] === null || checked ? "hidden" : ""}>Check</button>
        ${at < ids.length - 1
          ? `<button type="button" class="button" data-do="exam-go" data-to="${at + 1}">Next</button>`
          : '<button type="button" class="button" data-do="exam-finish">Hand in</button>'}
      </div>`;
    if (checked) stage.querySelectorAll(".option").forEach((button) => button.setAttribute("aria-disabled", "true"));
    this.showNumbers();
  },

  check() {
    const { ids, picks, at } = save.exam;
    save.exam.checked ??= ids.map(() => false);
    save.exam.checked[at] = true;
    store();
    play(picks[at] === 0 ? "right" : "wrong", 1);
    this.show();
    announce(picks[at] === 0 ? "Right" : `Wrong. The answer is ${byId[ids[at]].options[0]}`);
    stage.querySelector("[data-do=exam-go]:not([hidden]):last-child, [data-do=exam-finish]")?.focus({ preventScroll: true });
  },

  showNumbers() {
    const { ids, picks, marks, at } = save.exam;
    const answered = picks.filter((pick) => pick !== null).length;
    side.innerHTML = `<h2 class="clock">${this.timeLeft()}</h2><p>${answered} of ${ids.length} answered</p>
      <div class="numbers">${ids
        .map((_, i) => `<button type="button" data-do="exam-go" data-to="${i}" class="${picks[i] === null ? "" : "done"} ${marks[i] ? "marked" : ""}" ${i === at ? 'aria-current="true"' : ""} aria-label="Question ${i + 1}${picks[i] === null ? "" : ", answered"}${marks[i] ? ", marked" : ""}">${i + 1}</button>`)
        .join("")}</div>
      <button type="button" class="text-button" data-do="exam-finish">Hand in now</button>`;
  },

  answer(option) {
    const { picks, at } = save.exam;
    if (save.exam.checked?.[at]) return;
    picks[at] = option;
    store();
    stage.querySelector("[data-do=exam-check]").hidden = false;
    stage.querySelectorAll(".option").forEach((button) => button.classList.toggle("is-chosen", Number(button.dataset.option) === option));
    this.showNumbers();
  },

  go(to) {
    save.exam.at = to;
    store();
    this.show();
    scrollTo({ top: 0 });
    stage.querySelector("h1").focus({ preventScroll: true });
  },

  mark() {
    const { marks, at } = save.exam;
    marks[at] = !marks[at];
    store();
    this.show();
    stage.querySelector("[data-do=mark]").focus();
  },

  async askToFinish() {
    const empty = save.exam.picks.filter((pick) => pick === null).length;
    const message = empty ? `${plural(empty, "question")} still without an answer.` : "Every question has an answer.";
    if ((await ask("Hand in the exam?", message, "Hand in")) && !save.exam.done) this.finish();
  },

  finish() {
    clearInterval(this.timer);
    const { ids, picks } = save.exam;
    save.round++;
    // Answers count for practice too. Questions you never reached do not.
    ids.forEach((id, i) => picks[i] !== null && recordFirstTry(save.progress, id, picks[i] === 0, save.round));
    save.exam.done = true;
    store();
    play("done");
    this.showResult();
  },

  showResult() {
    const { ids, picks } = save.exam;
    const rows = ids.map((id, i) => ({ item: byId[id], chosen: picks[i] }));
    const wrong = rows.filter((row) => row.chosen !== 0);
    sideTopics();
    stage.innerHTML = `<div class="no-stack"></div><article class="card screen enter">
      <h1 tabindex="-1">${ids.length - wrong.length} of ${ids.length}</h1>
      <p>${wrong.length ? "The ones you got wrong now come back in practice." : "Every answer was right."}</p>
      <div class="scores">${ALL_TOPICS.map((number) => {
        const mine = rows.filter((row) => row.item.topic === number);
        const right = mine.filter((row) => row.chosen === 0).length;
        return `<div style="${color(number)}"><span>${TOPICS[number]}</span><span>${right}/${mine.length}</span><span class="track"><i style="width:${(100 * right) / mine.length}%"></i></span></div>`;
      }).join("")}</div>
      ${wrong.length ? `<h2>Your mistakes</h2>${reviewHtml(wrong)}` : ""}
    </article>
    <div class="bar"><span class="message"></span><button type="button" class="quiet" data-do="exam-new">New exam</button><button type="button" class="button" data-do="practice">Practice the mistakes</button></div>`;
    scrollTo({ top: 0 });
  },

  key(key) {
    if (!save.exam || save.exam.done) return;
    const position = "1234".includes(key) ? Number(key) - 1 : "abcd".indexOf(key);
    if (position >= 0) this.answer(save.exam.orders[save.exam.at][position]);
    if (key === "arrowleft" && save.exam.at > 0) this.go(save.exam.at - 1);
    if (key === "arrowright" && save.exam.at < save.exam.ids.length - 1) this.go(save.exam.at + 1);
  },
};

// ---------- Wiring ----------

const modes = { practice, sprint, exam };
const mode = () => (location.hash.slice(1) in modes ? location.hash.slice(1) : "practice");

function openMode() {
  sprint.stop();
  clearInterval(exam.timer);
  document.querySelectorAll(".top nav a").forEach((link) => {
    if (link.hash === `#${mode()}`) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  modes[mode()].open();
  scrollTo({ top: 0 });
}

function showSound() {
  const button = document.querySelector(".sound");
  button.innerHTML = icon(save.sound ? "soundOn" : "soundOff");
  button.setAttribute("aria-label", save.sound ? "Turn sound off" : "Turn sound on");
  button.title = button.getAttribute("aria-label");
}

const actions = {
  answer: ({ option }) => {
    if (mode() === "exam") exam.answer(Number(option));
    else practice.answer(option === "none" ? null : Number(option));
  },
  why: () => {
    practice.showAnswer(true);
    stage.querySelector("[data-do=next]").focus({ preventScroll: true });
  },
  guess: () => practice.guessed(),
  next: () => practice.next(),
  round: () => {
    practice.newRound();
    practice.show();
    scrollTo({ top: 0 });
    stage.querySelector("h1").focus({ preventScroll: true });
  },
  topic: ({ topic: number }) => toggleTopic(Number(number)),
  sprint: () => sprint.start(),
  side: ({ side: i }) => sprint.pick(Number(i)),
  "exam-start": () => exam.start(),
  "exam-go": ({ to }) => exam.go(Number(to)),
  "exam-finish": () => exam.askToFinish(),
  "exam-check": () => exam.check(),
  "exam-new": () => {
    save.exam = null;
    store();
    exam.open();
  },
  mark: () => exam.mark(),
  practice: () => {
    practice.newRound();
    location.hash = "practice";
  },
  sound: () => {
    save.sound = !save.sound;
    store();
    showSound();
    play("right", 1);
  },
  reset: async () => {
    if (!(await ask("Reset progress?", "This clears what you have learned, your best sprint and any exam.", "Reset"))) return;
    Object.assign(save, { progress: {}, round: 0, topics: ALL_TOPICS, best: 0, game: null, exam: null, examCounts: {} });
    store();
    openMode();
  },
};

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-do]");
  if (target && target.getAttribute("aria-disabled") !== "true") actions[target.dataset.do](target.dataset);
});

document.addEventListener("keydown", (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.repeat || document.querySelector("dialog[open]")) return;
  if (event.key === "Enter" && !event.target.closest("button, a")) {
    stage.querySelector(".bar .button")?.click();
    return;
  }
  modes[mode()].key(event.key.toLowerCase());
});

window.addEventListener("hashchange", openMode);
showSound();
openMode();
