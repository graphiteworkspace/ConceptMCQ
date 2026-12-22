// The phone's back button closes what is on top (a sheet, a popup, the exam or result screen)
// instead of leaving the app. While something is open, one extra "layer" entry sits in the history.
(function () {
  const examScreen = document.getElementById("exam-view");
  const resultScreen = document.getElementById("result-view");
  const notif = document.getElementById("notif-backdrop");
  const shown = (el) => el && !el.classList.contains("hidden");

  // What back would close now, or null. The first match is the one on top.
  function topLayer() {
    const dialog = [...document.querySelectorAll("dialog[open]")].pop();
    if (dialog) return () => {
      if (dialog.classList.contains("app-dialog")) return closeAppDialog();
      dialog.dispatchEvent(new Event("cancel"));
      if (dialog.open) dialog.close();
    };
    const veil = document.querySelector(".pt-veil");
    if (veil && veil.getClientRects().length) return () => veil.remove();
    if (veil) veil.remove();  // left behind on a page that is no longer on screen
    if (shown(notif)) return () => notif.classList.add("hidden");
    const modal = [...document.querySelectorAll(".modal-backdrop:not(.hidden)")].pop();
    // the first choice of a goal has to be made, so back does not close it
    if (modal) return () => { if (!(modal.id === "target-modal-backdrop" && isFirstOnboarding())) modal.classList.add("hidden"); };
    if (shown(examScreen)) return () => {
      if (examScreen.classList.contains("palette-open")) return examScreen.classList.remove("palette-open");
      if (examRules.review) return closeReview();
      exitExamBtn.click();  // asks before the answers are thrown away
    };
    if (shown(resultScreen)) return () => handleRoute(location.pathname);
    return null;
  }

  let guarded = false;   // our entry is the current one
  let leaving = false;   // we asked history to drop it and are waiting
  let timer = 0;

  function sync() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (leaving) return;
      const open = !!topLayer();
      const here = !!history.state?.layer;
      if (open && !here) history.pushState({ layer: true }, "", location.href);
      if (!open && here) { leaving = true; history.back(); }
      guarded = open;
    }, 30);
  }

  // Runs before the app's own popstate handlers
  window.addEventListener("popstate", (e) => {
    if (leaving) {
      leaving = false;
      e.stopImmediatePropagation();
      return sync();
    }
    if (!guarded || history.state?.layer) return closeAppDialog();  // not our entry: a popup left open must not stay over the new page
    guarded = false;
    const close = topLayer();
    if (!close) return;
    e.stopImmediatePropagation();
    close();
    sync();
  }, true);

  new MutationObserver(sync).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "open"] });
  sync();
})();
