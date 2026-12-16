/* Vocabulary home: a short summary line under each row, and an "i" button that opens a compact detail sheet.
   Loaded after wordsmart.js (uses its story and word lists) and app.js helpers at call time. */

const VH_ICONS = {
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  doc: '<path d="M7 3h7l4 4v14H7z M14 3v4h4 M10 12h5 M10 16h5"/>',
  award: '<circle cx="12" cy="9" r="5.5"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/>',
  cycle: '<path d="M20 12a8 8 0 0 1-14 5.3 M4 12A8 8 0 0 1 18 6.7 M18 3v4h-4 M6 21v-4h4"/>',
  list: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 9h6 M9 13h6 M9 17h3"/>',
  chart: '<path d="M5 20V10 M12 20V4 M19 20v-7"/>',
};
const vhIcon = (n) => `<svg class="vh-mi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${VH_ICONS[n]}</svg>`;
const vhEsc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Minutes are rough estimates, not measured. One story is about 12 minutes.
const VH_MIN_PER_STORY = 12;

function vhCards() {
  const stories = typeof WS_LIST !== "undefined" ? WS_LIST.length : 0;
  const words = typeof WS_WORDS !== "undefined" ? WS_WORDS.length : 0;
  const units = typeof getVocabLessonUnits === "function" ? getVocabLessonUnits().length : 0;
  const allWords = typeof VOCAB_ITEMS !== "undefined" ? VOCAB_ITEMS.length : 0;
  const wrong = typeof getVocabMistakes === "function" ? getVocabMistakes().length : 0;
  const mastered = typeof getMasteredVocabCount === "function" ? getMasteredVocabCount() : 0;
  const perUnit = units ? Math.max(5, Math.round((allWords / units) * 0.7 / 5) * 5) : 5;
  return [
    { id: "card-wordsmart", title: "Word Smart Stories", sub: "Word Smart 1 · words 101 to 200", full: true,
      meta: [["clock", `${VH_MIN_PER_STORY} min`], ["doc", `${stories} stories`], ["award", `${words} words`]],
      tiles: [[stories, "stories"], [words, "words"], [VH_MIN_PER_STORY, "min a story"]] },
    { id: "card-vocab-units", title: "Unit অনুযায়ী পড়া", sub: "Lesson by lesson",
      meta: [["clock", `${perUnit} min`], ["doc", `${units} units`], ["award", `${allWords} words`]],
      tiles: [[units, "units"], [allWords, "words"], [perUnit, "min a unit"]] },
    { id: "card-vocab-all-words", title: "সব শব্দ", sub: "Every word, A to Z",
      meta: [["doc", `${allWords} words`], ["list", "A to Z"]],
      tiles: [[allWords, "words"]] },
    { id: "card-vocab-mistakes", title: "ভুল শব্দ রিভিউ", sub: "Spaced review of past mistakes",
      meta: [["doc", `${wrong} words`], ["cycle", "Spaced review"]],
      tiles: [[wrong, "words to review"]] },
    { id: "card-vocab-stats", title: "পরিসংখ্যান", sub: "Progress and scores",
      meta: [["award", `${mastered} mastered`], ["chart", "Scores"]],
      tiles: [[mastered, "mastered"], [allWords, "words"]] },
  ];
}

function vhRefreshMeta() {
  vhCards().forEach((c) => {
    const card = document.getElementById(c.id);
    if (!card) return;
    let line = card.querySelector(".vh-meta");
    if (!line) {
      line = document.createElement("div");
      line.className = "vh-meta";
      card.querySelector(".vh-card-content")?.appendChild(line);
    }
    line.innerHTML = c.meta.map(([ic, t]) => `<span>${vhIcon(ic)}${vhEsc(t)}</span>`).join("") +
      `<button type="button" class="vh-info" data-vh="${c.id}" aria-label="Details: ${vhEsc(c.title)}">i</button>`;
  });
}

// ---- detail sheet ----
let vhSheetEntry = false, vhSwallowPop = false, vhAfterPop = null;

// Memory strength drawn for the review days: it jumps up at every review and falls more slowly each time.
function vhReviewGraph() {
  const days = [0, ...WS_INTERVALS], n = days.length, x0 = 22, step = 58, top = 12, base = 70;
  const xs = days.map((_, i) => x0 + i * step);
  const lows = [40, 36, 32, 28, 24];
  let path = `M${xs[0]} ${top}`;
  for (let i = 0; i < n - 1; i++) path += ` Q${xs[i] + step * 0.3} ${lows[i] || 24} ${xs[i + 1]} ${lows[i] || 24} L${xs[i + 1]} ${top}`;
  path += ` L${xs[n - 1] + 14} ${top}`;
  const dots = xs.map((x) => `<circle cx="${x}" cy="${top}" r="3.6"/>`).join("");
  const labels = xs.map((x, i) => `<text x="${x}" y="90">${days[i]}</text>`).join("");
  return `<svg viewBox="0 0 340 98" width="100%" role="img" aria-label="Memory strength rises at each review on days ${days.join(", ")}">
    <line x1="10" y1="${base}" x2="334" y2="${base}" stroke="#E5E0DA"/><line x1="10" y1="${top}" x2="334" y2="${top}" stroke="#F0EBE5" stroke-dasharray="3 4"/>
    <path d="${path} L${xs[n - 1] + 14} ${base} L${xs[0]} ${base} Z" fill="#D84A05" opacity=".08"/>
    <path d="${path}" fill="none" stroke="#D84A05" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
    <g fill="#fff" stroke="#D84A05" stroke-width="2">${dots}</g>
    <g font-size="10.5" fill="#78716C" text-anchor="middle">${labels}</g></svg>`;
}

function vhSheetHtml(c) {
  const tiles = `<div class="vhs-tiles vhs-n${c.tiles.length}">${c.tiles.map(([v, l]) => `<div><b>${vhEsc(v)}</b><span>${vhEsc(l)}</span></div>`).join("")}</div>`;
  let extra = "";
  if (c.full) {
    const steps = ["Read", "Unlock", "Cards", "Practice", "Test", "Write"];
    extra = `<div class="vhs-sec"><h4>Each story</h4><div class="vhs-flow">${steps.map((s, i) => `<div><i>${i + 1}</i>${s}</div>`).join("")}</div></div>
      <div class="vhs-sec"><h4>Pass mark</h4><div class="vhs-bar"><i style="width:${WS_PASS * 100}%"></i><u style="left:${WS_PASS * 100}%"></u></div>
        <div class="vhs-barlab"><span>0%</span><span><b>${Math.round(WS_PASS * 100)}%</b> opens the next story</span><span>100%</span></div></div>
      <div class="vhs-sec"><h4>Review schedule, in days</h4>${vhReviewGraph()}<p>Each review makes a word stay longer.</p></div>`;
  }
  return `<div class="vhs-backdrop" data-vhs="close"><div class="vhs-sheet" role="dialog" aria-label="${vhEsc(c.title)}">
    <div class="vhs-head"><div><h2>${vhEsc(c.title)}</h2><small>${vhEsc(c.sub)}</small></div><button type="button" class="vhs-x" data-vhs="close" aria-label="Close">&times;</button></div>
    ${tiles}${extra}<button type="button" class="vhs-open" data-vhs="open" data-card="${c.id}">Open</button></div></div>`;
}

function vhOpenSheet(id) {
  const c = vhCards().find((x) => x.id === id);
  if (!c) return;
  document.querySelector(".vhs-backdrop")?.remove();
  document.body.insertAdjacentHTML("beforeend", vhSheetHtml(c));
  window.history.pushState({ vhSheet: true }, "", window.location.href);
  vhSheetEntry = true;
}

function vhCloseSheet(after) {
  document.querySelector(".vhs-backdrop")?.remove();
  if (vhSheetEntry) { vhSheetEntry = false; vhSwallowPop = true; vhAfterPop = after || null; window.history.back(); }
  else if (after) after();
}

// Called first by the app's popstate handler; true means "handled here, do not change the page"
function vhPopstate() {
  if (vhSwallowPop) { vhSwallowPop = false; const f = vhAfterPop; vhAfterPop = null; if (f) f(); return true; }
  if (vhSheetEntry) { vhSheetEntry = false; document.querySelector(".vhs-backdrop")?.remove(); return true; }
  return false;
}

// Capture phase, so the row underneath does not also open
document.addEventListener("click", (e) => {
  const info = e.target.closest(".vh-info");
  if (info) { e.preventDefault(); e.stopPropagation(); vhOpenSheet(info.dataset.vh); return; }
  const s = e.target.closest("[data-vhs]");
  if (!s) return;
  if (s.dataset.vhs === "close" && (s.classList.contains("vhs-backdrop") ? e.target === s : true)) { e.stopPropagation(); vhCloseSheet(); }
  else if (s.dataset.vhs === "open") {
    e.stopPropagation();
    const id = s.dataset.card;
    vhCloseSheet(() => document.getElementById(id)?.click());
  }
}, true);
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.querySelector(".vhs-backdrop")) vhCloseSheet(); });
