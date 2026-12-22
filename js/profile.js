// ==============================================================================
// PROFILE PAGE: capsule header, grouped rows and bottom sheets.
// Everything here lives on this device only; there is no account yet.
// Loaded after app.js and uses its helpers (icon, navigateTo, showToast).
// ==============================================================================
const PROFILE_KEY = "conceptmcq_profile";
const PHOTO_KEY = "conceptmcq_photo";
const SHAPE_KEY = "conceptmcq_avatar_shape";
const HISTORY_KEY = "conceptmcq_history";
const PREFS_KEY = "conceptmcq_prefs";
const HISTORY_LIMIT = 100;
const PHOTO_SIZE = 256;
const TEXT_SIZES = [["sm", "Small"], ["md", "Medium"], ["lg", "Large"]];
const UNIT_NAMES = { a_unit: "A Unit", b_unit: "B Unit", c_unit: "C Unit", med_core: "Medical", bp_unit: "Unit Change" };
const SUBJECT_NAMES = {
  physics: "Physics", chemistry: "Chemistry", higher_math: "Higher Math", biology: "Biology",
  bangla: "Bangla", english: "English", general_knowledge: "General Knowledge",
  accounting: "Accounting", management: "Management", finance: "Finance",
  general_math: "General Math", ict: "ICT", vocabulary: "Vocabulary", other: "Other"
};
const AVATAR_SHAPES = [
  '<circle cx="26" cy="27" r="13" fill="#1c1c1e"/><path d="M22 44h28a14 14 0 0 1-28 0z" fill="#9a9aa0"/>',
  '<path d="M14 38a18 18 0 0 1 36 0z" fill="#1c1c1e"/><rect x="14" y="42" width="36" height="7" rx="3.5" fill="#9a9aa0"/>',
  '<rect x="15" y="15" width="22" height="22" rx="6" fill="#1c1c1e"/><circle cx="40" cy="40" r="11" fill="#9a9aa0"/>',
  '<path d="M32 12l18 32H14z" fill="#1c1c1e"/><circle cx="32" cy="44" r="8" fill="#9a9aa0"/>'
];

function readStore(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch (e) {
    return fallback;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    showToast("Could not save on this device", "warning");
    return false;
  }
}

function escapeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
}

function getProfile() {
  return { name: "", university: "", batch: "", ...readStore(PROFILE_KEY, {}) };
}

function getPrefs() {
  return { text: "md", ...readStore(PREFS_KEY, {}) };
}

function applyPrefs() {
  document.body.dataset.text = getPrefs().text;
}

function setPref(key, value) {
  writeStore(PREFS_KEY, { ...getPrefs(), [key]: value });
  applyPrefs();
}

// Called by submitExam() once per finished test
function recordExamHistory(questions, answers, title) {
  const entry = { at: Date.now(), title, total: questions.length, correct: 0, wrong: 0, subjects: {} };
  questions.forEach((q, i) => {
    const picked = answers[i]?.selectedIndex;
    if (picked === undefined) return;
    const right = picked === q.correctIndex;
    entry[right ? "correct" : "wrong"]++;
    const bucket = entry.subjects[q.subjectId || "other"] ||= [0, 0];
    bucket[right ? 0 : 1]++;
  });
  writeStore(HISTORY_KEY, [entry, ...readStore(HISTORY_KEY, [])].slice(0, HISTORY_LIMIT));
}

function summarizeHistory(history) {
  const sum = { tests: history.length, correct: 0, wrong: 0, subjects: {} };
  history.forEach(h => {
    sum.correct += h.correct;
    sum.wrong += h.wrong;
    Object.entries(h.subjects || {}).forEach(([id, [c, w]]) => {
      const bucket = sum.subjects[id] ||= [0, 0];
      bucket[0] += c;
      bucket[1] += w;
    });
  });
  return sum;
}

function percent(part, whole) {
  return whole ? Math.round((part / whole) * 100) : 0;
}

// Picked once at random, then stays the same
function avatarMarkup() {
  const photo = readStore(PHOTO_KEY, "");
  if (photo.startsWith("data:image/")) return `<img src="${escapeText(photo)}" alt="" width="68" height="68">`;
  let shape = readStore(SHAPE_KEY, null);
  if (!AVATAR_SHAPES[shape]) {
    shape = Math.floor(Math.random() * AVATAR_SHAPES.length);
    writeStore(SHAPE_KEY, shape);
  }
  return `<svg viewBox="0 0 64 64" width="68" height="68" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#ececef"/>${AVATAR_SHAPES[shape]}</svg>`;
}

function profileRow(action, iconName, label, value = "") {
  return `
    <button type="button" class="pf-row" data-action="${action}">
      <span class="pf-row-icon">${icon(iconName, 17)}</span>
      <span class="pf-row-label">${label}</span>
      <span class="pf-row-value">${value}</span>
      ${icon("chevron-right", 15)}
    </button>`;
}

// Shown beside the profile card on wide screens only
function overviewStats(sum) {
  const answered = sum.correct + sum.wrong;
  return `
    <section class="pf-overview">
      <h2>Overview</h2>
      <div class="pf-stats">
        <div><strong>${sum.tests}</strong><span>Tests</span></div>
        <div><strong>${answered}</strong><span>Answered</span></div>
        <div><strong>${percent(sum.correct, answered)}%</strong><span>Correct</span></div>
      </div>
    </section>`;
}

// "Admission · A Unit + B Unit" or "Job · BCS", for the profile
function goalSummary() {
  if (access.getTrack() === "job") {
    const job = { bcs: "BCS", bank: "Bank", primary: "Primary", other: "Other jobs" }[access.getJobTarget()];
    return job ? `Job · ${job}` : "Job";
  }
  const second = UNIT_NAMES[access.getSecondUnit()];
  return `Admission · ${UNIT_NAMES[currentStreamId] || ""}${second ? ` + ${second}` : ""}`;
}

function universityNames() {
  const names = getUniversities().map(id => UNIVERSITIES.find(([u]) => u === id)?.[1]).filter(Boolean);
  return names.length ? escapeText(names.length > 2 ? `${names.slice(0, 2).join(", ")} +${names.length - 2}` : names.join(", ")) : "Not set";
}

function profileGroup(title, rows) {
  return `<section class="pf-group pf-group-${title.toLowerCase()}"><h2>${title}</h2><div class="pf-list">${rows.join("")}</div></section>`;
}

function renderProfilePage() {
  const root = document.getElementById("profile-view");
  if (!root) return;

  const profile = getProfile();
  const sum = summarizeHistory(readStore(HISTORY_KEY, []));
  const unit = access.getTrack() === "job" ? (goalSummary().replace("Job · ", "") || "Job") : UNIT_NAMES[currentStreamId] || "";
  const textLabel = TEXT_SIZES.find(([key]) => key === getPrefs().text)?.[1] || "Medium";
  const chips = [unit, profile.batch && `HSC ${profile.batch}`, profile.university].filter(Boolean);

  root.innerHTML = `
    <div class="pf-top">
      <button type="button" class="pf-nav" data-action="home" aria-label="Back to home">${icon("arrow-left", 20)}</button>
      <h1>Profile</h1>
      <button type="button" class="pf-nav" data-action="edit">Edit</button>
    </div>

    <div class="pf-layout">
    <div class="pf-capsule">
      <button type="button" class="pf-avatar" data-action="photo" aria-label="Change photo">
        ${avatarMarkup()}
        <span class="pf-camera">${icon("camera", 13)}</span>
      </button>
      <input id="pf-photo-input" type="file" accept="image/*" hidden>
      <div class="pf-who">
        <strong>${escapeText(profile.name) || "Your name"}</strong>
        <div class="pf-chips">
          <span class="pf-chip pf-chip-plan">${cloud.state.premium ? "Premium" : "Free plan"}</span>
          ${chips.map(c => `<span class="pf-chip">${escapeText(c)}</span>`).join("")}
        </div>
      </div>
      <button type="button" class="pf-primary pf-card-edit" data-action="edit">Edit profile</button>
    </div>

    <div class="pf-grid">
      ${overviewStats(sum)}
      ${profileGroup("Study", [
        profileRow("progress", "chart-column", "Progress", `${percent(sum.correct, sum.correct + sum.wrong)}%`),
        profileRow("mistakes", "rotate-ccw", "Mistake bank", getRevisionBank().length),
        profileRow("bookmarks", "bookmark", "Bookmarks", getBookmarks().length),
        profileRow("vocab", "book-open", "Vocabulary", getVocabFlaggedQuestions().size)
      ])}
      ${profileGroup("Settings", [
        profileRow("goal", "graduation-cap", "Goal and unit", goalSummary()),
        ...(access.getTrack() === "job" ? [] : [profileRow("unis", "building-2", "Universities", universityNames())]),
        profileRow("text", "type", "Text size", textLabel),
        profileRow("plan", "crown", "Subscription", cloud.state.premium ? "Premium" : "Free")
      ])}
      ${FEATURES.accounts ? profileGroup("Account", [
        profileRow("account", cloud.state.user ? "shield-check" : "log-in", cloud.state.user ? "Signed in" : "Sign in with Google", escapeText(cloud.state.user?.email || "")),
        ...(cloud.state.admin ? [profileRow("admin", "clipboard-check", "Payment requests")] : [])
      ]) : ""}
      ${profileGroup("Support", [
        ...(typeof installAvailable === "function" && installAvailable() ? [profileRow("install", "smartphone", "Install app")] : []),
        profileRow("help", "circle-help", "Help"),
        profileRow("backup", "download", "Backup"),
        profileRow("erase", "trash-2", "Erase data")
      ])}
      <p class="pf-version">ConceptMCQ v${APP_VERSION}</p>
    </div>
    </div>`;
}

// ---------- Bottom sheets ----------
function getSheet() {
  let sheet = document.getElementById("pf-sheet");
  if (sheet) return sheet;
  sheet = document.createElement("dialog");
  sheet.id = "pf-sheet";
  sheet.className = "pf-sheet";
  sheet.addEventListener("click", e => {
    if (e.target === sheet) return sheet.close(); // tap outside
    onSheetClick(e);
  });
  sheet.addEventListener("submit", saveProfile);
  document.body.appendChild(sheet);
  return sheet;
}

function openSheet(title, body) {
  const sheet = getSheet();
  sheet.innerHTML = `
    <div class="pf-sheet-body" tabindex="-1" autofocus>
      <div class="pf-sheet-head">
        <h2 id="pf-sheet-title">${title}</h2>
        <button type="button" class="pf-nav" data-sheet="close">Done</button>
      </div>
      ${body}
    </div>`;
  sheet.setAttribute("aria-labelledby", "pf-sheet-title");
  sheet.querySelectorAll("select").forEach(enhanceSelect);
  if (!sheet.open) sheet.showModal();
}

function editSheet() {
  const profile = getProfile();
  return `
    <form class="pf-form">
      <label>Name<input name="name" type="text" maxlength="40" autocomplete="name" value="${escapeText(profile.name)}"></label>
      <label>Target university<input name="university" type="text" maxlength="30" autocomplete="off" value="${escapeText(profile.university)}"></label>
      <label>HSC batch
        <select name="batch">
          <option value="">Select</option>
          ${["2025", "2026", "2027", "2028"].map(y => `<option value="${y}" ${profile.batch === y ? "selected" : ""}>${y}</option>`).join("")}
        </select>
      </label>
      <button type="submit" class="pf-primary">Save</button>
      ${readStore(PHOTO_KEY, "") ? `<button type="button" class="pf-plain" data-sheet="remove-photo">Remove photo</button>` : ""}
    </form>`;
}

function progressSheet() {
  const history = readStore(HISTORY_KEY, []);
  if (!history.length) {
    return `
      <p class="pf-note">Finish one test and your progress will appear here.</p>
      <button type="button" class="pf-primary" data-sheet="start-test">Take a test</button>`;
  }

  const sum = summarizeHistory(history);
  const answered = sum.correct + sum.wrong;
  const subjects = Object.entries(sum.subjects)
    .map(([id, [c, w]]) => ({ name: SUBJECT_NAMES[id] || "Other", rate: percent(c, c + w) }))
    .sort((a, b) => a.rate - b.rate);
  const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });

  return `
    <div class="pf-stats">
      <div><strong>${sum.tests}</strong><span>Tests</span></div>
      <div><strong>${answered}</strong><span>Answered</span></div>
      <div><strong>${percent(sum.correct, answered)}%</strong><span>Correct</span></div>
    </div>
    ${subjects.length ? `
    <h3>By subject, weakest first</h3>
    <div class="pf-box">
      ${subjects.map(s => `
        <div class="pf-bar-row">
          <span>${s.name}</span>
          <span class="pf-bar" aria-hidden="true"><i style="width:${s.rate}%"></i></span>
          <span class="pf-bar-value">${s.rate}%</span>
        </div>`).join("")}
    </div>` : ""}
    <h3>Recent tests</h3>
    <div class="pf-box">
      ${history.slice(0, 5).map(h => `
        <div class="pf-history-row">
          <span>${escapeText(h.title)}<small>${date.format(h.at)}</small></span>
          <strong>${h.correct} / ${h.total}</strong>
        </div>`).join("")}
    </div>`;
}

function textSheet() {
  const current = getPrefs().text;
  return `
    <p class="pf-note">Size of question and answer text in exams.</p>
    <div class="pf-segment" role="group" aria-label="Text size">
      ${TEXT_SIZES.map(([key, label]) => `<button type="button" data-sheet="text-${key}" aria-pressed="${current === key}">${label}</button>`).join("")}
    </div>`;
}

function planSheet() {
  return `
    <div class="pf-box">
      <strong>Free plan</strong>
      <p>Everything in the app is free right now. A Pro plan is not available yet, so there is nothing to pay.</p>
    </div>`;
}

function accountSheet() {
  return `
    <div class="pf-box">
      <strong>${escapeText(cloud.state.profile?.full_name || "Your account")}</strong>
      <p>${escapeText(cloud.state.user?.email || "")}</p>
      <p>${cloud.state.premium ? `Premium until ${escapeText(new Date(cloud.state.premiumUntil).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }))}` : "Free plan"}</p>
    </div>
    <button type="button" class="pf-plain" data-sheet="sign-out">Sign out</button>`;
}

function helpSheet() {
  return `
    <div class="pf-box">
      <strong>Where is my data kept?</strong>
      <p>Your name, photo, results and bookmarks stay only in this browser. Clearing browser data or changing phones removes them, so take a backup now and then.</p>
    </div>
    <div class="pf-box">
      <strong>How does the mistake bank work?</strong>
      <p>Questions you answer wrong in a test are saved there so you can practise them again.</p>
    </div>
    <div class="pf-box">
      <strong>Is there negative marking?</strong>
      <p>In the live model test, each wrong answer costs 0.25 marks.</p>
    </div>`;
}

function closeSheet() {
  const sheet = document.getElementById("pf-sheet");
  if (sheet?.open) sheet.close();
}

function onSheetClick(e) {
  const action = e.target.closest("[data-sheet]")?.dataset.sheet;
  if (!action) return;

  if (action === "close") closeSheet();
  else if (action === "start-test") { closeSheet(); fromHome(() => startLiveExamBtn.click()); }
  else if (action === "sign-out") {
    closeSheet();
    cloud.signOut().then(() => { renderProfilePage(); showToast("Signed out", "success"); });
  } else if (action === "remove-photo") {
    localStorage.removeItem(PHOTO_KEY);
    closeSheet();
    renderProfilePage();
  } else if (action.startsWith("text-")) {
    setPref("text", action.slice(5));
    renderProfilePage();
    openSheet("Text size", textSheet());
    document.querySelector(`#pf-sheet [data-sheet="${action}"]`)?.focus();
  }
}

function saveProfile(e) {
  e.preventDefault();
  const form = new FormData(e.target);
  const saved = writeStore(PROFILE_KEY, {
    name: form.get("name").trim(),
    university: form.get("university").trim(),
    batch: form.get("batch")
  });
  closeSheet();
  renderProfilePage();
  if (saved) showToast("Profile saved", "success");
}

// Crop to a centred square and shrink, so it fits in browser storage
function savePhoto(file) {
  const url = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    const side = Math.min(image.naturalWidth, image.naturalHeight);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = PHOTO_SIZE;
    canvas.getContext("2d").drawImage(image,
      (image.naturalWidth - side) / 2, (image.naturalHeight - side) / 2, side, side,
      0, 0, PHOTO_SIZE, PHOTO_SIZE);
    URL.revokeObjectURL(url);
    if (writeStore(PHOTO_KEY, canvas.toDataURL("image/jpeg", 0.85))) renderProfilePage();
  };
  image.onerror = () => {
    URL.revokeObjectURL(url);
    showToast("That file is not a photo", "warning");
  };
  image.src = url;
}

function downloadBackup() {
  const data = {};
  Object.keys(localStorage)
    .filter(k => k.startsWith("conceptmcq_"))
    .forEach(k => { data[k] = localStorage.getItem(k); });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  link.download = "conceptmcq-backup.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

async function eraseAllData() {
  const yes = await appDialog({
    title: "Erase all data?",
    message: "This removes your name, photo, results, bookmarks and mistake bank. It cannot be undone.",
    confirmText: "Erase", cancelText: "Cancel", destructive: true, iconName: "trash-2"
  });
  if (!yes) return;
  Object.keys(localStorage)
    .filter(k => k.startsWith("conceptmcq_"))
    .forEach(k => localStorage.removeItem(k));
  location.reload();
}

// Leave the profile page, then run the home-screen action
function fromHome(run) {
  navigateTo("/");
  run();
}

function onProfileClick(e) {
  const action = e.target.closest("[data-action]")?.dataset.action;
  if (!action) return;

  if (action === "home") navigateTo("/");
  else if (action === "edit") openSheet("Edit profile", editSheet());
  else if (action === "photo") document.getElementById("pf-photo-input").click();
  else if (action === "progress") openSheet("Progress", progressSheet());
  else if (action === "text") openSheet("Text size", textSheet());
  else if (action === "plan") FEATURES.accounts ? navigateTo("/packages") : openSheet("Subscription", planSheet());
  else if (action === "unis") openTargetModal(2);
  else if (action === "account") cloud.state.user ? openSheet("Account", accountSheet()) : cloud.signIn("/profile");
  else if (action === "admin") navigateTo("/admin");
  else if (action === "install") installApp();
  else if (action === "help") openSheet("Help", helpSheet());
  else if (action === "mistakes") getRevisionBank().length ? fromHome(handleMistakeBankTrigger) : handleMistakeBankTrigger();
  else if (action === "bookmarks") getBookmarks().length ? fromHome(handleBookmarksTrigger) : handleBookmarksTrigger();
  else if (action === "vocab") navigateTo("/vocabulary/units");
  else if (action === "unit") openTargetModal();
  else if (action === "goal") openTargetModal(0);
  else if (action === "backup") downloadBackup();
  else if (action === "erase") eraseAllData();
}

applyPrefs();
window.addEventListener("popstate", closeSheet);
// Draw the page again when login or Premium changes
cloud.on(() => {
  if (!document.getElementById("profile-view").classList.contains("hidden")) renderProfilePage();
});

document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("profile-view");
  root.addEventListener("click", onProfileClick);
  root.addEventListener("change", e => {
    if (e.target.id === "pf-photo-input" && e.target.files[0]) savePhoto(e.target.files[0]);
  });

  document.getElementById("header-avatar-btn")?.addEventListener("click", () => navigateTo("/profile"));
  document.getElementById("dock-profile-btn")?.addEventListener("click", () => navigateTo("/profile"));
  // The unit picker can be opened from here, so refresh once a choice is confirmed
  document.getElementById("confirm-target-btn")?.addEventListener("click", () => {
    if (!root.classList.contains("hidden")) renderProfilePage();
  });
});
