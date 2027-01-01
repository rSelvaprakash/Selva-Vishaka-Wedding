const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const app=fs.readFileSync('app.js','utf8');
const css=fs.readFileSync('styles.css','utf8');
test('employers and qualifications without job titles, music control and navigation',()=>{
  assert.match(html,/Sancy Berhad, Malaysia/);
  assert.doesNotMatch(html,/Team Lead|Software Engineer/i);
  assert.match(html,/<span class="degree">MCA<\/span>/);
  assert.match(html,/<span class="degree">MSc CS<\/span>/);
  assert.match(html,/Tata Consultancy Services, Chennai/);
  assert.match(html,/class="topbar"/);
  assert.match(html,/class="music-btn"/);
  assert.doesNotMatch(html,/Sandy Berhad|class="site-header"|id="menuToggle"/);
});
test('Our Journey links to the two voices and their shared invitation in plain HTML',()=>{
  assert.match(html,/href="#journey">Our Journey<\/a>/);
  const journey=html.match(/<section[^>]*id="journey"[^>]*>([\s\S]*?)<\/section>/)[1];
  const voices=[...journey.matchAll(/<figcaption>([^<]+)<\/figcaption>\s*<blockquote>([^<]+)<\/blockquote>/g)];
  assert.deepEqual(voices.map(([,name,quote])=>[name,quote]),[
    ['Selva','“I thought it was just another day at the office.”'],
    ['Vishaka','“I thought I was just there for an interview.”']
  ]);
  const story=journey.replace(/<[^>]*>/g,'').replace(/\s+/g,' ');
  assert.match(story,/One day, two stories\./);
  assert.match(story,/We became colleagues, then friends, then fell in love\./);
  assert.match(story,/Somewhere along the way, ‘See you tomorrow’ turned into ‘How about forever\?’/);
  assert.match(story,/Her invitation was for an interview\. Yours is for our wedding\./);
  assert.doesNotMatch(journey,/<img\b|journey-photo|journey-caption|job changes/i);
});
test('the venue photo remains without personal photos or a gallery',()=>{
  for(const id of ['home','journey','countdown','celebration','venue','envelopeScreen']) assert.match(html,new RegExp('id="'+id+'"'));
  const images=[...html.matchAll(/src="(images\/[^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(images,['images/wedding-venue.jpg']);
  assert.match(html,/<div class="venue-photo">\s*<img src="images\/wedding-venue\.jpg"/);
  assert.doesNotMatch(html,/VENUE INSPIRATION|photo-1519167758481-83f550bb49b3/);
  assert.doesNotMatch(html,/id="gallery"|href="#gallery"|memory-gallery/);
  assert.doesNotMatch(css,/\.memory-gallery|\.memory-photo|\.gallery-heading/);
  for(const image of images)assert.ok(fs.existsSync(image),image);
});
test('all fragment links target existing unique IDs',()=>{
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  for(const [,target] of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(target),target);
});
test('date and time agree across structured metadata, countdown, calendar and event card',()=>{
  const data=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1]);
  assert.equal(data.startDate,'2027-01-20T09:15:00+05:30');
  assert.equal(data.endDate,'2027-01-20T10:15:00+05:30');
  assert.match(app,/2027-01-20T09:15:00\+05:30/);
  assert.match(html,/9:15 AM – 10:15 AM/);
  const link=html.match(/href="(https:\/\/calendar.google.com[^"]+)"/)[1].replaceAll('&amp;','&');
  const params=new URL(link).searchParams;
  assert.equal(params.get('dates'),'20270120T091500/20270120T101500');
  assert.equal(params.get('ctz'),'Asia/Kolkata');
});
test('frontend-only; no retired service or guest form code',()=>{
  assert.doesNotMatch(html+app+css,/supabase|qrcode|google_apps_script|rsvp-form|wish-form|<form\b/i);
  for(const f of ['admin.html','admin.js','config.js','supabase-schema.sql','google-sheets.gs','invitation.js'])assert.ok(!fs.existsSync(f),f);
});
test('SEO uses canonical production domain',()=>{
  assert.match(html,/rel="canonical" href="https:\/\/www.selvawedsvishaka.com\/"/);
  assert.match(fs.readFileSync('robots.txt','utf8'),/Sitemap: https:\/\/www.selvawedsvishaka.com\/sitemap.xml/);
  assert.match(fs.readFileSync('sitemap.xml','utf8'),/<loc>https:\/\/www.selvawedsvishaka.com\/<\/loc>/);
  assert.doesNotMatch(html,/selva-vishaka-wedding\.vercel\.app/);
});
