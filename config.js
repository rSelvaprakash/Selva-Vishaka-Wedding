/* Fill these values after creating your Supabase project. Never put a service_role key here. */
window.WEDDING_CONFIG = {
  SUPABASE_URL: "https://luulcyiscddtpmsgdkhv.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_L_0tsPQpfQH3I9LmmprE5g_vd8gDxXC",
  GOOGLE_APPS_SCRIPT_URL: "PASTE_YOUR_DEPLOYED_APPS_SCRIPT_WEB_APP_URL_HERE"
};

/* Responsive alignment and music startup for the public invitation. */
(() => {
  const styles = `
    .couple-names strong .degree { display: inline; margin-left: 8px; font: 600 11px "DM Sans", sans-serif; letter-spacing: .5px; color: #8d6845; white-space: nowrap; }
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
    .hero h1 .name-line { display: block; white-space: nowrap; }
    .hero h1 .name-amp { color: #b38a58; font-weight: 400; }
    .hero-date { flex-wrap: wrap; }
    .section { scroll-margin-top: 76px; }
    .couple-names { flex-wrap: wrap; }
    .couple-names > div:not(.amp) { min-width: 0; }
    .detail-card, .rsvp-form, .wish-form, .photo-grid { width: min(100%, 100%); }
    .venue-section { background: #f9f5ee; }
    .venue-layout { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(260px, .85fr); gap: clamp(24px, 5vw, 56px); max-width: 1000px; margin: 38px auto 0; text-align: left; }
    .venue-map { min-height: 360px; overflow: hidden; border: 1px solid #d9c6a9; background: #eee3d4; }
    .venue-map iframe { display: block; width: 100%; height: 100%; min-height: 360px; border: 0; }
    .venue-link { display: inline-flex; align-items: center; gap: 7px; color: #805b3b; font-size: 13px; font-weight: 600; }
    .venue-link svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round; stroke-width: 1.8; }
    .venue-notes { align-self: center; }
    .venue-notes h3 { margin: 10px 0; color: #4f3928; font: 600 27px "Cormorant Garamond", serif; }
    .venue-notes p { color: #68523f; font-size: 14px; line-height: 1.8; }
    .venue-logistics { margin-top: 30px; padding-top: 18px; border-top: 1px solid #d9c6a9; }
    .whatsapp-share-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 46px; padding: 14px 22px; background: #218c58; color: #fff; font: 500 11px "DM Sans", sans-serif; letter-spacing: 1px; text-decoration: none; text-transform: uppercase; transition: background .2s ease, transform .2s ease; }
    .whatsapp-share-btn:hover { background: #176f45; transform: translateY(-2px); }
    .whatsapp-share-btn:focus-visible { outline: 2px solid #218c58; outline-offset: 4px; }
    .additional-event { margin-top: 26px; padding-top: 8px; }
    .additional-event h3 { margin: 10px 0; }
    html.invitation-locked, body.invitation-locked { overflow: hidden; }
    .envelope-screen { min-height: 100svh; height: auto; overflow-y: auto; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: clamp(12px, 3vh, 30px); padding: max(24px, env(safe-area-inset-top)) 18px max(24px, env(safe-area-inset-bottom)); transition: opacity .95s cubic-bezier(.22, 1, .36, 1), visibility 0s linear .95s; }
    .envelope-screen.opened { transition: opacity .95s cubic-bezier(.22, 1, .36, 1), visibility 0s linear .95s; }
    body.invitation-locked .hero-content { opacity: 0; transform: translateY(20px); }
    .hero-content { transition: opacity 1s cubic-bezier(.22, 1, .36, 1), transform 1.1s cubic-bezier(.22, 1, .36, 1); }
    .envelope-copy { position: relative; z-index: 3; inset: auto; width: min(100%, 560px); padding: 12px 8px; transition: opacity .7s ease, transform .9s cubic-bezier(.22, 1, .36, 1); }
    .envelope-copy h2 { font-size: clamp(32px, 8vw, 42px); line-height: 1.05; }
    .seal { display: flex; align-items: center; justify-content: center; gap: 3px; flex: 0 0 64px; width: 64px; height: 64px; margin: 18px auto; padding: 0; line-height: 1; text-align: center; border-radius: 50%; }
    .seal span { display: inline-block; line-height: 1; }
    .envelope-art { position: relative; inset: auto; top: auto; transform: none; flex: 0 0 auto; width: min(520px, 86vw); height: clamp(120px, 25vh, 210px); margin: 0 auto; perspective: 1200px; }
    .envelope-back { z-index: 0; }
    .envelope-letter { position: absolute; z-index: 1; left: 8%; bottom: 7%; display: flex; flex-direction: column; justify-content: center; align-items: center; width: 84%; height: 80%; overflow: hidden; border: 1px solid #e8ddcb; background: #fffaf2; box-shadow: 0 5px 18px #6b50301c; color: #96785a; opacity: 0; transform: translateY(54%) scale(.94); transition: transform 1.35s cubic-bezier(.16, 1, .3, 1) .18s, opacity .35s ease .18s; }
    .letter-preview { display: flex; flex-direction: column; align-items: center; gap: clamp(8px, 2vh, 20px); width: min(100% - 40px, 600px); text-align: center; opacity: 0; transform: translateY(12px); transition: opacity .55s ease .25s, transform .7s cubic-bezier(.22, 1, .36, 1) .25s; }
    .letter-preview p { margin: 0; font: 600 10px "DM Sans", sans-serif; letter-spacing: 3px; color: #a47b4e; }
    .letter-preview h3 { margin: 0; color: #594333; font: 500 clamp(20px, 6vw, 52px)/1 "Cormorant Garamond", serif; }
    .letter-preview h3 em { color: #b38a58; font-weight: 400; }
    .letter-preview span { color: #876d57; font: italic clamp(14px, 3vw, 22px) "Cormorant Garamond", serif; }
    .letter-preview i { color: #b78d59; font-size: 17px; font-style: normal; }
    .envelope-letter.invitation-letter-expanded { position: fixed; z-index: 60; bottom: auto; overflow: hidden; border-color: transparent; background: radial-gradient(ellipse at center, #fbf7ef 0%, #e9ddcc 100%); box-shadow: none; opacity: 1; transform: none; transition: opacity 1.1s cubic-bezier(.22, 1, .36, 1); pointer-events: none; }
    .envelope-letter.invitation-letter-expanded .letter-preview { opacity: 1; transform: translateY(0); transition-delay: 0s; }
    .envelope-letter.invitation-letter-expanded.leaving { opacity: 0; }
    .envelope-front { z-index: 2; }
    .envelope-flap { z-index: 3; transform-origin: top center; transform-style: preserve-3d; backface-visibility: hidden; transition: transform 1.15s cubic-bezier(.22, 1, .36, 1); }
    .envelope-screen.opening .envelope-copy { opacity: 0; transform: translateY(-18px) scale(.985); transition-delay: .15s; }
    .envelope-screen.opening .envelope-letter { opacity: 1; transform: translateY(-48%) scale(1); }
    .envelope-screen.opening .letter-preview { opacity: .8; transform: translateY(0); }
    .envelope-screen.opening .envelope-flap { transform: rotateX(180deg); }
    .envelope-screen.opening .envelope-art { animation: envelope-lift 1.8s cubic-bezier(.22, 1, .36, 1) both; }
    .envelope-screen.opening #openInvite { pointer-events: none; }
    .envelope-screen.opened { opacity: 0; visibility: hidden; pointer-events: none; }
    .envelope-screen.opened .envelope-art { visibility: hidden; }
    .gold-btn:focus-visible { outline: 2px solid #b78d59; outline-offset: 4px; }
    @keyframes envelope-lift { 45% { transform: translateY(-8px) scale(1.025); } 100% { transform: translateY(0) scale(1); } }
    .rsvp-form { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .photo-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    @media (max-width: 700px) {
      .topbar { min-height: 60px; padding: 8px 14px; flex-wrap: wrap; justify-content: space-between; }
      .topbar nav { order: 3; flex: 1 0 100%; justify-content: center; gap: clamp(12px, 4vw, 24px); overflow-x: auto; padding: 2px 0 4px; }
      .topbar nav a, .music-btn { font-size: 10px; }
      .music-btn { padding: 8px 10px; }
      .hero { min-height: max(650px, 100svh); }
      .hero h1 { font-size: clamp(39px, 10.5vw, 64px); letter-spacing: -1px; }
      .hero h1 .name-line { white-space: normal; }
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
      .venue-layout { grid-template-columns: minmax(0, 1fr); gap: 24px; }
      .venue-map, .venue-map iframe { min-height: 300px; }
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
    @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; animation-delay: 0ms !important; transition-delay: 0ms !important; } }
  `;
  const style = document.createElement('style');
  style.dataset.invitationResponsive = 'true';
  style.textContent = styles;
  document.head.appendChild(style);
  document.documentElement.classList.add('invitation-locked');
  document.body.classList.add('invitation-locked');
  document.querySelectorAll('header.topbar, main, footer').forEach(section => { section.inert = true; });
  window.scrollTo(0, 0);

  const applyInvitationContent = () => {
    const heroNames = document.querySelector('.hero h1');
    if (heroNames) {
      heroNames.innerHTML = '<span class="name-line">Selva</span><span class="name-line name-amp">&amp;</span><span class="name-line">Vishaka</span>';
    }
    const groomName = document.querySelector('#story .couple-names > div:not(.amp) strong');
    if (groomName) groomName.innerHTML = 'R. Selva Prakash <span class="degree">MCA</span>';
    const groomDetails = document.querySelectorAll('#story .couple-names > div:not(.amp) span:not(.degree)');
    if (groomDetails[0]) groomDetails[0].textContent = 'Team Lead';
    if (groomDetails[1]) groomDetails[1].textContent = 'Sandy Berhad, Malaysia';
    const brideName = document.querySelector('#story .couple-names > div:last-child strong');
    if (brideName) brideName.innerHTML = 'R. Vishaka Priyadharshini <span class="degree">MSc CS</span>';
    const brideDetails = document.querySelectorAll('#story .couple-names > div:last-child span:not(.degree)');
    if (brideDetails[0]) brideDetails[0].textContent = 'Software Engineer';
    if (brideDetails[1]) brideDetails[1].textContent = 'Tata Consultancy Services, Chennai';
    const footerNames = document.querySelector('footer > p:first-of-type');
    if (footerNames) footerNames.textContent = 'Selva Prakash & Vishaka Priyadharshini';
    document.title = 'Selva Prakash & Vishaka Priyadharshini — Wedding Invitation';
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', 'Selva Prakash & Vishaka Priyadharshini — Wedding Invitation');
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', 'Selva Prakash & Vishaka Priyadharshini — Wedding Invitation');

    const detailCard = document.querySelector('.detail-card');
    if (detailCard && !detailCard.querySelector('.additional-event')) {
      const event = document.createElement('div');
      event.className = 'additional-event';
      event.innerHTML = '<div class="rule"></div><p class="eyebrow">RECEPTION &amp; ENGAGEMENT</p><h3>Tuesday, 19 January 2027</h3><p>We look forward to celebrating with you.</p>';
      detailCard.appendChild(event);
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyInvitationContent, { once: true });
  else applyInvitationContent();

  const musicButton = document.querySelector('#musicBtn');
  const openButton = document.querySelector('#openInvite');
  let musicStarted = false;
  if (musicButton) {
    const label = musicButton.querySelector('span:last-child');
    if (label) label.textContent = 'Music off';
    musicButton.setAttribute('aria-label', 'Turn music on');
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

})();
