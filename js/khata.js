// Job seeker's notebook. One card for each exam: where it stands on the five-step line, the days left
// and a notebook. A whole SMS is pasted as it is; User ID, password, TrxID, roll, exam date and the
// admit card site are picked out of the text. Everything stays in this phone's storage.
const jobKhata = (() => {
  const EXAMS = "conceptmcq_job_khata_exams";
  const NOTES = "conceptmcq_job_khata";
  const DRAFT = "conceptmcq_job_khata_draft";
  const STAGES = ["আবেদন", "অ্যাডমিট", "পরীক্ষা", "ফল", "ভাইভা"];
  const PATHS = [
    '<path d="M21 3 3 11l7 3 3 7z"/>',
    '<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10"/>',
    '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/>',
    '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 20h8"/>',
    '<path d="M3 5h12v9H8l-5 4zM18 9h3v11l-4-3h-6"/>'
  ];
  const svg = (i) => `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[i]}</svg>`;

  const read = (key, empty) => { try { return JSON.parse(localStorage.getItem(key)) || empty; } catch (e) { return empty; } };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { showToast("ফোনে জায়গা নেই, সেভ হয়নি", "warning"); return false; }
  };
  const exams = () => read(EXAMS, []);
  const notes = () => read(NOTES, []);
  const examOf = (id) => exams().find(x => x.id === id);
  const notesOf = (id) => notes().filter(n => (n.exam || 0) === id);
  const patch = (id, change) => write(EXAMS, exams().map(x => x.id === id ? { ...x, ...change } : x));

  const bn = (v) => String(v).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
  const latin = (v) => v.replace(/[০-৯]/g, d => "০১২৩৪৫৬৭৮৯".indexOf(d));
  const day = (value, opts) => new Date(value).toLocaleDateString("bn-BD", opts || { day: "numeric", month: "long" });
  const daysTo = (iso) => Math.round((new Date(iso + "T00:00:00") - new Date(new Date().toDateString())) / 86400000);

  // ---------- reading the pasted text ----------
  // Label, what to look for, and whether the value has to look like a code (a digit or all capitals)
  const FIELDS = [
    ["User ID", /user\s*-?\s*id\b\s*(?:is\b)?\s*[:=(\-]*\s*([A-Za-z0-9]{4,20})/gi, true],
    ["পাসওয়ার্ড", /pass\s*word\b\s*(?:is\b)?\s*[:=(\-]*\s*([A-Za-z0-9@#$%&*!]{4,20})/gi, true],
    ["TrxID", /(?:trx|txn|transaction)\s*-?\s*id\b\s*(?:is\b)?\s*[:=(\-]*\s*([A-Za-z0-9]{6,20})/gi, true],
    ["রোল", /(?:\broll\b(?:\s*(?:no\b\.?|number))?|রোল)\s*(?:is\b)?\s*[:=(\-]*\s*([0-9০-৯]{4,14})/gi, false]
  ];
  const find = (text) => FIELDS.map(([label, rule, code]) => {
    const hit = [...text.matchAll(rule)].map(m => m[1]).find(v => !code || /\d/.test(v) || v === v.toUpperCase());
    return hit ? { label, value: hit } : null;
  }).filter(Boolean);

  const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  // A date is taken only from a text that talks about an exam, and only if it is still to come
  function examDate(text) {
    const t = latin(text);
    if (!/exam|পরীক্ষা/i.test(t)) return "";
    let y, m, d, hit;
    if ((hit = t.match(/\b(\d{1,2})[\/.\-](\d{1,2})[\/.\-](20\d\d)\b/))) [, d, m, y] = hit.map(Number);
    else if ((hit = t.match(/\b(\d{1,2})(?:st|nd|rd|th)?[\s\-]+([A-Za-z]{3,9})[\s,\-]+(20\d\d)\b/))) {
      d = Number(hit[1]); y = Number(hit[3]); m = MONTHS.indexOf(hit[2].slice(0, 3).toLowerCase()) + 1;
    } else return "";
    const date = new Date(y, m - 1, d);
    if (!m || date.getMonth() !== m - 1 || date.getDate() !== d) return "";
    const iso = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    return daysTo(iso) >= 0 ? iso : "";
  }
  // Only Teletalk addresses get a button: a link in any other message is left as plain text
  const admitSite = (list) => {
    for (const n of list) {
      const hit = n.text.match(/\b(?:https?:\/\/)?([a-z0-9-]+(?:\.[a-z0-9-]+)*\.teletalk\.com\.bd)(?![a-z0-9.-])/i);
      if (hit) return `http://${hit[1].toLowerCase()}`;
    }
    return "";
  };
  // The one line on a card must not show the password to someone looking over a shoulder
  const peek = (text) => find(text).filter(f => f.label === "পাসওয়ার্ড")
    .reduce((t, f) => t.split(f.value).join("••••"), text).replace(/\s+/g, " ");
  const marked = (text) => find(text).reduce((html, f) =>
    html.split(escapeText(f.value)).join(`<mark>${escapeText(f.value)}</mark>`), escapeText(text));

  // ---------- views ----------
  const page = document.createElement("div");
  page.className = "kh-page";
  page.setAttribute("aria-hidden", "true");
  document.body.appendChild(page);
  let view = "list";   // list, add, exam
  let current = 0;     // id of the open exam; 0 holds texts that belong to no exam
  let filter = "all";
  let editing = 0;     // id of the note being changed, 0 for a new one
  let renaming = false;

  const head = (title, extra = "") =>
    `<div class="kh-head"><button type="button" data-kh="back" aria-label="Back">${icon("arrow-left", 18)}</button><h2>${title}</h2>${extra}</div>`;

  const badge = (x) => {
    const left = x.date ? daysTo(x.date) : null;
    if (x.stage >= 3) return `<span class="kh-bd ok">${STAGES[x.stage]}</span>`;
    if (left === null) return `<span class="kh-bd wait">তারিখ হয়নি</span>`;
    return `<span class="kh-bd hot">${left > 0 ? `${bn(left)} দিন` : left === 0 ? "আজ" : "পরীক্ষা শেষ"}</span>`;
  };
  const graph = (x, taps) => `<div class="kh-graph"><div class="kh-line"><i style="width:${x.stage * 25}%"></i></div>${STAGES.map((name, i) =>
    `<${taps ? `button type="button" data-kh="stage" data-i="${i}" aria-pressed="${i === x.stage}"` : "span"} class="kh-step ${i < x.stage ? "done" : i === x.stage ? "now" : ""}"><em>${svg(i)}</em>${name}</${taps ? "button" : "span"}>`).join("")}</div>`;

  function listView() {
    const all = exams().sort((a, b) => (a.stage >= 3) - (b.stage >= 3) || (a.date || "9999").localeCompare(b.date || "9999") || b.id - a.id);
    const isSoon = (x) => x.stage < 3 && x.date && daysTo(x.date) >= 0;
    const isWaiting = (x) => x.stage < 3 && !x.date;
    const tabs = [["all", "সব", all.length], ["soon", "সামনে পরীক্ষা", all.filter(isSoon).length], ["wait", "অপেক্ষায়", all.filter(isWaiting).length]];
    const shown = all.filter(filter === "soon" ? isSoon : filter === "wait" ? isWaiting : () => true);
    const loose = notesOf(0).length;
    return head("আমার খাতা", `<button type="button" class="kh-fab" data-kh="add" aria-label="নতুন পরীক্ষা">+</button>`)
      + (all.length ? `<div class="kh-tabs">${tabs.map(([id, name, n]) => `<button type="button" data-kh="tab" data-id="${id}" class="${filter === id ? "on" : ""}">${name} ${bn(n)}</button>`).join("")}</div>` : "")
      + shown.map(x => {
        const list = notesOf(x.id);
        return `<button type="button" class="kh-card" data-kh="open" data-id="${x.id}">
          <span class="kh-row"><span class="kh-ico">${icon("briefcase", 17)}</span><span class="kh-name"><b>${escapeText(x.name)}</b><small>${escapeText(x.org || "")}</small></span>${badge(x)}</span>
          ${graph(x)}
          <span class="kh-peek">${icon("book-text", 12)}<span>${list.length ? escapeText(peek(list[0].text)) : "খাতা ফাঁকা"}</span></span>
        </button>`;
      }).join("")
      + (!all.length ? `<div class="kh-empty">${icon("book-open", 26)}<b>কোনো পরীক্ষা যোগ করা হয়নি</b><span>যে চাকরিতে আবেদন করেছেন সেটা যোগ করুন, SMS রাখুন ভেতরে।</span><button type="button" class="kh-go" data-kh="add">+ পরীক্ষা যোগ করুন</button></div>` : "")
      + (loose ? `<button type="button" class="kh-card kh-loose" data-kh="open" data-id="0">${icon("book-text", 15)} অন্য লেখা · ${bn(loose)}</button>` : "")
      + `<p class="kh-foot">${icon("lock", 12)} লেখাগুলো শুধু এই ফোনে থাকে। অ্যাপের ডেটা মুছলে হারিয়ে যাবে।</p>`;
  }

  const circulars = (q) => (window.jobCirculars ? window.jobCirculars() : [])
    .filter(n => !q || `${n.title} ${n.org}`.toLowerCase().includes(q)).slice(0, 6);
  const picks = (q) => circulars(q).map((n, i) =>
    `<button type="button" class="kh-pick" data-kh="pick" data-i="${i}"><b>${escapeText(n.title)}</b><small>${escapeText(n.org)}</small></button>`).join("");

  function addView() {
    const x = renaming ? examOf(current) : null;
    return head(x ? "নাম বদলান" : "নতুন পরীক্ষা") + `
      <form class="kh-form" id="kh-form">
        <input id="kh-name" placeholder="পরীক্ষা বা পদের নাম" value="${escapeText(x?.name || "")}" maxlength="90" autocomplete="off" required>
        <input id="kh-org" placeholder="প্রতিষ্ঠান (না দিলেও চলবে)" value="${escapeText(x?.org || "")}" maxlength="90" autocomplete="off">
        <button type="submit" class="kh-go">${icon("check", 15)} সেভ করুন</button>
      </form>
      ${!x && circulars("").length ? `<div class="kh-sub">অথবা Job Circulars থেকে বেছে নিন</div>
        <input type="search" id="kh-find" class="kh-find" placeholder="প্রতিষ্ঠান বা পদ খুঁজুন" autocomplete="off"><div id="kh-picks">${picks("")}</div>` : ""}`;
  }

  function examView() {
    const x = current ? examOf(current) : null;
    const list = notesOf(current);
    const site = admitSite(list) || "";
    const left = x?.date ? daysTo(x.date) : null;
    const draft = editing ? notes().find(n => n.id === editing)?.text : read(DRAFT, {})[current];
    return head(x ? escapeText(x.name) : "অন্য লেখা", x ? `<button type="button" data-kh="rename" aria-label="নাম বদলান">${icon("type", 15)}</button><button type="button" data-kh="drop" aria-label="পরীক্ষাটা মুছুন">${icon("trash-2", 15)}</button>` : "")
      + (x ? `<div class="kh-hero"><div><small>${escapeText(x.org || "আমার পরীক্ষা")}</small>
          <b>${left === null ? "তারিখ হয়নি" : left > 0 ? `${bn(left)} <em>দিন বাকি</em>` : left === 0 ? "আজ পরীক্ষা" : "পরীক্ষা শেষ"}</b>
          <label class="kh-date">${x.date ? day(x.date + "T00:00:00", { day: "numeric", month: "long", year: "numeric" }) : "তারিখ বসান"} ✎<input type="date" id="kh-date" value="${x.date || ""}" aria-label="পরীক্ষার তারিখ"></label></div>
          <div class="kh-ring" style="--p:${(x.stage + 1) * 20}%"><span><b>${bn(x.stage + 1)}/${bn(5)}</b><small>ধাপ</small></span></div></div>
        <div class="kh-card kh-flat">${graph(x, true)}</div>` : "")
      + `<div class="kh-book"><div class="kh-bookhead">${icon("book-text", 15)}<span>খাতা</span><button type="button" data-kh="paste">${icon("copy", 12)} পেস্ট</button></div>
          <textarea id="kh-text" rows="2" placeholder="SMS পেস্ট করুন বা কিছু লিখুন" aria-label="খাতার লেখা">${escapeText(draft || "")}</textarea>
          <button type="button" class="kh-save" data-kh="save">${icon("check", 14)} ${editing ? "বদল সেভ করুন" : "সেভ"}</button>
          ${list.map(n => {
            const found = find(n.text);
            return `<article class="kh-note" data-note="${n.id}">
              <div class="kh-top"><span>${day(n.at)}</span>
                <button type="button" data-kh="copy" aria-label="পুরো লেখা কপি">${icon("copy", 13)}</button>
                <button type="button" data-kh="edit" aria-label="বদলান">${icon("type", 13)}</button>
                <button type="button" data-kh="del" aria-label="মুছুন">${icon("trash-2", 13)}</button></div>
              <div class="kh-text">${marked(n.text)}</div>
              ${found.length ? `<div class="kh-chips">${found.map(f => `<button type="button" data-kh="chip" data-v="${escapeText(f.value)}"><small>${f.label}</small>${escapeText(f.value)}</button>`).join("")}</div>` : ""}
            </article>`;
          }).join("")}
        </div>`
      + (site ? `<a class="kh-go kh-admit" href="${escapeText(site)}" target="_blank" rel="noopener noreferrer">${icon("download", 15)} অ্যাডমিট কার্ডের সাইট খুলুন</a>` : "");
  }

  function draw() {
    if (view === "exam" && current && !examOf(current)) view = "list";
    page.innerHTML = `<div class="kh-wrap">${view === "add" ? addView() : view === "exam" ? examView() : listView()}</div>`;
  }

  // ---------- moving between views ----------
  function go(next) {
    view = next;
    if (!history.state || history.state.kh !== 2) history.pushState({ kh: 2 }, "", location.href);
    draw();
    page.scrollTop = 0;
  }
  function showExam() { renaming = false; view = "exam"; draw(); }
  function addExam(name, org) {
    const id = Date.now();
    if (!write(EXAMS, [...exams(), { id, name, org, stage: 0, date: "" }])) return;
    current = id;
    go("exam");
  }

  // ---------- notes ----------
  const dropDraft = () => { const d = read(DRAFT, {}); delete d[current]; write(DRAFT, d); };
  function save(value) {
    const text = value.trim();
    if (!text) return showToast("আগে কিছু লিখুন বা পেস্ট করুন", "info");
    const list = notes();
    const old = editing && list.find(n => n.id === editing);
    if (old) old.text = text;
    else if (notesOf(current).some(n => n.text === text)) { dropDraft(); draw(); return showToast("এটা আগে থেকেই খাতায় আছে", "info"); }
    else list.unshift({ id: Date.now(), at: Date.now(), exam: current, text });
    if (!write(NOTES, list)) return;
    editing = 0;
    dropDraft();
    const x = current ? examOf(current) : null;
    const date = x && !x.date ? examDate(text) : "";
    if (date) patch(current, { date, stage: Math.max(x.stage, 2) });
    draw();
    showToast(date ? `সেভ হয়েছে, পরীক্ষার তারিখ ${day(date + "T00:00:00")} বসেছে` : "সেভ হয়েছে", "success");
  }

  const copy = (text) => navigator.clipboard?.writeText(text)
    .then(() => showToast("কপি হয়েছে", "info"), () => showToast("কপি করা গেল না", "warning"));
  const confirmDelete = (title, message) =>
    appDialog({ title, message, confirmText: "মুছুন", cancelText: "থাক", destructive: true, iconName: "trash-2" });

  page.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-kh]");
    if (!b) return;
    const act = b.dataset.kh;
    if (act === "back") {
      if (renaming) return showExam();
      return view === "list" ? close() : history.back();
    }
    if (act === "tab") { filter = b.dataset.id; return draw(); }
    if (act === "add") return go("add");
    if (act === "open") { current = Number(b.dataset.id); editing = 0; return go("exam"); }
    if (act === "rename") { renaming = true; view = "add"; return draw(); }
    if (act === "pick") {
      const n = circulars(page.querySelector("#kh-find").value.trim().toLowerCase())[Number(b.dataset.i)];
      return n && addExam(n.title, n.org);
    }
    if (act === "stage") { patch(current, { stage: Number(b.dataset.i) }); return draw(); }
    if (act === "drop") {
      const id = current;
      if (!await confirmDelete("পরীক্ষাটা মুছবেন?", "এর খাতার সব লেখাও মুছে যাবে। আর ফেরত পাওয়া যাবে না।")) return;
      write(EXAMS, exams().filter(x => x.id !== id));
      write(NOTES, notes().filter(n => (n.exam || 0) !== id));
      view = "list";
      draw();
      // after the back handler has dropped the entry it added for the question
      return setTimeout(() => history.back(), 150);
    }
    const input = page.querySelector("#kh-text");
    if (act === "save") return save(input.value);
    if (act === "paste") {
      let text = "";
      try { text = await navigator.clipboard.readText(); } catch (err) { /* the phone may refuse; pasting by hand still works */ }
      if (!text.trim()) { input.focus(); return showToast("ঘরটায় চেপে ধরে Paste দিন", "info"); }
      editing = 0;
      return save(text);
    }
    if (act === "chip") return copy(b.dataset.v);
    const id = Number(b.closest("[data-note]").dataset.note);
    const note = notes().find(n => n.id === id);
    if (!note) return draw();
    if (act === "copy") return copy(note.text);
    if (act === "edit") { editing = id; draw(); return page.querySelector("#kh-text").focus(); }
    if (!await confirmDelete("লেখাটা মুছবেন?", "মুছলে আর ফেরত পাওয়া যাবে না।")) return;
    if (editing === id) editing = 0;
    write(NOTES, notes().filter(n => n.id !== id));
    draw();
  });
  page.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = page.querySelector("#kh-name").value.trim();
    const org = page.querySelector("#kh-org").value.trim();
    if (!name) return showToast("পরীক্ষার নাম দিন", "info");
    if (renaming) { patch(current, { name, org }); return showExam(); }
    addExam(name, org);
  });
  page.addEventListener("input", (e) => {
    if (e.target.id === "kh-find") page.querySelector("#kh-picks").innerHTML = picks(e.target.value.trim().toLowerCase());
    // half-typed text survives closing the app
    if (e.target.id === "kh-text" && !editing) write(DRAFT, { ...read(DRAFT, {}), [current]: e.target.value });
  });
  // Pasting by hand saves at once too, as long as the box was empty
  page.addEventListener("paste", (e) => {
    if (e.target.id !== "kh-text" || e.target.value.trim() || editing) return;
    setTimeout(() => save(page.querySelector("#kh-text").value), 0);
  });
  page.addEventListener("change", (e) => {
    if (e.target.id !== "kh-date") return;
    const x = examOf(current);
    patch(current, { date: e.target.value, stage: e.target.value ? Math.max(x.stage, 2) : x.stage });
    draw();
  });

  function open() {
    view = "list"; editing = 0; renaming = false;
    draw();
    page.setAttribute("aria-hidden", "false");
    page.scrollTop = 0;
    document.body.classList.add("jn-open");
    history.pushState({ kh: 1 }, "", location.href);
  }
  function close(fromPop) {
    if (page.getAttribute("aria-hidden") === "true") return;
    page.setAttribute("aria-hidden", "true");
    document.body.classList.remove("jn-open");
    jobDash.render(); // the home button shows how many exams are kept
    if (!fromPop && history.state?.kh) history.back();
  }
  window.addEventListener("popstate", () => {
    if (page.getAttribute("aria-hidden") === "true") return;
    if (!history.state?.kh) return close(true);
    if (history.state.kh === 1) { view = "list"; editing = 0; renaming = false; draw(); }
  });

  return { open, count: () => exams().length, loose: () => notesOf(0).length };
})();
