// Word Smart Stories: story-based vocabulary practice (Vocabulary > Word Smart Stories).
// Routes: /vocabulary/wordsmart, /vocabulary/wordsmart/story/<id>, /vocabulary/wordsmart/review, /vocabulary/wordsmart/weak
// Progress lives in localStorage (key conceptmcq_ws). Data comes from js/wordsmart-data.js.
Object.assign(ICON_PATHS, {
  "lock": '<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />',
  "volume-2": '<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6a1.4 1.4 0 0 1-1 .4H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z" /><path d="M16 9a5 5 0 0 1 0 6" /><path d="M19.4 18.4a9 9 0 0 0 0-12.8" />',
  "check": '<path d="M20 6 9 17l-5-5" />',
  "x-mark": '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  "thumbs-up": '<path d="M7 10v12" /><path d="M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8a2 2 0 0 1-1.9 1.4H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9z" />',
  "thumbs-down": '<path d="M17 14V2" /><path d="M9 18.1 10 14H4.2a2 2 0 0 1-1.9-2.6l2.3-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.8a2 2 0 0 0-1.8 1.1L12 22a3.1 3.1 0 0 1-3-3.9z" />',
  "flame": '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z" />',
  "chevron-right": '<path d="m9 18 6-6-6-6" />',
  "book-open": '<path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />',
  "pen-line": '<path d="M12 20h9" /><path d="M16.4 3.6a1 1 0 0 1 3 3L7.4 18.6a2 2 0 0 1-.9.5l-2.9.8a.5.5 0 0 1-.6-.6l.8-2.9a2 2 0 0 1 .5-.9z" />'
});

const WS_KEY = "conceptmcq_ws";
const WS_INTERVALS = [1, 3, 7, 14, 30];
const WS_PASS = 0.8;
const WS_GENRE_COLORS = {
  Romance: "#C2185B", Ghost: "#5E35B1", Emotional: "#00796B", Comedy: "#E08A00", Campus: "#1E6FD9",
  Mystery: "#6D4C41", Family: "#3E8E41", Crime: "#B71C1C", Sports: "#E65100", Thriller: "#37474F", Hope: "#00838F"
};
// Banner pictures (img/stories/<id>.webp) exist for these stories; the others keep the gradient header
const WS_BANNERS = new Set(["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s9", "s10", "r1"]);
const WS_STEPS = [["read", "Read"], ["unlock", "Unlock"], ["cards", "Cards"], ["practice", "Practice"], ["test", "Test"], ["write", "Write It"]];

// ---- data ----
const WS_WORDS = WS_WORD_LINES.trim().split("\n").map((line, i) => {
  const p = line.split("|");
  const form = (p[5].match(/\*([^*]+)\*/) || [])[1] || p[0];
  return {
    key: p[0].toLowerCase(), word: p[0], pos: p[1], bn: p[2], en: p[3], syn: p[4].split(","),
    ex: p[5].replace(/\*/g, ""), exBlank: p[5].replace(/\*[^*]+\*/, "_____"), exbn: p[6], form, set: i < 50 ? 1 : 2
  };
});
const WS_BY_KEY = Object.fromEntries(WS_WORDS.map((w) => [w.key, w]));
let wsCoreNo = 0;
const WS_LIST = WS_ORDER.map((id, index) => {
  const s = WS_STORIES.find((x) => x.id === id);
  s.index = index;
  s.keys = s.words.split(/\s+/);
  s.label = s.kind === "review" ? "Revision" : `Story ${++wsCoreNo}`;
  s.parts = [];
  let last = 0;
  for (const m of s.en.matchAll(/\{([^}|]+)(?:\|([^}]+))?\}/g)) {
    if (m.index > last) s.parts.push({ t: s.en.slice(last, m.index) });
    s.parts.push({ k: m[1].toLowerCase(), f: m[2] || m[1] });
    last = m.index + m[0].length;
  }
  if (last < s.en.length) s.parts.push({ t: s.en.slice(last) });
  s.plain = s.parts.map((p) => p.t ?? p.f).join("");
  return s;
});
const WS_STORY_BY_ID = Object.fromEntries(WS_LIST.map((s) => [s.id, s]));

// ---- progress ----
function wsLoad() {
  try { return { words: {}, stories: {}, streak: { last: 0, count: 0 }, ...JSON.parse(localStorage.getItem(WS_KEY)) }; }
  catch (e) { return { words: {}, stories: {}, streak: { last: 0, count: 0 } }; }
}
let wsState = wsLoad();
const wsSave = () => { try { localStorage.setItem(WS_KEY, JSON.stringify(wsState)); } catch (e) { /* storage full */ } };
const wsToday = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
const wsWordState = (key) => (wsState.words[key] = wsState.words[key] || { b: 0, d: 0, w: 0 });
const wsStoryState = (id) => (wsState.stories[id] = wsState.stories[id] || { done: false, best: 0, liked: 0 });
const wsUnlocked = (i) => i === 0 || wsStoryState(WS_LIST[i - 1].id).done;

function wsTouchStreak() {
  const t = wsToday(), st = wsState.streak;
  if (st.last === t) return;
  st.count = st.last === t - 1 ? st.count + 1 : 1;
  st.last = t;
}
function wsGrade(key, ok) {
  const s = wsWordState(key), t = wsToday();
  if (!s.b) s.b = 1;
  if (ok) {
    if (s.b >= 6) s.d = t + 60;
    else { s.b += 1; s.d = t + (s.b >= 6 ? 60 : WS_INTERVALS[s.b - 1]); }
  } else { s.w += 1; s.b = Math.max(1, s.b - 1); s.d = t + 1; }
}
const wsDueKeys = () => WS_WORDS.map((w) => w.key).filter((k) => { const s = wsState.words[k]; return s && s.b >= 1 && s.d <= wsToday(); })
  .sort((a, b) => (wsState.words[b].w >= 2) - (wsState.words[a].w >= 2) || wsState.words[a].d - wsState.words[b].d).slice(0, 50);
const wsWeakKeys = () => WS_WORDS.map((w) => w.key).filter((k) => { const s = wsState.words[k]; return s && s.w >= 2 && s.b < 4; });
function wsCounts() {
  const c = { New: 0, Seen: 0, Known: 0, Mastered: 0 };
  WS_WORDS.forEach((w) => { const b = (wsState.words[w.key] || {}).b || 0; c[b === 0 ? "New" : b < 3 ? "Seen" : b < 6 ? "Known" : "Mastered"]++; });
  return c;
}
function wsNextStory() {
  return WS_LIST.find((s, i) => !wsStoryState(s.id).done && wsUnlocked(i)) || null;
}

// ---- helpers ----
const wsEsc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const wsShuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wsPick = (a) => a[Math.floor(Math.random() * a.length)];
function wsSpeak(text) {
  if (!("speechSynthesis" in window)) { showToast("Audio is not supported on this device."); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US"; u.rate = 0.92;
  speechSynthesis.speak(u);
}
function wsScene(key) {
  const story = WS_LIST.find((s) => s.kind === "core" && s.keys.includes(key));
  if (!story) return "";
  const form = (story.parts.find((p) => p.k === key) || {}).f || key;
  const sentences = story.plain.match(/[^.!?]+[.!?]+["”]?/g) || [story.plain];
  const hit = sentences.find((s) => s.toLowerCase().includes(form.toLowerCase()));
  return hit ? hit.trim() : "";
}

// ---- questions ----
function wsDistractors(w, n, ok) {
  const all = WS_WORDS.filter((x) => x.key !== w.key && ok(x));
  const near = wsShuffle(all.filter((x) => x.set === w.set)), far = wsShuffle(all.filter((x) => x.set !== w.set));
  return near.concat(far).slice(0, n);
}
function wsQuestion(key, type) {
  const w = WS_BY_KEY[key];
  const mcq = (prompt, correct, others, extra = {}) => {
    const options = wsShuffle([correct, ...others]);
    return { key, type, kind: "mcq", prompt, options, answer: options.indexOf(correct), ...extra };
  };
  if (type === "meaning") {
    return mcq(`What does <b>${wsEsc(w.word)}</b> mean?`, w.bn, wsDistractors(w, 3, (x) => x.bn !== w.bn).map((x) => x.bn), { speak: w.word });
  }
  if (type === "word") {
    return mcq(`Which word means <b>${wsEsc(w.bn)}</b>?`, w.word.toLowerCase(), wsDistractors(w, 3, () => true).map((x) => x.word.toLowerCase()));
  }
  if (type === "synonym") {
    const singles = w.syn.filter((s) => !s.includes(" "));
    const correct = wsPick(singles.length ? singles : w.syn);
    const others = wsDistractors(w, 3, (x) => !x.syn.includes(correct) && !w.syn.includes(x.word.toLowerCase()) && x.word.toLowerCase() !== correct).map((x) => x.word.toLowerCase());
    return mcq(`Closest in meaning to <b>${wsEsc(w.word)}</b>`, correct, others, { speak: w.word });
  }
  if (type === "context") {
    const others = wsDistractors(w, 3, (x) => x.pos === w.pos).concat(wsDistractors(w, 3, () => true));
    const uniq = [...new Map(others.map((x) => [x.key, x])).values()].slice(0, 3).map((x) => x.word.toLowerCase());
    return mcq(`Choose the word that fits <small>(any form)</small><span class="ws-sentence">${wsEsc(w.exBlank)}</span>`, w.word.toLowerCase(), uniq);
  }
  return { key, type: "type", kind: "type", prompt: `Type the missing word<span class="ws-sentence">${wsEsc(w.exBlank)}</span>`, hint: `Starts with “${w.form[0]}” · ${w.form.length} letters`, accept: [w.form.toLowerCase(), w.key] };
}
const WS_MCQ_TYPES = ["meaning", "word", "synonym", "context"];
const wsRandomType = (extra = []) => wsPick(WS_MCQ_TYPES.concat(extra));

// ---- view shell ----
const wsView = document.createElement("div");
wsView.id = "ws-view";
wsView.className = "hidden ws-view";
document.querySelector("main.main-content").prepend(wsView);

let ws = null; // current story session
let wsQuizState = null;

function wsPaint({ title, back, body, stepper = "", right = "" }) {
  wsView.innerHTML = `
    <div class="ws-top">
      <button type="button" class="ws-icon-btn" data-act="${back || "home-back"}" aria-label="Back">${icon("arrow-left", 20)}</button>
      <h1>${title}</h1>
      <span class="ws-top-right">${right}</span>
    </div>${stepper}<div class="ws-body">${body}</div>`;
  window.scrollTo({ top: 0, behavior: "instant" });
}
const wsStepper = (step) => `<div class="ws-stepper">${WS_STEPS.map(([id, label]) =>
  `<span class="ws-step${id === step ? " is-on" : WS_STEPS.findIndex((x) => x[0] === step) > WS_STEPS.findIndex((x) => x[0] === id) ? " is-done" : ""}">${label}</span>`).join("")}</div>`;

// ---- routes ----
function renderWordSmartRoute(path) {
  const story = path.match(/^\/vocabulary\/wordsmart\/story\/([a-z0-9]+)$/);
  if (path === "/vocabulary/wordsmart") wsHome();
  else if (story && WS_STORY_BY_ID[story[1]]) wsOpenStory(story[1]);
  else if (path === "/vocabulary/wordsmart/review") wsStartReview("due");
  else if (path === "/vocabulary/wordsmart/weak") wsStartReview("weak");
  else return false;
  return true;
}
function wsRefreshHomeCard() {
  const el = document.getElementById("ws-home-status");
  if (!el) return;
  const due = wsDueKeys().length, next = wsNextStory();
  el.textContent = due ? `${due} to review` : next ? `Next: ${next.label}` : "All stories done";
}

// ---- home ----
function wsHome() {
  window.speechSynthesis?.cancel();
  ws = null; wsQuizState = null;
  const due = wsDueKeys().length, next = wsNextStory(), weak = wsWeakKeys().length, counts = wsCounts();
  const doneCount = WS_LIST.filter((s) => wsStoryState(s.id).done).length;
  const streak = wsState.streak.last >= wsToday() - 1 ? wsState.streak.count : 0;
  const shelf = WS_LIST.map((s, i) => {
    const st = wsStoryState(s.id), open = wsUnlocked(i), color = WS_GENRE_COLORS[s.genre] || "#444";
    const pct = Math.round((st.best / 10) * 100);
    const mark = open && st.best > 0 ? `<span class="ws-mark"><span class="ws-mark-tag${pct >= WS_PASS * 100 ? "" : " is-low"}">${pct}%</span></span>` : "";
    return `<button type="button" class="ws-cover${st.done ? " is-done" : ""}${open ? "" : " is-locked"}" style="--c:${color}" data-act="open-story" data-id="${s.id}" aria-label="${wsEsc(s.label + ": " + s.title + (st.best ? ", best score " + pct + "%" : ""))}">
      ${mark}${open ? "" : `<span class="ws-cover-lock">${icon("lock", 15)}</span>`}
      <span class="ws-cover-genre">${s.genre}</span>
      <strong>${wsEsc(s.title)}</strong>
      <span class="ws-cover-meta">${s.label}</span>
    </button>`;
  }).join("");
  wsPaint({
    title: "Word Smart Stories", back: "home-back",
    right: streak ? `<span class="ws-streak">${icon("flame", 16)}${streak}</span>` : "",
    body: `
      <section class="ws-today">
        <div class="ws-eyebrow">Today <small>আজকের কাজ</small></div>
        <button type="button" class="ws-task" data-act="review" ${due ? "" : "disabled"}>
          <span class="ws-task-ico">${icon("rotate-ccw", 20)}</span>
          <span class="ws-task-text"><strong>Review</strong><small>${due ? `${due} word${due > 1 ? "s" : ""} due` : "Nothing due right now"}</small></span>
          ${due ? icon("chevron-right", 18) : ""}
        </button>
        <button type="button" class="ws-task is-main" data-act="open-story" data-id="${next ? next.id : ""}" ${next ? "" : "disabled"}>
          <span class="ws-task-ico">${icon("book-open", 20)}</span>
          <span class="ws-task-text"><strong>${next ? `New Story: ${wsEsc(next.title)}` : "All stories complete"}</strong><small>${next ? `${next.label} · ${next.genre} · 10 words` : "Keep reviewing to master every word"}</small></span>
          ${next ? icon("chevron-right", 18) : ""}
        </button>
      </section>
      <section class="ws-progress">
        ${Object.entries(counts).map(([k, v]) => `<div><b>${v}</b><span>${k}</span></div>`).join("")}
      </section>
      ${weak ? `<button type="button" class="ws-weak" data-act="weak">${icon("rotate-ccw", 18)}<span>Weak Words <b>${weak}</b></span>${icon("chevron-right", 18)}</button>` : ""}
      <h2 class="ws-h2">My Shelf <small>${doneCount}/${WS_LIST.length} stories</small></h2>
      <p class="ws-note">Score ${Math.round(WS_PASS * 100)}% in a Story Test to unlock the next Episode. <span>পরের গল্প খুলতে ৮০% লাগবে</span></p>
      <div class="ws-shelf">${shelf}</div>`
  });
}

// ---- story session ----
function wsOpenStory(id) {
  const s = WS_STORY_BY_ID[id];
  if (!wsUnlocked(s.index)) { showToast("Score 80% in the previous Story Test to unlock this."); navigateTo("/vocabulary/wordsmart", false); return; }
  ws = { story: s, step: "read", bangla: false };
  wsRenderStep();
}
function wsGo(step) { ws.step = step; wsRenderStep(); }
function wsRenderStep() {
  window.speechSynthesis?.cancel();
  const s = ws.story, stepper = wsStepper(ws.step);
  const common = { title: `${s.label}`, back: "story-back", stepper };
  if (ws.step === "read") return wsStepRead(common);
  if (ws.step === "unlock") return wsStepUnlock(common);
  if (ws.step === "cards") return wsStepCards(common);
  if (ws.step === "practice") return wsRunQuiz({ ...common, mode: "practice", items: wsPracticeItems(s), retry: true, next: "test", skipLabel: "Skip to Test", skipTo: "test" });
  if (ws.step === "test") return wsRunQuiz({ ...common, mode: "test", items: s.keys.map((k) => wsQuestion(k, wsRandomType())), retry: false });
  if (ws.step === "write") return wsStepWrite(common);
}
const wsPracticeItems = (s) => wsShuffle(s.keys.flatMap((k) => {
  const a = wsPick(["meaning", "word"]), b = wsPick(["synonym", "context"]);
  return [wsQuestion(k, a), wsQuestion(k, b)];
}));

// Step 1: read
function wsStepRead(c) {
  const s = ws.story, color = WS_GENRE_COLORS[s.genre];
  const text = s.parts.map((p) => p.t !== undefined ? wsEsc(p.t) : `<button type="button" class="ws-w" data-act="word" data-k="${wsEsc(p.k)}">${wsEsc(p.f)}</button>`).join("");
  wsPaint({
    ...c,
    body: `
      ${WS_BANNERS.has(s.id)
        ? `<div class="ws-hero ws-hero-img" style="--c:${color}"><img src="img/stories/${s.id}.webp" width="800" height="252" alt="${wsEsc(s.genre + ": " + s.title + ", " + s.label)}" decoding="async"></div>`
        : `<div class="ws-hero" style="--c:${color}"><span>${s.genre}</span><h2>${wsEsc(s.title)}</h2><small>${s.label} · 10 words</small></div>`}
      <div class="ws-readtools">
        <button type="button" class="ws-chip" data-act="listen">${icon("volume-2", 16)} Listen</button>
        <button type="button" class="ws-chip${ws.bangla ? " is-on" : ""}" data-act="toggle-bn">বাংলা</button>
      </div>
      <p class="ws-story">${text}</p>
      ${ws.bangla ? `<p class="ws-story ws-story-bn">${wsEsc(s.bn)}</p>` : ""}
      <p class="ws-note">Tap a colored word to see its meaning. <span>রঙিন শব্দে চাপলে অর্থ দেখা যাবে</span></p>
      <button type="button" class="ws-primary" data-act="go" data-step="unlock">Unlock the Story</button>`
  });
}
function wsWordSheet(key) {
  const w = WS_BY_KEY[key];
  wsView.querySelector(".ws-sheet")?.remove();
  const el = document.createElement("div");
  el.className = "ws-sheet";
  el.innerHTML = `<div class="ws-sheet-box" role="dialog" aria-label="${wsEsc(w.word)}">
    <div class="ws-sheet-head"><div><strong>${wsEsc(w.word)}</strong><em>${w.pos}</em></div>
      <button type="button" class="ws-icon-btn" data-act="speak" data-t="${wsEsc(w.word)}" aria-label="Listen">${icon("volume-2", 20)}</button></div>
    <p class="ws-sheet-bn">${wsEsc(w.bn)}</p><p class="ws-sheet-en">${wsEsc(w.en)}</p>
    <p class="ws-sheet-ex">${wsEsc(w.ex)}<small>${wsEsc(w.exbn)}</small></p>
    <p class="ws-sheet-syn">${w.syn.map((x) => `<span>${wsEsc(x)}</span>`).join("")}</p>
    <button type="button" class="ws-primary" data-act="close-sheet">Got it</button></div>`;
  wsView.appendChild(el);
  // The sheet gets its own history entry, so the phone's Back button closes just the sheet
  window.history.pushState({ wsSheet: true }, "", window.location.href);
  wsSheetEntry = true;
}

// Close the sheet. Back button: the entry is already gone. Tap outside or "Got it": remove our entry too.
let wsSheetEntry = false, wsSwallowPop = false;
function wsCloseSheet() {
  wsView.querySelector(".ws-sheet")?.remove();
  if (wsSheetEntry) { wsSheetEntry = false; wsSwallowPop = true; window.history.back(); }
}
// Called first by the app's popstate handler; true means "handled here, do not change the page"
function wsPopstate() {
  if (wsSwallowPop) { wsSwallowPop = false; return true; }
  if (wsSheetEntry) { wsSheetEntry = false; wsView.querySelector(".ws-sheet")?.remove(); return true; }
  return false;
}

// Step 2: unlock the story
function wsStepUnlock(c) {
  const s = ws.story;
  if (!ws.u) ws.u = { n: 0, miss: 0, hint: false };
  const blanks = s.parts.filter((p) => p.k);
  const u = ws.u;
  const done = u.n >= blanks.length;
  let html = "", seen = 0, placed = false;
  for (const p of s.parts) {
    if (p.t !== undefined) {
      if (placed) {
        const cut = p.t.search(/[.!?]["”]?(\s|$)/);
        if (cut === -1) { html += wsEsc(p.t); continue; }
        html += wsEsc(p.t.slice(0, cut + 1));
        break;
      }
      html += wsEsc(p.t);
    } else if (seen < u.n) { html += `<mark class="ws-filled">${wsEsc(p.f)}</mark>`; seen++; }
    else if (!placed) { html += `<mark class="ws-blank">_____</mark>`; placed = true; seen++; }
    else break;
  }
  let controls;
  if (done) controls = `<p class="ws-win">Story unlocked. ${u.miss ? `${u.miss} slip${u.miss > 1 ? "s" : ""}.` : "No slips."}</p><button type="button" class="ws-primary" data-act="go" data-step="cards">Continue to Cards</button>`;
  else {
    const cur = blanks[u.n], pool = ws.story.keys.filter((k) => k !== cur.k);
    if (!u.opts || u.optsFor !== u.n) { u.opts = wsShuffle([cur.k, ...wsShuffle(pool).slice(0, 3)]); u.optsFor = u.n; }
    controls = `<p class="ws-note">Pick the word that fits the gap. <span>খালি জায়গায় ঠিক শব্দ বসাও</span></p>
      ${u.hint ? `<p class="ws-hint">Hint: ${wsEsc(WS_BY_KEY[cur.k].en)}</p>` : ""}
      <div class="ws-opts ws-opts-grid">${u.opts.map((k) => `<button type="button" class="ws-opt" data-act="unlock-pick" data-k="${wsEsc(k)}">${wsEsc(WS_BY_KEY[k].word.toLowerCase())}</button>`).join("")}</div>
      <button type="button" class="ws-link" data-act="go" data-step="cards">Skip to Cards</button>`;
  }
  wsPaint({ ...c, body: `<div class="ws-progress-bar"><i style="width:${Math.round((u.n / blanks.length) * 100)}%"></i></div><p class="ws-story">${html}${done ? "" : " …"}</p>${controls}` });
}
function wsUnlockPick(key, btn) {
  const u = ws.u, cur = ws.story.parts.filter((p) => p.k)[u.n];
  if (key === cur.k) { u.n++; u.hint = false; wsTouchStreak(); wsStepUnlock({ title: ws.story.label, back: "story-back", stepper: wsStepper("unlock") }); }
  else { u.miss++; u.hint = true; wsWordState(cur.k).w++; wsSave(); btn.classList.add("is-wrong"); btn.disabled = true; wsView.querySelector(".ws-note").insertAdjacentHTML("afterend", `<p class="ws-hint">Hint: ${wsEsc(WS_BY_KEY[cur.k].en)}</p>`); }
}

// Step 3: cards
function wsStepCards(c) {
  if (!ws.cards) ws.cards = { queue: wsShuffle(ws.story.keys), flip: false, total: ws.story.keys.length };
  const k = ws.cards;
  if (!k.queue.length) { wsGo("practice"); return; }
  const w = WS_BY_KEY[k.queue[0]];
  const face = k.flip
    ? `<p class="ws-card-bn">${wsEsc(w.bn)}</p><p class="ws-card-en">${wsEsc(w.en)}</p><p class="ws-card-ex">${wsEsc(w.ex)}<small>${wsEsc(w.exbn)}</small></p><p class="ws-sheet-syn">${w.syn.map((x) => `<span>${wsEsc(x)}</span>`).join("")}</p>`
    : `<p class="ws-card-hint">Tap to see the meaning</p>`;
  wsPaint({
    ...c,
    body: `<div class="ws-progress-bar"><i style="width:${Math.round(((k.total - k.queue.length) / k.total) * 100)}%"></i></div>
      <div class="ws-card" data-act="flip" role="button" tabindex="0">
        <div class="ws-card-top"><strong>${wsEsc(w.word)}</strong><em>${w.pos}</em>
          <button type="button" class="ws-icon-btn" data-act="speak" data-t="${wsEsc(w.word)}" aria-label="Listen">${icon("volume-2", 20)}</button></div>${face}</div>
      ${k.flip ? `<div class="ws-two"><button type="button" class="ws-secondary" data-act="card-again">Show again</button><button type="button" class="ws-primary" data-act="card-know">Know it</button></div>`
        : `<button type="button" class="ws-primary" data-act="flip">Show meaning</button>`}
      <button type="button" class="ws-link" data-act="go" data-step="practice">Skip to Practice</button>`
  });
}

// ---- quiz runner (Practice, Test, Review) ----
function wsRunQuiz(cfg) {
  wsQuizState = { cfg, queue: cfg.items.slice(), total: cfg.items.length, results: {}, retried: [], answered: false, ix: 0 };
  wsQuizShow();
}
function wsQuizShow() {
  const q = wsQuizState, cfg = q.cfg;
  if (!q.queue.length) return wsQuizFinish();
  const item = q.queue[0], num = q.ix + 1;
  q.answered = false;
  const body = item.kind === "mcq"
    ? `<div class="ws-opts">${item.options.map((o, i) => `<button type="button" class="ws-opt" data-act="answer" data-i="${i}">${wsEsc(o)}</button>`).join("")}</div>`
    : `<form class="ws-type" data-act="type-form"><input type="text" id="ws-type-input" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Type here" aria-label="Answer" /><p class="ws-hint">${wsEsc(item.hint)}</p><button type="submit" class="ws-primary">Check</button></form>`;
  wsPaint({
    ...cfg,
    title: cfg.title,
    right: `<span class="ws-count">${Math.min(num, q.total + q.retried.length)}/${q.total + q.retried.length}</span>`,
    body: `<div class="ws-progress-bar"><i style="width:${Math.round((q.ix / (q.total + q.retried.length)) * 100)}%"></i></div>
      <div class="ws-q"><div class="ws-q-text"><div class="ws-q-main">${item.prompt}</div>${item.speak ? `<button type="button" class="ws-icon-btn" data-act="speak" data-t="${wsEsc(item.speak)}" aria-label="Listen">${icon("volume-2", 18)}</button>` : ""}</div>${body}</div>
      <div id="ws-feedback"></div>
      ${cfg.skipLabel ? `<button type="button" class="ws-link" data-act="go" data-step="${cfg.skipTo}">${cfg.skipLabel}</button>` : ""}`
  });
  const input = document.getElementById("ws-type-input");
  if (input) setTimeout(() => input.focus(), 50);
}
function wsQuizAnswer(choice) {
  const q = wsQuizState;
  if (q.answered) return;
  q.answered = true;
  const item = q.queue[0], w = WS_BY_KEY[item.key];
  const isRetry = q.retried.includes(item);
  const ok = item.kind === "mcq" ? Number(choice) === item.answer : item.accept.includes(String(choice).trim().toLowerCase());
  if (!isRetry) q.results[item.key] = ok;
  if (item.kind === "mcq") {
    wsView.querySelectorAll(".ws-opt").forEach((b, i) => { b.disabled = true; if (i === item.answer) b.classList.add("is-right"); else if (i === Number(choice)) b.classList.add("is-wrong"); });
  } else {
    const input = document.getElementById("ws-type-input"); input.disabled = true; input.classList.add(ok ? "is-right" : "is-wrong");
  }
  const scene = !ok ? wsScene(item.key) : "";
  document.getElementById("ws-feedback").innerHTML = `
    <div class="ws-fb ${ok ? "is-right" : "is-wrong"}">
      <strong>${ok ? "Correct" : "Not quite"}</strong>
      <p><b>${wsEsc(w.word)}</b> <em>${w.pos}</em> · ${wsEsc(w.bn)}<br>${wsEsc(w.en)}</p>
      ${scene ? `<p class="ws-scene">From the story: “${wsEsc(scene)}”</p>` : ""}
    </div>
    <button type="button" class="ws-primary" data-act="next-q">${q.queue.length === 1 ? "Finish" : "Next"}</button>`;
  if (q.cfg.mode === "review" && !isRetry) { wsGrade(item.key, ok); wsSave(); }
  if (!ok && !isRetry) {
    if (q.cfg.mode !== "review") { wsWordState(item.key).w++; wsSave(); }
    if (q.cfg.retry || q.cfg.mode === "review") { const again = wsQuestion(item.key, wsRandomType()); q.retried.push(again); q.pending = (q.pending || []).concat(again); }
  }
}
function wsQuizNext() {
  const q = wsQuizState;
  q.queue.shift(); q.ix++;
  if (!q.queue.length && q.pending && q.pending.length) { q.queue = q.pending; q.pending = []; }
  wsQuizShow();
}
function wsQuizFinish() {
  const q = wsQuizState, cfg = q.cfg;
  const keys = Object.keys(q.results), right = keys.filter((k) => q.results[k]).length, wrong = keys.filter((k) => !q.results[k]);
  wsTouchStreak(); wsSave();
  if (cfg.mode === "practice") { wsGo("test"); return; }
  if (cfg.mode === "review") return wsReviewDone(right, keys.length, wrong);
  wsTestDone(right, keys.length, wrong);
}
function wsTestDone(right, total, wrong) {
  const s = ws.story, st = wsStoryState(s.id), passed = right / total >= WS_PASS, t = wsToday();
  st.best = Math.max(st.best, right);
  if (passed) {
    st.done = true;
    s.keys.forEach((k) => { const w = wsWordState(k); if (!w.b) { w.b = 1; w.d = t + 1; } });
  }
  wsSave();
  const next = WS_LIST[s.index + 1], lastOne = !next;
  const wrongHtml = wrong.length ? `<h3 class="ws-h3">Words to watch</h3><ul class="ws-wrong">${wrong.map((k) => `<li><b>${wsEsc(WS_BY_KEY[k].word)}</b> ${wsEsc(WS_BY_KEY[k].bn)}</li>`).join("")}</ul>` : "";
  const nextCard = next ? `<div class="ws-next ${passed ? "" : "is-locked"}" style="--c:${WS_GENRE_COLORS[next.genre]}">
      <span>Next Episode</span><strong>${passed ? wsEsc(next.title) : "Locked"}</strong>
      <small>${passed ? `${next.label} · ${next.genre}` : `Score ${Math.round(WS_PASS * 100)}% to unlock · পরের গল্প খুলতে ৮০% লাগবে`}</small></div>` : "";
  wsPaint({
    title: s.label, back: "story-back", stepper: wsStepper("test"),
    body: `<div class="ws-score ${passed ? "is-pass" : ""}"><strong>${right}/${total}</strong><span>${passed ? (lastOne ? "All stories complete" : "Story complete") : "Almost there"}</span></div>
      ${wrongHtml}${nextCard}
      <div class="ws-like">Did you like it?
        <button type="button" class="ws-icon-btn${st.liked === 1 ? " is-on" : ""}" data-act="like" data-v="1" aria-label="Like">${icon("thumbs-up", 20)}</button>
        <button type="button" class="ws-icon-btn${st.liked === -1 ? " is-on" : ""}" data-act="like" data-v="-1" aria-label="Dislike">${icon("thumbs-down", 20)}</button></div>
      ${passed && next ? `<button type="button" class="ws-primary" data-act="open-story" data-id="${next.id}">Start ${wsEsc(next.label)}</button>` : ""}
      <button type="button" class="${passed && next ? "ws-secondary" : "ws-primary"}" data-act="go" data-step="write">${icon("pen-line", 18)} Write It</button>
      ${passed ? "" : `<button type="button" class="ws-secondary" data-act="go" data-step="practice">Practice again</button>`}
      <button type="button" class="ws-link" data-act="home-back">Back to shelf</button>`
  });
}

// ---- review ----
function wsStartReview(kind) {
  const keys = kind === "weak" ? wsWeakKeys().slice(0, 30) : wsDueKeys();
  if (!keys.length) { wsHome(); return; }
  ws = null;
  const items = keys.map((k) => { const b = (wsState.words[k] || {}).b || 0; return wsQuestion(k, b >= 3 && Math.random() < 0.4 ? "type" : wsRandomType()); });
  wsRunQuiz({ title: kind === "weak" ? "Weak Words" : "Review", back: "home-back", stepper: "", mode: "review", items: wsShuffle(items), retry: true });
}
function wsReviewDone(right, total, wrong) {
  const due = wsDueKeys().length;
  wsPaint({
    title: "Review", back: "home-back",
    body: `<div class="ws-score is-pass"><strong>${right}/${total}</strong><span>Review complete</span></div>
      ${wrong.length ? `<h3 class="ws-h3">These come back tomorrow</h3><ul class="ws-wrong">${wrong.map((k) => `<li><b>${wsEsc(WS_BY_KEY[k].word)}</b> ${wsEsc(WS_BY_KEY[k].bn)}</li>`).join("")}</ul>` : `<p class="ws-note">Every word was right. They will return after a longer gap.</p>`}
      ${due ? `<button type="button" class="ws-primary" data-act="review">Review ${due} more</button>` : ""}
      <button type="button" class="${due ? "ws-secondary" : "ws-primary"}" data-act="home-back">Back to Word Smart</button>`
  });
}

// ---- Write It: sentence builder and Type It ----
function wsStepWrite(c) {
  const s = ws.story;
  if (!ws.write) {
    const buildKeys = wsShuffle(s.keys).filter((k) => { const n = WS_BY_KEY[k].ex.split(" ").length; return n >= 5 && n <= 11; }).slice(0, 2);
    const typeKeys = wsShuffle(s.keys.filter((k) => !buildKeys.includes(k))).slice(0, 3);
    ws.write = { i: 0, items: wsShuffle([...buildKeys.map((k) => ({ kind: "build", key: k })), ...typeKeys.map((k) => ({ kind: "type", q: wsQuestion(k, "type") }))]), built: [], done: false };
  }
  const W = ws.write, item = W.items[W.i];
  if (!item) {
    wsPaint({ ...c, body: `<div class="ws-score is-pass"><strong>Done</strong><span>Nice writing practice</span></div>
      <button type="button" class="ws-primary" data-act="home-back">Back to shelf</button>` });
    return;
  }
  const head = `<div class="ws-progress-bar"><i style="width:${Math.round((W.i / W.items.length) * 100)}%"></i></div>`;
  if (item.kind === "build") {
    const w = WS_BY_KEY[item.key];
    if (!item.tokens) item.tokens = wsShuffle(w.ex.split(" ").map((t, i) => ({ t, i })));
    const used = W.built.map((x) => x.i);
    wsPaint({ ...c, body: `${head}<div class="ws-q"><div class="ws-q-text">Build the sentence <small>${wsEsc(w.exbn)}</small></div>
      <div class="ws-build" aria-label="Your sentence">${W.built.map((x) => `<button type="button" class="ws-token is-set" data-act="unbuild" data-i="${x.i}">${wsEsc(x.t)}</button>`).join("") || '<span class="ws-note">Tap the words in order</span>'}</div>
      <div class="ws-bank">${item.tokens.filter((x) => !used.includes(x.i)).map((x) => `<button type="button" class="ws-token" data-act="build" data-i="${x.i}">${wsEsc(x.t)}</button>`).join("")}</div></div>
      <div id="ws-feedback"></div>
      ${W.built.length === item.tokens.length ? `<button type="button" class="ws-primary" data-act="build-check">Check</button>` : ""}` });
  } else {
    const q = item.q;
    wsPaint({ ...c, body: `${head}<div class="ws-q"><div class="ws-q-text">${q.prompt}</div>
      <form class="ws-type" data-act="write-type-form"><input type="text" id="ws-type-input" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Type here" aria-label="Answer" /><p class="ws-hint">${wsEsc(q.hint)}</p><button type="submit" class="ws-primary">Check</button></form></div><div id="ws-feedback"></div>` });
    setTimeout(() => document.getElementById("ws-type-input")?.focus(), 50);
  }
}
function wsWriteFeedback(ok, shown) {
  document.getElementById("ws-feedback").innerHTML = `<div class="ws-fb ${ok ? "is-right" : "is-wrong"}"><strong>${ok ? "Correct" : "Not quite"}</strong><p>${wsEsc(shown)}</p></div><button type="button" class="ws-primary" data-act="write-next">Next</button>`;
  wsView.querySelectorAll("form button[type=submit], .ws-bank button, .ws-build button, [data-act=build-check]").forEach((b) => (b.disabled = true));
}

// ---- events ----
wsView.addEventListener("click", (e) => {
  if (e.target.classList.contains("ws-sheet")) return wsCloseSheet();
  const el = e.target.closest("[data-act]");
  if (!el || el.tagName === "FORM") return;
  const act = el.dataset.act;
  if (act === "home-back") return navigateTo(wsView.querySelector(".ws-today") ? "/vocabulary" : "/vocabulary/wordsmart");
  if (act === "story-back") return navigateTo("/vocabulary/wordsmart");
  if (act === "open-story") { if (el.dataset.id) { const s = WS_STORY_BY_ID[el.dataset.id]; if (!wsUnlocked(s.index)) return showToast("Score 80% in the previous Story Test to unlock this."); navigateTo(`/vocabulary/wordsmart/story/${s.id}`); } return; }
  if (act === "review") return navigateTo("/vocabulary/wordsmart/review");
  if (act === "weak") return navigateTo("/vocabulary/wordsmart/weak");
  if (act === "go") { ws.step = el.dataset.step; return wsRenderStep(); }
  if (act === "listen") return wsSpeak(ws.story.plain);
  if (act === "toggle-bn") { ws.bangla = !ws.bangla; return wsStepRead({ title: ws.story.label, back: "story-back", stepper: wsStepper("read") }); }
  if (act === "word") return wsWordSheet(el.dataset.k);
  if (act === "close-sheet") return wsCloseSheet();
  if (act === "speak") return wsSpeak(el.dataset.t);
  if (act === "unlock-pick") return wsUnlockPick(el.dataset.k, el);
  if (act === "flip") { ws.cards.flip = true; return wsStepCards({ title: ws.story.label, back: "story-back", stepper: wsStepper("cards") }); }
  if (act === "card-know" || act === "card-again") {
    const k = ws.cards, key = k.queue.shift(); k.flip = false;
    if (act === "card-again") k.queue.push(key);
    return wsStepCards({ title: ws.story.label, back: "story-back", stepper: wsStepper("cards") });
  }
  if (act === "answer") return wsQuizAnswer(el.dataset.i);
  if (act === "next-q") return wsQuizNext();
  if (act === "like") { const st = wsStoryState(ws.story.id); st.liked = st.liked === Number(el.dataset.v) ? 0 : Number(el.dataset.v); wsSave(); wsView.querySelectorAll(".ws-like .ws-icon-btn").forEach((b) => b.classList.toggle("is-on", Number(b.dataset.v) === st.liked)); return; }
  if (act === "build" || act === "unbuild") {
    const W = ws.write, item = W.items[W.i], i = Number(el.dataset.i);
    if (act === "build") W.built.push(item.tokens.find((x) => x.i === i)); else W.built = W.built.filter((x) => x.i !== i);
    return wsStepWrite({ title: ws.story.label, back: "story-back", stepper: wsStepper("write") });
  }
  if (act === "build-check") {
    const W = ws.write, item = W.items[W.i], w = WS_BY_KEY[item.key];
    const ok = W.built.map((x) => x.t).join(" ") === w.ex;
    return wsWriteFeedback(ok, w.ex);
  }
  if (act === "write-next") { const W = ws.write; W.i++; W.built = []; return wsStepWrite({ title: ws.story.label, back: "story-back", stepper: wsStepper("write") }); }
});
wsView.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && wsView.querySelector(".ws-sheet")) return wsCloseSheet();
  if (e.key === "Enter" && e.target.dataset.act === "flip") { e.preventDefault(); ws.cards.flip = true; wsStepCards({ title: ws.story.label, back: "story-back", stepper: wsStepper("cards") }); }
});
wsView.addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target.closest("form[data-act]");
  if (!form) return;
  const value = document.getElementById("ws-type-input").value;
  if (!value.trim()) return;
  if (form.dataset.act === "type-form") wsQuizAnswer(value);
  else {
    const q = ws.write.items[ws.write.i].q, ok = q.accept.includes(value.trim().toLowerCase());
    wsWriteFeedback(ok, `${WS_BY_KEY[q.key].ex}`);
  }
});

