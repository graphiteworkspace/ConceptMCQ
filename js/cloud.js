// Everything that talks to Supabase: Google login, the question bank, packages and payments.
// Nothing here runs unless FEATURES (js/config.js) is switched on. The Supabase library
// is downloaded only when it is first needed, so the first load stays light.
const SUPABASE_SDK = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js";
const ADMISSION_EXAMS = ["university_admission", "medical_admission", "engineering_admission"];
// Job mode also practises admission questions of the same subject. false = job mode shows job-exam questions only.
const JOB_SHARES_ADMISSION = true;
const MODE_EXAMS = { admission: ADMISSION_EXAMS, job: JOB_SHARES_ADMISSION ? ["job", ...ADMISSION_EXAMS] : ["job"] };
// English is one subject on the source site; its part comes from the topic tag, or from the wording when there is none
function englishPart(topic, question) {
  const t = String(topic || "");
  if (t) {
    if (/\(\d{4}\s*[-–]\s*\d{0,4}\)|literature|literary|poet|poem|novel|drama|period|\bage\b|figure of speech|shakespeare/i.test(t)) return "literature";
    return /idiom|synonym|antonym|spelling|substitution|analog|vocabulary|meaning|phrasal|group verb/i.test(t) ? "vocabulary" : "grammar";
  }
  const q = String(question || "");
  if (/who (wrote|is the (author|poet|writer))|written by|author of|\b(poem|poet|novel|novelist|drama|playwright|tragedy|sonnet)\b|shakespeare|metaphor|simile|personification|is an example of/i.test(q)) return "literature";
  if (/synonym|antonym|idiom|\bmeaning\b|\bmeans\b|mis-?spel|correct(ly)? spel|spelling|one[- ]word|analogy|phrase that|expresses/i.test(q)) return "vocabulary";
  return /preposition|fill in|\bgap\b|correct (sentence|form)|\b(voice|narration|tense|article|verb|noun|adjective|adverb|clause|plural|gender|participle|gerund)\b|_{2,}/i.test(q) ? "grammar" : "";  // a blank to fill is grammar
}

// The app's subject -> the subjects of the question bank
const BANK_SUBJECTS = {
  physics: ["physics"], chemistry: ["chemistry"], higher_math: ["math"], biology: ["biology"],
  bangla_1: ["bangla"], bangla_2: ["bangla"], english_1: ["english"], english_2: ["english"],
  bd_world: ["gk_bangladesh"], intl_affairs: ["gk_international"],
  general_knowledge: ["gk_bangladesh", "gk_international"], ict: ["ict"],
  math: ["math"], general_science: ["general_science"], iq: ["iq"], ethics: ["ethics"],  // job subjects
  psychology: ["psychology"], economics: ["economics"], geography: ["geography"], statistics: ["statistics"]
};
const BANK_LABELS = {
  physics: "পদার্থ", chemistry: "রসায়ন", math: "গণিত", biology: "জীববিজ্ঞান", bangla: "বাংলা", english: "English",
  gk_bangladesh: "বাংলাদেশ", gk_international: "আন্তর্জাতিক", ict: "আইসিটি", iq: "আইকিউ", psychology: "মনোবিজ্ঞান", general_science: "সাধারণ বিজ্ঞান", ethics: "নৈতিকতা",
  economics: "অর্থনীতি", geography: "ভূগোল", statistics: "পরিসংখ্যান"
};
const UNIVERSITIES = [
  ["du", "ঢাকা বিশ্ববিদ্যালয়"], ["ru", "রাজশাহী"], ["cu", "চট্টগ্রাম"], ["ju", "জাহাঙ্গীরনগর"],
  ["gst", "গুচ্ছ (GST)"], ["buet", "বুয়েট"], ["medical", "মেডিকেল"], ["other", "অন্যান্য"]
];
const UNIVERSITIES_KEY = "conceptmcq_universities";
const ONBOARDED_KEY = "conceptmcq_onboarded";
const RETURN_KEY = "conceptmcq_return";

function getUniversities() {
  try {
    const list = JSON.parse(localStorage.getItem(UNIVERSITIES_KEY) || "[]");
    return Array.isArray(list) ? list.filter(id => UNIVERSITIES.some(([u]) => u === id)) : [];
  } catch (e) {
    return [];
  }
}

// ---------- Safe HTML for questions that come from the database ----------
const SAFE_TAGS = new Set(["B", "I", "U", "EM", "STRONG", "SUB", "SUP", "BR", "P", "SPAN", "DIV", "UL", "OL", "LI", "IMG", "TABLE", "TR", "TD", "TH", "TBODY", "THEAD"]);
const MATHML_TAGS = new Set(["math", "mi", "mn", "mo", "mtext", "mrow", "mfrac", "msub", "msup", "msubsup", "msqrt", "mroot", "munder", "mover", "munderover", "mtable", "mtr", "mtd", "mspace", "mfenced", "mstyle", "menclose"]);

function safeHtml(html) {
  if (!html) return "";
  // letters like 𝜃 and the sign ⸫ make the maths renderer give up on the whole page
  const plain = String(html).replace(/[\u{1D400}-\u{1D7FF}]/gu, c => c.normalize("NFKC")).replace(/⸫/g, "∴");
  const doc = new DOMParser().parseFromString(`<body>${plain}`, "text/html");
  const imageBase = `${SUPABASE_CONFIG.url}/storage/v1/object/public/`;
  const clean = (node) => {
    [...node.childNodes].forEach(child => {
      if (child.nodeType === 3) return;
      if (child.nodeType !== 1) return child.remove();
      const tag = child.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "IFRAME" || tag === "OBJECT") return child.remove();
      const math = MATHML_TAGS.has(tag.toLowerCase());
      if (!math && !SAFE_TAGS.has(tag)) {
        child.replaceWith(document.createTextNode(child.textContent));
        return;
      }
      [...child.attributes].forEach(attr => {
        const keep = (tag === "IMG" && (attr.name === "alt" || (attr.name === "src" && attr.value.startsWith(imageBase)))) ||
          (tag.toLowerCase() === "math" && attr.name === "display");
        if (!keep) child.removeAttribute(attr.name);
      });
      if (tag === "IMG") {
        if (!child.getAttribute("src")) return child.remove();
        child.setAttribute("loading", "lazy");
        child.className = "bank-figure";
      }
      clean(child);
    });
  };
  clean(doc.body);
  return doc.body.innerHTML;
}

const cloud = (() => {
  const state = { user: null, profile: null, premium: false, premiumUntil: null, admin: false, ready: false };
  const listeners = new Set();
  let clientPromise = null;
  let refreshing = null;

  const enabled = () => !!(FEATURES.accounts || FEATURES.questionBank);
  const emit = () => listeners.forEach(fn => { try { fn(state); } catch (e) { console.warn(e); } });

  function loadSdk() {
    if (window.supabase?.createClient) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = SUPABASE_SDK;
      script.onload = resolve;
      script.onerror = () => reject(new Error("sdk"));
      document.head.appendChild(script);
    });
  }

  function client() {
    if (!enabled()) return Promise.resolve(null);
    if (!clientPromise) {
      clientPromise = loadSdk().then(() => {
        const c = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey, {
          auth: { flowType: "pkce", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
        });
        c.auth.onAuthStateChange((event, session) => {
          const changed = (session?.user?.id || null) !== (state.user?.id || null);
          state.user = session?.user || null;
          // Calling Supabase inside this callback can deadlock, so step out of it first
          if (changed || event === "INITIAL_SESSION") setTimeout(refresh, 0);
        });
        return c;
      }).catch(err => {
        clientPromise = null; // offline: try again next time
        console.warn("Supabase not reachable:", err.message);
        return null;
      });
    }
    return clientPromise;
  }

  const hasStoredSession = () => Object.keys(localStorage).some(k => /^sb-.*-auth-token$/.test(k));
  const comingBackFromGoogle = () => /[?&]code=|access_token=/.test(location.search + location.hash);

  // Called once when the app starts
  function start() {
    if (!FEATURES.accounts) return;
    if (hasStoredSession() || comingBackFromGoogle()) client();
  }

  async function refresh() {
    if (refreshing) return refreshing;
    refreshing = (async () => {
      const c = await client();
      if (!c) return;
      if (!state.user) {
        Object.assign(state, { profile: null, premium: false, premiumUntil: null, admin: false, ready: true });
        return;
      }
      const [profile, premium, admin, sub] = await Promise.all([
        c.from("profiles").select("*").eq("id", state.user.id).maybeSingle(),
        c.rpc("is_premium"),
        c.rpc("is_admin"),
        c.from("subscriptions").select("ends_at").eq("status", "active").gt("ends_at", new Date().toISOString())
          .order("ends_at", { ascending: false }).limit(1)
      ]);
      const wasPremium = state.premium;
      state.profile = profile.data || null;
      state.premium = !!premium.data;
      state.admin = !!admin.data;
      state.premiumUntil = sub.data?.[0]?.ends_at || null;
      state.ready = true;
      if (wasPremium !== state.premium) bank.reset();
      await syncProfile(c);
    })().finally(() => { refreshing = null; emit(); });
    return refreshing;
  }

  // First login: copy the unit and universities picked on this phone to the account.
  // Later logins on a new phone: bring the account's choices here.
  async function syncProfile(c) {
    const p = state.profile;
    if (!p) return;
    const localUnit = localStorage.getItem("conceptmcq_stream") || "";
    const localUnis = getUniversities();
    if (p.unit) {
      if (localStorage.getItem(ONBOARDED_KEY) !== "1" || p.unit !== localUnit) {
        if (typeof applyUnit === "function") applyUnit(p.unit);
      }
      if (p.universities?.length) localStorage.setItem(UNIVERSITIES_KEY, JSON.stringify(p.universities));
      localStorage.setItem(ONBOARDED_KEY, "1");
    } else if (localStorage.getItem(ONBOARDED_KEY) === "1") {
      const patch = { unit: localUnit, universities: localUnis };
      const name = (typeof getProfile === "function" && getProfile().name) || "";
      if (name && !p.full_name) patch.full_name = name;
      const { data } = await c.from("profiles").update(patch).eq("id", state.user.id).select().maybeSingle();
      if (data) state.profile = data;
    }
    const back = localStorage.getItem(RETURN_KEY);
    if (back) {
      localStorage.removeItem(RETURN_KEY);
      if (typeof navigateTo === "function") navigateTo(back);
    }
  }

  const inAppBrowser = () => /FBAN|FBAV|FB_IAB|Messenger|Instagram|Line\/|; wv\)/i.test(navigator.userAgent);

  async function signIn(returnTo = "") {
    if (inAppBrowser()) {
      await appDialog({
        title: "Chrome এ খুলুন",
        message: "Facebook বা Messenger এর ভেতরের browser এ Google login হয় না। উপরের ⋮ মেনু থেকে \"Open in Chrome\" চাপুন, অথবা লিংক কপি করে Chrome এ খুলুন।",
        confirmText: "লিংক কপি করুন", cancelText: "বন্ধ", iconName: "info"
      }).then(yes => {
        if (yes) navigator.clipboard?.writeText(location.origin + location.pathname).then(() => showToast("লিংক কপি হয়েছে", "success"));
      });
      return;
    }
    const c = await client();
    if (!c) return showToast("এখন ইন্টারনেট পাওয়া যাচ্ছে না", "warning");
    if (returnTo) localStorage.setItem(RETURN_KEY, returnTo);
    const { error } = await c.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: location.origin + BASE_PATH + "/" }
    });
    if (error) showToast("Login শুরু করা যায়নি, আবার চেষ্টা করুন", "warning");
  }

  async function signOut() {
    const c = await client();
    if (c) await c.auth.signOut();
    state.user = null;
    await refresh();
  }

  async function saveProfile(fields) {
    const c = await client();
    if (!c || !state.user) return { error: "login" };
    const { data, error } = await c.from("profiles").update(fields).eq("id", state.user.id).select().maybeSingle();
    if (data) { state.profile = data; emit(); }
    return { data, error };
  }

  // Anonymous count of what students pick: no name, no account, once per phone
  function trackOnboarding(unit, universities) {
    if (!FEATURES.accounts || localStorage.getItem("conceptmcq_counted") === unit + universities.join()) return;
    fetch(`${SUPABASE_CONFIG.url}/rest/v1/onboarding_events`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_CONFIG.anonKey, Authorization: `Bearer ${SUPABASE_CONFIG.anonKey}`,
        "Content-Type": "application/json", Prefer: "return=minimal"
      },
      body: JSON.stringify({ unit, universities }),
      keepalive: true
    }).then(r => { if (r.ok) localStorage.setItem("conceptmcq_counted", unit + universities.join()); }).catch(() => {});
  }

  // ---------- Question bank ----------
  const bank = (() => {
    let counts = null;       // { admission | job: { subject: { total, free } } }
    let rows = { admission: new Map(), job: new Map() };  // id -> row, kept apart for each mode
    const sampled = new Set();
    let converted = null;
    const mode = () => access.getTrack();

    const dbSubjectsFor = (ids) => [...new Set(ids.flatMap(id => BANK_SUBJECTS[id] || []))];
    const key = () => `${mode()}:${state.premium ? "p" : "f"}`;

    async function loadCounts() {
      if (!FEATURES.questionBank || counts) return counts;
      const c = await client();
      if (!c) return null;
      const loaded = {};
      for (const [name, types] of Object.entries(MODE_EXAMS)) {
        const { data, error } = await c.rpc("qbank_mode_counts", { p_exam_types: types });
        if (error || !data) return null;
        loaded[name] = Object.fromEntries(data.map(r => [r.subject, { total: Number(r.total), free: Number(r.free) }]));
      }
      counts = loaded;
      return counts;
    }

    // How many questions exist for these app subjects, and how many of them are locked
    function totals(ids) {
      if (!counts) return { total: 0, free: 0, locked: 0 };
      const subjects = dbSubjectsFor(ids), mine = counts[mode()];
      const total = subjects.reduce((n, s) => n + (mine[s]?.total || 0), 0);
      const free = subjects.reduce((n, s) => n + (mine[s]?.free || 0), 0);
      return { total, free, locked: state.premium ? 0 : total - free };
    }

    async function sample(ids, per = 40) {
      if (!FEATURES.questionBank) return;
      const current = mode();
      const subjects = dbSubjectsFor(ids).filter(s => counts?.[current]?.[s]);
      const todo = subjects.filter(s => !sampled.has(`${key()}:${s}:${per}`));
      if (!todo.length) return;
      const c = await client();
      if (!c) return;
      const { data, error } = await c.rpc("qbank_sample", { p_subjects: todo, p_exam_types: MODE_EXAMS[current], p_per_subject: per });
      if (error) return console.warn("Question bank:", error.message);
      todo.forEach(s => sampled.add(`${key()}:${s}:${per}`));
      (data || []).forEach(r => rows[current].set(r.id, r));
      converted = null;
    }

    // "Which exams it appeared in", shown with every explanation
    const sourceLine = (text) => text ? `<p class="q-source">এসেছে: ${String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</p>` : "";

    const toQuestion = (r, subjectId) => ({
      id: "qb_" + r.id, bank: true, subjectId,
      category: `${BANK_LABELS[r.subject] || r.subject} • প্রশ্নব্যাংক`,
      passage: safeHtml(r.passage),
      question: safeHtml(r.question), options: (r.options || []).map(safeHtml), correctIndex: r.correct_index,
      explanation: safeHtml(r.explanation) + sourceLine(r.appeared_in),
      solution: safeHtml(r.explanation), source: sourceLine(r.appeared_in)
    });

    // Topics of these app subjects in the current mode: [{ topic_key, name, path, total }]
    async function topics(ids) {
      const c = FEATURES.questionBank && await client();
      if (!c) return [];
      const { data, error } = await c.rpc("qbank_topic_list", { p_subjects: dbSubjectsFor(ids), p_exam_types: MODE_EXAMS[mode()] });
      if (error) console.warn("Question bank:", error.message);
      return (data || []).map(r => ({ ...r, total: Number(r.total) }));
    }

    async function topicSample(ids, keys, limit = 30) {
      const c = await client();
      if (!c) return [];
      const { data, error } = await c.rpc("qbank_topic_sample", { p_subjects: dbSubjectsFor(ids), p_exam_types: MODE_EXAMS[mode()], p_topics: keys, p_limit: limit });
      if (error) console.warn("Question bank:", error.message);
      return (data || []).map(r => toQuestion(r, ids[0]));
    }

    // Parts of a subject: every question's id with its topic keys, oldest first, so a part keeps its questions
    async function index(ids) {
      const c = FEATURES.questionBank && await client();
      if (!c) return [];
      const all = [];
      for (let from = 0; ; from += 1000) {
        const { data, error } = await c.from("qbank_questions").select("id, qbank_question_topics(topic_key)")
          .in("subject", dbSubjectsFor(ids)).order("created_at").order("id").range(from, from + 999);
        if (error) { console.warn("Question bank:", error.message); return []; }
        all.push(...data.map(r => ({ id: r.id, topics: r.qbank_question_topics.map(t => t.topic_key) })));
        if (data.length < 1000) return all;
      }
    }

    // Subject, topics and past exams of every question, for choosing what a test is made of
    async function outline() {
      const c = FEATURES.questionBank && await client();
      if (!c) throw new Error("offline");
      const all = [];
      for (let from = 0; ; from += 1000) {
        const { data, error } = await c.from("qbank_questions")
          .select("id, subject, exam_type, qbank_question_topics(topic_key), qbank_question_exams(exam_key)")
          .order("created_at").order("id").range(from, from + 999);
        if (error) throw new Error(error.message);
        all.push(...data.map(r => ({ id: r.id, subject: r.subject, type: r.exam_type,
          topics: r.qbank_question_topics.map(t => t.topic_key), exams: r.qbank_question_exams.map(e => e.exam_key) })));
        if (data.length < 1000) return all;
      }
    }

    async function byIds(ids, list) {
      const c = await client();
      if (!c) return [];
      const { data, error } = await c.from("qbank_questions").select("*").in("id", list);
      if (error) console.warn("Question bank:", error.message);
      const found = new Map((data || []).map(r => [r.id, r]));
      return list.filter(id => found.has(id))
        .map(id => ({ ...toQuestion(found.get(id), ids[0]), doubtful: found.get(id).quality_flag === "needs_review" }));
    }

    // Question bank by exam (js/qbank.js). Each call throws when the data cannot be fetched.
    async function call(name, args) {
      const c = FEATURES.questionBank && await client();
      if (!c) throw new Error("offline");
      const { data, error } = await c.rpc(name, args);
      if (error) throw new Error(error.message);
      return data || [];
    }
    const past = {
      exams: async (category) => (await call("qbank_exam_list", { p_category: category })).map(r => ({ ...r, total: Number(r.total) })),
      subjects: async (exams) => (await call("qbank_exam_subjects", { p_exams: exams }))
        .map(r => ({ subject: r.subject, total: Number(r.total), label: BANK_LABELS[r.subject] || r.subject })),
      questions: async (exams, subject, offset, limit) =>
        (await call("qbank_exam_questions", { p_exams: exams, p_subject: subject, p_offset: offset, p_limit: limit }))
          .map(r => ({ ...toQuestion(r, r.subject), ai: r.quality_flag === "ai_explanation", doubtful: r.quality_flag === "needs_review" }))
    };

    // The loaded questions, shaped for the exam screen, for the unit the student is in
    function questions(unitIds) {
      const mine = rows[mode()];
      if (!mine.size) return [];
      const memo = `${mode()}:${unitIds.join()}`;
      if (!converted || converted.memo !== memo) {
        const out = [];
        mine.forEach(r => {
          const subjectId = unitIds.find(id => (BANK_SUBJECTS[id] || []).includes(r.subject));
          if (!subjectId) return;
          out.push(toQuestion(r, subjectId));
        });
        converted = { memo, list: out };
      }
      return converted.list;
    }

    function reset() { rows = { admission: new Map(), job: new Map() }; sampled.clear(); converted = null; }
    return { past, outline, dbSubjects: dbSubjectsFor, loadCounts, totals, sample, topics, topicSample, index, byIds, englishPart, questions, reset, get ready() { return !!counts; } };
  })();

  // ---------- Packages and payments ----------
  async function rpcOrThrow(name, args) {
    const c = await client();
    if (!c) throw new Error("offline");
    const { data, error } = await c.rpc(name, args);
    if (error) throw new Error(error.message);
    return data;
  }
  async function selectOrThrow(build) {
    const c = await client();
    if (!c) throw new Error("offline");
    const { data, error } = await build(c);
    if (error) throw new Error(error.message);
    return data;
  }

  const payments = {
    plans: () => selectOrThrow(c => c.from("plans").select("*").eq("active", true).order("sort_order")),
    settings: async () => Object.fromEntries((await selectOrThrow(c => c.from("app_settings").select("*"))).map(r => [r.key, r.value])),
    mine: () => selectOrThrow(c => c.from("payment_requests").select("*, plans(name)").order("created_at", { ascending: false }).limit(20)),
    submit: (plan, trx, sender) => rpcOrThrow("submit_payment", { p_plan: plan, p_trx: trx, p_sender: sender }),
    adminList: (status) => rpcOrThrow("admin_payments", { p_status: status }),
    review: (id, approve, reason = "") => rpcOrThrow("review_payment", { p_id: id, p_approve: approve, p_reason: reason })
  };

  return { state, enabled, start, client, refresh, signIn, signOut, saveProfile, trackOnboarding, bank, payments, on: fn => listeners.add(fn) };
})();
