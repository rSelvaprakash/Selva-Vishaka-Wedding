const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync('app.js','utf8');
function node(){
  const handlers={};const attributes={};const classes=new Set();
  return {handlers,attributes,style:{},hidden:false,inert:false,disabled:false,textContent:'',innerHTML:'',
    addEventListener(type,fn){(handlers[type]??=[]).push(fn)},
    setAttribute(k,v){attributes[k]=v},
    classList:{add(...xs){xs.forEach(x=>classes.add(x))},remove(...xs){xs.forEach(x=>classes.delete(x))},contains(x){return classes.has(x)}},
    focus(){this.focused=true},remove(){this.removed=true},
    async fire(type,ev={}){for(const fn of handlers[type]||[]) await fn(ev)}
  };
}
function setup(reduced, now){
 const units=Object.fromEntries(['days','hours','minutes','seconds'].map(x=>[x,node()]));
 const ids=Object.fromEntries(['countdown','whatsappShare','envelopeScreen','openInvite','heroTitle','musicBtn'].map(x=>[x,node()]));
 const art=node(),letter=node(),body=node(),root=node(),header=node(),main=node(),footer=node(),skip=node();
 const sections=[header,main,footer,skip];
 ids.countdown.querySelector=s=>units[s.match(/"([^"]+)"/)[1]];
 ids.envelopeScreen.querySelector=s=>s==='.envelope-art'?art:letter;
 letter.isConnected=true;letter.parentElement=art;
 letter.getBoundingClientRect=()=>({left:50,top:60,width:200,height:100});
 let animation;
 letter.animate=()=>animation={cancel(){}};
 body.append=el=>{el.parentElement=body};
 const intervals=[],timeouts=[];
 let play=0,pause=0;
 const document={body,documentElement:root,getElementById:id=>ids[id],querySelector:s=>s==='#musicBtn'?ids.musicBtn:{href:'https://www.selvawedsvishaka.com/'},querySelectorAll:()=>sections};
 const window={setInterval:fn=>{intervals.push(fn);return 1},clearInterval(){},setTimeout:fn=>{timeouts.push(fn);return timeouts.length},clearTimeout(){},matchMedia:()=>({matches:reduced}),innerWidth:390,innerHeight:844,scrollTo(){}};
 class MockDate extends Date{static now(){return +new Date(now)}}
 class MockAudio{play(){play++;return Promise.resolve()}pause(){pause++}}
 vm.runInNewContext(source,{document,window,URL,Date:MockDate,Audio:MockAudio,requestAnimationFrame:fn=>fn(),console});
 return {ids,art,letter,body,root,sections,units,intervals,timeouts,get animation(){return animation},get play(){return play},get pause(){return pause}};
}
test('countdown and canonical share initialize without playing audio',()=>{
 const s=setup(false,'2027-01-19T09:14:55+05:30');
 assert.deepEqual(Object.values(s.units).map(x=>x.textContent),['1','00','00','05']);
 assert.equal(s.play,0);
 assert.match(decodeURIComponent(s.ids.whatsappShare.href),/https:\/\/www.selvawedsvishaka.com\//);
 assert.ok(s.sections.every(x=>x.inert));
 assert.ok(s.ids.openInvite.focused);
});
test('reduced motion reveals immediately and music remains a user-gesture control',async()=>{
 const s=setup(true,'2027-01-20T00:00:00+05:30');
 await s.ids.openInvite.fire('click');
 assert.ok(s.ids.envelopeScreen.classList.contains('opened'));
 assert.ok(s.sections.every(x=>!x.inert));
 assert.ok(s.ids.heroTitle.focused);
 assert.equal(s.play,1);
 await s.ids.musicBtn.fire('click');
 assert.equal(s.pause,1);
 assert.equal(s.ids.musicBtn.attributes['aria-pressed'],'false');
});
test('animated envelope expands then unlocks the invitation',async()=>{
 const s=setup(false,'2027-01-20T00:00:00+05:30');
 await s.ids.openInvite.fire('click');
 assert.ok(s.ids.envelopeScreen.classList.contains('opening'));
 await s.art.fire('animationend',{target:s.art,animationName:'envelope-lift'});
 assert.ok(s.animation);
 s.animation.onfinish();
 assert.ok(s.ids.envelopeScreen.classList.contains('opened'));
 assert.ok(s.sections.every(x=>!x.inert));
 assert.ok(s.ids.heroTitle.focused);
});
test('countdown ends at zero after wedding starts',()=>{
 const s=setup(false,'2027-01-20T09:16:00+05:30');
 assert.deepEqual(Object.values(s.units).map(x=>x.textContent),['0','00','00','00']);
 assert.equal(s.intervals.length,0);
});
