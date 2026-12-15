// iOS-style option menu drawn over a native <select>. The select keeps the value and
// fires "change" as before; browsers without the Popover API keep the native list.
function enhanceSelect(select) {
  if (!select || !HTMLElement.prototype.showPopover || select.dataset.picker) return;
  select.dataset.picker = "on";

  const title = (select.closest(".form-group-custom")?.querySelector("label")
    || select.closest("label"))?.firstChild.textContent.trim() || "";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "picker-button";
  button.setAttribute("aria-haspopup", "listbox");
  button.innerHTML = `<span></span>${icon("chevron-right", 16)}`;

  // The popover covers the screen, so a tap outside only closes the menu
  const layer = document.createElement("div");
  layer.className = "picker-layer";
  layer.popover = "auto";
  const menu = document.createElement("div");
  menu.className = "picker-menu";
  menu.setAttribute("role", "listbox");
  menu.setAttribute("aria-label", title);
  layer.appendChild(menu);

  select.hidden = true;
  select.after(button, layer);

  const sync = () => {
    const text = select.options[select.selectedIndex]?.text || "";
    button.firstElementChild.textContent = text;
    button.setAttribute("aria-label", `${title} ${text}`);
  };

  const close = () => {
    if (!layer.matches(":popover-open")) return;
    layer.hidePopover();
    button.focus({ preventScroll: true });
  };

  const open = () => {
    menu.replaceChildren(...[...select.options].map((option, index) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "picker-option";
      item.setAttribute("role", "option");
      item.setAttribute("aria-selected", index === select.selectedIndex);
      item.innerHTML = `${icon("check", 18)}<span></span>`;
      item.lastElementChild.textContent = option.text;
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const changed = select.selectedIndex !== index;
        select.selectedIndex = index;
        sync();
        close();
        if (changed) select.dispatchEvent(new Event("change", { bubbles: true }));
      });
      return item;
    }));

    layer.showPopover();

    const rect = button.getBoundingClientRect();
    const below = window.innerHeight - rect.bottom - 16;
    const above = rect.top - 16;
    menu.style.maxHeight = "";
    const openUp = menu.scrollHeight > below && above > below;
    menu.style.maxHeight = `${Math.min(420, openUp ? above : below)}px`;
    menu.style.left = `${rect.left}px`;
    menu.style.width = `${rect.width}px`;
    menu.style.top = openUp ? "auto" : `${rect.bottom + 6}px`;
    menu.style.bottom = openUp ? `${window.innerHeight - rect.top + 6}px` : "auto";
    menu.style.transformOrigin = openUp ? "bottom center" : "top center";

    const current = menu.children[select.selectedIndex];
    if (current) current.focus();
  };

  button.addEventListener("click", (e) => {
    e.preventDefault();
    open();
  });
  layer.addEventListener("click", (e) => {
    if (e.target !== layer) return;
    e.preventDefault();
    close();
  });
  menu.addEventListener("keydown", (e) => {
    const items = [...menu.children];
    const at = items.indexOf(document.activeElement);
    const next = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: items.length - 1 }[e.key];
    if (e.key === "Tab") close();
    if (next === undefined) return;
    e.preventDefault();
    items[(next + items.length) % items.length].focus();
  });
  window.addEventListener("resize", close);

  // Options and value are also set from code
  new MutationObserver(sync).observe(select, { childList: true });
  select.addEventListener("change", sync);
  sync();
}

["custom-subject-select", "custom-chapter-select", "custom-concept-select"]
  .forEach(id => enhanceSelect(document.getElementById(id)));
