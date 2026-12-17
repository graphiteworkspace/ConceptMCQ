// The job dashboard (BCS, bank, primary, other). Shown instead of the admission cards when the
// student's goal is "job". Everything a person edits by hand is in JOB_CONFIG below.
const JOB_CONFIG = {
  // Exam dates by target, "YYYY-MM-DD". Empty means no countdown is shown.
  examDates: { bcs: "", bank: "", primary: "", other: "" },
  // Who may apply, by age. Check the latest circular before changing; rules change.
  ageLimit: { years: 32, note: "২০২৪ সালের ডিসেম্বরের গেজেট অনুযায়ী সরকারি চাকরিতে ৩২। সার্কুলার মিলিয়ে নেবেন।", targets: ["bcs", "primary", "other"] },
  // Notices. Add one line per circular, newest first. type: gov | bank | corp. Leave `url` empty if there is none.
  // { type: "gov", org: "বাংলাদেশ সরকারি কর্ম কমিশন", title: "৫১তম BCS", posts: 1000, deadline: "2027-03-14", url: "https://bpsc.gov.bd" }
  notices: [],
  // Official places to look while the list above is empty
  sources: {
    gov: [["BPSC", "https://bpsc.gov.bd"], ["সরকারি চাকরি পোর্টাল (টেলিটক)", "https://alljobs.teletalk.com.bd"]],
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
const JOB_TYPE_LABEL = { gov: "সরকারি", bank: "ব্যাংক", corp: "কর্পোরেট ও এনজিও" };
const JOB_BIRTH_KEY = "conceptmcq_birth";
const JOB_STREAK_KEY = "conceptmcq_job_streak";
const JOB_TAB_KEY = "conceptmcq_job_tab";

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

  // Same shape as the admission card: folder tabs on top, one line about today's quiz, a button
  function mainCard() {
    const t = target();
    const date = JOB_CONFIG.examDates[t];
    const left = date ? daysUntil(date) : null;
    const n = streak();
    const meta = [
      `<span>${icon("clock", 13)} ১০ মিনিট</span>`,
      `<span>${icon("zap", 13)} ১০টি প্রশ্ন</span>`,
      n ? `<span>${bn(n)} দিনের ধারা</span>` : "",
      left !== null && left >= 0 ? `<span class="job-days">${bn(left)} দিন বাকি</span>` : ""
    ].filter(Boolean).join(" • ");
    return `
      <section class="live-banner-card telco-main-card job-main-card">
        <div class="card-folder-tabs">
          ${JOB_TARGETS_LIST.map(([id, name]) =>
            `<button type="button" class="folder-tab ${id === t ? "active" : ""}" data-jobtarget="${id}">${name}</button>`).join("")}
        </div>
        <div class="card-inner-body">
          <div class="card-balance-action-row">
            <div class="card-balance-left">
              <div class="balance-amount-wrap"><span class="balance-badge-model">আজকের কুইজ</span></div>
              <div class="balance-subtext">${JOB_TARGET_NAMES[t]} প্রস্তুতির দৈনিক অনুশীলন</div>
              <div class="banner-meta-compact">${meta}</div>
            </div>
            <div class="card-balance-right">
              <button type="button" class="btn telco-recharge-btn exam-green-btn" id="job-daily-btn" title="কুইজ শুরু করুন">
                ${icon("zap", 18)}<span>কুইজ দিন</span>
              </button>
            </div>
          </div>
        </div>
      </section>`;
  }

  function ageCard() {
    const t = target();
    if (!JOB_CONFIG.ageLimit.targets.includes(t)) return "";
    const birth = localStorage.getItem(JOB_BIRTH_KEY);
    const years = JOB_CONFIG.ageLimit.years;
    let body;
    if (birth) {
      const end = new Date(birth);
      end.setFullYear(end.getFullYear() + years);
      const left = Math.ceil((end - new Date()) / 86400000);
      body = left > 0
        ? `<strong>${bn(left)} দিন</strong> আবেদনের সুযোগ বাকি<small>আপনার বয়স ${bn(years)} হবে ${bnDay(end)}</small>`
        : `<strong>সীমা পার হয়েছে</strong><small>${bnDay(end)} এ বয়স ${bn(years)} হয়েছে। সার্কুলারে ছাড় থাকলে মিলিয়ে নিন।</small>`;
    } else {
      body = `<strong>আবেদনের সময় কতদিন বাকি?</strong><small>জন্মতারিখ দিলে হিসাব করে দেখাব। শুধু আপনার ফোনে থাকে।</small>`;
    }
    return `
      <div class="job-age">
        <span class="job-age-icon">${icon("clock", 20)}</span>
        <div class="job-age-text">${body}<small class="job-age-note">${JOB_CONFIG.ageLimit.note}</small></div>
        <label class="job-birth ${birth ? "" : "is-empty"}"><span>জন্মতারিখ বাছুন</span>
          <input type="date" id="job-birth" value="${birth || ""}" aria-label="জন্মতারিখ" max="${dayKey()}"></label>
      </div>`;
  }

  function noticesCard() {
    const tab = localStorage.getItem(JOB_TAB_KEY) || "gov";
    const list = JOB_CONFIG.notices.filter(n => n.type === tab);
    const sources = JOB_CONFIG.sources[tab] || [];
    return `
      <div class="job-block">
        <div class="section-header-compact"><h2 class="section-title-bold">চাকরির খবর</h2></div>
        <div class="job-tabs" role="tablist">
          ${Object.entries(JOB_TYPE_LABEL).map(([id, name]) =>
            `<button type="button" role="tab" aria-selected="${id === tab}" data-jobtab="${id}">${name}</button>`).join("")}
        </div>
        ${list.length ? list.map(n => {
          const left = n.deadline ? daysUntil(n.deadline) : null;
          const hot = left !== null && left >= 0 && left <= 3;
          const tag = n.url ? "a" : "div";
          return `<${tag} class="job-notice job-${n.type}" ${n.url ? `href="${escapeText(n.url)}" target="_blank" rel="noopener noreferrer"` : ""}>
            <span class="job-notice-body"><strong>${escapeText(n.title)}</strong><small>${escapeText(n.org)}${n.posts ? ` · ${bn(n.posts)}টি পদ` : ""}</small></span>
            ${left !== null && left >= 0 ? `<span class="job-due ${hot ? "job-due-hot" : ""}">আর ${bn(left)} দিন</span>` : ""}
          </${tag}>`;
        }).join("") : `<p class="job-empty">এই তালিকায় এখনো কোনো বিজ্ঞপ্তি যোগ হয়নি।${sources.length ? " মূল সাইটে দেখুন:" : ""}</p>`}
        ${sources.length ? `<div class="job-sources">${sources.map(([name, url]) =>
          `<a href="${url}" target="_blank" rel="noopener noreferrer">${name} ${icon("arrow-right", 14)}</a>`).join("")}</div>` : ""}
      </div>`;
  }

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
    root.innerHTML = mainCard() + ageCard() + noticesCard();
    lower.innerHTML = subjectsCard() + patternCard();
  }

  function dailyQuiz() {
    const ids = JOB_SUBJECTS[target()] || [];
    const pool = ALL_SAMPLE_QUESTIONS.filter(q => ids.includes(q.subjectId)).sort(() => Math.random() - 0.5).slice(0, 10);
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
    const tab = e.target.closest("[data-jobtab]");
    if (tab) { localStorage.setItem(JOB_TAB_KEY, tab.dataset.jobtab); return render(); }
    if (e.target.closest("#job-daily-btn")) return dailyQuiz();
    const sub = e.target.closest("[data-jobsub]");
    if (!sub) return;
    const id = sub.dataset.jobsub;
    if (!hasSubjectContent(id)) return showToast(`${sub.dataset.name}: প্রশ্ন শীঘ্রই যোগ হবে`, "info");
    if (SUBJECT_CHAPTERS_MAP[id]) openCustomQuizModal(id);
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

  // A switch at the top of the home screen: admission or job, one tap
  const sw = document.createElement("div");
  sw.className = "track-switch";
  sw.setAttribute("role", "group");
  sw.setAttribute("aria-label", "লক্ষ্য");
  sw.innerHTML = GOALS.map(g => `<button type="button" data-track="${g.id}">${icon(g.icon, 16)} ${g.title}</button>`).join("");
  document.getElementById("mobile-hero-slider-wrapper")?.after(sw);
  const paintSwitch = () => sw.querySelectorAll("[data-track]").forEach(b =>
    b.setAttribute("aria-pressed", b.dataset.track === access.getTrack()));
  sw.addEventListener("click", (e) => {
    const t = e.target.closest("[data-track]")?.dataset.track;
    if (!t || t === access.getTrack()) return;
    localStorage.setItem(TRACK_KEY, t);
    if (cloud.state.user) cloud.saveProfile({ track: t });
    apply();
    renderTargetUI();
    // Someone choosing a job for the first time says which one
    if (t === "job" && !access.getJobTarget()) openTargetModal(1);
  });

  // Shows the job dashboard or the admission one, whichever the student chose
  function apply() {
    paintSwitch();
    const job = access.getTrack() === "job";
    document.body.classList.toggle("track-job", job);
    sw.hidden = job; // no switch inside the job section; the grid icon and the profile change the goal
    root.hidden = !job;
    lower.hidden = !job;
    if (job) render();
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
