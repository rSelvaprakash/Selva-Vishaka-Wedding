const $=s=>document.querySelector(s);
const cfg=window.WEDDING_CONFIG||{};
const configured=()=>cfg.SUPABASE_URL?.startsWith('https://')&&!cfg.SUPABASE_URL.includes('YOUR-PROJECT')&&cfg.SUPABASE_ANON_KEY&&!cfg.SUPABASE_ANON_KEY.includes('YOUR_');
let db=null;
if(configured()&&window.supabase?.createClient) db=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);
const weddingDate=new Date('2027-01-20T09:15:00+05:30');
function tick(){let ms=Math.max(0,weddingDate-Date.now()),d=Math.floor(ms/86400000),h=Math.floor(ms/3600000)%24,m=Math.floor(ms/60000)%60,s=Math.floor(ms/1000)%60;$('#countdown').innerHTML=`<div><b>${d}</b><span>DAYS</span></div><i>:</i><div><b>${h}</b><span>HOURS</span></div><i>:</i><div><b>${m}</b><span>MINUTES</span></div><i>:</i><div><b>${s}</b><span>SECONDS</span></div>`}tick();setInterval(tick,1000);
const whatsappShare=$('#whatsappShare');
if(whatsappShare){
  const invitationUrl=new URL(window.location.href);
  invitationUrl.hash='';
  invitationUrl.search='';
  const shareText=`You're invited to Selva & Vishaka's wedding on 20 January 2027 at Akilandeshwari Thirumana Mahal A/C, Manapparai. ${invitationUrl.href}`;
  whatsappShare.href=`https://wa.me/?text=${encodeURIComponent(shareText)}`;
}
const envelopeScreen=$('#envelopeScreen');
const envelopeArt=envelopeScreen.querySelector('.envelope-art');
const envelopeLetter=envelopeScreen.querySelector('.envelope-letter');
const openInvite=$('#openInvite');
const invitationHeading=$('.hero h1');
let invitationOpening=false;
function revealInvitation(){
  document.documentElement.classList.remove('invitation-locked');
  document.body.classList.remove('invitation-locked');
  document.body.classList.add('invitation-visible');
  document.querySelectorAll('header.topbar, main, footer').forEach(section=>{section.inert=false});
  envelopeScreen.setAttribute('aria-hidden','true');
  envelopeScreen.inert=true;
  envelopeScreen.classList.add('opened');
}
function expandInvitationLetter(){
  const rect=envelopeLetter.getBoundingClientRect();
  envelopeLetter.remove();
  Object.assign(envelopeLetter.style,{
    position:'fixed',
    left:`${rect.left}px`,
    top:`${rect.top}px`,
    bottom:'auto',
    width:`${rect.width}px`,
    height:`${rect.height}px`,
    transform:'none'
  });
  envelopeLetter.classList.add('invitation-letter-expanded');
  envelopeLetter.setAttribute('aria-hidden','true');
  document.body.append(envelopeLetter);
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const expansion=envelopeLetter.animate([
    {left:`${rect.left}px`,top:`${rect.top}px`,width:`${rect.width}px`,height:`${rect.height}px`},
    {left:'0px',top:'0px',width:`${window.innerWidth}px`,height:`${window.innerHeight}px`}
  ],{duration:reducedMotion?1:1250,easing:'cubic-bezier(.22, 1, .36, 1)',fill:'forwards'});
  expansion.onfinish=()=>{
    Object.assign(envelopeLetter.style,{left:'0px',top:'0px',width:`${window.innerWidth}px`,height:`${window.innerHeight}px`});
    expansion.cancel();
    envelopeLetter.classList.add('leaving');
    envelopeLetter.addEventListener('transitionend',event=>{
      if(event.target===envelopeLetter&&event.propertyName==='opacity')envelopeLetter.remove();
    },{once:true});
    revealInvitation();
  };
}
openInvite.focus({preventScroll:true});
envelopeScreen.addEventListener('transitionend',event=>{
  if(event.target===envelopeScreen&&event.propertyName==='opacity'&&envelopeScreen.classList.contains('opened')){
    invitationHeading.focus({preventScroll:true});
  }
});
openInvite.addEventListener('click',()=>{
  if(invitationOpening)return;
  invitationOpening=true;
  openInvite.disabled=true;
  openInvite.setAttribute('aria-busy','true');
  window.scrollTo(0,0);
  envelopeScreen.classList.add('opening');
  let expandFallback;
  const startExpansion=()=>{
    if(envelopeLetter.isConnected&&envelopeLetter.parentElement===envelopeArt){
      window.clearTimeout(expandFallback);
      expandInvitationLetter();
    }
  };
  envelopeArt.addEventListener('animationend',event=>{
    if(event.target===envelopeArt&&event.animationName==='envelope-lift')startExpansion();
  },{once:true});
  expandFallback=window.setTimeout(startExpansion,2100);
});
const musicButton=$('#musicBtn');
const backgroundMusic=new Audio('./24_movie_instrumental.mp3');
backgroundMusic.loop=true;
let musicOn=false,playbackAttempt=0;
function setMusicState(on,label=on?'Music on':'Music off'){musicOn=on;musicButton.innerHTML=`${on?'■':'♪'} <span>${label}</span>`;musicButton.setAttribute('aria-label',on?'Turn music off':'Turn music on')}
function music(start){
  const attempt=++playbackAttempt;
  if(!start){backgroundMusic.pause();backgroundMusic.currentTime=0;setMusicState(false);return}
  setMusicState(true);
  backgroundMusic.play().catch(error=>{
    if(attempt!==playbackAttempt)return;
    setMusicState(false,'Music unavailable');
    console.error('Unable to play wedding music',error);
  });
}
musicButton.addEventListener('click',()=>music(!musicOn));
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]))}
function makeId(){if(window.crypto&&typeof window.crypto.randomUUID==='function')return 'SV-'+window.crypto.randomUUID().replaceAll('-','').slice(0,10).toUpperCase();const bytes=new Uint8Array(5);if(window.crypto&&window.crypto.getRandomValues)window.crypto.getRandomValues(bytes);else for(let i=0;i<bytes.length;i++)bytes[i]=Math.floor(Math.random()*256);return 'SV-'+Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('').toUpperCase()}
function sheetSend(kind,payload){if(!cfg.GOOGLE_APPS_SCRIPT_URL||cfg.GOOGLE_APPS_SCRIPT_URL.includes('PASTE_'))return;try{const frame=document.createElement('iframe');frame.name='sheet_sink_'+Date.now();frame.hidden=true;document.body.appendChild(frame);const form=document.createElement('form');form.method='POST';form.action=cfg.GOOGLE_APPS_SCRIPT_URL;form.target=frame.name;form.style.display='none';const input=document.createElement('input');input.name='payload';input.value=JSON.stringify({kind,...payload});form.appendChild(input);document.body.appendChild(form);form.submit();setTimeout(()=>{form.remove();frame.remove()},1000)}catch(e){console.warn('Google Sheets sync failed',e)}}
