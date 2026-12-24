import {filmArt} from './scenes.js';

export const $=s=>document.querySelector(s);
export const icon=id=>`<svg class="i" aria-hidden="true"><use href="#${id}"/></svg>`;
export const portrait=id=>`<img src="./art/${id}.webp" alt="" draggable="false">`;
const shots=[
  ['Nia','Moon Pier  /  Aster','The night our first pear tree flowered, Grandad took me down to the ice. He wanted to show me the stars beneath our feet.'],
  ['Tess','Listening Post','Hang on, Nia. I’ve got a call coming through the ice. One short pulse, one long one. And a much smaller voice calling back.'],
  ['Nia','Below the ice','A baby glass whale! She’s following her mum’s call, but the ice has closed between them. She keeps coming back to the pier.'],
  ['Pip','Meridian  /  Rescue team','Let’s light a path. Each machine takes two settings, x and y. We need one pair that works for both readings. I’ll help you find it.']
];
let at,elapsed,last,frame,paused,finish;
const host=$('#opening');
export function intro(motion,callback){
  $('main').hidden=true;
  host.hidden=false;
  paused=!motion;
  finish=callback;
  show(0);
}
function show(i) {
  cancelAnimationFrame(frame);
  if(i>=shots.length) {
    host.hidden=true;
    $('#screen').replaceChildren();
    $('main').hidden=false;
    finish();
    return;
  }
  at=Math.max(0,i);
  elapsed=0;
  const [who,place,line]=shots[at];
  $('#screen').innerHTML=filmArt(at)+(at===0?'<div class="titles"><span>MERIDIAN</span><strong>The Glass Sea</strong></div>':'');
  $('#line').innerHTML=portrait(who.toLowerCase())+`<div><b>${who}</b><small>${place}</small><p>${line}</p></div>`;
  $('#reel').innerHTML=shots.map((_,i)=>`<span class="${i===at?'now':i<at?'past':''}"></span>`).join('');
  $('[data-do=prev]').disabled=at===0;
  $('[data-do=advance]').innerHTML=(at===shots.length-1?'To the pier':'Next')+icon('arrow');
  host.style.setProperty('--elapsed','0%');
  sync();
}
function tick(now) {
  elapsed+=Math.min(100,now-last);
  last=now;
  if(elapsed>=8300) return show(at+1);
  host.style.setProperty('--elapsed',elapsed/83+'%');
  frame=requestAnimationFrame(tick);
}
function sync(){
  cancelAnimationFrame(frame);
  host.classList.toggle('paused',paused||document.hidden);
  $('[data-do=pause]').innerHTML=paused?icon('play')+' Play':icon('pause')+' Pause';
  if(!paused && !document.hidden) {
    last=performance.now();
    frame=requestAnimationFrame(tick);
  }
}
export function filmAction(a){
  if(a==='advance') show(at+1);
  if(a==='skip') show(shots.length);
  if(a==='prev') show(at-1);
  if(a==='pause'){paused=!paused;sync();}
}
document.addEventListener('visibilitychange',()=>{if(!host.hidden) sync();});
