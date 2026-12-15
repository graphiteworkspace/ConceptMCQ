// "Install the app": the browser's own prompt on Android, steps on iPhone,
// a card on the home screen once someone has taken two tests, and a row on the profile page.
const INSTALL_DISMISS_KEY = "conceptmcq_install_dismissed";
const INSTALL_SNOOZE_DAYS = 7;
let installPrompt = null;

const isInstalled = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIos = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isInAppBrowser = () => /FBAN|FBAV|FB_IAB|Messenger|Instagram|Line\/|; wv\)/i.test(navigator.userAgent);

function installAvailable() {
  return !isInstalled();
}

async function installApp() {
  if (installPrompt) {
    installPrompt.prompt();
    await installPrompt.userChoice.catch(() => {});
    installPrompt = null;
    renderInstallCard();
    return;
  }
  if (isInAppBrowser()) {
    const copy = await appDialog({
      title: "Chrome এ খুলুন",
      message: "Facebook বা Messenger এর ভেতর থেকে app বসানো যায় না। উপরের ⋮ মেনু থেকে \"Open in Chrome\" চাপুন, অথবা লিংক কপি করে Chrome এ খুলুন।",
      confirmText: "লিংক কপি করুন", cancelText: "বন্ধ", iconName: "smartphone"
    });
    if (copy) navigator.clipboard?.writeText(location.origin + location.pathname).then(() => showToast("লিংক কপি হয়েছে", "success"));
    return;
  }
  await appDialog({
    title: "App হিসেবে বসান",
    message: isIos()
      ? "Safari তে নিচের Share বাটন চাপুন, তারপর \"Add to Home Screen\" বেছে নিন।"
      : "Chrome এর ⋮ মেনু খুলে \"Install app\" বা \"Add to Home screen\" চাপুন।",
    confirmText: "বুঝেছি", cancelText: null, iconName: "smartphone"
  });
}

function renderInstallCard() {
  document.getElementById("install-card")?.remove();
  if (isInstalled()) return;
  const tests = readStore(HISTORY_KEY, []).length;
  const snoozed = Date.now() - Number(localStorage.getItem(INSTALL_DISMISS_KEY) || 0) < INSTALL_SNOOZE_DAYS * 864e5;
  const anchor = document.getElementById("home-practice");
  if (tests < 2 || snoozed || !anchor || document.getElementById("dashboard-view").classList.contains("hidden")) return;

  const card = document.createElement("section");
  card.id = "install-card";
  card.className = "install-card";
  card.innerHTML = `
    <span class="install-icon">${icon("smartphone", 22)}</span>
    <span class="install-text"><strong>App হিসেবে নামান</strong><small>এক ট্যাপে খুলুন, ইন্টারনেট ধীর হলেও চলবে</small></span>
    <button type="button" class="install-go" data-install>নামান</button>
    <button type="button" class="install-later" data-later aria-label="পরে">${icon("x", 16)}</button>`;
  card.addEventListener("click", (e) => {
    if (e.target.closest("[data-install]")) installApp();
    else if (e.target.closest("[data-later]")) {
      localStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now()));
      card.remove();
    }
  });
  anchor.before(card);
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installPrompt = e;
  renderInstallCard();
});
window.addEventListener("appinstalled", () => {
  installPrompt = null;
  document.getElementById("install-card")?.remove();
  showToast("App বসে গেছে", "success");
});

// Show the card when the home screen comes back into view after a test
new MutationObserver(renderInstallCard).observe(document.getElementById("dashboard-view"), { attributes: true, attributeFilter: ["class"] });
renderInstallCard();
