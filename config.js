/* Fill these values after creating your Supabase project. Never put a service_role key here. */
window.WEDDING_CONFIG = {
  SUPABASE_URL: "https://luulcyiscddtpmsgdkhv.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_L_0tsPQpfQH3I9LmmprE5g_vd8gDxXC",
  GOOGLE_APPS_SCRIPT_URL: "PASTE_YOUR_DEPLOYED_APPS_SCRIPT_WEB_APP_URL_HERE"
};

/* Responsive alignment and music startup for the public invitation. */
(() => {
  const styles = `
    *, *::before, *::after { box-sizing: border-box; }
    html { overflow-x: hidden; scroll-padding-top: 76px; }
    body { min-width: 320px; overflow-x: hidden; }
    img, canvas, video { max-width: 100%; }
    .topbar { height: auto; min-height: 68px; gap: 12px; }
    .topbar .monogram { display: inline-flex; flex: 0 0 48px; align-items: center; justify-content: center; gap: 2px; width: 48px; height: 48px; padding: 0; border: 1px solid #c9b18e; border-radius: 50%; font-size: 19px; line-height: 1; white-space: nowrap; }
    .topbar .monogram span { font-size: .72em; }
    .topbar nav { align-items: center; }
    .topbar nav a, .music-btn { white-space: nowrap; }
    .hero { min-height: max(690px, 100svh); padding: 36px 16px; }
    .hero-content { width: min(100%, 900px); padding: clamp(32px, 7vw, 70px) clamp(12px, 4vw, 36px); }
    .hero h1 { font-size: clamp(42px, 8vw, 94px); line-height: .98; overflow-wrap: anywhere; }
    .hero-date { flex-wrap: wrap; }
    .section { scroll-margin-top: 76px; }
    .couple-names { flex-wrap: wrap; }
    .couple-names > div:not(.amp) { min-width: 0; }
    .detail-card, .rsvp-form, .wish-form, .photo-grid { width: min(100%, 100%); }
    .envelope-screen { min-height: 100svh; height: auto; overflow-y: auto; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: clamp(12px, 3vh, 30px); padding: max(24px, env(safe-area-inset-top)) 18px max(24px, env(safe-area-inset-bottom)); }
    .envelope-copy { position: relative; z-index: 3; inset: auto; width: min(100%, 560px); padding: 12px 8px; }
    .envelope-copy h2 { font-size: clamp(32px, 8vw, 42px); line-height: 1.05; }
    .seal { display: flex; align-items: center; justify-content: center; gap: 3px; flex: 0 0 64px; width: 64px; height: 64px; margin: 18px auto; padding: 0; line-height: 1; text-align: center; border-radius: 50%; }
    .seal span { display: inline-block; line-height: 1; }
    .envelope-art { position: relative; inset: auto; top: auto; transform: none; flex: 0 0 auto; width: min(520px, 86vw); height: clamp(120px, 25vh, 210px); margin: 0 auto; }
    .envelope-screen.opening .envelope-art { transform: translateY(0); }
    .envelope-screen.opened .envelope-art { visibility: hidden; }
    .rsvp-form { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .photo-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    @media (max-width: 700px) {
      .topbar { min-height: 60px; padding: 8px 14px; flex-wrap: wrap; justify-content: space-between; }
      .topbar nav { order: 3; flex: 1 0 100%; justify-content: center; gap: clamp(12px, 4vw, 24px); overflow-x: auto; padding: 2px 0 4px; }
      .topbar nav a, .music-btn { font-size: 10px; }
      .music-btn { padding: 8px 10px; }
      .hero { min-height: max(650px, 100svh); }
      .hero h1 { font-size: clamp(39px, 10.5vw, 64px); letter-spacing: -1px; }
      .hero-date { gap: 10px; font-size: 9px; }
      .hero-date b { padding: 0 14px; font-size: 44px; }
      .couple-names { flex-direction: column; gap: 22px; }
      .couple-names > div:not(.amp) { width: 100%; }
      .couple-names .amp { font-size: 30px; }
      .photo-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
      .photo-grid .photo.tall { grid-row: auto; }
      .photo, .photo.tall { height: clamp(190px, 58vw, 280px); }
      .rsvp-form { grid-template-columns: minmax(0, 1fr); }
      .rsvp-form .full { grid-column: auto; }
      .section { padding: 68px 18px; }
      .envelope-art { width: min(420px, 84vw); }
    }
    @media (max-width: 380px) {
      .topbar nav { gap: 12px; }
      .topbar nav a { font-size: 9px; letter-spacing: .8px; }
      .music-btn { padding: 7px 8px; }
      .hero h1 { font-size: 38px; }
      .hero-date { gap: 7px; }
      .hero-date b { padding: 0 10px; }
      .section { padding-right: 14px; padding-left: 14px; }
      .detail-card { padding: 30px 16px; }
    }
    @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; } }
  `;
  const style = document.createElement('style');
  style.dataset.invitationResponsive = 'true';
  style.textContent = styles;
  document.head.appendChild(style);

  const musicButton = document.querySelector('#musicBtn');
  const openButton = document.querySelector('#openInvite');
  let musicStarted = false;
  if (musicButton) {
    const label = musicButton.querySelector('span:last-child');
    if (label) label.textContent = 'Music on';
    musicButton.setAttribute('aria-label', 'Music is enabled; click to toggle');
    musicButton.addEventListener('click', () => {
      window.setTimeout(() => {
        const isOn = /music\s*on/i.test(musicButton.textContent);
        musicStarted = isOn;
        musicButton.setAttribute('aria-label', isOn ? 'Turn music off' : 'Turn music on');
      }, 0);
    });
  }
  // Start only after the visitor opens the invitation: browsers block unsolicited audio.
  if (openButton && musicButton) {
    openButton.addEventListener('click', () => {
      if (!musicStarted) {
        musicButton.click();
        musicStarted = true;
      }
    });
  }

  // Ease the soundtrack from a quiet introduction to a comfortable medium, then fuller volume.
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (AudioContextClass?.prototype && !AudioContextClass.prototype.__invitationGainRamp) {
    const createGain = AudioContextClass.prototype.createGain;
    AudioContextClass.prototype.createGain = function () {
      const node = createGain.call(this);
      window.setTimeout(() => {
        try {
          const gain = node.gain;
          const now = this.currentTime;
          gain.cancelScheduledValues(now);
          gain.setValueAtTime(0.012, now);
          gain.linearRampToValueAtTime(0.035, now + 4);
          gain.linearRampToValueAtTime(0.06, now + 10);
        } catch (_) { /* Preserve native playback if audio automation is unavailable. */ }
      }, 0);
      return node;
    };
    AudioContextClass.prototype.__invitationGainRamp = true;
  }
})();
