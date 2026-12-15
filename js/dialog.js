// The app's own alerts and confirmations, iOS style, in place of the browser's popups.
// appDialog resolves true for the main button and false for cancel or dismissal.
const dialogBox = document.createElement("dialog");
dialogBox.className = "app-dialog";
dialogBox.setAttribute("role", "alertdialog");
dialogBox.setAttribute("aria-labelledby", "app-dialog-title");
dialogBox.setAttribute("aria-describedby", "app-dialog-message");
dialogBox.innerHTML = `
  <div class="app-dialog-head">
    <span class="app-dialog-icon" aria-hidden="true"></span>
    <h2 id="app-dialog-title"></h2>
  </div>
  <div class="app-dialog-body">
    <div class="app-dialog-stats"></div>
    <p id="app-dialog-message"></p>
    <div class="app-dialog-actions">
      <button type="button" data-answer="no"></button>
      <button type="button" data-answer="yes"></button>
    </div>
  </div>`;
document.body.appendChild(dialogBox);

let dialogDone = null;
let dialogClock = null;

function closeAppDialog(answer = false) {
  if (!dialogDone) return;
  const done = dialogDone;
  dialogDone = null;
  clearInterval(dialogClock);
  dialogBox.close();
  done(answer);
}

function appDialog({ title, message = "", confirmText = "ঠিক আছে", cancelText = "বাতিল", destructive = false, iconName = "info", stats = null }) {
  closeAppDialog();
  const [no, yes] = dialogBox.querySelectorAll("button");
  dialogBox.querySelector("h2").textContent = title;
  dialogBox.querySelector("p").textContent = message;
  // stats() returns [value, label] pairs, redrawn so a running clock stays true
  const drawStats = () => {
    dialogBox.querySelector(".app-dialog-stats").innerHTML = stats
      ? stats().map(([value, label]) => `<div><strong>${value}</strong><span>${label}</span></div>`).join("") : "";
  };
  drawStats();
  dialogBox.querySelector(".app-dialog-icon").innerHTML = icon(iconName, 22);
  dialogBox.classList.toggle("destructive", destructive);
  yes.textContent = confirmText;
  no.textContent = cancelText || "";
  no.hidden = !cancelText;
  dialogBox.showModal();
  if (stats) dialogClock = setInterval(drawStats, 500);
  (cancelText ? no : yes).focus();
  return new Promise(resolve => { dialogDone = resolve; });
}

function appAlert(title, message) {
  return appDialog({ title, message, cancelText: null, iconName: "triangle-alert" });
}

dialogBox.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (button) closeAppDialog(button.dataset.answer === "yes");
});
dialogBox.addEventListener("cancel", (e) => {
  e.preventDefault();
  closeAppDialog();
});
window.addEventListener("popstate", () => closeAppDialog());
