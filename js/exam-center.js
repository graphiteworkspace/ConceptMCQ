// Exam centre: the sheet behind the dock's exam button. Tick subjects and topics, then slide to start.
const EXAM_SETUP_KEY = "conceptmcq_exam_setup";

// Choices under the chips at the bottom: value, the words, the short mark under the slider
const EXAM_DIALS = {
  count: { label: "কয়টা প্রশ্ন", options: [[5, "৫টি প্রশ্ন", "৫"], [10, "১০টি প্রশ্ন", "১০"], [20, "২০টি প্রশ্ন", "২০"], [50, "৫০টি প্রশ্ন", "৫০"], [100, "১০০টি প্রশ্ন", "১০০"], [0, "সব প্রশ্ন", "সব"]] },
  pace: { label: "প্রতি প্রশ্নে সময়", options: [[10, "১০ সেকেন্ড", "১০সে"], [15, "১৫ সেকেন্ড", "১৫সে"], [20, "২০ সেকেন্ড", "২০সে"], [30, "৩০ সেকেন্ড", "৩০সে"], [60, "১ মিনিট", "১মি"], [0, "সময় ছাড়া", "∞"]] },
  negative: { label: "ভুলে নম্বর কাটবে?", options: [[false, "কাটবে না", "না"], [true, "", ""]] },  // the mark depends on the target
  instant: { label: "উত্তর কখন দেখবেন", options: [[false, "উত্তর শেষে", "শেষে"], [true, "উত্তর সাথে সাথে", "সাথে সাথে"]] }
};
// Exam families of the question bank; the first that matches the organisation or name wins
const EXAM_GROUPS = {
  job: [["bcs", "বিসিএস", /\bBCS\b/i], ["bank", "ব্যাংক", null], ["teacher", "শিক্ষক", /teacher|primary|NTRCA|lecturer|\bATEO\b|\bDPE\b|\bP\.T\b|\bS\.T\b/i], ["other", "অন্যান্য চাকরি", /./]],
  admission: [["du", "ঢাবি", /\bDU\b/], ["medical", "মেডিকেল", /\bMAT\b|\bDAT\b|medical|dental/i], ["other", "অন্যান্য ভর্তি", /./]]
};
const EXAM_YEARS = [[0, "সব সাল"], [3, "গত ৩ বছর"], [5, "গত ৫ বছর"], [10, "গত ১০ বছর"]];

const examSetup = (() => {
  const base = { source: "all", picked: [], group: "all", years: 0, count: 20, pace: 30, negative: true, instant: false };
  try {
    return { ...base, ...JSON.parse(localStorage.getItem(EXAM_SETUP_KEY) || "{}") };
  } catch (e) {
    return base;
  }
})();

const examSheet = document.createElement("div");
examSheet.className = "modal-backdrop hidden";
examSheet.innerHTML = `<div class="modal-card exam-sheet" role="dialog" aria-modal="true" aria-labelledby="exam-sheet-title" tabindex="-1"></div>`;
document.body.appendChild(examSheet);

// A job seeker is tested on the subjects of the chosen target, not on an admission unit
const examJob = () => document.body.classList.contains("track-job") && window.jobExam;
const examPool = () => (examJob() ? window.jobExam.pool() : getUnitPool());
const examSubjects = () => (examJob() ? window.jobExam.subjects() : getUnitSubjects());

const examCard = examSheet.firstElementChild;
const examCalm = window.matchMedia("(prefers-reduced-motion: reduce)");
const examOpen = new Set();  // rows of the tree that are unfolded
let examDial = "";      // the bottom chip whose slider is showing
let examSpring = null;
let examData = null;    // { track, questions, byId, exams, trees } of the question bank
let examFailed = false;
let examBusy = false;

// Follows the finger while dragged, then settles with a little overshoot
function springTo(draw) {
  let x = 0, v = 0, to = 0, k = 250, d = 23, raf = 0, last = 0;
  const step = now => {
    const dt = Math.max(0, Math.min(0.032, (now - last) / 1000));
    last = now;
    for (let i = 0; i < 4; i++) { v += (k * (to - x) - d * v) * dt / 4; x += v * dt / 4; }
    draw(x, v);
    if (Math.abs(v) < 0.003 && Math.abs(to - x) < 0.001) { x = to; raf = 0; draw(x, 0); }
    else raf = requestAnimationFrame(step);
  };
  return {
    set(n) { cancelAnimationFrame(raf); raf = 0; x = to = n; v = 0; draw(x, 0); },
    go(n, dragging) {
      if (examCalm.matches) return this.set(n);
      to = n; k = dragging ? 900 : 250; d = dragging ? 55 : 23;
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    },
    stop() { cancelAnimationFrame(raf); raf = 0; }
  };
}


// Everything needed to count questions per topic, fetched once for each mode
async function loadExamData() {
  if (!FEATURES.questionBank || examData?.track === access.getTrack()) return;
  const track = access.getTrack();
  examFailed = false;
  try {
    const subjects = examSubjects();
    const [all, job, admission, ...topics] = await Promise.all([
      cloud.bank.outline(), cloud.bank.past.exams("job"), cloud.bank.past.exams("admission"),
      ...subjects.map(s => cloud.bank.topics(subjectIdsOf(s.id)))
    ]);
    const exams = new Map();
    job.forEach(e => exams.set(e.exam_key, { ...e, category: "job" }));
    admission.forEach(e => exams.set(e.exam_key, { ...e, category: "admission" }));
    const types = MODE_EXAMS[track];
    const inMode = q => types.includes(q.type) || q.exams.some(k => {
      const e = exams.get(k);
      return e && (e.category === "job" ? types.includes("job") : types.includes("university_admission"));
    });
    const questions = all.filter(inMode);
    examData = { track, questions, exams, byId: new Map(questions.map(q => [`qb_${q.id}`, q])),
      trees: Object.fromEntries(subjects.map((s, i) => [s.id, topicTree(topics[i], s.id)])) };
  } catch (e) {
    console.warn("Exam centre:", e.message);
    examFailed = true;
  }
}

const examGroupOf = e => EXAM_GROUPS[access.getTrack() === "job" ? "job" : "admission"]
  .find(([, , pattern]) => pattern ? pattern.test(`${e.organisation} ${e.name}`) : e.bank_key)?.[0];
const examYearOk = e => !examSetup.years || (e.year && e.year > new Date().getFullYear() - examSetup.years);

// Every question of one source, as { subject, topics, question } or { subject, topics, bankId }
function examEntries(source) {
  const subjects = examSubjects();
  const appSubject = db => subjects.find(s => cloud.bank.dbSubjects([s.id]).includes(db))?.id;
  const known = s => subjects.some(x => x.id === s);
  const local = examPool().filter(q => !q.bank && known(q.subjectId) && q.options && q.correctIndex !== undefined)
    .map(q => ({ subject: q.subjectId, topics: [], question: q }));
  const banked = (examData?.questions || [])
    .map(q => ({ subject: appSubject(q.subject), topics: q.topics, exams: q.exams, bankId: q.id }))
    .filter(x => x.subject);
  // saved questions keep their own copy; the outline tells their topics
  const saved = list => list.filter(q => q.options && q.correctIndex !== undefined).map(q => {
    const found = examData?.byId.get(q.id);
    const subject = (found && appSubject(found.subject)) || q.subjectId;
    return { subject, topics: found?.topics || [], question: q };
  }).filter(x => known(x.subject));

  if (source === "mistakes") return saved(getRevisionBank());
  if (source === "bookmarks") return saved(getBookmarks());
  if (source === "bank") return banked.filter(x => x.exams.some(key => {
    const e = examData.exams.get(key);
    return e && e.category === (access.getTrack() === "job" ? "job" : "admission")
      && (examSetup.group === "all" || examGroupOf(e) === examSetup.group) && examYearOk(e);
  }));
  const every = [...local, ...banked];
  if (source !== "weak") return every;
  // under 70% right in the tests taken on this device
  const scores = summarizeHistory(readStore(HISTORY_KEY, [])).subjects;
  return every.filter(x => scores[x.subject] && scores[x.subject][0] / (scores[x.subject][0] + scores[x.subject][1]) < 0.7);
}

const EXAM_SOURCES = [["all", "book-open", "সব প্রশ্ন"], ["bank", "graduation-cap", "প্রশ্নব্যাংক"], ["mistakes", "rotate-ccw", "ভুল প্রশ্ন"], ["bookmarks", "bookmark", "বুকমার্ক"], ["weak", "triangle-alert", "দুর্বল বিষয়"]];

// A tick is kept as "subject|topic", so it survives changing the source
const examAtom = (subject, key) => `${subject}|${key}`;
function examAtoms(entry) {
  const known = entry.topics.filter(t => !SUBJECT_TAGS.includes(t));
  return (known.length ? known : [""]).map(key => examAtom(entry.subject, key));
}
const flatKeys = nodes => nodes.flatMap(n => n.keys);
const subjectAtoms = id => [...new Set([...flatKeys(examData?.trees[id] || []), ""])].map(key => examAtom(id, key));

// The entries the ticks select, each with the chosen subjects
function examChosen(entries = examEntries(examSetup.source)) {
  const picked = new Set(examSetup.picked);
  return entries.filter(x => examAtoms(x).some(atom => picked.has(atom)));
}

// Subject rows and their topics, with the number of questions this source has in each
function examTree(entries) {
  const picked = new Set(examSetup.picked);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const bySubject = new Map();
  entries.forEach(x => {
    if (!bySubject.has(x.subject)) bySubject.set(x.subject, []);
    bySubject.get(x.subject).push(new Set(examAtoms(x)));
  });
  const rows = [];
  const row = (path, name, count, atoms, depth, foldable) => {
    const on = atoms.filter(a => picked.has(a)).length;
    const state = !on ? "false" : on === atoms.length ? "true" : "mixed";
    rows.push({ atoms, html: `<div class="ex-row" style="--depth:${depth}">
      <button type="button" class="ex-tick" role="checkbox" aria-checked="${state}" aria-label="${esc(name)}" data-tick="${rows.length}">${state === "true" ? icon("check", 14) : state === "mixed" ? "–" : ""}</button>
      <button type="button" class="ex-name" ${foldable ? `data-fold="${path}" aria-expanded="${examOpen.has(path)}"` : `data-tick="${rows.length}"`}>
        <span>${esc(name)}</span><em>${toBnNum(count)}টি</em>${foldable ? icon("chevron-right", 16) : "<i></i>"}
      </button></div>` });
  };

  examSubjects().forEach(subject => {
    const mine = bySubject.get(subject.id);
    if (!mine) return;
    const holds = atoms => mine.filter(set => atoms.some(a => set.has(a))).length;
    const tree = examData?.trees[subject.id] || [];
    const inTree = new Set(flatKeys(tree));
    const walk = (nodes, path, depth) => nodes.forEach((node, i) => {
      const atoms = node.keys.map(key => examAtom(subject.id, key));
      const count = holds(atoms);
      if (!count) return;
      const own = `${path}/${i}`;
      row(own, node.name, count, atoms, depth, node.children.length > 0);
      if (examOpen.has(own)) walk(node.children, own, depth + 1);
    });
    row(subject.id, subject.name, mine.length, subjectAtoms(subject.id), 0, tree.length > 0);
    if (!examOpen.has(subject.id)) return;
    walk(tree, subject.id, 1);
    // questions no topic of the tree covers
    const rest = [examAtom(subject.id, "")];
    if (!inTree.has("") && holds(rest)) row(`${subject.id}/rest`, "টপিক ছাড়া", holds(rest), rest, 1, false);
  });
  return rows;
}

const dialWord = (key, value) => key === "negative" && value
  ? `ভুলে −${toBnNum(window.negativeMark ? window.negativeMark() : 0.25)}`
  : EXAM_DIALS[key].options.find(o => o[0] === value)?.[1] ?? "";

let examRows = [];  // the tree rows on screen; a tick button points into it

// Source chips, exam filters and the tree
function paintBody() {
  const counts = Object.fromEntries(EXAM_SOURCES.map(([id]) => [id, examEntries(id).length]));
  if (!counts[examSetup.source] && (examData || examFailed)) examSetup.source = "all";
  const entries = examEntries(examSetup.source);
  const chips = (list, active, attr) => `<div class="ex-chips">${list.map(([value, label]) =>
    `<button type="button" ${attr}="${value}" aria-pressed="${String(value) === String(active)}">${label}</button>`).join("")}</div>`;
  const loading = FEATURES.questionBank && examData?.track !== access.getTrack() && !examFailed;
  examRows = examTree(entries);
  const every = examRows.filter((r, i) => r.html.includes("--depth:0")).flatMap(r => r.atoms);
  const picked = new Set(examSetup.picked);
  const allOn = every.length && every.every(a => picked.has(a));
  const groups = EXAM_GROUPS[access.getTrack() === "job" ? "job" : "admission"];

  const body = examCard.querySelector(".ex-body");
  body.innerHTML = `
    <p class="ex-label">কোথা থেকে</p>
    <div class="ex-chips">${EXAM_SOURCES.map(([id, mark, label]) =>
      `<button type="button" data-source="${id}" aria-pressed="${id === examSetup.source}" ${counts[id] || (id === "bank" && loading) ? "" : "disabled"}>${icon(mark, 15)}${label}</button>`).join("")}</div>
    ${examSetup.source === "bank" ? `<p class="ex-label">কোন পরীক্ষা</p>${chips([["all", "সব"], ...groups.map(([id, name]) => [id, name])], examSetup.group, "data-group")}
      <p class="ex-label">কোন সাল</p>${chips(EXAM_YEARS, examSetup.years, "data-years")}` : ""}
    <div class="ex-label ex-label-row"><span>বিষয় খুলে টপিক টিক দিন</span>
      ${examRows.length ? `<button type="button" data-every>${allOn ? "সব বাদ" : "সব বিষয়"}</button>` : ""}</div>
    ${loading ? '<p class="ex-note">টপিক আনা হচ্ছে…</p>' : ""}
    ${examFailed ? '<p class="ex-note">প্রশ্ন আনা যায়নি। <button type="button" data-retry>আবার চেষ্টা</button></p>' : ""}
    ${examRows.length ? `<div class="ex-tree">${examRows.map(r => r.html).join("")}</div>`
      : loading || examFailed ? "" : '<p class="ex-note">এখানে কোনো প্রশ্ন নেই।</p>'}`;
}

// The count and time chips, and the line on the lock
function paintFoot() {
  const chosen = examChosen().length;
  const total = examSetup.count ? Math.min(examSetup.count, chosen) : chosen;
  const seconds = total * examSetup.pace;
  const minutes = Math.floor(seconds / 60), rest = seconds % 60;
  const time = !examSetup.pace || !total ? "" : [minutes && `${toBnNum(minutes)} মিনিট`, rest && `${toBnNum(rest)} সেকেন্ড`].filter(Boolean).join(" ");
  examCard.querySelector(".ex-sum").innerHTML = Object.keys(EXAM_DIALS).map(key =>
    `<button type="button" data-dial="${key}" aria-pressed="${examDial === key}">${dialWord(key, examSetup[key])}</button>`).join("");
  examCard.querySelector(".ex-total").textContent = total
    ? `বাছাইয়ে ${toBnNum(chosen)}টি · পরীক্ষা ${toBnNum(total)}টি${time ? ` · ${time}` : ""}` : "";
  examCard.querySelector(".ex-hint").textContent = total ? "শুরু করতে স্লাইড করুন" : "আগে টপিক টিক দিন";
  examCard.querySelector(".ex-knob").disabled = !total;
}

// The slider of the chip that was tapped
function paintDock() {
  examSpring?.stop();
  const dock = examCard.querySelector(".ex-dock");
  dock.hidden = !examDial;
  if (!examDial) return void (dock.innerHTML = "");
  const key = examDial;
  const options = EXAM_DIALS[key].options;
  const max = options.length - 1;
  dock.innerHTML = `
    <p class="ex-cap">${EXAM_DIALS[key].label}</p>
    <div class="ex-slider" role="slider" tabindex="0" aria-label="${EXAM_DIALS[key].label}" aria-valuemin="0" aria-valuemax="${max}">
      <span class="ex-rail"></span><span class="ex-level"></span><span class="ex-thumb"></span>
    </div>
    <div class="ex-marks">${options.map(o => `<span><b>${o[0] === true && key === "negative" ? toBnNum(window.negativeMark ? window.negativeMark() : 0.25) : o[2]}</b></span>`).join("")}</div>`;

  const slider = dock.querySelector(".ex-slider"), level = dock.querySelector(".ex-level"), thumb = dock.querySelector(".ex-thumb");
  const marks = [...dock.querySelectorAll(".ex-marks span")];
  let held = false, at = Math.max(0, options.findIndex(o => o[0] === examSetup[key]));

  const pick = index => {
    slider.setAttribute("aria-valuenow", index);
    slider.setAttribute("aria-valuetext", dialWord(key, options[index][0]));
    marks.forEach((mark, i) => mark.classList.toggle("on", i === index));
    if (examSetup[key] === options[index][0]) return;
    examSetup[key] = options[index][0];
    navigator.vibrate?.(6);
    paintFoot();
  };
  examSpring = springTo((x, v) => {
    const part = x / max, width = slider.clientWidth;
    const stretch = Math.min(0.4, Math.abs(v) * 0.05), press = held ? 0.14 : 0;
    level.style.width = `${Math.max(0, Math.min(1, part)) * width}px`;
    thumb.style.left = `${part * width}px`;
    thumb.style.transform = `scale(${1 + stretch + press}, ${1 - stretch * 0.35 + press})`;
  });
  examSpring.set(at);
  pick(at);

  const move = index => {
    at = index;
    pick(Math.max(0, Math.min(max, Math.round(index))));
    examSpring.go(index, held);
  };
  const under = e => {
    const box = slider.getBoundingClientRect();
    return Math.max(-0.15, Math.min(max + 0.15, (e.clientX - box.left) / box.width * max));
  };
  slider.onpointerdown = e => { held = true; slider.setPointerCapture(e.pointerId); move(under(e)); };
  slider.onpointermove = e => { if (held) move(under(e)); };
  slider.onpointerup = slider.onpointercancel = () => {
    if (!held) return;
    held = false;
    move(Math.max(0, Math.min(max, Math.round(at))));
  };
  slider.onkeydown = e => {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    move(Math.max(0, Math.min(max, Math.round(at) + step)));
  };
}

// Draws the frame; the parts inside are painted on their own so nothing jumps
function renderExamCenter() {
  examSpring?.stop();
  const stream = examJob() ? { label: window.jobExam.label() } : TARGET_CONFIGS.admission.streams.find(s => s.id === currentStreamId);
  const last = readStore(HISTORY_KEY, [])[0];
  const locked = !examJob() && FEATURES.accounts && FEATURES.questionBank ? cloud.bank.totals(getUnitSubjects().map(s => s.id)).locked : 0;
  examCard.innerHTML = `
    <div class="ex-head">
      <div><h3 id="exam-sheet-title">পরীক্ষা</h3><p>${stream.label}${last ? ` · শেষ পরীক্ষা ${toBnNum(last.correct)}/${toBnNum(last.total)}` : ""}</p></div>
      <button type="button" class="ex-close" data-close aria-label="বন্ধ করুন">${icon("x", 17)}</button>
    </div>
    <div class="ex-scroll">
      <div class="ex-body"></div>
      ${locked ? `<button type="button" class="ex-upsell" data-premium>${icon("crown", 17)}<span>আরও ${toBnNum(locked)}টি প্রশ্ন Premium এ</span>${icon("chevron-right", 17)}</button>` : ""}
    </div>
    <div class="ex-foot">
      <div class="ex-dock" hidden></div>
      <div class="ex-sum"></div>
      <p class="ex-total" aria-live="polite"></p>
      <div class="ex-track">
        <span class="ex-fill"></span><span class="ex-hint" aria-hidden="true"></span>
        <button type="button" class="ex-knob" data-unlock aria-label="পরীক্ষা শুরু করুন">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="3"/><path class="ex-shackle" d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>
        </button>
      </div>
    </div>`;
  wireUnlock();
  paintBody();
  paintDock();
  paintFoot();
}

// Slide the lock to the end to start; a short slide springs back, so no test starts by accident
function wireUnlock() {
  const track = examCard.querySelector(".ex-track"), knob = examCard.querySelector(".ex-knob");
  const fill = track.querySelector(".ex-fill"), hint = track.querySelector(".ex-hint");
  let held = false, done = false, from = 0, reach = 0;
  const room = () => track.clientWidth - knob.offsetWidth - 12;
  const spring = springTo((x, v) => {
    const part = Math.max(0, Math.min(1, x)), stretch = Math.min(0.3, Math.abs(v) * 0.04), press = held ? 0.05 : 0;
    knob.style.transform = `translateX(${x * room()}px) scale(${1 + stretch + press}, ${1 - stretch * 0.4 + press})`;
    fill.style.width = `${knob.offsetWidth + 12 + part * room()}px`;
    hint.style.opacity = 1 - part * 2.2;
  });

  const open = () => {
    done = true;
    spring.go(1);
    track.classList.add("open");
    navigator.vibrate?.([10, 40, 18]);
    setTimeout(() => { if (!examSheet.classList.contains("hidden")) startFromExamCenter(); }, examCalm.matches ? 0 : 420);
  };
  knob.onpointerdown = e => {
    if (done || knob.disabled) return;
    held = true; reach = 0; from = e.clientX;
    knob.setPointerCapture(e.pointerId);
    spring.go(0, true);
  };
  knob.onpointermove = e => {
    if (!held) return;
    const x = (e.clientX - from) / room();
    reach = Math.max(0, Math.min(1, x));
    spring.go(x < 0 ? x * 0.15 : x > 1 ? 1 + (x - 1) * 0.12 : x, true);
  };
  knob.onpointerup = knob.onpointercancel = e => {
    if (!held) return;
    held = false;
    if (e.type === "pointerup" && reach >= 0.86) open();
    else spring.go(0);
  };
  // Keyboard and screen readers press the knob instead of dragging it
  knob.onclick = e => { if (e.detail === 0 && !done) open(); };
}

async function refreshExamData() {
  await loadExamData();
  if (examSheet.classList.contains("hidden")) return;
  paintBody();
  paintFoot();
}

function openExamCenter() {
  examDial = "";
  examBusy = false;
  // Shown first: the slider and the lock measure themselves
  examSheet.classList.remove("hidden");
  renderExamCenter();
  refreshExamData();
  setActiveDockItem("dock-explore-btn");
  examCard.focus({ preventScroll: true });
}

function closeExamCenter() {
  examSheet.classList.add("hidden");
  setActiveDockItem("dock-home-btn");
}

async function startFromExamCenter() {
  if (examBusy) return;
  const list = examChosen();
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  const chosen = examSetup.count ? list.slice(0, examSetup.count) : list;
  if (!chosen.length) return;
  examBusy = true;

  // bank questions come by id, a hundred at a time
  const wanted = chosen.filter(x => x.bankId).map(x => x.bankId);
  const chunks = Array.from({ length: Math.ceil(wanted.length / 100) }, (_, i) => wanted.slice(i * 100, (i + 1) * 100));
  const fetched = new Map((await Promise.all(chunks.map(part => cloud.bank.byIds([chosen[0].subject], part)))).flat().map(q => [q.id, q]));
  examBusy = false;
  if (examSheet.classList.contains("hidden")) return;  // closed while the questions were on their way
  const questions = chosen.map(x => x.question || (fetched.has(`qb_${x.bankId}`) && { ...fetched.get(`qb_${x.bankId}`), subjectId: x.subject })).filter(Boolean);
  if (!questions.length) {
    showToast("প্রশ্ন আনা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন", "info");
    return renderExamCenter();
  }

  localStorage.setItem(EXAM_SETUP_KEY, JSON.stringify(examSetup));
  const names = examSubjects().filter(s => chosen.some(x => x.subject === s.id)).map(s => s.name);
  currentQuestions = groupByPassage(questions);
  document.getElementById("exam-category-badge").textContent = names.length > 2 ? `${toBnNum(names.length)}টি বিষয়` : names.join(", ");
  currentExamMode = "centre";
  examSheet.classList.add("hidden");
  startExamSession(currentQuestions.length * examSetup.pace, { instant: examSetup.instant, negative: examSetup.negative });
}

examSheet.addEventListener("click", (e) => {
  const hit = e.target.closest("button");
  if (e.target === examSheet || hit?.hasAttribute("data-close")) return closeExamCenter();
  if (!hit) return;
  const data = hit.dataset;
  if (hit.hasAttribute("data-premium")) {
    closeExamCenter();
    return navigateTo("/packages");
  }
  if (data.dial) {
    examDial = examDial === data.dial ? "" : data.dial;
    paintFoot();
    return paintDock();
  }
  if (hit.hasAttribute("data-retry")) {
    examFailed = false;
    paintBody();
    return refreshExamData();
  }
  if (data.source) examSetup.source = data.source;
  else if (data.group) examSetup.group = data.group;
  else if (data.years) examSetup.years = Number(data.years);
  else if (data.fold) examOpen[examOpen.has(data.fold) ? "delete" : "add"](data.fold);
  else if (data.tick || hit.hasAttribute("data-every")) {
    const atoms = data.tick ? examRows[Number(data.tick)].atoms : examSubjects().flatMap(s => subjectAtoms(s.id));
    const picked = new Set(examSetup.picked);
    const off = data.tick ? atoms.every(a => picked.has(a)) : hit.textContent === "সব বাদ";
    atoms.forEach(a => picked[off ? "delete" : "add"](a));
    examSetup.picked = [...picked];
  } else return;

  // Redrawing replaces the button, so hand focus to its twin
  const pick = ["tick", "fold", "source", "group", "years"].filter(k => data[k] !== undefined).map(k => `[data-${k}="${data[k]}"]`)[0] || "[data-every]";
  paintBody();
  paintFoot();
  examCard.querySelector(pick)?.focus({ preventScroll: true });
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !examSheet.classList.contains("hidden")) closeExamCenter();
});

// app.js drew the home screen before this file and profile.js loaded
refreshQuestionCounts();
