// The job dashboard (BCS, bank, primary, other). Shown instead of the admission cards when the
// student's goal is "job". Everything a person edits by hand is in JOB_CONFIG below.
const JOB_CONFIG = {
  // Exam dates by target, "YYYY-MM-DD". Empty means no countdown is shown.
  examDates: { bcs: "", bank: "", primary: "", other: "" },
  // Who may apply, by age. Check the latest circular before changing; rules change.
  ageLimit: { years: 32, note: "২০২৪ সালের ডিসেম্বরের গেজেট অনুযায়ী সরকারি চাকরিতে ৩২। সার্কুলার মিলিয়ে নেবেন।", targets: ["bcs", "primary", "other"] },
  // Filled from the job_notices table in Supabase. Add circulars there (Table Editor) and tick "approved".
  notices: [],
  // Marks cut for each wrong answer in mock tests and quizzes. BCS cuts 0.5; the others keep the app's 0.25 until checked.
  negative: { bcs: 0.5, bank: 0.25, primary: 0.25, other: 0.25 },
  // Official places to look while the list above is empty
  sources: {
    gov: [["BPSC", "https://bpsc.gov.bd"], ["Govt job portal (Teletalk)", "https://alljobs.teletalk.com.bd"]],
    bank: [],
    corp: [["Bdjobs", "https://bdjobs.com"]]
  },
  // Notes under "পরীক্ষার ধরন". Change them when the circular changes.
  patterns: {
    bcs: ["প্রিলিমিনারি মোট ২০০ নম্বর (৫০তম BCS)", "বিষয়ভিত্তিক নম্বর প্রতিবার বদলায়, মূল সার্কুলার দেখুন"],
    bank: ["ব্যাংকভেদে বিষয় ও নম্বর আলাদা, প্রতিটি সার্কুলার দেখুন"],
    primary: ["সার্কুলার অনুযায়ী বিষয় ও নম্বর"],
    other: ["চাকরিভেদে বিষয় আলাদা"]
  }
};

// The same subject ids as the admission side where the questions are shared.
const JOB_SUBJECTS = {
  bcs: ["bangla_1", "english_1", "bd_world", "intl_affairs", "geography", "general_science", "ict", "math", "iq", "ethics", "current_affairs"],
  bank: ["english_1", "math", "bangla_1", "bd_world", "intl_affairs", "current_affairs", "iq", "ict"],
  primary: ["bangla_1", "english_1", "math", "general_science", "bd_world", "intl_affairs", "current_affairs", "iq"],
  other: ["bangla_1", "english_1", "math", "bd_world", "intl_affairs", "current_affairs", "iq", "ict"]
};
const JOB_SUBJECT_INFO = {
  bangla_1: ["বাংলা", "book-text"], english_1: ["ইংরেজি", "languages"], bd_world: ["বাংলাদেশ", "map"],
  intl_affairs: ["আন্তর্জাতিক", "globe"], current_affairs: ["সাম্প্রতিক", "newspaper"],
  geography: ["ভূগোল ও পরিবেশ", "map"], general_science: ["সাধারণ বিজ্ঞান", "flask-conical"],
  ict: ["আইসিটি", "atom"], math: ["গণিত", "calculator"], iq: ["মানসিক দক্ষতা", "brain"], ethics: ["নৈতিকতা", "book-open"]
};
const JOB_TARGETS_LIST = [["bcs", "BCS"], ["bank", "ব্যাংক"], ["primary", "প্রাইমারি"], ["other", "অন্যান্য"]];
const JOB_TARGET_NAMES = { bcs: "BCS", bank: "ব্যাংক", primary: "প্রাইমারি", other: "অন্যান্য চাকরি" };
const JOB_BIRTH_KEY = "conceptmcq_birth";
const JOB_STREAK_KEY = "conceptmcq_job_streak";

const jobDash = (() => {
  // Above the shared practice tiles: tabs and daily quiz, age clock, news
  const root = document.createElement("section");
  root.id = "job-dashboard";
  root.className = "job-dashboard";
  root.hidden = true;
  document.getElementById("home-practice")?.before(root);
  // Below them: subjects and exam pattern
  const lower = document.createElement("section");
  lower.id = "job-lower";
  lower.className = "job-dashboard job-lower";
  lower.hidden = true;
  document.getElementById("home-practice")?.after(lower);

  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const daysUntil = (iso) => Math.ceil((new Date(iso + "T23:59:59") - new Date()) / 86400000);
  const bn = (n) => (typeof toBnNum === "function" ? toBnNum(n) : String(n));
  const bnDay = (d) => d.toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" });
  const target = () => access.getJobTarget() || "other";

  function streak() {
    try {
      const s = JSON.parse(localStorage.getItem(JOB_STREAK_KEY) || "{}");
      const y = new Date(); y.setDate(y.getDate() - 1);
      return s.last === dayKey() || s.last === dayKey(y) ? s.n || 0 : 0;
    } catch (e) { return 0; }
  }
  function bumpStreak() {
    const s = JSON.parse(localStorage.getItem(JOB_STREAK_KEY) || "{}");
    if (s.last === dayKey()) return;
    const y = new Date(); y.setDate(y.getDate() - 1);
    localStorage.setItem(JOB_STREAK_KEY, JSON.stringify({ last: dayKey(), n: s.last === dayKey(y) ? (s.n || 0) + 1 : 1 }));
  }

  // Same shape as the admission card, without tabs: one line about today's quiz and a button
  function mainCard() {
    const t = target();
    const date = JOB_CONFIG.examDates[t];
    const left = date ? daysUntil(date) : null;
    const n = streak();
    const meta = [
      `${icon("clock", 12)} ১০ মিনিট`,
      "১০টি প্রশ্ন",
      n ? `${bn(n)} দিনের ধারা` : "",
      left !== null && left >= 0 ? `<span class="job-days">${bn(left)} দিন বাকি</span>` : ""
    ].filter(Boolean).join(" · ");
    return `
      <section class="live-banner-card telco-main-card job-main-card">
        <div class="card-inner-body">
          <div class="card-balance-action-row">
            <div class="card-balance-left">
              <div class="job-q-title">আজকের কুইজ <span>${JOB_TARGET_NAMES[t]}</span></div>
              <div class="banner-meta-compact">${meta}</div>
            </div>
            <div class="card-balance-right">
              <button type="button" class="btn telco-recharge-btn exam-green-btn" id="job-daily-btn" title="কুইজ শুরু করুন">
                <span>কুইজ দিন</span>${icon("arrow-right", 15)}
              </button>
            </div>
          </div>
        </div>
      </section>`;
  }

  // One slim row: days left, how much of the age limit is gone, tap anywhere to set the birth date
  function ageCard() {
    const t = target();
    if (!JOB_CONFIG.ageLimit.targets.includes(t)) return "";
    const birth = localStorage.getItem(JOB_BIRTH_KEY);
    const years = JOB_CONFIG.ageLimit.years;
    let row;
    let pct = 0;
    let over = false;
    if (birth) {
      const born = new Date(birth);
      const end = new Date(born);
      end.setFullYear(end.getFullYear() + years);
      const left = Math.ceil((end - new Date()) / 86400000);
      const age = Math.floor((new Date() - born) / 31557600000);
      over = left <= 0;
      pct = Math.min(100, Math.max(0, ((new Date() - born) / (end - born)) * 100));
      row = over
        ? `<b>বয়সের সীমা পার হয়েছে</b><span>${bn(years)} বছর হয়েছে ${bnDay(end)}</span>`
        : `<b>${bn(left)} দিন বাকি</b><span>${bn(age)} / ${bn(years)} বছর ✎</span>`;
    } else {
      row = `<b>আবেদনের সুযোগ কতদিন?</b><span>জন্মতারিখ দিন ✎</span>`;
    }
    return `
      <label class="job-age ${over ? "is-over" : ""} ${birth ? "" : "is-empty"}" title="${JOB_CONFIG.ageLimit.note}">
        <span class="job-age-row">${row}</span>
        <span class="job-age-bar"><i style="width:${pct.toFixed(0)}%"></i></span>
        <input type="date" id="job-birth" value="${birth || ""}" aria-label="জন্মতারিখ" max="${dayKey()}">
      </label>`;
  }

  // ---------- Circulars: one button on home, a full page behind it ----------
  const SAVED_KEY = "conceptmcq_job_saved";
  const DEMO_KEY = "conceptmcq_job_demo";
  const DEMO = (() => {
    const d = (n) => { const x = new Date(); x.setDate(x.getDate() + n); return dayKey(x); };
    return [
      { type: "gov", short: "BPSC", org: "Public Service Commission", title: "BCS (sample)", posts: 3200, ageMax: 32, edu: "Graduate", fee: "700 BDT", exam: d(40), published: d(-5), deadline: d(0) },
      { type: "bank", short: "SB", org: "Sonali Bank", title: "Senior Officer (sample)", posts: 120, ageMax: 30, edu: "Graduate", published: d(-2), deadline: d(3) },
      { type: "gov", short: "DPE", org: "Primary Education", title: "Assistant Teacher (sample)", posts: 4500, ageMax: 30, edu: "HSC", published: d(-8), deadline: d(6) },
      { type: "bank", short: "JB", org: "Janata Bank", title: "Officer, Cash (sample)", posts: 200, ageMax: 30, edu: "Graduate", published: d(-3), deadline: d(7) },
      { type: "corp", short: "BRAC", org: "BRAC", title: "Programme Officer (sample)", edu: "Graduate", published: d(-1), deadline: d(21) },
      { type: "gov", short: "NBR", org: "National Board of Revenue", title: "Tax Inspector (sample)", ageMax: 32, edu: "Graduate", published: d(0), deadline: d(28) }
    ];
  })();
  if (/[?&]jobdemo=1\b/.test(location.search)) localStorage.setItem(DEMO_KEY, "1");
  if (/[?&]jobdemo=0\b/.test(location.search)) localStorage.removeItem(DEMO_KEY);
  // Calendar days to a deadline: 0 means it closes today
  const daysLeft = (iso) => daysUntil(iso) - 1;
  const allNotices = () => (localStorage.getItem(DEMO_KEY) ? DEMO : JOB_CONFIG.notices)
    .filter(n => !n.deadline || daysLeft(n.deadline) >= 0);
  window.jobCirculars = allNotices; // the notebook offers these when an exam is added
  const nid = (n) => `${n.org}|${n.title}`;
  const saved = () => { try { return JSON.parse(localStorage.getItem(SAVED_KEY) || "[]"); } catch (e) { return []; } };
  const dayDiff = (iso) => Math.floor((new Date() - new Date(iso + "T00:00:00")) / 86400000);
  const fmt = (iso) => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  const ageAt = (iso) => {
    const birth = localStorage.getItem(JOB_BIRTH_KEY);
    return birth && iso ? Math.floor((new Date(iso) - new Date(birth)) / 31557600000) : null;
  };
  // true / false when we can tell, null when the circular or the birth date is missing
  const eligible = (n) => {
    const a = ageAt(n.deadline);
    return n.ageMax && a !== null ? a <= n.ageMax : null;
  };
  const dueClass = (left) => (left === null ? "n" : left <= 1 ? "r" : left <= 7 ? "a" : "n");
  const dueText = (left) => (left === null ? "Open" : left === 0 ? "Today" : `${left}d`);

  // Built-in questions of the target plus what the question bank has for the same subjects
  const samplePool = () => {
    const ids = JOB_SUBJECTS[target()] || [];
    return ALL_SAMPLE_QUESTIONS.filter(q => ids.includes(q.subjectId) && q.options && q.correctIndex !== undefined);
  };
  const jobPool = () => [...samplePool(), ...getBankQuestions(JOB_SUBJECTS[target()] || [])];
  const examPoolSize = () => samplePool().length +
    (FEATURES.questionBank ? cloud.bank.totals(JOB_SUBJECTS[target()] || []).total : 0);

  function noticesButton() {
    const list = allNotices();
    const closing = list.filter(n => n.deadline && daysLeft(n.deadline) <= 3).length;
    const fresh = list.filter(n => n.published && dayDiff(n.published) <= 7).length;
    const bits = [];
    if (closing) bits.push(`<span class="jn-dot"></span>${closing} closing soon`);
    if (fresh) bits.push(`${fresh} new`);
    const mockCount = examPoolSize();
    return `
      <div class="jn-pair">
        <button type="button" class="jn-entry" id="jn-open">
          <span class="jn-entry-ico">${icon("briefcase", 18)}</span>
          <span class="jn-entry-txt"><b>Job Circulars</b><small>${bits[0] || "Govt, bank, corporate"}</small></span>
        </button>
        <button type="button" class="jn-entry" id="jn-mock">
          <span class="jn-entry-ico jn-ico-alt">${icon("timer", 18)}</span>
          <span class="jn-entry-txt"><b>Mock Test</b><small>${mockCount ? `${mockCount} questions ready` : "Questions coming soon"}</small></span>
        </button>
        <button type="button" class="jn-entry jn-wide" id="jn-khata">
          <span class="jn-entry-ico">${icon("book-open", 18)}</span>
          <span class="jn-entry-txt"><b>আমার খাতা</b><small>${jobKhata.count() ? `${bnNum(jobKhata.count())}টি পরীক্ষার হিসাব` : "কোন পরীক্ষা কোন ধাপে, ID ও পাসওয়ার্ড"}</small></span>
        </button>
      </div>`;
  }

  // Read again at most every 5 minutes, so a new circular shows without restarting the app
  let noticesAt = 0;
  async function loadNotices() {
    if (Date.now() - noticesAt < 300000) return;
    noticesAt = Date.now();
    const c = await cloud.client();
    const res = c && await c.from("job_notices").select("*").eq("approved", true).gte("deadline", dayKey()).order("deadline").limit(1000);
    if (!res || res.error) { noticesAt = 0; return; } // offline: the next visit tries again
    JOB_CONFIG.notices = res.data.map(({ age_max, ...n }) => ({ ...n, ageMax: age_max }));
    if (access.getTrack() === "job") render();
    redrawList();
    const all = page.querySelector('[data-jntab="all"]');
    if (all) all.textContent = `সব ${bnNum(allNotices().length)}`;
    if (typeof updateNotifBadge === "function") updateNotifBadge();
  }

  const page = document.createElement("div");
  page.id = "jn-page";
  page.className = "jn-page";
  page.setAttribute("aria-hidden", "true");
  document.body.appendChild(page);
  const ui = { type: "all", elig: false, q: "", find: false, sheet: null, when: "", open: new Set() };

  const bnNum = (v) => String(v).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
  const LOGO_TONES = ["#5b5bd6", "#c2621f", "#178a72", "#b8456b", "#2f7fc1", "#7a6a3a"];
  const tone = (org) => LOGO_TONES[[...org].reduce((sum, c) => sum + c.charCodeAt(0), 0) % LOGO_TONES.length];

  function rowHtml(n, i) {
    const left = n.deadline ? daysLeft(n.deadline) : null;
    const meta = [n.org, n.posts ? `${bnNum(n.posts)} পদ` : ""].filter(Boolean).join(" · ");
    const color = tone(n.org);
    return `<button type="button" class="jn-row" data-jn="${i}">
      <span class="jn-mono" style="background:${color}1c;color:${color}">${escapeText(n.short || n.org.slice(0, 3).toUpperCase())}</span>
      <span class="jn-rt"><b>${escapeText(n.title)}</b><small>${escapeText(meta)}${eligible(n) === false ? ` · <span class="jn-no">বয়স পার</span>` : ""}</small></span>
      ${duePill(left)}</button>`;
  }

  // Deadline board: four counters and the coming week. A tap narrows the cards below; a second tap clears it.
  const inWhen = (r, when) => !when ? true
    : when === "today" ? r.left === 0
    : when === "soon" ? r.left !== null && r.left <= 3
    : when === "new" ? r.n.published === dayKey()
    : r.n.deadline === when;

  function boardHtml(rows) {
    const count = (when) => bnNum(rows.filter(r => inWhen(r, when)).length);
    const stat = (when, label, extra = "") =>
      `<button type="button" class="jn-stat ${extra} ${ui.when === when ? "on" : ""}" data-jnwhen="${when}" aria-pressed="${ui.when === when}"><b>${count(when)}</b>${label}</button>`;
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(); d.setDate(d.getDate() + i);
      const key = dayKey(d);
      return `<button type="button" class="jn-day ${ui.when === key ? "on" : ""}" data-jnwhen="${key}" aria-pressed="${ui.when === key}">
        ${i ? d.toLocaleDateString("bn-BD", { weekday: "short" }) : "আজ"}<b>${bnNum(d.getDate())}</b><em>${count(key)}</em></button>`;
    });
    return `<div class="jn-stats">${stat("today", "আজ শেষ", "red")}${stat("soon", "৩ দিনে শেষ")}${stat("new", "আজ নতুন")}${stat("", "সব")}</div>
      <div class="jn-days">${days.join("")}</div>`;
  }

  const duePill = (left) => `<span class="jn-pill ${left !== null && left <= 7 ? "hot" : ""}">${left === null ? "চলছে" : left === 0 ? "আজ শেষ" : `${bnNum(left)} দিন`}</span>`;

  // One card for each organisation; its posts open under it
  function groupsHtml(rows) {
    if (!rows.length) return `<div class="jn-empty"><b>কিছু পাওয়া যায়নি</b><p>অন্য বাছাই দিয়ে দেখুন।</p></div>`;
    const groups = new Map();
    rows.forEach(r => { if (!groups.has(r.n.org)) groups.set(r.n.org, []); groups.get(r.n.org).push(r); });
    return [...groups].map(([org, list]) => {
      if (list.length === 1) return rowHtml(list[0].n, list[0].i);
      const open = ui.open.has(org);
      const people = list.reduce((sum, r) => sum + (Number(r.n.posts) || 0), 0);
      const color = tone(org);
      return `<div class="jn-org ${open ? "open" : ""}">
        <button type="button" class="jn-orghead" data-jnorg="${escapeText(org)}" aria-expanded="${open}">
          <span class="jn-mono" style="background:${color}1c;color:${color}">${escapeText(list[0].n.short || org.slice(0, 3))}</span>
          <span class="jn-rt"><b>${escapeText(org)}</b><small>${bnNum(list.length)}টি পদ${people ? ` · ${bnNum(people)} জন` : ""} ${open ? "▴" : "▾"}</small></span>
          ${duePill(Math.min(...list.map(r => r.left ?? 9999)) === 9999 ? null : Math.min(...list.map(r => r.left ?? 9999)))}</button>
        ${open ? list.map(r => `<button type="button" class="jn-post" data-jn="${r.i}">
          <span>${escapeText(r.n.title)}</span><small>${r.n.posts ? `${bnNum(r.n.posts)} জন · ` : ""}${r.left === null ? "চলছে" : r.left === 0 ? "আজ শেষ" : `${bnNum(r.left)} দিন`}</small></button>`).join("") : ""}
      </div>`;
    }).join("");
  }

  function listHtml(rows) {
    if (!allNotices().length) {
      const srcs = Object.values(JOB_CONFIG.sources).flat();
      return `<div class="jn-empty"><b>No circulars yet</b><p>New circulars will appear here. Until then, check the official sources.</p>
        ${srcs.map(([name, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${name} ${icon("arrow-right", 14)}</a>`).join("")}</div>`;
    }
    return boardHtml(rows) + groupsHtml(rows.filter(r => inWhen(r, ui.when)));
  }

  const visible = () => {
    const savedIds = saved();
    return allNotices().map((n, i) => ({ n, i, left: n.deadline ? daysLeft(n.deadline) : null }))
      .filter(r => (ui.type === "all" || (ui.type === "saved" ? savedIds.includes(nid(r.n)) : r.n.type === ui.type))
        && (!ui.elig || eligible(r.n) !== false)
        && (!ui.q || `${r.n.title} ${r.n.org}`.toLowerCase().includes(ui.q)))
      .sort((a, b) => (a.left ?? 9999) - (b.left ?? 9999));
  };

  function renderPage() {
    const tabs = [["all", `সব ${bnNum(allNotices().length)}`], ["gov", "সরকারি"], ["bank", "ব্যাংক"], ["corp", "কর্পোরেট"], ["saved", "♡"]];
    page.classList.toggle("finding", ui.find);
    page.innerHTML = `
      <div class="jn-bar">
        <div class="jn-head"><button type="button" class="jn-back" id="jn-back" aria-label="Back">${icon("arrow-left", 18)}</button><h2>Job Circulars</h2>
          <button type="button" class="jn-back" id="jn-find" aria-label="Search" aria-expanded="${ui.find}">${icon("search", 17)}</button></div>
        <div class="jn-findbox">
          <input type="search" class="jn-search" id="jn-search" placeholder="প্রতিষ্ঠান বা পদ খুঁজুন" value="${escapeText(ui.q)}" autocomplete="off">
          <button type="button" class="jn-sw ${ui.elig ? "on" : ""}" id="jn-elig" aria-pressed="${ui.elig}"><i></i>আমার বয়সে</button>
        </div>
        <div class="jn-tabs">${tabs.map(([id, name]) => `<button type="button" data-jntab="${id}" class="${ui.type === id ? "on" : ""}"${id === "saved" ? ' aria-label="Saved"' : ""}>${name}</button>`).join("")}</div>
      </div>
      <div class="jn-scroll" id="jn-list">${listHtml(visible())}</div>
      <div class="jn-dim" id="jn-dim"></div><div class="jn-sheet" id="jn-sheet"></div>`;
  }

  function sheetHtml(n) {
    const left = n.deadline ? daysLeft(n.deadline) : null;
    const age = ageAt(n.deadline);
    const ok = eligible(n);
    const cell = (k, v) => v ? `<div>${k}<b>${v}</b></div>` : "";
    const t = JOB_SHORT[target()];
    return `<div class="jn-grab"></div>
      <div class="jn-sh-top"><span class="jn-mono">${escapeText(n.short || n.org.slice(0, 3).toUpperCase())}</span>
        <div><b>${escapeText(n.title)}</b><small>${escapeText(n.org)}${n.published ? ` · Published ${fmt(n.published)}` : ""}</small></div>
        <span class="jn-due ${dueClass(left)}">${left === 0 ? "Closes today" : left === null ? "Open" : `${left} day${left === 1 ? "" : "s"} left`}</span></div>
      <div class="jn-kv">
        ${cell("Posts", n.posts || "")}${cell("Apply by", n.deadline ? fmt(n.deadline) : "")}
        ${cell("Age limit", n.ageMax ? `${n.ageMax}${ok === null ? "" : ` <span class="${ok ? "jn-ok" : "jn-no"}">· You: ${age}</span>`}` : "")}
        ${cell("Education", escapeText(n.edu || ""))}${cell("Fee", escapeText(n.fee || ""))}${cell("Exam", n.exam ? fmt(n.exam) : "")}
      </div>
      <div class="jn-act">
        ${n.url ? `<a class="jn-primary" href="${escapeText(n.url)}" target="_blank" rel="noopener noreferrer">Apply on source site</a>` : `<span class="jn-primary is-off">No source link</span>`}
        <button type="button" class="jn-sq ${saved().includes(nid(n)) ? "on" : ""}" id="jn-save" aria-label="Save">${icon("bookmark", 18)}</button>
        <button type="button" class="jn-sq" id="jn-share" aria-label="Share">${icon("share", 18)}</button>
      </div>
      <button type="button" class="jn-practice" id="jn-practice">Practice for ${t} →</button>`;
  }
  const JOB_SHORT = { bcs: "BCS", bank: "Bank exams", primary: "Primary", other: "your exam" };

  function openPage() {
    loadNotices();
    renderPage();
    page.setAttribute("aria-hidden", "false");
    document.body.classList.add("jn-open");
    requestAnimationFrame(() => page.classList.add("open"));
    history.pushState({ jn: 1 }, "", location.href);
  }
  function closePage(fromPop) {
    if (!page.classList.contains("open")) return;
    page.classList.remove("open", "sheet");
    page.setAttribute("aria-hidden", "true");
    document.body.classList.remove("jn-open");
    if (!fromPop && history.state && history.state.jn) history.back();
  }
  window.addEventListener("popstate", () => closePage(true));

  const redrawList = () => { const l = document.getElementById("jn-list"); if (l) l.innerHTML = listHtml(visible()); };
  page.addEventListener("click", (e) => {
    if (e.target.closest("#jn-back")) return closePage();
    const find = e.target.closest("#jn-find");
    if (find) {
      ui.find = !ui.find;
      page.classList.toggle("finding", ui.find);
      find.setAttribute("aria-expanded", ui.find);
      const input = document.getElementById("jn-search");
      if (ui.find) return input.focus();
      // closing the search also drops its filters, so nothing stays hidden unseen
      ui.q = ""; input.value = ""; ui.elig = false;
      const off = document.getElementById("jn-elig"); off.classList.remove("on"); off.setAttribute("aria-pressed", "false");
      return redrawList();
    }
    const tab = e.target.closest("[data-jntab]");
    if (tab) { ui.type = tab.dataset.jntab; page.querySelectorAll("[data-jntab]").forEach(b => b.classList.toggle("on", b === tab)); return redrawList(); }
    const sw = e.target.closest("#jn-elig");
    if (sw) {
      if (!localStorage.getItem(JOB_BIRTH_KEY)) return showToast("Set your birth date on Home to use this", "info");
      ui.elig = !ui.elig; sw.classList.toggle("on", ui.elig); sw.setAttribute("aria-pressed", ui.elig); return redrawList();
    }
    const when = e.target.closest("[data-jnwhen]");
    if (when) { ui.when = ui.when === when.dataset.jnwhen ? "" : when.dataset.jnwhen; return redrawList(); }
    const org = e.target.closest("[data-jnorg]");
    if (org) {
      const name = org.dataset.jnorg;
      if (!ui.open.delete(name)) ui.open.add(name);
      return redrawList();
    }
    const row = e.target.closest("[data-jn]");
    if (row) {
      ui.sheet = allNotices()[Number(row.dataset.jn)];
      document.getElementById("jn-sheet").innerHTML = sheetHtml(ui.sheet);
      return page.classList.add("sheet");
    }
    if (e.target.closest("#jn-dim")) return page.classList.remove("sheet");
    if (e.target.closest("#jn-save") && ui.sheet) {
      const ids = saved(), id = nid(ui.sheet), at = ids.indexOf(id);
      if (at >= 0) ids.splice(at, 1); else ids.push(id);
      localStorage.setItem(SAVED_KEY, JSON.stringify(ids));
      e.target.closest("#jn-save").classList.toggle("on", at < 0);
      return redrawList();
    }
    if (e.target.closest("#jn-share") && ui.sheet) {
      const text = `${ui.sheet.title} · ${ui.sheet.org}${ui.sheet.deadline ? ` · Apply by ${fmt(ui.sheet.deadline)}` : ""}`;
      if (navigator.share) navigator.share({ title: ui.sheet.title, text, url: ui.sheet.url || location.origin }).catch(() => {});
      else navigator.clipboard?.writeText(`${text} ${ui.sheet.url || ""}`).then(() => showToast("Copied", "info"));
      return;
    }
    if (e.target.closest("#jn-practice")) { closePage(); setTimeout(dailyQuiz, 350); }
  });
  page.addEventListener("input", (e) => {
    if (e.target.id !== "jn-search") return;
    ui.q = e.target.value.trim().toLowerCase();
    redrawList();
  });

  // ---------- Header search also finds circulars ----------
  const hres = document.createElement("div");
  hres.className = "jn-hres";
  hres.hidden = true;
  document.body.appendChild(hres);
  const hideRes = () => { hres.hidden = true; };
  function searchRes(q) {
    const found = allNotices().map((n, i) => ({ n, i })).filter(r => `${r.n.title} ${r.n.org} ${r.n.short || ""}`.toLowerCase().includes(q));
    if (!found.length) return hideRes();
    const input = document.getElementById("header-search-input");
    const box = input.getBoundingClientRect();
    hres.style.top = `${box.bottom + 14}px`;
    hres.innerHTML = `<div class="jn-g">CIRCULARS</div>${found.slice(0, 4).map(r => {
      const left = r.n.deadline ? daysLeft(r.n.deadline) : null;
      return `<button type="button" class="jn-hrow" data-jnres="${r.i}"><span><b>${escapeText(r.n.title)}</b><small>${escapeText(r.n.org)}</small></span><i class="jn-due ${dueClass(left)}">${dueText(left)}</i></button>`;
    }).join("")}${found.length > 4 ? `<button type="button" class="jn-hmore" data-jnall="${escapeText(q)}">See all ${found.length}</button>` : ""}`;
    hres.hidden = false;
  }
  document.addEventListener("input", (e) => {
    if (e.target.id !== "header-search-input") return;
    const q = e.target.value.trim().toLowerCase();
    if (access.getTrack() === "job" && q.length >= 2) searchRes(q); else hideRes();
  });
  document.addEventListener("click", (e) => { if (!hres.hidden && !e.target.closest(".jn-hres, #header-search-input")) hideRes(); });
  hres.addEventListener("click", (e) => {
    const one = e.target.closest("[data-jnres]");
    const all = e.target.closest("[data-jnall]");
    hideRes();
    if (one) {
      openPage();
      ui.sheet = allNotices()[Number(one.dataset.jnres)];
      document.getElementById("jn-sheet").innerHTML = sheetHtml(ui.sheet);
      requestAnimationFrame(() => page.classList.add("sheet"));
    } else if (all) { ui.q = all.dataset.jnall; openPage(); }
  });

  function subjectsCard() {
    const ids = JOB_SUBJECTS[target()] || JOB_SUBJECTS.other;
    return `
      <div class="job-block">
        <div class="section-header-compact"><h2 class="section-title-bold">বিষয়ভিত্তিক অনুশীলন</h2></div>
        <div class="subjects-grid">
          ${ids.map(id => {
            const [name, ic] = JOB_SUBJECT_INFO[id];
            const has = hasSubjectContent(id);
            return `<button type="button" class="subject-card ${has ? "" : "is-soon"}" data-jobsub="${id}" data-name="${name}">
              <span class="subject-icon-box">${icon(ic, 22)}</span><span class="subject-name">${name}</span>
              ${has ? "" : '<span class="subject-soon">শীঘ্রই</span>'}</button>`;
          }).join("")}
        </div>
      </div>`;
  }

  function patternCard() {
    const lines = JOB_CONFIG.patterns[target()] || [];
    if (!lines.length) return "";
    return `
      <div class="job-block job-pattern">
        <div class="section-header-compact"><h2 class="section-title-bold">পরীক্ষার ধরন</h2></div>
        <ul>${lines.map(l => `<li>${l}</li>`).join("")}</ul>
      </div>`;
  }

  function render() {
    root.innerHTML = mainCard() + ageCard() + noticesButton();
    lower.innerHTML = subjectsCard() + patternCard();
  }

  async function dailyQuiz() {
    if (FEATURES.questionBank) await cloud.bank.sample(JOB_SUBJECTS[target()] || [], 40);
    const pool = jobPool().sort(() => Math.random() - 0.5).slice(0, 10);
    if (!pool.length) return showToast("এই লক্ষ্যের প্রশ্ন শীঘ্রই যোগ হবে", "info");
    bumpStreak();
    currentQuestions = pool;
    document.getElementById("exam-category-badge").textContent = "আজকের কুইজ";
    currentExamMode = "subject";
    startExamSession(10 * 60);
  }

  const onClick = (e) => {
    const pick = e.target.closest("[data-jobtarget]");
    if (pick) {
      localStorage.setItem(JOB_TARGET_KEY, pick.dataset.jobtarget);
      if (cloud.state.user) cloud.saveProfile({ job_target: pick.dataset.jobtarget });
      return apply();
    }
    if (e.target.closest("#jn-open")) return openPage();
    if (e.target.closest("#jn-khata")) return jobKhata.open();
    if (e.target.closest("#jn-mock")) return openExamCenter();
    if (e.target.closest("#job-daily-btn")) return dailyQuiz();
    const sub = e.target.closest("[data-jobsub]");
    if (!sub) return;
    const id = sub.dataset.jobsub;
    if (!hasSubjectContent(id)) return showToast(`${sub.dataset.name}: প্রশ্ন শীঘ্রই যোগ হবে`, "info");
    if (SUBJECT_CHAPTERS_MAP[id] && !(FEATURES.questionBank && cloud.bank.totals([id]).total)) openCustomQuizModal(id);
    else startSubjectExam(id, sub.dataset.name);
  };
  root.addEventListener("click", onClick);
  lower.addEventListener("click", onClick);
  root.addEventListener("change", (e) => {
    if (e.target.id !== "job-birth") return;
    if (e.target.value) localStorage.setItem(JOB_BIRTH_KEY, e.target.value);
    else localStorage.removeItem(JOB_BIRTH_KEY);
    render();
  });

  // ---------- Parts of the app that were written for admission ----------
  const doneToday = () => { try { return JSON.parse(localStorage.getItem(JOB_STREAK_KEY) || "{}").last === dayKey(); } catch (e) { return false; } };
  const scrollTo = (sel) => document.querySelector(sel)?.scrollIntoView({ behavior: "smooth", block: "start" });

  // Bell: only things that are true for a job seeker right now
  window.jobNotifications = () => {
    const t = target();
    const list = allNotices();
    const closing = list.filter(n => n.deadline && daysLeft(n.deadline) >= 0 && daysLeft(n.deadline) <= 3).length;
    const items = [];
    items.push({
      id: `jn-${closing}-${list.length}-${dayKey()}`, icon: "briefcase",
      title: closing ? `${closing} circular${closing > 1 ? "s" : ""} closing soon` : "Job Circulars",
      text: list.length ? `${list.length} circular${list.length > 1 ? "s" : ""} listed` : "No circulars yet, check the official sources",
      run: openPage
    });
    items.push({
      id: `jq-${dayKey()}-${doneToday()}`, icon: "timer",
      title: doneToday() ? "Today's quiz is done" : "Today's quiz is waiting",
      text: doneToday() ? `${streak()}-day streak, see you tomorrow` : `${JOB_TARGET_NAMES[t]} · 10 questions · 10 minutes`,
      run: doneToday() ? null : dailyQuiz
    });
    const birth = localStorage.getItem(JOB_BIRTH_KEY);
    if (JOB_CONFIG.ageLimit.targets.includes(t)) {
      const end = birth ? new Date(birth) : null;
      if (end) end.setFullYear(end.getFullYear() + JOB_CONFIG.ageLimit.years);
      const left = end ? Math.ceil((end - new Date()) / 86400000) : null;
      items.push({
        id: `ja-${birth || "none"}-${left === null ? "" : left > 0}`, icon: "clock",
        title: left === null ? "Set your birth date" : left > 0 ? `${left} days left to apply` : "Age limit has passed",
        text: left === null ? "See how long you can apply" : `Age limit is ${JOB_CONFIG.ageLimit.years} years`,
        run: () => { scrollTo(".job-age"); }
      });
    }
    const bank = getRevisionBank();
    const due = bank.filter(item => item.reviewDate <= Date.now()).length;
    items.push({
      id: `jm-${bank.length}-${due}`, icon: "rotate-ccw",
      title: due ? "Time to revise" : "Mistake bank",
      text: due ? `${due} wrong question${due > 1 ? "s" : ""} to review today` : bank.length ? `${bank.length} saved` : "No wrong questions yet",
      run: bank.length ? handleMistakeBankTrigger : null
    });
    items.push({ id: "jv", icon: "book-a", title: "English Vocabulary", text: "Lessons, meanings and quizzes", run: () => navigateTo("/vocabulary/units") });
    return items;
  };

  // Admission keeps 0.25; each job target uses its own value from JOB_CONFIG.negative
  window.negativeMark = () => (access.getTrack() === "job" ? JOB_CONFIG.negative[target()] ?? 0.25 : 0.25);

  // The exam sheet (also behind the dock's exam button) reads these in job mode
  window.jobExam = {
    label: () => `${JOB_TARGET_NAMES[target()]} · চাকরি`,
    subjects: () => (JOB_SUBJECTS[target()] || []).map(id => ({ id, name: JOB_SUBJECT_INFO[id]?.[0] || id })),
    pool: jobPool
  };

  // Custom quiz: only subjects of this target
  window.jobCustomSubjects = () => {
    if (access.getTrack() !== "job") return null;
    return (JOB_SUBJECTS[target()] || []).filter(id => SUBJECT_CHAPTERS_MAP[id]).map(id => ({ id, name: JOB_SUBJECT_INFO[id]?.[0] || id }));
  };

  // All features: admission items hide, job items show
  const ADM_ONLY = "#f-item-live-exam,#f-item-vocab,#f-item-rapid-quiz,#f-item-target-switch,.disabled-feature:not(.job-soon)";
  const featRow = (key, ico, tone, title, sub, action, soon) => `
    <div class="feature-row-item ${soon ? "disabled-feature job-soon" : ""}" data-jobfeat="${key}">
      <div class="f-icon ${tone}">${icon(ico, 22)}</div>
      <div class="f-info"><strong>${title}</strong><span>${sub}</span></div>
      ${soon ? `<span class="badge-soon">Coming soon</span>` : `<span class="f-action">${action} ${icon("arrow-right", 14)}</span>`}
    </div>`;
  (function setupFeatures() {
    const listEl = document.getElementById("features-categories-list");
    const modal = document.getElementById("all-features-modal-backdrop");
    if (!listEl || !modal) return;
    const group = document.createElement("div");
    group.className = "feature-category-group job-only";
    group.innerHTML = `<h4 class="category-heading">Job preparation</h4><div class="category-cards-grid">
      ${featRow("circulars", "briefcase", "bg-blue-soft", "Job Circulars", "Govt, bank and corporate notices", "Open")}
      ${featRow("mock", "timer", "bg-blue-soft", "Mock Test", "Full mock, subject test, mistakes", "Open")}
      ${featRow("daily", "timer", "bg-rose-soft", "Daily Quiz", "10 questions, 10 minutes, keeps your streak", "Start")}
      ${featRow("subjects", "book-text", "bg-purple-soft", "Subject Practice", "Pick a subject from the home screen", "Go")}
      ${featRow("vocab", "book-a", "bg-amber-soft", "English Vocabulary", "Lessons, meanings, synonyms and quizzes", "Read")}
      ${featRow("prev", "landmark", "bg-gray-soft", "Previous Questions", "BCS and bank exam questions", "Open")}
      ${featRow("affairs", "newspaper", "bg-gray-soft", "Current Affairs", "Fresh MCQs every week", "", true)}
    </div>`;
    listEl.prepend(group);
    group.addEventListener("click", (e) => {
      const row = e.target.closest("[data-jobfeat]");
      if (!row || row.classList.contains("job-soon")) return;
      modal.classList.add("hidden");
      const k = row.dataset.jobfeat;
      if (k === "circulars") openPage();
      else if (k === "mock") openExamCenter();
      else if (k === "daily") dailyQuiz();
      else if (k === "subjects") scrollTo("#job-lower");
      else if (k === "vocab") navigateTo("/vocabulary");
      else if (k === "prev") navigateTo("/qbank");
    });
    // groups that would be empty for a job seeker
    listEl.querySelectorAll(".feature-category-group:not(.job-only)").forEach(g => {
      const rows = [...g.querySelectorAll(".feature-row-item")];
      if (rows.length && rows.every(r => r.matches(ADM_ONLY))) g.classList.add("job-hide");
    });
  })();

  // Vocabulary page titles that say Admission
  function vocabLabels(job) {
    document.querySelectorAll("span.red, h1").forEach(el => {
      const txt = el.textContent.trim();
      if (el.dataset.admText === undefined && (txt === "Admission (খ)" || txt === "Vocabulary (খ-ইউনিট)")) el.dataset.admText = txt;
      if (el.dataset.admText !== undefined) el.textContent = job ? (el.dataset.admText.startsWith("Admission") ? "Job" : "English Vocabulary") : el.dataset.admText;
    });
  }

  // Banner slides written for admission lead to job places instead
  document.addEventListener("click", (e) => {
    const a = e.target.closest(".mobile-slide-item a");
    if (!a || access.getTrack() !== "job") return;
    const h = a.getAttribute("href");
    if (h === "#live-exam") { e.preventDefault(); dailyQuiz(); }
    else if (h === "#model-test") { e.preventDefault(); openPage(); }
  }, true);

  // Shows the job dashboard or the admission one, whichever the student chose
  function apply() {
    const job = access.getTrack() === "job";
    document.body.classList.toggle("track-job", job);
    root.hidden = !job;
    lower.hidden = !job;
    if (job) { render(); loadNotices(); }
    vocabLabels(job);
    if (typeof updateNotifBadge === "function") updateNotifBadge();
    if (job && currentTargetLabel) {
      currentTargetLabel.textContent = `চাকরি • ${JOB_TARGET_NAMES[target()]}`;
      if (currentTargetBadge) currentTargetBadge.textContent = "JOB";
    }
  }
  return { apply, render };
})();

// Keep the header label right when the app redraws its own header
const renderTargetUIAdmission = renderTargetUI;
renderTargetUI = function () {
  renderTargetUIAdmission();
  if (access.getTrack() === "job") jobDash.apply();
};
function applyTrackView() { jobDash.apply(); }
applyTrackView();
