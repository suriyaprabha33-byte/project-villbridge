(function initVillBridgeTitleConstruction() {
  const VB_TITLE_LETTERS = [
    {
      char: "V",
      code: "V",
      service: "Tractor Rental",
      label: "Village Tractor Rental",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="17" r="3.5"/><circle cx="18" cy="18" r="2.2"/><path d="M10.5 17H15.8M5 13.5V8.5C5 7.7 5.7 7 6.5 7H11L13.5 11H18.5C19.3 11 20 11.7 20 12.5V16"/><path d="M15 7V11"/></svg>`
    },
    {
      char: "i",
      code: "I",
      service: "Borewell",
      label: "Irrigation & Borewell",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v14"/><path d="M8 12l4 4 4-4"/><path d="M4 20h16"/></svg>`
    },
    {
      char: "l",
      code: "L",
      service: "Electrician",
      label: "Lines & Electrician",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>`
    },
    {
      char: "l",
      code: "L",
      service: "Goods Transport",
      label: "Load & Goods Transport",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="6" width="13" height="10" rx="1"/><path d="M14 9h4l3 3v4h-7V9z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>`
    },
    {
      char: "B",
      code: "B",
      service: "Mason & Carpenter",
      label: "Building • Mason & Carpenter",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="8" height="5" rx="1"/><rect x="13" y="4" width="8" height="5" rx="1"/><rect x="3" y="11" width="12" height="5" rx="1"/><rect x="3" y="18" width="18" height="3" rx="1"/></svg>`
    },
    {
      char: "r",
      code: "R",
      service: "Mechanic & Plumber",
      label: "Repairs • Mechanic & Plumber",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`
    },
    {
      char: "i",
      code: "I",
      service: "Agricultural Equipment",
      label: "Implements & Agri Equipment",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V12"/><path d="M12 12C12 7 7 4 3 4c0 5 3 8 9 8z"/><path d="M12 14c0-4 5-7 9-7 0 5-3 7-9 7z"/></svg>`
    },
    {
      char: "d",
      code: "D",
      service: "Drone Spray",
      label: "Drone Spray & Crop Care",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.5 7.5L16.5 16.5M16.5 7.5L7.5 16.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/></svg>`
    },
    {
      char: "g",
      code: "G",
      service: "Water Tanker",
      label: "Groundwater & Water Tanker",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`
    },
    {
      char: "e",
      code: "E",
      service: "Painter",
      label: "Exterior & Interior Painter",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="14" height="6" rx="2"/><path d="M17 6h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-7v4"/><rect x="10" y="16" width="4" height="6" rx="1"/></svg>`
    }
  ];

  const titleEl = document.getElementById("vbTitle");
  const tickerEl = document.getElementById("brandServiceTicker");
  if (!titleEl || !tickerEl) return;

  titleEl.innerHTML = VB_TITLE_LETTERS.map(
    (item, idx) =>
      `<span class="vb-letter" style="--li:${idx}" data-service="${item.code} • ${item.label}" title="${item.code} — ${item.label}"><span class="vb-scaffold" aria-hidden="true"></span><span class="vb-holo-icon" aria-hidden="true">${item.icon}</span><span class="vb-char">${item.char}</span></span>`
  ).join("");

  const letterEls = titleEl.querySelectorAll(".vb-letter");
  let idx = 0;
  let paused = false;
  let swapTimer = null;

  function activateLetter(i) {
    const item = VB_TITLE_LETTERS[i];
    if (!item) return;

    letterEls.forEach((el, n) => {
      el.classList.toggle("active", n === i);
    });

    tickerEl.classList.add("is-updating");
    clearTimeout(swapTimer);
    swapTimer = setTimeout(() => {
      tickerEl.innerHTML = `<span class="vb-ticker-icon" aria-hidden="true">${item.icon}</span><span class="vb-ticker-code">${item.code}</span><span class="vb-ticker-label">${item.label}</span>`;
      tickerEl.classList.remove("is-updating");
    }, 120);
  }

  letterEls.forEach((el, i) => {
    el.addEventListener("mouseenter", () => {
      paused = true;
      idx = i;
      activateLetter(i);
    });
    el.addEventListener("mouseleave", () => {
      paused = false;
    });
  });

  activateLetter(0);
  setInterval(() => {
    if (paused) return;
    idx = (idx + 1) % VB_TITLE_LETTERS.length;
    activateLetter(idx);
  }, 2100);
})();
