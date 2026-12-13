// ==============================================================================
// PROFILE PAGE: identity, progress, collections, settings and help.
// Everything here lives on this device only; there is no account yet.
// Loaded after app.js and uses its helpers (icon, toBnNum, navigateTo, showToast).
// ==============================================================================
const PROFILE_KEY = "conceptmcq_profile";
const HISTORY_KEY = "conceptmcq_history";
const PREFS_KEY = "conceptmcq_prefs";
const HISTORY_LIMIT = 100;
const TEXT_SIZES = [["sm", "ছোট"], ["md", "মাঝারি"], ["lg", "বড়"]];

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
  } catch (e) {
    showToast("এই ফোনে তথ্য সেভ করা যাচ্ছে না", "warning");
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

function subjectLabel(subjectId) {
  const all = Object.values(TARGET_CONFIGS.admission.subjects).flat();
  const extra = { general_math: "সাধারণ গণিত", ict: "আইসিটি", vocabulary: "Vocabulary", other: "অন্যান্য" };
  return all.find(s => s.id === subjectId)?.name || extra[subjectId] || "অন্যান্য";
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

function profileRow({ action, iconName, label, value = "" }) {
  return `
    <button type="button" class="pf-row" data-action="${action}">
      <span class="pf-row-icon">${icon(iconName, 19)}</span>
      <span class="pf-row-label">${label}</span>
      <span class="pf-row-value">${value}</span>
      ${icon("chevron-right", 16)}
    </button>`;
}

function renderProgress(history) {
  if (!history.length) {
    return `
      <div class="pf-card pf-empty">
        <p>একটি পরীক্ষা শেষ করলেই এখানে আপনার অগ্রগতি দেখা যাবে।</p>
        <button type="button" class="pf-primary" data-action="start-test">পরীক্ষা দিন</button>
      </div>`;
  }

  const sum = summarizeHistory(history);
  const answered = sum.correct + sum.wrong;
  const subjects = Object.entries(sum.subjects)
    .map(([id, [c, w]]) => ({ name: subjectLabel(id), rate: percent(c, c + w), count: c + w }))
    .sort((a, b) => a.rate - b.rate);
  const date = new Intl.DateTimeFormat("bn-BD", { day: "numeric", month: "short" });

  return `
    <div class="pf-stats">
      <div><strong>${toBnNum(sum.tests)}</strong><span>পরীক্ষা</span></div>
      <div><strong>${toBnNum(answered)}</strong><span>উত্তর দিয়েছেন</span></div>
      <div><strong>${toBnNum(percent(sum.correct, answered))}%</strong><span>সঠিক</span></div>
    </div>
    ${subjects.length ? `
    <div class="pf-card">
      <h3>বিষয় অনুযায়ী <small>দুর্বল বিষয় আগে</small></h3>
      ${subjects.map(s => `
        <div class="pf-bar-row">
          <span>${s.name}</span>
          <span class="pf-bar" aria-hidden="true"><i style="width:${s.rate}%"></i></span>
          <span class="pf-bar-value">${toBnNum(s.rate)}%<small>${toBnNum(s.count)}টি</small></span>
        </div>`).join("")}
    </div>` : ""}
    <div class="pf-card">
      <h3>সাম্প্রতিক পরীক্ষা</h3>
      ${history.slice(0, 5).map(h => `
        <div class="pf-history-row">
          <span>${escapeText(h.title)}<small>${date.format(h.at)}</small></span>
          <strong>${toBnNum(h.correct)} / ${toBnNum(h.total)}</strong>
        </div>`).join("")}
    </div>`;
}

function renderProfilePage() {
  const root = document.getElementById("profile-view");
  if (!root) return;

  const profile = getProfile();
  const prefs = getPrefs();
  const stream = TARGET_CONFIGS.admission.streams.find(s => s.id === currentStreamId);
  const initial = profile.name.trim() ? [...profile.name.trim()][0] : "আ";
  const meta = [stream.label, profile.university, profile.batch && `HSC ${profile.batch}`].filter(Boolean);
  const flagged = getVocabFlaggedQuestions().size;

  root.innerHTML = `
    <div class="pf-top">
      <button type="button" class="pf-back" data-action="home" aria-label="হোমে ফিরুন">${icon("arrow-left", 20)}</button>
      <h1>প্রোফাইল</h1>
    </div>

    <div class="pf-grid">
      <div class="pf-col">
        <div class="pf-card pf-identity">
          <span class="pf-avatar" aria-hidden="true">${escapeText(initial)}</span>
          <div class="pf-who">
            <strong>${escapeText(profile.name) || "আপনার নাম দিন"}</strong>
            <span>${meta.map(escapeText).join(" • ")}</span>
          </div>
          <span class="pf-plan">ফ্রি</span>
        </div>

        <details class="pf-card pf-edit">
          <summary>তথ্য পরিবর্তন করুন</summary>
          <form id="pf-form">
            <label>নাম<input name="name" type="text" maxlength="40" autocomplete="name" value="${escapeText(profile.name)}"></label>
            <label>লক্ষ্য বিশ্ববিদ্যালয়<input name="university" type="text" maxlength="60" autocomplete="off" value="${escapeText(profile.university)}"></label>
            <label>HSC ব্যাচ
              <select name="batch">
                <option value="">বেছে নিন</option>
                ${["2025", "2026", "2027", "2028"].map(y => `<option value="${y}" ${profile.batch === y ? "selected" : ""}>${y}</option>`).join("")}
              </select>
            </label>
            <button type="submit" class="pf-primary">সেভ করুন</button>
          </form>
        </details>

        <h2>আমার অগ্রগতি</h2>
        ${renderProgress(readStore(HISTORY_KEY, []))}
      </div>

      <div class="pf-col">
        <h2>আমার সংগ্রহ</h2>
        <div class="pf-list">
          ${profileRow({ action: "mistakes", iconName: "rotate-ccw", label: "ভুল ব্যাংক", value: `${toBnNum(getRevisionBank().length)}টি` })}
          ${profileRow({ action: "bookmarks", iconName: "bookmark", label: "বুকমার্ক", value: `${toBnNum(getBookmarks().length)}টি` })}
          ${profileRow({ action: "vocab", iconName: "book-open", label: "চিহ্নিত Vocabulary", value: `${toBnNum(flagged)}টি` })}
        </div>

        <h2>সাবস্ক্রিপশন</h2>
        <div class="pf-card">
          <h3>ফ্রি প্ল্যান <small>বর্তমান</small></h3>
          <p>এখন অ্যাপের সব সুবিধা বিনামূল্যে। Pro প্ল্যান এখনো চালু হয়নি, তাই কোনো টাকা দিতে হবে না।</p>
        </div>

        <h2>সেটিংস</h2>
        <div class="pf-list">
          <div class="pf-row">
            <span class="pf-row-icon">${icon("type", 19)}</span>
            <span class="pf-row-label">প্রশ্নের লেখার আকার</span>
            <span class="pf-segment" role="group" aria-label="প্রশ্নের লেখার আকার">
              ${TEXT_SIZES.map(([key, label]) => `<button type="button" data-action="text-${key}" aria-pressed="${prefs.text === key}">${label}</button>`).join("")}
            </span>
          </div>
          ${profileRow({ action: "unit", iconName: "graduation-cap", label: "ইউনিট পরিবর্তন", value: stream.title })}
        </div>

        <h2>সাহায্য ও তথ্য</h2>
        <div class="pf-list pf-faq">
          <details><summary>আমার তথ্য কোথায় থাকে?</summary><p>নাম, ফলাফল ও বুকমার্ক শুধু এই ফোন বা কম্পিউটারের ব্রাউজারে থাকে। ব্রাউজারের ডেটা মুছলে বা ফোন বদলালে এগুলো হারিয়ে যাবে। তাই মাঝে মাঝে ব্যাকআপ নিন।</p></details>
          <details><summary>ভুল ব্যাংক কীভাবে কাজ করে?</summary><p>পরীক্ষায় যে প্রশ্ন ভুল করবেন, সেটি জমা থাকে যাতে পরে আবার অনুশীলন করতে পারেন।</p></details>
          <details><summary>নেগেটিভ মার্কিং কত?</summary><p>লাইভ মডেল টেস্টে প্রতিটি ভুল উত্তরের জন্য ০.২৫ নম্বর কাটা যায়।</p></details>
        </div>

        <h2>আমার ডেটা</h2>
        <div class="pf-list">
          ${profileRow({ action: "backup", iconName: "download", label: "ব্যাকআপ ফাইল নামান" })}
          ${profileRow({ action: "erase", iconName: "trash-2", label: "সব ডেটা মুছে ফেলুন" })}
        </div>
      </div>
    </div>`;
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

function eraseAllData() {
  if (!confirm("নাম, ফলাফল, বুকমার্ক ও ভুল ব্যাংক সব মুছে যাবে। এটি আর ফেরানো যাবে না। মুছবেন?")) return;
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
  const button = e.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;

  if (action === "home") navigateTo("/");
  else if (action === "start-test") fromHome(() => startLiveExamBtn.click());
  else if (action === "mistakes") getRevisionBank().length ? fromHome(handleMistakeBankTrigger) : handleMistakeBankTrigger();
  else if (action === "bookmarks") getBookmarks().length ? fromHome(handleBookmarksTrigger) : handleBookmarksTrigger();
  else if (action === "vocab") navigateTo("/vocabulary/units");
  else if (action === "unit") openTargetModal();
  else if (action === "backup") downloadBackup();
  else if (action === "erase") eraseAllData();
  else if (action.startsWith("text-")) {
    setPref("text", action.slice(5));
    renderProfilePage();
    document.querySelector(`#profile-view [data-action="${action}"]`)?.focus({ preventScroll: true });
  }
}

function updateAvatarInitial() {
  const name = getProfile().name.trim();
  const circle = document.querySelector("#header-avatar-btn .avatar-student-circle");
  if (circle) circle.textContent = name ? [...name][0] : "আ";
}

applyPrefs();

document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("profile-view");
  root.addEventListener("click", onProfileClick);
  root.addEventListener("submit", e => {
    e.preventDefault();
    const form = new FormData(e.target);
    writeStore(PROFILE_KEY, {
      name: form.get("name").trim(),
      university: form.get("university").trim(),
      batch: form.get("batch")
    });
    updateAvatarInitial();
    renderProfilePage();
    showToast("প্রোফাইল সেভ হয়েছে", "success");
  });

  document.getElementById("header-avatar-btn")?.addEventListener("click", () => navigateTo("/profile"));
  document.getElementById("dock-profile-btn")?.addEventListener("click", () => navigateTo("/profile"));
  // The unit picker can be opened from here, so refresh once a choice is confirmed
  document.getElementById("confirm-target-btn")?.addEventListener("click", () => {
    if (!root.classList.contains("hidden")) renderProfilePage();
  });
  updateAvatarInitial();
});
