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


  // The envelope is the first screen; the invitation itself remains available underneath it.
  const envelopeScreen = document.getElementById("envelopeScreen");
  const envelopeArt = envelopeScreen?.querySelector(".envelope-art");
  const envelopeLetter = envelopeScreen?.querySelector(".envelope-letter");
  const openInvite = document.getElementById("openInvite");
  const invitationHeading = document.getElementById("heroTitle");
  let invitationOpening = false;
  if (envelopeScreen && envelopeArt && envelopeLetter && openInvite) {
    document.body.classList.add("invitation-locked");
    document.querySelectorAll(".site-header, main, footer").forEach(section => { section.inert = true; });
    openInvite.focus({ preventScroll: true });
    function revealInvitation() {
      // Cross-fade the expanded paper into the page instead of exposing the page abruptly.
      document.body.classList.remove("invitation-locked");
      document.body.classList.add("invitation-revealing");
      document.querySelectorAll(".site-header, main, footer").forEach(section => { section.inert = false; });
      envelopeScreen.setAttribute("aria-hidden", "true");
      envelopeScreen.inert = true;
      envelopeScreen.classList.add("opened");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => document.body.classList.add("invitation-revealed"));
      });
      window.setTimeout(() => document.body.classList.remove("invitation-revealing"), 1500);
      invitationHeading?.setAttribute("tabindex", "-1");
      invitationHeading?.focus({ preventScroll: true });
    }
    function expandInvitationLetter() {
      const rect = envelopeLetter.getBoundingClientRect();
      envelopeLetter.remove();
      Object.assign(envelopeLetter.style, {
        position: "fixed", left: rect.left + "px", top: rect.top + "px",
        bottom: "auto", width: rect.width + "px", height: rect.height + "px",
        transform: "none"
      });
      envelopeLetter.classList.add("invitation-letter-expanded");
      envelopeLetter.setAttribute("aria-hidden", "true");
      document.body.append(envelopeLetter);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const expansion = envelopeLetter.animate([
        { left: rect.left + "px", top: rect.top + "px", width: rect.width + "px", height: rect.height + "px" },
        { left: "0px", top: "0px", width: window.innerWidth + "px", height: window.innerHeight + "px" }
      ], { duration: reduced ? 1 : 1250, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "forwards" });
      expansion.onfinish = () => {
        Object.assign(envelopeLetter.style, { left: "0px", top: "0px", width: window.innerWidth + "px", height: window.innerHeight + "px" });
        expansion.cancel();
        envelopeLetter.classList.add("leaving");
        envelopeLetter.addEventListener("transitionend", event => {
          if (event.target === envelopeLetter && event.propertyName === "opacity") envelopeLetter.remove();
        }, { once: true });
        revealInvitation();
      };
    }
    openInvite.addEventListener("click", () => {
      if (invitationOpening) return;
      invitationOpening = true;
      openInvite.disabled = true;
      openInvite.setAttribute("aria-busy", "true");
      window.scrollTo(0, 0);
      envelopeScreen.classList.add("opening");
      const startExpansion = () => {
        if (envelopeLetter.isConnected && envelopeLetter.parentElement === envelopeArt) expandInvitationLetter();
      };
      envelopeArt.addEventListener("animationend", event => {
        if (event.target === envelopeArt && event.animationName === "envelope-lift") startExpansion();
      }, { once: true });
      window.setTimeout(startExpansion, 2050);
    });
    envelopeScreen.addEventListener("keydown", event => {
      if (event.key === "Escape") event.preventDefault();
    });
  }

  // Try autoplay on arrival. If the browser blocks audible autoplay, retry inside
  // the invitation-opening tap, which is a valid user gesture on mobile browsers.
  const musicButton = document.getElementById("musicBtn");
  const openMusicInvite = document.getElementById("openInvite");
  let backgroundMusic = null;
  let musicOn = false;
  let musicStartPromise = null;

  function getBackgroundMusic() {
    if (!backgroundMusic) {
      backgroundMusic = new Audio("./24_movie_instrumental.mp3");
      backgroundMusic.loop = true;
      backgroundMusic.preload = "auto";
      backgroundMusic.volume = 0.72;
      backgroundMusic.addEventListener("ended", () => { musicOn = false; updateMusicButton(); });
    }
    return backgroundMusic;
  }

  function updateMusicButton(message) {
    if (!musicButton) return;
    musicButton.setAttribute("aria-pressed", String(musicOn));
    musicButton.setAttribute("aria-label", musicOn ? "Turn music off" : "Turn music on");
    const label = musicButton.querySelector(".music-label");
    const icon = musicButton.querySelector(".music-icon");
    if (label) label.textContent = message || (musicOn ? "Music on" : "Music off");
    if (icon) icon.textContent = musicOn ? "♫" : "♪";
  }

  async function startBackgroundMusic() {
    if (musicOn) return true;
    if (musicStartPromise) return musicStartPromise;
    const audio = getBackgroundMusic();
    musicStartPromise = audio.play().then(() => {
      musicOn = true;
      updateMusicButton("Music on");
      return true;
    }).catch(error => {
      musicOn = false;
      updateMusicButton("Tap for music");
      console.info("Autoplay was blocked; music will start after a visitor tap.", error);
      return false;
    }).finally(() => { musicStartPromise = null; });
    return musicStartPromise;
  }

  function stopBackgroundMusic() {
    if (!backgroundMusic) return;
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
    musicOn = false;
    updateMusicButton("Music off");
  }

  if (musicButton) {
    updateMusicButton("Starting music…");
    // Browsers that allow autoplay start the soundtrack immediately.
    void startBackgroundMusic();
    musicButton.addEventListener("click", () => {
      if (musicOn) stopBackgroundMusic();
      else void startBackgroundMusic();
    });
  }

  // The envelope button is the first clear user gesture. Retry here when autoplay
  // was blocked, without delaying or interrupting the original envelope animation.
  if (openMusicInvite) {
    openMusicInvite.addEventListener("click", () => {
      if (!musicOn) void startBackgroundMusic();
    }, { once: true });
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