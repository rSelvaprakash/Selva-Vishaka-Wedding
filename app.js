(() => {
  "use strict";
  const weddingDate = new Date("2027-01-20T09:15:00+05:30").getTime();
  const countdown = document.getElementById("countdown");
  const units = ["days", "hours", "minutes", "seconds"];
  const pad = value => String(value).padStart(2, "0");
  let countdownTimer;
  function updateCountdown() {
    if (!countdown) return;
    const remaining = Math.max(0, weddingDate - Date.now());
    const values = {
      days: Math.floor(remaining / 86400000),
      hours: Math.floor(remaining / 3600000) % 24,
      minutes: Math.floor(remaining / 60000) % 60,
      seconds: Math.floor(remaining / 1000) % 60
    };
    units.forEach(unit => {
      const node = countdown.querySelector('[data-unit="' + unit + '"]');
      if (node) node.textContent = unit === "days" ? String(values[unit]) : pad(values[unit]);
    });
    if (remaining === 0) window.clearInterval(countdownTimer);
  }
  updateCountdown();
  countdownTimer = window.setInterval(updateCountdown, 1000);

  const share = document.getElementById("whatsappShare");
  if (share) {
    const url = new URL(window.location.href);
    url.hash = "";
    url.search = "";
    const message = "You're invited to Selva & Vishaka's wedding celebrations on 19 and 20 January 2027 in Manapparai. " + url.href;
    share.href = "https://wa.me/?text=" + encodeURIComponent(message);
  }

  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("siteNav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      toggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
      nav.classList.toggle("open", !expanded);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      nav.classList.remove("open");
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
        nav.classList.remove("open");
        toggle.focus();
      }
    });
  }
})();