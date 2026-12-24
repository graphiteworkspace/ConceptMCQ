// Mistake bank: revision rounds (schedule), a topic tracker and a focus timer.
// A wrong answer puts a question in round 1, due today. Each correct answer on or after its due day moves it
// on (3, 7, then 21 days). A correct answer in round 4 takes it out of the bank.
(function () {
  const BANK_KEY = "conceptmcq_revision_bank";
  const DONE_KEY = "conceptmcq_mistake_mastered";   // { "subject|topic": how many left the bank }
  const FOCUS_KEY = "conceptmcq_focus";
  const GAPS = [0, 3, 7, 21];                       // days before rounds 1..4
  const SESSION_MAX = 50;
  const PRESETS = [[25, 5], [15, 3], [50, 10]];
  const DAY = 24 * 60 * 60 * 1000;

  const read = (key, empty) => { try { return JSON.parse(localStorage.getItem(key)) || empty; } catch (e) { return empty; } };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const esc = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const bn = (n) => toBnNum(n);
  const dayStart = (time) => new Date(time).setHours(0, 0, 0, 0);
  const daysUntil = (time) => Math.round((dayStart(time) - dayStart(Date.now())) / DAY);
  const whenText = (days) => days <= 0 ? "আজ" : days === 1 ? "কাল" : `${bn(days)} দিন পরে`;

  const subjectOf = (q) => q.subjectId === "vocabulary" ? "Vocabulary" : String(q.category || "").split("•")[0].trim() || "অন্যান্য";
  const groupKey = (q) => `${subjectOf(q)}|${q.topic || ""}`;
  const isDue = (q) => (q.reviewDate || 0) <= Date.now();

  // Questions saved before rounds existed start in round 1, due today
  function bank() {
    const list = read(BANK_KEY, []);
    if (list.some(q => !q.round)) {
      list.forEach(q => { if (!q.round) { q.round = 1; q.reviewDate = 0; } });
      write(BANK_KEY, list);
    }
    return list;
  }

  // Called when a paper is submitted, with the questions answered correctly
  function advance(correct) {
    const ids = new Set(correct.map(q => q.id));
    const done = read(DONE_KEY, {});
    let changed = false;
    const list = bank().filter(q => {
      if (!ids.has(q.id) || !isDue(q)) return true;
      changed = true;
      if (q.round >= GAPS.length) {
        done[groupKey(q)] = (done[groupKey(q)] || 0) + 1;
        return false;
      }
      q.reviewDate = dayStart(Date.now() + GAPS[q.round] * DAY);
      q.round += 1;
      return true;
    });
    if (!changed) return;
    write(BANK_KEY, list);
    write(DONE_KEY, done);
    updateNotifBadge();
  }

  // "thomas-hardy-18401928" -> "Thomas Hardy": the keys carry years and ids
  const topicName = (key) => key.replace(/\d{2,}/g, " ").replace(/-/g, " ").replace(/\s+/g, " ").trim()
    .replace(/\b[a-z]/g, (c) => c.toUpperCase());

  // Saved questions do not carry their topic; the question bank's outline has it
  let topicsAsked = false;
  async function fillTopics() {
    if (topicsAsked || !bank().some(q => q.bank && q.topic === undefined)) return;
    topicsAsked = true;
    try {
      const rows = await cloud.bank.outline();
      const topics = new Map(rows.map(r => ["qb_" + r.id, r.topics.find(t => !SUBJECT_TAGS.includes(t)) || ""]));
      const list = bank();
      list.forEach(q => { if (q.bank && q.topic === undefined && topics.has(q.id)) q.topic = topicName(topics.get(q.id)); });
      write(BANK_KEY, list);
      if (!root.classList.contains("hidden")) draw();
    } catch (e) {
      topicsAsked = false;   // offline: the tracker groups by subject until it works
    }
  }

  // ---------------------------------------------------------------- screen
  const root = document.createElement("div");
  root.className = "modal-backdrop mk-backdrop hidden";
  root.id = "mistake-backdrop";
  root.innerHTML = `<div class="modal-card mk-sheet" role="dialog" aria-modal="true" aria-label="ভুল ব্যাংক"></div>`;
  document.body.appendChild(root);
  const sheet = root.firstElementChild;

  const pill = document.createElement("button");
  pill.type = "button";
  pill.className = "mk-pill hidden";
  document.body.appendChild(pill);

  let tab = "plan";
  let filter = "all";

  function start(list, label) {
    if (!list.length) return;
    const picked = [...list].sort((a, b) => (a.reviewDate || 0) - (b.reviewDate || 0)).slice(0, SESSION_MAX);
    root.classList.add("hidden");
    currentQuestions = picked;
    document.getElementById("exam-category-badge").textContent = `${label} (${bn(picked.length)}টি)`;
    currentExamMode = "mistake_bank";
    startExamSession(picked.length * 60);
  }

  function planTab(list) {
    const due = list.filter(isDue);
    const mastered = Object.values(read(DONE_KEY, {})).reduce((a, b) => a + b, 0);
    const bySubject = {};
    due.forEach(q => { bySubject[subjectOf(q)] = (bySubject[subjectOf(q)] || 0) + 1; });
    const later = [2, 3, 4, 1].map(round => {
      const items = list.filter(q => q.round === round && !isDue(q));
      return items.length ? { round, count: items.length, days: Math.min(...items.map(q => daysUntil(q.reviewDate))) } : null;
    }).filter(Boolean).sort((a, b) => a.days - b.days);

    const step = (now, title, tag, line, count) => `
      <div class="mk-step${now ? " now" : ""}"><span class="mk-pin"></span><div class="mk-card">
        <div><b>${title}</b><em>${tag}</em></div><div><small>${line}</small><strong>${bn(count)}টি</strong></div>
      </div></div>`;

    return {
      body: `
        <div class="mk-stats">
          <div><b>${bn(list.length)}</b><small>মোট ভুল</small></div>
          <div><b>${bn(due.length)}</b><small>আজ বাকি</small></div>
          <div><b>${bn(mastered)}</b><small>আয়ত্তে</small></div>
        </div>
        <div class="mk-line">
          ${step(true, "আজ", "রিভিশন", Object.entries(bySubject).map(([s, n]) => `${esc(s)} ${bn(n)}`).join(" • ") || "আজ কিছু বাকি নেই", due.length)}
          ${later.map(r => step(false, whenText(r.days), `রাউন্ড ${bn(r.round)}`, r.round === 4 ? "ঠিক হলে বাদ" : "অপেক্ষায়", r.count)).join("")}
        </div>
        <p class="mk-rule">ঠিক করলে পরের রাউন্ড: ৩ → ৭ → ২১ দিন। ভুল হলে আবার রাউন্ড ১।</p>`,
      action: due.length
        ? { text: `আজকের ${bn(Math.min(due.length, SESSION_MAX))}টি শুরু করুন`, run: () => start(due, "আজকের রিভিশন") }
        : list.length ? { text: "আগাম অনুশীলন করুন", run: () => start(list, "ভুল ব্যাংক") } : null
    };
  }

  function trackerTab(list) {
    const groups = new Map();
    const group = (key) => {
      if (!groups.has(key)) {
        const [subject, topic] = key.split("|");
        groups.set(key, { subject, topic, items: [], done: 0 });
      }
      return groups.get(key);
    };
    list.forEach(q => group(groupKey(q)).items.push(q));
    Object.entries(read(DONE_KEY, {})).forEach(([key, n]) => { group(key).done = n; });

    const tests = {
      all: () => true,
      due: (g) => g.items.some(isDue),
      weak: (g) => g.items.some(q => (q.attemptCount || 1) >= 2),
      done: (g) => !g.items.length
    };
    const rows = [...groups.values()].filter(tests[filter]).sort((a, b) => b.items.length - a.items.length);
    const dots = (k) => `<span class="mk-dots">${[1, 2, 3, 4].map(i => `<u class="${i <= k ? "on" : ""}"></u>`).join("")}</span>`;
    const row = (g, i) => {
      const round = g.items.length ? Math.min(...g.items.map(q => q.round)) : 4;
      const days = g.items.length ? Math.min(...g.items.map(q => daysUntil(q.reviewDate || Date.now()))) : 0;
      const next = !g.items.length ? `<em class="ok">আয়ত্তে</em>` : `<em class="${days <= 0 ? "due" : ""}">${whenText(days)}</em>`;
      return `<button type="button" class="mk-row" data-group="${i}" ${g.items.length ? "" : "disabled"}>
        <span class="mk-name"><b>${esc(g.topic || g.subject)}</b><small>${g.topic ? esc(g.subject) + " • " : ""}${bn(g.items.length || g.done)}টি</small></span>
        ${dots(round)}${next}</button>`;
    };
    const due = list.filter(isDue);
    return {
      body: `
        <div class="mk-chips">${[["all", "সব"], ["due", "আজ বাকি"], ["weak", "বারবার ভুল"], ["done", "আয়ত্তে"]]
          .map(([id, name]) => `<button type="button" data-filter="${id}" aria-pressed="${filter === id}">${name}</button>`).join("")}</div>
        <div class="mk-head"><span>টপিক</span><span>রাউন্ড ১–৪</span><span>পরের</span></div>
        ${rows.map(row).join("") || `<p class="mk-empty">এখানে এখন কিছু নেই।</p>`}`,
      action: due.length ? { text: `বাকি ${bn(Math.min(due.length, SESSION_MAX))}টি রিভিশন`, run: () => start(due, "আজকের রিভিশন") } : null,
      pick: (i) => start(rows[i].items, rows[i].topic || rows[i].subject)
    };
  }

  // ---------------------------------------------------------------- focus timer
  const focus = () => ({ preset: 0, phase: "focus", cycle: 1, end: 0, left: 0, ...read(FOCUS_KEY, {}) });
  const minutes = (f) => PRESETS[f.preset][f.phase === "focus" ? 0 : 1];
  const remaining = (f) => f.end ? Math.max(0, f.end - Date.now()) : f.left || minutes(f) * 60000;
  const clock = (ms) => {
    const s = Math.ceil(ms / 1000);
    return `${bn(String(Math.floor(s / 60)).padStart(2, "0"))}:${bn(String(s % 60).padStart(2, "0"))}`;
  };

  function focusTab(list) {
    const f = focus();
    const due = list.filter(isDue);
    const length = PRESETS[f.preset][0];
    const step = (n, name, line, mins, on) => `
      <div class="mk-blk${on ? " on" : ""}"><span>${bn(n)}</span><div><b>${name}</b><small>${line}</small></div><em>${bn(mins)} মি</em></div>`;
    return {
      body: `
        <div class="mk-ring"><div><strong class="mk-time">${clock(remaining(f))}</strong>
          <small>${f.phase === "focus" ? `ফোকাস ${bn(f.cycle)} / ৪` : "বিরতি"}</small></div></div>
        <div class="mk-seg">${PRESETS.map(([a, b], i) => `<button type="button" data-preset="${i}" aria-pressed="${f.preset === i}">${bn(a)} + ${bn(b)}</button>`).join("")}</div>
        ${step(1, "ভুলগুলো যাচাই", `${bn(Math.min(due.length, SESSION_MAX))}টি প্রশ্ন বাকি`, Math.round(length * 0.5), f.phase === "focus")}
        ${step(2, "ব্যাখ্যা পড়া", "জমার পর উত্তরপত্রে", Math.round(length * 0.3))}
        ${step(3, "আবার যাচাই", "যেগুলো ভুল রইল", length - Math.round(length * 0.5) - Math.round(length * 0.3))}
        ${step(4, "বিরতি", "ফোন রেখে উঠে দাঁড়ান", PRESETS[f.preset][1], f.phase === "break")}
        ${f.end && due.length ? `<button type="button" class="mk-go" data-revise>ভুলগুলো যাচাই করুন</button>` : ""}`,
      action: f.end
        ? { text: "থামান", run: () => { write(FOCUS_KEY, { ...f, end: 0, left: remaining(f) }); tick(); draw(); } }
        : { text: f.left ? "আবার চালু করুন" : f.phase === "focus" ? "ফোকাস শুরু করুন" : "বিরতি শুরু করুন",
            run: () => { write(FOCUS_KEY, { ...f, end: Date.now() + remaining(f), left: 0 }); tick(); draw(); } }
    };
  }

  let ticker = 0;
  function tick() {
    clearTimeout(ticker);
    let f = focus();
    if (f.end && f.end <= Date.now()) {
      const wasFocus = f.phase === "focus";
      f = { ...f, end: 0, left: 0, phase: wasFocus ? "break" : "focus", cycle: wasFocus ? f.cycle : f.cycle % 4 + 1 };
      write(FOCUS_KEY, f);
      navigator.vibrate?.([200, 100, 200]);
      showToast(wasFocus ? "ফোকাস শেষ, এবার বিরতি নিন" : "বিরতি শেষ, পরের ফোকাস শুরু করুন", "success");
      if (!root.classList.contains("hidden") && tab === "focus") draw();
    }
    const time = sheet.querySelector(".mk-time");
    if (time) {
      time.textContent = clock(remaining(f));
      sheet.querySelector(".mk-ring").style.setProperty("--done", `${100 - remaining(f) / (minutes(f) * 600)}%`);
    }
    pill.classList.toggle("hidden", !f.end || !root.classList.contains("hidden"));
    pill.textContent = f.end ? `${f.phase === "focus" ? "ফোকাস" : "বিরতি"} ${clock(remaining(f))}` : "";
    if (f.end) ticker = setTimeout(tick, 1000);
  }

  let view = null;
  function draw() {
    const list = bank();
    view = (tab === "tracker" ? trackerTab : tab === "focus" ? focusTab : planTab)(list);
    const scrolled = sheet.querySelector(".mk-body")?.scrollTop || 0;
    sheet.innerHTML = `
      <div class="mk-top">
        <button type="button" class="mk-x" data-close aria-label="বন্ধ করুন">${icon("x", 20)}</button>
        <h3>ভুল ব্যাংক</h3><span>${bn(list.length)}টি ভুল</span>
      </div>
      <div class="mk-tabs" role="tablist">${[["plan", "সূচি"], ["tracker", "ট্র্যাকার"], ["focus", "ফোকাস"]]
        .map(([id, name]) => `<button type="button" role="tab" data-tab="${id}" aria-selected="${tab === id}">${name}</button>`).join("")}</div>
      <div class="mk-body">${view.body}</div>
      ${view.action ? `<div class="mk-foot"><button type="button" class="mk-go" data-action>${view.action.text}</button></div>` : ""}`;
    sheet.querySelector(".mk-body").scrollTop = scrolled;
    tick();
  }

  function open(which) {
    tab = which || "plan";
    filter = "all";
    root.classList.remove("hidden");
    draw();
    fillTopics();
  }

  sheet.addEventListener("click", (e) => {
    const el = e.target.closest("button");
    if (!el) return;
    if (el.hasAttribute("data-close")) root.classList.add("hidden");
    else if (el.dataset.tab) { tab = el.dataset.tab; sheet.querySelector(".mk-body").scrollTop = 0; draw(); }
    else if (el.dataset.filter) { filter = el.dataset.filter; draw(); }
    else if (el.dataset.group) view.pick(Number(el.dataset.group));
    else if (el.dataset.preset) { write(FOCUS_KEY, { preset: Number(el.dataset.preset) }); tick(); draw(); }
    else if (el.hasAttribute("data-revise")) start(bank().filter(isDue), "আজকের রিভিশন");
    else if (el.hasAttribute("data-action")) view.action.run();
  });

  pill.addEventListener("click", () => {
    if (!document.getElementById("exam-view").classList.contains("hidden")) return;   // never cover a running paper
    open("focus");
  });
  new MutationObserver(tick).observe(root, { attributes: true, attributeFilter: ["class"] });
  tick();

  window.mistakeBank = { open, advance, hasAny: () => bank().length > 0 || Object.keys(read(DONE_KEY, {})).length > 0 };
})();
