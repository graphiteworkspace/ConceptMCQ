// Question bank (/qbank): past exams by group, year and subject, read from the database.
// Job mode lists job exams, admission mode lists admission exams.
(function () {
  const view = document.createElement("div");
  view.id = "qbank-view";
  view.className = "hidden";
  document.querySelector("main").appendChild(view);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const LETTERS = ["ক", "খ", "গ", "ঘ", "ঙ"];
  const PAGE = 20;

  // the first rule that matches the exam's organisation or name wins
  const GROUPS = {
    job: [
      ["bcs", "বিসিএস", /\bBCS\b/i],
      ["bank", "ব্যাংক", null],  // every exam the database ties to a bank
      ["teacher", "শিক্ষক ও প্রাইমারি", /teacher|primary|NTRCA|lecturer|\bATEO\b|\bDPE\b|\bP\.T\b|\bS\.T\b/i],
      ["other", "PSC ও অন্যান্য চাকরি", /./]
    ],
    admission: [
      ["du", "ঢাকা বিশ্ববিদ্যালয়", /\bDU\b/],
      ["medical", "মেডিকেল ও ডেন্টাল", /\bMAT\b|\bDAT\b|medical|dental/i],
      ["other", "অন্যান্য ভর্তি পরীক্ষা", /./]
    ]
  };

  let exams = null;    // { category, list }
  let shown = [];      // questions on screen
  let wanted = "";
  const lastTab = {};

  const category = () => (access.getTrack() === "job" ? "job" : "admission");
  const groupOf = (e) => GROUPS[category()].find(([, , pattern]) => pattern ? pattern.test(`${e.organisation} ${e.name}`) : e.bank_key)[0];
  const groupName = (id) => GROUPS[category()].find(([g]) => g === id)?.[1] || "প্রশ্নব্যাংক";

  async function loadExams() {
    if (exams?.category !== category()) {
      const name = category();
      exams = { category: name, list: await cloud.bank.past.exams(name) };
    }
    return exams.list;
  }

  const head = (title, back, note = "") =>
    `<button type="button" class="vuc-back" data-route="${back}">← ${back === "/" ? "হোম" : "পেছনে"}</button><h1 class="qb-title">${esc(title)}${note ? `<small>${esc(note)}</small>` : ""}</h1>`;
  const row = (route, title, small, count) =>
    `<button type="button" class="qb-set" data-route="${esc(route)}"><span><strong>${esc(title)}</strong>${small ? `<small>${esc(small)}</small>` : ""}</span><em>${bn(count)}টি প্রশ্ন</em></button>`;
  const chips = (items, active, attr) =>
    `<div class="qb-chips">${items.map(([value, label]) => `<button type="button" class="qb-chip${value === active ? " is-on" : ""}" ${attr}="${esc(value)}">${esc(label)}</button>`).join("")}</div>`;
  const sum = (list) => list.reduce((n, e) => n + e.total, 0);

  const card = (q, i) =>
    `${q.passage && shown[i - 1]?.passage !== q.passage ? `<div class="q-passage"><b>অনুচ্ছেদ</b><div>${q.passage}</div></div>` : ""}<article class="qb-card" data-i="${i}"><div class="qb-q"><b>${bn(i + 1)}.</b> <span>${q.question}</span></div>${q.source}<div class="qb-opts">${q.options.map((o, k) => `<button type="button" class="qb-opt" data-k="${k}"><i>${LETTERS[k] || k + 1}</i><span>${o}</span></button>`).join("")}</div>${q.doubtful ? '<p class="qb-doubt">এই প্রশ্নের উত্তর যাচাই করা হচ্ছে।</p>' : ""}<div class="qb-exp" hidden></div></article>`;

  // ---- pages ----
  async function home(path) {
    const list = await loadExams();
    if (wanted !== path) return;
    const rows = GROUPS[category()].map(([id, name]) => {
      const mine = list.filter((e) => groupOf(e) === id);
      return mine.length ? row(`/qbank/g/${id}`, name, `${bn(mine.length)}টি পরীক্ষা`, sum(mine)) : "";
    }).join("");
    view.innerHTML = head("প্রশ্নব্যাংক", "/", category() === "job" ? "চাকরির পরীক্ষা" : "ভর্তি পরীক্ষা") +
      (rows ? `<div class="qb-list">${rows}</div><p class="qb-note">প্রশ্ন যোগ হচ্ছে। সব পরীক্ষার পুরো প্রশ্নপত্র এখনো নেই।</p>` : '<p class="qb-empty">এখনো কোনো প্রশ্ন যোগ হয়নি।</p>');
  }

  // ---- banks ----
  const BANK_KINDS = [["combined", "সম্মিলিত"], ["govt", "সরকারি"], ["private", "বেসরকারি"]];
  const OWN_CARD = 5;  // banks with fewer questions share one card

  // the banks of these exams, each with its exams and question count
  function banksOf(list) {
    const banks = new Map();
    for (const e of list) {
      let b = banks.get(e.bank_key);
      if (!b) banks.set(e.bank_key, b = { key: e.bank_key, name: e.bank_name, kind: e.bank_kind, exams: [], total: 0 });
      b.exams.push(e);
      b.total += e.total;
    }
    return [...banks.values()].sort((a, b) => b.total - a.total);
  }

  function bankRows(list) {
    const banks = banksOf(list), small = banks.filter((b) => b.total < OWN_CARD);
    const own = BANK_KINDS.map(([kind, title]) => {
      const mine = banks.filter((b) => b.kind === kind && b.total >= OWN_CARD);
      return mine.length ? `<h2 class="qb-kind">${title}</h2><div class="qb-list">${mine.map((b) => row(`/qbank/b/${b.key}`, b.name, `${bn(b.exams.length)}টি পরীক্ষা`, b.total)).join("")}</div>` : "";
    }).join("");
    return own + (small.length ? `<h2 class="qb-kind">অন্যান্য</h2><div class="qb-list">${row("/qbank/b/other", "অন্য ব্যাংক", small.map((b) => b.name).join(", "), sum(small))}</div>` : "");
  }

  const examRows = (list) => [...list].sort((a, b) => (b.year || 0) - (a.year || 0) || b.name.localeCompare(a.name, "en", { numeric: true }))
    .map((e) => row(`/qbank/e/${encodeURIComponent(e.exam_key)}`, e.name, [e.bank_name || e.organisation, e.year ? bn(e.year) : ""].filter(Boolean).join(" • "), e.total)).join("");

  // one bank (or the small ones together): all its questions, or one exam
  async function bank(path, key, all) {
    const list = (await loadExams()).filter((e) => e.bank_key);
    const banks = banksOf(list).filter((b) => key === "other" ? b.total < OWN_CARD : b.key === key);
    if (wanted !== path) return;
    if (!banks.length) return home(path);
    const title = key === "other" ? "অন্য ব্যাংক" : banks[0].name;
    const mine = banks.flatMap((b) => b.exams);
    if (all) return questions(path, { title, back: `/qbank/b/${key}`, keys: mine.map((e) => e.exam_key), subject: "", tabs: true });
    view.innerHTML = head(title, "/qbank/g/bank", `${bn(mine.length)}টি পরীক্ষা`) +
      `<div class="qb-list">${row(`/qbank/b/${key}/all`, "সব প্রশ্ন", "বিষয় বেছে নেওয়া যাবে", sum(mine))}</div><h2 class="qb-kind">পরীক্ষা ধরে</h2><div class="qb-list">${examRows(mine)}</div>`;
  }

  // one group: its exams by year, or all its questions by subject
  async function group(path, id) {
    const list = (await loadExams()).filter((e) => groupOf(e) === id);
    const keys = list.map((e) => e.exam_key);
    if (wanted !== path) return;
    const years = [...new Set(list.map((e) => e.year || 0))].sort((a, b) => b - a);
    const tabs = [["exam", "পরীক্ষা ধরে"], ["subject", "বিষয় ধরে"]];
    if (id === "bank") tabs.unshift(["bank", "ব্যাংক ধরে"]);
    // kept, so that coming back from an exam lands on the same tab
    let tab = tabs.some(([v]) => v === lastTab[id]) ? lastTab[id] : tabs[0][0], year = "all";

    const draw = async () => {
      const top = head(groupName(id), "/qbank", `${bn(list.length)}টি পরীক্ষা`) +
        `<div class="qb-tabs">${tabs.map(([v, l]) => `<button type="button" class="qb-tab${v === tab ? " is-on" : ""}" data-tab="${v}">${l}</button>`).join("")}</div>`;
      if (tab === "bank") {
        view.innerHTML = top + bankRows(list);
        return;
      }
      if (tab === "subject") {
        const subjects = await cloud.bank.past.subjects(keys);
        if (wanted !== path || tab !== "subject") return;
        view.innerHTML = top + `<div class="qb-list">${subjects.sort((a, b) => b.total - a.total).map((s) => row(`/qbank/s/${id}/${s.subject}`, s.label, "", s.total)).join("")}</div>`;
        return;
      }
      const picked = list.filter((e) => year === "all" || String(e.year || 0) === year);
      view.innerHTML = top + (years.length > 1 ? chips([["all", "সব সাল"], ...years.map((y) => [String(y), y ? bn(y) : "সাল নেই"])], year, "data-year") : "") +
        `<div class="qb-list">${examRows(picked)}</div>`;
    };

    view.onclick = (event) => {
      const t = event.target.closest("[data-tab]"), y = event.target.closest("[data-year]");
      if (!t && !y) return answer(event);
      if (t) tab = lastTab[id] = t.dataset.tab;
      if (y) year = y.dataset.year;
      draw().catch(failed(path));
    };
    await draw();
  }

  // a list of questions, 20 at a time
  async function questions(path, { title, back, keys, subject, tabs }) {
    shown = [];
    let chosen = subject, more = true, busy = false;
    const subjects = tabs ? (await cloud.bank.past.subjects(keys)).sort((a, b) => b.total - a.total) : [];
    if (wanted !== path) return;
    view.innerHTML = head(title, back) +
      (subjects.length > 1 ? chips([["", "সব বিষয়"], ...subjects.map((s) => [s.subject, `${s.label} ${bn(s.total)}`])], "", "data-subject") : "") +
      '<p class="qb-score"></p><div class="qb-cards"></div><button type="button" class="qb-more" data-more hidden>আরও প্রশ্ন দেখুন</button>';
    const cards = view.querySelector(".qb-cards"), moreButton = view.querySelector("[data-more]");

    const next = async () => {
      if (busy || !more) return;
      busy = true;
      const asked = chosen;
      try {
        const got = await cloud.bank.past.questions(keys, asked || null, shown.length, PAGE);
        if (wanted !== path || asked !== chosen) return;
        const from = shown.length;
        shown = shown.concat(got);
        cards.insertAdjacentHTML("beforeend", got.map((q, i) => card(q, from + i)).join(""));
        more = got.length === PAGE;
        moreButton.hidden = !more;
        if (!shown.length) cards.innerHTML = '<p class="qb-empty">প্রশ্ন পাওয়া যায়নি।</p>';
        score();
        if (typeof renderMath === "function") renderMath();
      } finally {
        busy = false;
        if (asked !== chosen) next().catch(failed(path));
      }
    };

    view.onclick = (event) => {
      const s = event.target.closest("[data-subject]");
      if (s && s.dataset.subject !== chosen) {
        chosen = s.dataset.subject;
        view.querySelectorAll("[data-subject]").forEach((b) => b.classList.toggle("is-on", b === s));
        shown = [];
        more = true;
        cards.innerHTML = "";
        moreButton.hidden = true;
        return next().catch(failed(path));
      }
      if (event.target.closest("[data-more]")) return next().catch(failed(path));
      answer(event);
    };
    await next();
  }

  // ---- answering ----
  function score() {
    const el = view.querySelector(".qb-score");
    const done = view.querySelectorAll(".qb-card[data-done]").length;
    const right = view.querySelectorAll(".qb-card[data-done='right']").length;
    if (el) el.textContent = done ? `${bn(done)}টি উত্তর দিয়েছেন, সঠিক ${bn(right)}টি` : "অপশনে চাপ দিয়ে উত্তর দিন";
  }

  function answer(event) {
    const opt = event.target.closest(".qb-opt");
    if (!opt) return;
    const el = opt.closest(".qb-card");
    if (el.dataset.done) return;
    const q = shown[Number(el.dataset.i)];
    const picked = Number(opt.dataset.k);
    el.dataset.done = picked === q.correctIndex ? "right" : "wrong";
    el.querySelectorAll(".qb-opt").forEach((b, k) => b.classList.toggle("is-right", k === q.correctIndex));
    if (picked !== q.correctIndex) opt.classList.add("is-wrong");
    const exp = el.querySelector(".qb-exp");
    if (q.solution) {
      exp.innerHTML = `<strong>ব্যাখ্যা${q.ai ? " <em>(AI দিয়ে লেখা)</em>" : ""}</strong><div>${q.solution}</div>`;
      exp.hidden = false;
      if (typeof renderMath === "function") renderMath();
    }
    score();
  }

  const failed = (path) => (error) => {
    console.warn("Question bank:", error.message);
    if (wanted === path) view.innerHTML = head("প্রশ্নব্যাংক", "/") + '<p class="qb-empty">প্রশ্ন আনা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।</p>';
  };

  async function open(path, kind, a, b) {
    if (kind === "g") return group(path, a);
    if (kind === "b") return bank(path, a, b === "all");
    if (kind === "s") {
      const keys = (await loadExams()).filter((e) => groupOf(e) === a).map((e) => e.exam_key);
      const label = (await cloud.bank.past.subjects(keys)).find((s) => s.subject === b)?.label || b;
      return questions(path, { title: `${groupName(a)} • ${label}`, back: `/qbank/g/${a}`, keys, subject: b, tabs: false });
    }
    if (kind === "e") {
      const key = decodeURIComponent(a);
      const exam = (await loadExams()).find((e) => e.exam_key === key);
      if (!exam) return home(path);
      return questions(path, { title: exam.name, back: `/qbank/g/${groupOf(exam)}`, keys: [key], subject: "", tabs: true });
    }
    return home(path);
  }

  // Returns true when the path belongs to the question bank
  window.renderQbankRoute = function (path) {
    const m = /^\/qbank(?:\/([gseb])\/([^/]+)(?:\/([a-z_]+))?)?$/.exec(path);
    if (!m) return false;
    wanted = path;
    view.onclick = null;
    view.innerHTML = '<p class="qb-empty">লোড হচ্ছে…</p>';
    open(path, m[1], m[2], m[3]).catch(failed(path));
    window.scrollTo(0, 0);
    return true;
  };
})();
