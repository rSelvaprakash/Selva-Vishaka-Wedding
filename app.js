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
  if (countdown && weddingDate > Date.now()) countdownTimer = window.setInterval(updateCountdown, 1000);
  updateCountdown();

  const share = document.getElementById("whatsappShare");
  if (share) {
    const url = new URL(document.querySelector('link[rel="canonical"]').href);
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
    envelopeScreen.hidden = false;
    document.documentElement.classList.add("invitation-locked");
    document.body.classList.add("invitation-locked");
    document.querySelectorAll("header.topbar, main, footer, .skip-link").forEach(section => { section.inert = true; });
    openInvite.focus({ preventScroll: true });
    function revealInvitation() {
      // Cross-fade the expanded paper into the page instead of exposing the page abruptly.
      document.documentElement.classList.remove("invitation-locked");
      document.body.classList.remove("invitation-locked");
      document.body.classList.add("invitation-revealing");
      document.querySelectorAll("header.topbar, main, footer, .skip-link").forEach(section => { section.inert = false; });
      invitationHeading?.focus({ preventScroll: true });
      envelopeScreen.setAttribute("aria-hidden", "true");
      envelopeScreen.inert = true;
      envelopeScreen.classList.add("opened");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => document.body.classList.add("invitation-revealed"));
      });
      window.setTimeout(() => {
        document.body.classList.remove("invitation-revealing", "invitation-revealed");
        envelopeScreen.hidden = true;
      }, 1500);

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
      if (typeof envelopeLetter.animate !== "function") { envelopeLetter.remove(); revealInvitation(); return; }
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
        window.setTimeout(() => envelopeLetter.remove(), 1500);
        revealInvitation();
      };
    }
    openInvite.addEventListener("click", () => {
      if (invitationOpening) return;
      invitationOpening = true;
      openInvite.disabled = true;
      openInvite.setAttribute("aria-busy", "true");
      window.scrollTo(0, 0);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { revealInvitation(); return; }
      envelopeScreen.classList.add("opening");
      let fallback;
      const startExpansion = () => {
        window.clearTimeout(fallback);
        if (envelopeLetter.isConnected && envelopeLetter.parentElement === envelopeArt) expandInvitationLetter();
      };
      envelopeArt.addEventListener("animationend", event => {
        if (event.target === envelopeArt && event.animationName === "envelope-lift") startExpansion();
      }, { once: true });
      fallback = window.setTimeout(startExpansion, 2050);
    });
    envelopeScreen.addEventListener("keydown", event => {
      if (event.key === "Escape") event.preventDefault();
      if (event.key === "Tab") { event.preventDefault(); openInvite.focus({preventScroll:true}); }
    });
  }


  // Preserve the existing invitation music control; start only after a user gesture.
const musicButton=document.querySelector('#musicBtn');
let backgroundMusic;
function getBackgroundMusic(){
  if (!backgroundMusic) { backgroundMusic=new Audio('./24_movie_instrumental.mp3'); backgroundMusic.loop=true; }
  return backgroundMusic;
}
let musicOn=false,playbackAttempt=0;
function setMusicState(on,label=on?'Music on':'Music off'){musicOn=on;musicButton.innerHTML=`${on?'■':'♪'} <span>${label}</span>`;musicButton.setAttribute('aria-label',on?'Turn music off':'Turn music on');musicButton.setAttribute('aria-pressed',String(on))}
function music(start){
  const attempt=++playbackAttempt;
  const backgroundMusic=getBackgroundMusic();
  if(!start){backgroundMusic.pause();backgroundMusic.currentTime=0;setMusicState(false);return}
  setMusicState(true);
  backgroundMusic.play().catch(error=>{
    if(attempt!==playbackAttempt)return;
    setMusicState(false,'Music unavailable');
    console.error('Unable to play wedding music',error);
  });
}
musicButton.addEventListener('click',()=>music(!musicOn));

  openInvite?.addEventListener("click",()=>{if(!musicOn)music(true)},{once:true});
})();
