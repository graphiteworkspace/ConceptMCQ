// Packages, the manual bKash payment flow and the admin page that approves payments.
// Pages: /packages, /pay/<plan id>, /admin. Only active when FEATURES.accounts is on.
const memberView = document.createElement("div");
memberView.id = "member-view";
memberView.className = "hidden member-view";
document.querySelector("main.main-content").prepend(memberView);

let memberPoll = null;
const PAY_ERRORS = {
  login_required: "আগে Google দিয়ে login করুন।",
  plan_not_found: "এই প্যাকেজটি এখন পাওয়া যাচ্ছে না।",
  bad_trx: "Transaction ID ঠিক নেই। bKash এর SMS এ যে ID আছে সেটা হুবহু লিখুন।",
  bad_sender: "ফোন নম্বরটি ১১ সংখ্যার হতে হবে, যেমন 01XXXXXXXXX।",
  too_many_pending: "আপনার তিনটি অনুরোধ যাচাইয়ের অপেক্ষায় আছে। আগে সেগুলো শেষ হোক।",
  trx_used: "এই Transaction ID আগেই ব্যবহার হয়েছে। ID টা আবার দেখুন।",
  need_unit_pack: "দ্বিতীয় ইউনিট নিতে আগে একটি ইউনিট প্যাকেজ লাগবে।",
  already_active: "এই প্যাকেজ আপনার আগে থেকেই চালু আছে।",
  offline: "ইন্টারনেট পাওয়া যাচ্ছে না। আবার চেষ্টা করুন।"
};
const payError = (err) => PAY_ERRORS[Object.keys(PAY_ERRORS).find(k => String(err.message).includes(k))] || "জমা দেওয়া যায়নি, একটু পরে আবার চেষ্টা করুন।";

const bnDate = (value, time = false) => new Date(value).toLocaleString("bn-BD", {
  day: "numeric", month: "long", year: "numeric", ...(time ? { hour: "numeric", minute: "2-digit" } : {})
});
const taka = (n) => `৳${toBnNum(n)}`;

function memberPage(title, body, back = "/profile") {
  clearInterval(memberPoll);
  memberView.innerHTML = `
    <div class="mb-top">
      <button type="button" class="mb-back" data-go="${back}" aria-label="পেছনে যান">${icon("arrow-left", 20)}</button>
      <h1>${title}</h1>
      <span></span>
    </div>
    <div class="mb-body">${body}</div>`;
}

memberView.addEventListener("click", (e) => {
  const go = e.target.closest("[data-go]");
  if (go) navigateTo(go.dataset.go);
});

function renderMemberRoute(path) {
  if (!FEATURES.accounts) return false;
  const pay = path.match(/^\/pay\/([0-9a-f-]{36})$/);
  if (path === "/packages") renderPackages();
  else if (pay) renderPay(pay[1]);
  else if (path === "/admin") renderAdmin();
  else return false;
  return true;
}

// Asks for login when needed. Resolves true if the student is signed in.
async function needLogin(returnTo) {
  if (cloud.state.user) return true;
  const yes = await appDialog({
    title: "Google দিয়ে চালিয়ে যান",
    message: "প্যাকেজ কিনতে আর ফলাফল সুরক্ষিত রাখতে আপনার Google account দিয়ে login করতে হবে। কোনো password লাগবে না।",
    confirmText: "Google দিয়ে login", cancelText: "পরে", iconName: "log-in"
  });
  if (yes) cloud.signIn(returnTo);
  return false;
}

const statusChip = { pending: ["যাচাই চলছে", "pending"], approved: ["চালু হয়েছে", "approved"], rejected: ["বাতিল", "rejected"] };

function paymentRow(p) {
  const [label, css] = statusChip[p.status];
  return `
    <div class="mb-row">
      <div><strong>${escapeText(p.plans?.name || "")}</strong><small>${bnDate(p.created_at, true)} · ${escapeText(p.trx_id)}</small>
        ${p.status === "rejected" && p.reject_reason ? `<small class="mb-reason">কারণ: ${escapeText(p.reject_reason)}</small>` : ""}</div>
      <span class="mb-chip mb-${css}">${label}</span>
    </div>`;
}

// ---------- /packages ----------
async function renderPackages() {
  memberPage("প্যাকেজ", `<p class="mb-note">লোড হচ্ছে...</p>`);
  try {
    await access.refresh();
    if (!access.paywallOn()) {
      // The paywall switch is off: everything is open, so there is nothing to buy yet
      return memberPage("প্যাকেজ", `
        <div class="mb-status mb-on">
          <span>${icon("shield-check", 22)}</span>
          <div><strong>এখন সব প্রশ্ন সবার জন্য খোলা</strong><small>প্যাকেজ চালু হলে এখানে জানানো হবে।</small></div>
        </div>`);
    }
    if (cloud.state.user && !cloud.state.ready) await cloud.refresh();
    const [plans, mine] = await Promise.all([cloud.payments.plans(), cloud.state.user ? cloud.payments.mine() : []]);
    if (location.pathname.replace(BASE_PATH, "") !== "/packages") return;
    const pending = mine.filter(p => p.status === "pending");
    const state = cloud.state;

    memberPage("প্যাকেজ", `
      ${state.premium ? `
        <div class="mb-status mb-on">
          <span>${icon("shield-check", 22)}</span>
          <div><strong>Premium চালু আছে</strong><small>${state.premiumUntil ? `মেয়াদ ${bnDate(state.premiumUntil)} পর্যন্ত` : ""}</small></div>
        </div>` : ""}
      ${pending.length ? `
        <div class="mb-status mb-wait">
          <span>${icon("clock", 22)}</span>
          <div><strong>আপনার পেমেন্ট যাচাই চলছে</strong><small>যাচাই হলে নিজে থেকেই Premium চালু হবে।</small></div>
        </div>` : ""}

      <h2>${state.premium ? "মেয়াদ বাড়ান" : "Premium নিন"}</h2>
      <ul class="mb-perks">
        <li>${icon("check", 16)} প্রশ্নব্যাংকের সব প্রশ্ন</li>
        <li>${icon("check", 16)} যেখানে আছে সেখানে ব্যাখ্যাসহ</li>
        <li>${icon("check", 16)} সব বিষয়ে মডেল টেস্ট</li>
      </ul>
      <div class="mb-plans">
        ${plans.length ? plans.map(p => `
          <button type="button" class="mb-plan" data-plan="${p.id}">
            <span class="mb-plan-name"><strong>${escapeText(p.name)}</strong><small>${escapeText(p.description)} · ${toBnNum(p.duration_days)} দিন</small></span>
            <span class="mb-plan-price">${taka(p.price_bdt)}</span>
          </button>`).join("") : `<p class="mb-note">প্যাকেজ শীঘ্রই আসছে।</p>`}
      </div>

      ${mine.length ? `<h2>আপনার অনুরোধ</h2><div class="mb-list">${mine.map(paymentRow).join("")}</div>` : ""}
      ${!state.user ? `<button type="button" class="mb-primary" data-login>${icon("log-in", 18)} Google দিয়ে login</button>` : ""}
    `, "/profile");

    memberView.querySelectorAll("[data-plan]").forEach(btn => btn.addEventListener("click", async () => {
      if (await needLogin(`/pay/${btn.dataset.plan}`)) navigateTo(`/pay/${btn.dataset.plan}`);
    }));
    memberView.querySelector("[data-login]")?.addEventListener("click", () => cloud.signIn("/packages"));
    if (pending.length) watchForApproval();
  } catch (err) {
    memberPage("প্যাকেজ", `<p class="mb-note">লোড করা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।</p><button type="button" class="mb-primary" data-retry>আবার চেষ্টা করুন</button>`);
    memberView.querySelector("[data-retry]").addEventListener("click", renderPackages);
  }
}

// Checks every 20 seconds while a payment waits, so Premium opens without a reload
function watchForApproval() {
  clearInterval(memberPoll);
  memberPoll = setInterval(async () => {
    if (memberView.classList.contains("hidden")) return clearInterval(memberPoll);
    const was = cloud.state.premiumUntil;
    await cloud.refresh();
    if (cloud.state.premium && cloud.state.premiumUntil !== was) {
      clearInterval(memberPoll);
      showToast("Premium চালু হয়েছে", "success");
      renderPackages();
    }
  }, 20000);
}

// ---------- /pay/<plan> ----------
async function renderPay(planId) {
  memberPage("পেমেন্ট", `<p class="mb-note">লোড হচ্ছে...</p>`, "/packages");
  if (!cloud.state.user) {
    memberPage("পেমেন্ট", `<p class="mb-note">পেমেন্ট করতে আগে login করুন।</p><button type="button" class="mb-primary" data-login>${icon("log-in", 18)} Google দিয়ে login</button>`, "/packages");
    memberView.querySelector("[data-login]").addEventListener("click", () => cloud.signIn(`/pay/${planId}`));
    return;
  }
  try {
    const [plans, settings] = await Promise.all([cloud.payments.plans(), cloud.payments.settings()]);
    const plan = plans.find(p => p.id === planId);
    if (!plan) return navigateTo("/packages");
    const number = settings.bkash_number || "";
    const phone = cloud.state.profile?.phone || "";

    memberPage("পেমেন্ট", `
      <div class="mb-summary"><span>${escapeText(plan.name)}</span><strong>${taka(plan.price_bdt)}</strong></div>

      <ol class="mb-steps">
        <li>
          <strong>bKash এ Send Money করুন</strong>
          ${number ? `
            <div class="mb-number">
              <span>${toBnNum(number)}</span>
              <button type="button" data-copy="${escapeText(number)}">${icon("copy", 15)} কপি</button>
            </div>
            <small>ঠিক ${taka(plan.price_bdt)} পাঠান। "Send Money" বেছে নিন, "Payment" না।</small>` :
            `<small class="mb-warn">bKash নম্বর এখনো দেওয়া হয়নি। একটু পরে আবার আসুন।</small>`}
        </li>
        <li><strong>SMS এ আসা Transaction ID নিচে লিখুন</strong><small>bKash app এর "Transaction ID" ও একই।</small></li>
      </ol>

      <form class="mb-form" novalidate>
        <label>Transaction ID
          <input name="trx" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" maxlength="24" required>
        </label>
        <label>যে নম্বর থেকে পাঠিয়েছেন
          <input name="sender" type="tel" inputmode="numeric" autocomplete="tel" maxlength="14" placeholder="01XXXXXXXXX" value="${escapeText(phone)}" required>
        </label>
        <p class="mb-error" role="alert" hidden></p>
        <button type="submit" class="mb-primary" ${number ? "" : "disabled"}>জমা দিন</button>
        <small class="mb-fine">জমা দেওয়ার পর আমরা bKash এর সাথে মিলিয়ে দেখবো। সাধারণত অল্প সময়ে চালু হয়।</small>
      </form>
    `, "/packages");

    memberView.querySelector("[data-copy]")?.addEventListener("click", (e) => {
      navigator.clipboard?.writeText(e.currentTarget.dataset.copy).then(() => showToast("নম্বর কপি হয়েছে", "success"));
    });
    memberView.querySelector("form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const error = form.querySelector(".mb-error");
      const button = form.querySelector("button[type=submit]");
      const trx = form.trx.value.trim();
      const sender = form.sender.value.trim();
      error.hidden = true;
      button.disabled = true;
      button.textContent = "জমা হচ্ছে...";
      try {
        await cloud.payments.submit(plan.id, trx, sender);
        if (!phone && /^01[3-9]\d{8}$/.test(sender.replace(/[\s-]/g, ""))) cloud.saveProfile({ phone: sender.replace(/[\s-]/g, "") });
        memberPage("পেমেন্ট", `
          <div class="mb-done">
            <span>${icon("clock", 30)}</span>
            <h2>অনুরোধ জমা হয়েছে</h2>
            <p>আমরা ${taka(plan.price_bdt)} পাওয়া গেছে কি না মিলিয়ে দেখছি। হয়ে গেলে Premium নিজে থেকেই চালু হবে। এই পেজ খোলা না রাখলেও চলবে।</p>
            <button type="button" class="mb-primary" data-go="/packages">ঠিক আছে</button>
          </div>`, "/packages");
      } catch (err) {
        error.textContent = payError(err);
        error.hidden = false;
        button.disabled = false;
        button.textContent = "জমা দিন";
      }
    });
  } catch (err) {
    memberPage("পেমেন্ট", `<p class="mb-note">লোড করা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।</p>`, "/packages");
  }
}

// ---------- /admin ----------
const REJECT_REASONS = ["টাকা পাইনি", "টাকার অঙ্ক মেলেনি", "Transaction ID ঠিক নেই"];
let adminTab = "pending";

function askRejectReason() {
  return new Promise(resolve => {
    const box = document.createElement("dialog");
    box.className = "mb-reasons";
    box.innerHTML = `<h2>বাতিলের কারণ</h2>${REJECT_REASONS.map(r => `<button type="button">${r}</button>`).join("")}<button type="button" class="mb-cancel">ফিরে যান</button>`;
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b && e.target !== box) return;
      box.close();
      box.remove();
      resolve(b && !b.classList.contains("mb-cancel") ? b.textContent : null);
    });
    box.addEventListener("cancel", () => { box.remove(); resolve(null); });
    document.body.appendChild(box);
    box.showModal();
  });
}

async function renderAdmin() {
  if (!cloud.state.ready && cloud.state.user) await cloud.refresh();
  if (!cloud.state.admin) {
    memberPage("Payment requests", `<p class="mb-note">এই পেজ দেখার অনুমতি নেই।</p>`);
    return;
  }
  memberPage("Payment requests", `<p class="mb-note">লোড হচ্ছে...</p>`);
  try {
    const rows = await cloud.payments.adminList(adminTab);
    memberPage("Payment requests", `
      <div class="mb-tabs" role="tablist">
        ${[["pending", "অপেক্ষায়"], ["approved", "অনুমোদিত"], ["rejected", "বাতিল"]].map(([id, label]) =>
          `<button type="button" role="tab" data-tab="${id}" aria-selected="${adminTab === id}">${label}</button>`).join("")}
      </div>
      <div class="mb-admin-list">
        ${rows.length ? rows.map(r => `
          <article class="mb-admin-card" data-id="${r.id}">
            <header><strong>${escapeText(r.full_name || r.email || "")}</strong><span>${taka(r.amount_bdt)}</span></header>
            <dl>
              <div><dt>Email</dt><dd>${escapeText(r.email || "")}</dd></div>
              <div><dt>প্যাকেজ</dt><dd>${escapeText(r.plan_name)}</dd></div>
              <div><dt>Transaction ID</dt><dd class="mb-mono">${escapeText(r.trx_id)}</dd></div>
              <div><dt>যে নম্বর থেকে</dt><dd class="mb-mono">${escapeText(r.sender_number)}</dd></div>
              <div><dt>সময়</dt><dd>${bnDate(r.created_at, true)}</dd></div>
              ${r.reject_reason ? `<div><dt>কারণ</dt><dd>${escapeText(r.reject_reason)}</dd></div>` : ""}
            </dl>
            ${r.status === "pending" ? `
              <footer>
                <button type="button" class="mb-reject" data-reject="${r.id}">বাতিল</button>
                <button type="button" class="mb-approve" data-approve="${r.id}">অনুমোদন</button>
              </footer>` : ""}
          </article>`).join("") : `<p class="mb-note">কিছু নেই।</p>`}
      </div>`);

    memberView.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => { adminTab = b.dataset.tab; renderAdmin(); }));
    memberView.querySelectorAll("[data-approve]").forEach(b => b.addEventListener("click", async () => {
      const r = rows.find(x => x.id === b.dataset.approve);
      const yes = await appDialog({
        title: "অনুমোদন করবেন?",
        message: `${taka(r.amount_bdt)} · ${r.trx_id} · ${r.sender_number}\nbKash এর SMS বা statement এর সাথে মিলিয়ে দেখেছেন?`,
        confirmText: "অনুমোদন করুন", cancelText: "ফিরে যান", iconName: "shield-check"
      });
      if (yes) await reviewAndRefresh(r.id, true);
    }));
    memberView.querySelectorAll("[data-reject]").forEach(b => b.addEventListener("click", async () => {
      const reason = await askRejectReason();
      if (reason) await reviewAndRefresh(b.dataset.reject, false, reason);
    }));
  } catch (err) {
    memberPage("Payment requests", `<p class="mb-note">লোড করা যায়নি: ${escapeText(err.message)}</p>`);
  }
}

async function reviewAndRefresh(id, approve, reason = "") {
  try {
    await cloud.payments.review(id, approve, reason);
    showToast(approve ? "Premium চালু করা হয়েছে" : "বাতিল করা হয়েছে", "success");
  } catch (err) {
    showToast(err.message.includes("already_reviewed") ? "এটি আগেই দেখা হয়েছে" : "করা যায়নি, আবার চেষ্টা করুন", "warning");
  }
  renderAdmin();
}
