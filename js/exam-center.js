// Exam centre: the sheet behind the dock's exam button. Pick what to be tested on and how.
const EXAM_SETUP_KEY = "conceptmcq_exam_setup";
const EXAM_COUNTS = [[5, "৫"], [10, "১০"], [20, "২০"], [0, "সব"]];
const EXAM_PACES = [[30, "৩০ সেকেন্ড"], [60, "১ মিনিট"], [0, "সময় ছাড়া"]];

const examSetup = (() => {
  const base = { source: "model", subjects: [], count: 10, pace: 60, negative: true, instant: false };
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

function getExamSources() {
  const pool = examPool();
  const ids = examSubjects().map(s => s.id);
  const mine = list => list.filter(q => ids.includes(q.subjectId) && q.options && q.correctIndex !== undefined);

  // Weak subjects: under 70% right in the tests taken on this device
  const scores = summarizeHistory(readStore(HISTORY_KEY, [])).subjects;
  const weak = ids.filter(id => scores[id] && scores[id][0] / (scores[id][0] + scores[id][1]) < 0.7);

  return [
    { id: "model", icon: "timer", title: "পূর্ণ মডেল টেস্ট", text: examJob() ? "লক্ষ্যের সব বিষয় মিলিয়ে" : "ইউনিটের সব বিষয় মিলিয়ে", list: pool },
    { id: "subjects", icon: "book-open", title: "বিষয় বেছে", text: "যে বিষয় চান শুধু সেটা",
      list: pool.filter(q => examSetup.subjects.includes(q.subjectId)) },
    { id: "weak", icon: "triangle-alert", title: "দুর্বল বিষয়", text: weak.length ? "যেখানে ৭০% এর কম পেয়েছেন" : "পরীক্ষা দিলে এখানে জমা হবে",
      list: pool.filter(q => weak.includes(q.subjectId)) },
    { id: "mistakes", icon: "rotate-ccw", title: "ভুল প্রশ্ন আবার", text: "আগে যেগুলো ভুল হয়েছিল", list: mine(getRevisionBank()) },
    { id: "bookmarks", icon: "bookmark", title: "বুকমার্ক", text: "আপনার সেভ করা প্রশ্ন", list: mine(getBookmarks()) },
    ...(examJob() ? []  // job seekers get the question bank row below
      : [{ id: "past", icon: "graduation-cap", title: "বিগত বছরের প্রশ্ন", text: getPastQuestions().length ? "Vocabulary" : "শীঘ্রই যোগ হবে", list: getPastQuestions() }])
  ];
}

function renderExamCenter() {
  const sources = getExamSources();
  let source = sources.find(s => s.id === examSetup.source);
  // "subjects" stays selectable while nothing is ticked yet
  if (!source || (source.id !== "subjects" && !source.list.length)) {
    source = sources[0];
    examSetup.source = source.id;
  }

  const total = examSetup.count ? Math.min(examSetup.count, source.list.length) : source.list.length;
  const seconds = total * examSetup.pace;
  const time = !examSetup.pace ? "সময় ছাড়া" : seconds < 60 ? `${toBnNum(seconds)} সেকেন্ড` : `${toBnNum(Math.ceil(seconds / 60))} মিনিট`;
  const stream = examJob() ? { label: window.jobExam.label() } : TARGET_CONFIGS.admission.streams.find(s => s.id === currentStreamId);
  const last = readStore(HISTORY_KEY, [])[0];
  const pool = examPool();
  const subjects = examSubjects().filter(s => pool.some(q => q.subjectId === s.id));
  const locked = !examJob() && FEATURES.accounts && FEATURES.questionBank ? cloud.bank.totals(getUnitSubjects().map(s => s.id)).locked : 0;

  const segment = (key, options) => `<div class="ec-segment" role="group">${options.map(([value, label]) =>
    `<button type="button" data-set="${key}" data-value="${value}" aria-pressed="${examSetup[key] === value}">${label}</button>`).join("")}</div>`;
  const toggle = (key, title, text) => `
    <button type="button" class="ec-row ec-switch-row" role="switch" data-toggle="${key}" aria-checked="${examSetup[key]}">
      <span class="ec-text"><strong>${title}</strong><small>${text}</small></span><span class="ec-switch"></span>
    </button>`;

  const card = examSheet.firstElementChild;
  const scroll = card.querySelector(".ec-scroll")?.scrollTop || 0;
  card.innerHTML = `
    <div class="ec-head">
      <div><h3 id="exam-sheet-title">পরীক্ষা</h3><p>${stream.label}</p></div>
      <button type="button" class="ec-close" data-close aria-label="বন্ধ করুন">${icon("x", 16)}</button>
    </div>
    <div class="ec-scroll">
      ${last ? `<p class="ec-last">শেষ পরীক্ষা: <strong>${toBnNum(last.correct)} / ${toBnNum(last.total)}</strong> সঠিক</p>` : ""}
      ${locked ? `<button type="button" class="ec-upsell" data-premium>
        <span class="ec-icon">${icon("crown", 18)}</span>
        <span class="ec-text"><strong>আরও ${toBnNum(locked)}টি প্রশ্ন Premium এ</strong><small>ব্যাখ্যাসহ সব প্রশ্ন খুলে নিন</small></span>
        <span class="ec-next">${icon("chevron-right", 18)}</span>
      </button>` : ""}
      <h4>কী দিয়ে পরীক্ষা দেবেন?</h4>
      <div class="ec-list">
        ${sources.map(s => `
          <button type="button" class="ec-row" data-source="${s.id}" aria-pressed="${s.id === source.id}" ${s.id !== "subjects" && !s.list.length ? "disabled" : ""}>
            <span class="ec-icon">${icon(s.icon, 18)}</span>
            <span class="ec-text"><strong>${s.title}</strong><small>${s.text}</small></span>
            <span class="ec-count">${s.id === "subjects" && !s.list.length ? "" : `${toBnNum(s.list.length)}টি`}</span>
            <span class="ec-check">${icon("check", 18)}</span>
          </button>
          ${s.id === "subjects" && source.id === "subjects" ? `
            <div class="ec-chips">${subjects.map(sub => `
              <button type="button" data-subject-chip="${sub.id}" aria-pressed="${examSetup.subjects.includes(sub.id)}">${sub.name}</button>`).join("")}
            </div>` : ""}`).join("")}
        ${FEATURES.questionBank ? `<button type="button" class="ec-row" data-qbank>
          <span class="ec-icon">${icon("graduation-cap", 18)}</span>
          <span class="ec-text"><strong>প্রশ্নব্যাংক</strong><small>${examJob() ? "BCS, ব্যাংক ও অন্য পরীক্ষা, সাল ধরে" : "আগের বছরের ভর্তি প্রশ্ন, সাল ধরে"}</small></span>
          <span class="ec-next">${icon("chevron-right", 18)}</span>
        </button>` : ""}
        <button type="button" class="ec-row" data-chapters>
          <span class="ec-icon">${icon("book-text", 18)}</span>
          <span class="ec-text"><strong>অধ্যায় ও কনসেপ্ট ধরে</strong><small>নির্দিষ্ট টপিক থেকে কুইজ</small></span>
          <span class="ec-next">${icon("chevron-right", 18)}</span>
        </button>
      </div>

      <h4>কয়টা প্রশ্ন?</h4>
      ${segment("count", EXAM_COUNTS)}
      <h4>প্রতি প্রশ্নে সময়</h4>
      ${segment("pace", EXAM_PACES)}
      <h4>নিয়ম</h4>
      <div class="ec-list">
        ${toggle("negative", "নেগেটিভ মার্কিং", `প্রতি ভুলে ${toBnNum(window.negativeMark ? window.negativeMark() : 0.25)} কাটা যাবে`)}
        ${toggle("instant", "সাথে সাথে উত্তর দেখুন", "বন্ধ থাকলে আসল পরীক্ষার মতো, শেষে দেখাবে")}
      </div>
    </div>
    <div class="ec-foot">
      <p aria-live="polite">${total ? `${toBnNum(total)}টি প্রশ্ন · ${time}` : "অন্তত একটা বিষয় বেছে নিন"}</p>
      <button type="button" class="ec-start" data-start ${total ? "" : "disabled"}>পরীক্ষা শুরু করুন</button>
    </div>`;
  card.querySelector(".ec-scroll").scrollTop = scroll;
}

function openExamCenter() {
  renderExamCenter();
  // Questions of the question bank arrive a moment later; draw again when they do
  if (FEATURES.questionBank) {
    cloud.bank.loadCounts()
      .then(() => cloud.bank.sample(examSubjects().map(s => s.id), 40))
      .then(() => { refreshQuestionCounts(); if (!examSheet.classList.contains("hidden")) renderExamCenter(); });
  }
  examSheet.classList.remove("hidden");
  setActiveDockItem("dock-explore-btn");
  examSheet.firstElementChild.focus({ preventScroll: true });
}

function closeExamCenter() {
  examSheet.classList.add("hidden");
  setActiveDockItem("dock-home-btn");
}

function startFromExamCenter() {
  const source = getExamSources().find(s => s.id === examSetup.source);
  const list = [...source.list];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  currentQuestions = examSetup.count ? list.slice(0, examSetup.count) : list;
  if (!currentQuestions.length) return;

  localStorage.setItem(EXAM_SETUP_KEY, JSON.stringify(examSetup));
  document.getElementById("exam-category-badge").textContent = source.title;
  currentExamMode = "centre";
  examSheet.classList.add("hidden");
  startExamSession(currentQuestions.length * examSetup.pace, { instant: examSetup.instant, negative: examSetup.negative });
}

examSheet.addEventListener("click", (e) => {
  const hit = e.target.closest("button");
  if (e.target === examSheet || hit?.hasAttribute("data-close")) return closeExamCenter();
  if (!hit) return;
  const data = hit.dataset;
  if (hit.hasAttribute("data-start")) return startFromExamCenter();
  if (hit.hasAttribute("data-premium")) {
    closeExamCenter();
    return navigateTo("/packages");
  }
  if (hit.hasAttribute("data-qbank")) {
    closeExamCenter();
    return navigateTo("/qbank");
  }
  if (hit.hasAttribute("data-chapters")) {
    closeExamCenter();
    return openCustomQuizModal();
  }
  if (data.source) examSetup.source = data.source;
  if (data.subjectChip) {
    const picked = examSetup.subjects;
    examSetup.subjects = picked.includes(data.subjectChip) ? picked.filter(id => id !== data.subjectChip) : [...picked, data.subjectChip];
  }
  if (data.set) examSetup[data.set] = Number(data.value);
  if (data.toggle) examSetup[data.toggle] = !examSetup[data.toggle];

  // Redrawing replaces the button, so hand focus to its twin
  const key = Object.keys(data)[0];
  const value = hit.getAttribute(`data-${key.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`)}`);
  const pick = data.set ? `[data-set="${data.set}"][data-value="${data.value}"]`
    : `[data-${key.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`)}="${value}"]`;
  renderExamCenter();
  examSheet.querySelector(pick)?.focus({ preventScroll: true });
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !examSheet.classList.contains("hidden")) closeExamCenter();
});

// app.js drew the home screen before this file and profile.js loaded
refreshQuestionCounts();
