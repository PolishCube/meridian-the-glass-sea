// Original 800 × 440 stage art. Each inline stage has its own paint servers,
// since several thumbnails and the full-size scene can be visible together.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const group=(x,y,s,art)=>`<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
const dot=(x,y,r,c,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${extra}/>`;
const box=(x,y,w,h,r,fill,stroke='none',sw=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const gradient=(id,colours,radial=false)=>{
  const tag=radial?'radialGradient':'linearGradient';
  return `<${tag} id="_${id}" ${radial?'':'x2="0" y2="1"'}>${colours.map((c,i)=>`<stop offset="${i/(colours.length-1)}" stop-color="${c}"/>`).join('')}</${tag}>`;
};
const mint='#65ffeb', gold='#ffbf6f', ink='#081831', steel='url(#_metal)', cyan='url(#_glass)';
function defs(id) {
  const palette={
    bell:['#90ede7','#185481','#101e46'],post:['#4ebac4','#264176','#101c3f'],
    kelp:['#9effda','#0b828c','#092b43'],mill:['#7cb0ff','#284690','#161a48'],
    gate:['#abeaff','#3874ac','#111940'],chart:['#705791','#272561','#101633'],
    reef:['#ffafcd','#6f4aad','#241954'],trench:['#42619b','#122250','#050c22'],
    crossing:['#73e6ea','#25467a','#111735']
  };
  return '<defs>'+gradient('depth',palette[id]||['#0c1e4d','#6f5aa1','#ffb184'])+
    gradient('metal',['#efffff','#98b8d3','#506988','#2b405f'])+
    gradient('glass',['#acfdf4','#30bfcd','#236da6','#23336a'])+
    gradient('whale',['#8afff3','#45badd','#5766cd','#4c398a'])+
    gradient('belly',['#8bbfee','#e0fdfe'])+gradient('sun',['#fffcd2','#ffc378','#e5768e'])+
    gradient('coral',['#ffe3b0','#ff7b81','#962f69'])+
    gradient('glow',['#adfffdbb','#49eff34a','#50f7f800'],true)+
    gradient('light',['#fff6aece','#ffca6d55','#ff9b4900'],true)+
    gradient('ice',['#e2fffb','#7dd9f6','#3597cd','#454493'])+
    gradient('sea',['#5488b9','#183768','#101830'])+'</defs>';
}
function whale(x,y,s,flip=false) {
  return `<g transform="translate(${x} ${y}) scale(${flip?-s:s},${s})"><g class="swim">
    <path fill="url(#_whale)" stroke="#222968" stroke-width="3" d="M-78 8Q-133 12-156-21Q-162-54-202-51Q-192-24-168-18Q-192-21-209 1Q-173 11-155-7Q-118 43-62 42Z"/>
    <path fill="#4293d4" d="M-57-23Q-78-49-103-40Q-87-29-86-6Z"/>
    <path d="M-142 6C-65-2-65-69 54-57C137-49 139 24 73 47C-24 79-101 26-142 6Z" fill="url(#_whale)" stroke="#14265b" stroke-width="3"/>
    <path d="M-106 14Q-23 56 113 10Q100 48 16 57Q-54 52-106 14Z" fill="url(#_belly)"/>
    <path fill="none" stroke="#4667a0" stroke-linecap="round" stroke-width="2.5" d="M43 24Q85 27 112 10M33 34Q76 37 101 22M24 45Q61 47 86 35"/>
    <path d="M18 20Q-4 79-80 65Q-29 39-34 16" fill="url(#_whale)" stroke="#374c9b" stroke-width="3"/>
    <path d="M-66-18Q4-73 78-43Q-16-48-66-18" fill="#b3fff9"/>
    ${dot(57,1,10,'#0a1840')}${dot(60,-2,4,'white')}${dot(47,14,5,'#ffaaa8')}
    ${repeat(10,i=>dot(-94+13*i,3-Math.sin(i*.33)*17-i*.6,2+i%3,'#b6fff4'))}
    <path fill="#c5fffe" d="M9-44L14-31L26-27L14-23L9-11L5-23L-7-27L5-31Z"/>
    ${dot(9,-28,38,'url(#_glow)')}
    </g></g>`;
}
function sky() {
  return box(0,0,800,256,0,'url(#_depth)')+
    repeat(102,i=>dot((i*193)%803,(i*i*27+7)%208,i%13===0?2.8:1.1,'#eafaff'))+
    `<path d="M-25 110Q167-27 323 56T876 3L800 53Q555 143 298 75T-30 149Z" fill="#81ffe9" opacity=".19"/>
    <path d="M-50 142Q135 8 296 63T824 4" stroke="#7afff8" stroke-width="4" fill="none" opacity=".36"/>
    ${dot(574,110,146,'url(#_light)')}${dot(574,110,59,'url(#_sun)')}
    <path d="M521 97Q566 104 619 69M520 118Q575 121 630 87M551 158L630 130" stroke="#ffdfad" stroke-width="7" opacity=".55"/>
    <ellipse cx="574" cy="110" rx="115" ry="12" fill="none" stroke="#ffe6b6" stroke-width="4" transform="rotate(-15 574 110)"/>
    <path d="M0 93L60 130L99 111L207 201L311 144L412 198L516 163L641 215L746 124L800 147V257H0Z" fill="#484475"/>
    <path d="M0 93L60 130L99 111L151 155L99 136L89 156L61 143L45 151ZM256 174L311 144L353 167L297 159ZM692 169L746 124L800 147L742 136Z" fill="#c6bcf5"/>
    <path d="M0 155L68 177L92 171L196 236L284 203L392 224L433 193L579 227L688 196L800 159V254H0Z" fill="#242c5c"/>
    ${box(0,234,800,206,0,'url(#_sea)')}
    ${repeat(50,i=>box((i*191)%810,236+(i*29)%201,13+i%6*9,1+i%3,2,i%3?'#a7e9ff45':'#ffe6bb80'))}
    ${repeat(12,i=>box(530+Math.sin(i*4)*24,237+i*7,87-4*i,3,2,'#ffce99a1'))}`;
}
function water(id) {
  const seed=id.length*21+id.charCodeAt(0);
  return box(0,0,800,440,0,'url(#_depth)')+
    `<path d="M200 0H354L41 440H0V355ZM408 0H452L210 440H98ZM488 0H629L498 440H302Z" fill="#bdfffc" opacity=".085"/>
    <path d="M0 0H800V21L711 58L650 31L532 47L400 12L311 49L149 21L55 77L0 65Z" fill="#a9f5ff" opacity=".34"/>
    <path d="M0 32L56 58L149 21L91 84L0 114ZM800 7L711 58L656 32L735 96L800 82Z" fill="#103963" opacity=".5"/>
    ${repeat(13,i=>`<path d="M${i*74-67} 440v-${100+(seed*i*41)%160}l35 -49 64 20 27 289" fill="#0c2454" opacity=".38"/>`)}
    ${repeat(76,i=>dot((i*141+seed)%811,(i*i*31+seed)%437,1+i%3,'#afffff69'))}
    <g class="shoal">${repeat(9,i=>group(420+(i*81+seed)%310,58+(i*i*73)%111,.53+i%4*.16,
      '<path d="M-22 0Q-9-13 10-2L19-9V8L9 2Q-10 12-22 0" fill="#10254a" opacity=".7"/>'))}</g>
    <path d="M0 255L112 289L220 378L548 350L677 312L800 222V440H0" fill="#102042"/>
    <path d="M0 318L84 304L167 366L281 353L473 390L644 345L800 300V440H0" fill="#091630"/>
    <g class="bubbles">${repeat(14,i=>dot(48+(i*19+seed)%88,64+(i*39)%200,2+i%6,'#9ff4ff15','stroke="#abf6ff90" stroke-width="1.6"'))}</g>`;
}
function plant(x,y,s,c) {
  return group(x,y,s,repeat(5,i=>`<path transform="rotate(${-50+i*24})" fill="${c}" d="M0 0Q-31 -59 -6 -95Q-13-64 4-52Q18-37 0 0"/>`)+
    repeat(6,i=>dot(-32+i*13,-24-(i*13)%22,5,i%2?gold:mint)));
}
function rotor(x,y,s,lit) {
  return group(x,y,s,dot(0,0,87,ink)+dot(0,0,80,steel)+dot(0,0,69,'#163057')+
    `<g class="${lit?'spin':''}">${repeat(6,i=>`<path transform="rotate(${i*60})" d="M-6-4Q-48-73 9-61L29-50Q4-38 9-5Z" fill="${lit?mint:cyan}" stroke="#081831" stroke-width="3"/>`)}</g>`+
    dot(0,0,20,steel)+dot(0,0,12,lit?gold:ink));
}
function lamp(x,y,s,lit,c) {
  return group(x,y,s,`<path d="M-26 5L-16-95H16L26 5" fill="${steel}" stroke="${ink}" stroke-width="5"/>
    ${box(-32,-116,64,42,8,lit?c:cyan,ink,6)}${box(-36,-125,72,11,5,steel,ink)}
    ${dot(0,-129,7,gold)}${box(-32,-8,64,16,4,ink)}
    ${lit?dot(0,-98,97,c===gold?'url(#_light)':'url(#_glow)'):''}`);
}
function station(id,lit) {
  const c=lit?mint:gold;
  switch(id) {
    case 'pier':return `<path d="M0 440L262 249H522L800 440Z" fill="#16223f" stroke="${ink}" stroke-width="6"/>
      ${repeat(8,i=>`<path d="M${266-34*i} ${251+i*24}h${252+i*68}l27 19H${239-34*i}Z" fill="#525879" stroke="#7685a4" stroke-width="2"/>`)}
      <path d="M305 251L106 440M479 251L682 440" stroke="${lit?mint:'#263350'}" stroke-width="8"/>
      ${lamp(310,272,1.08,lit,mint)}${lamp(485,272,1.08,lit,gold)}
      ${lamp(208,354,.8,lit,mint)}${lamp(591,354,.8,lit,gold)}
      ${whale(147,235,.65)}<path d="M0 246Q67 239 152 248L238 243L197 263H0Z" fill="#508cb6"/>`;
    case 'bell':return `<path stroke="${ink}" stroke-width="11" d="M399 0V103M252 335H548M320 306L305 335M465 308L480 335"/>
      ${box(361,67,78,55,12,steel,ink,6)}
      ${box(236,153,85,150,33,steel,ink,6)}${box(479,153,85,150,33,steel,ink,6)}
      ${box(279,95,242,222,91,'url(#_sun)',ink,8)}${box(276,208,248,57,6,'#e67c49',ink,5)}
      ${dot(400,199,94,ink)}${dot(400,199,83,steel)}${dot(400,199,72,ink)}${dot(400,199,65,cyan)}
      <path d="M346 196Q352 144 408 146" stroke="white" opacity=".8" stroke-width="9" fill="none"/>
      ${[256,531].map(x=>box(x,181,14,93,5,ink)+box(x+2,lit?217:x===256?198:235,10,lit?55:x===256?74:37,4,c)).join('')}
      ${dot(400,199,40,lit?'url(#_glow)':'#ffffff16')}`;
    case 'post': case 'chart':return `<path d="M210 315V137L292 78H508L590 137V315Z" fill="${steel}" stroke="${ink}" stroke-width="8"/>
      ${box(227,105,346,206,53,ink)}${box(244,120,312,166,42,cyan)}
      ${repeat(12,i=>box(256+24*i,155+Math.sin(i)*20,9,70-33*Math.sin(i),4,'#9effff4d'))}
      ${box(193,301,414,32,8,steel,ink,6)}
      ${[218,567].map(x=>box(x,143,15,103,6,c,ink)).join('')}
      <image href="./art/${id==='chart'?'nia':lit?'tess':'tess-worried'}.webp" x="293" y="97" width="214" height="214"/>
      ${id==='chart'?`<path d="M252 303L290 251H510L548 303Z" fill="#16234b" stroke="#90dae2" stroke-width="5"/><path d="M286 289L373 273L423 292L484 266" stroke="${c}" stroke-width="4" fill="none"/>`:''}`;
    case 'kelp':return repeat(11,i=>plant(90+61*i,400+(i%4)*32,i%3+1.5,'#0e605f'))+
      group(400,0,1,box(-132,184,264,107,12,steel,ink,7)+rotor(-80,228,.83,lit)+rotor(72,201,1.23,lit))+
      [0,1,2,3].map((n)=>plant(lit?[69,166,634,728][n]:[176,296,513,627][n],440,1.8+n%2*.25,'url(#_glass)')).join('');
    case 'mill':return `<path d="M131 92C292 159 404 54 798 132M20 217Q127 199 170 252T805 189M0 248Q224 367 663 311" stroke="#b9efff" stroke-dasharray="64 15 13 9" opacity=".32" stroke-width="4" fill="none"/>
      ${box(300,119,206,206,30,steel,ink,8)}${rotor(352,143,1.13,lit)}${rotor(472,272,1.14,lit)}
      <path d="M161 278V151" stroke="${steel}" stroke-width="8"/><path d="M161 155q${lit?64:-64} -25 ${lit?106:-106} 10l0 29q${lit?-40:40} -20 ${lit?-106:106} -6" fill="url(#_coral)"/>`;
    case 'gate':return `<path d="M186 351V155Q400-75 614 155V351Z" fill="${steel}" stroke="${ink}" stroke-width="10"/>
      <path d="M222 353V167Q400-19 578 167V353Z" fill="#122448" stroke="${ink}" stroke-width="8"/>
      ${lit?whale(420,213,.85):`<path d="M239 355V165Q400 6 561 165V355Z" fill="url(#_ice)"/>
      <path d="M274 137L384 225L363 263L399 352M384 225L429 189L401 87M429 189L516 146M364 263L287 309" stroke="#d8fffe" fill="none" stroke-width="6"/>`}
      ${[194,576].map(x=>box(x,176,30,139,7,ink)+repeat(5,i=>box(x+5,182+i*26,20,21,4,c))).join('')}`;
    case 'reef':return [130,301,487,646].map((x,i)=>group(x,321,i===1||i===2?1:.63,`<g transform="rotate(${(i%2?1:-1)*(lit?16:5)})">
      <path d="M-54 0L-77-174L0-255L68-185L40 0Z" fill="url(#_ice)" stroke="#b5f4ff" stroke-width="5"/>
      <path d="M-77-174L0-144L68-185L0-255Z" fill="#f1c7ff"/><path d="M0-255L0-144L40 0H-19L-31-172Z" fill="#ffffff60"/>
      <path d="M-56-152L-7-185M-50-123L-2-156" stroke="#fff" stroke-width="6" opacity=".6"/>
      ${box(-68,-25,137,40,11,steel,ink,5)}${box(-45,-18,90,12,4,c)}</g>`)).join('')+
      (lit?'<path d="M0 193L254 155L528 191L800 78" stroke="#fcf8be" stroke-width="7" fill="none"/>':'');
    case 'trench':return `<path d="M241 341L358 248H442L559 341Z" fill="${steel}" stroke="${ink}" stroke-width="7"/>${dot(400,192,152,ink)}
      ${dot(400,192,141,steel)}${dot(400,192,128,'#061e39')}
      ${repeat(5,i=>dot(400,192,20+i*24,'none','stroke="#218a95" stroke-width="2"'))}
      <path d="M275 192H525M400 66V318" stroke="#2f939c" stroke-width="3"/>
      <g transform="translate(400 192)"><g class="spin"><path d="M0 0L0-125Q63-125 103-70Z" fill="#54efc857"/><path d="M0 0V-125" stroke="${mint}" stroke-width="4"/></g></g>
      ${dot(460,141,8,gold)}${dot(lit?359:445,lit?226:148,8,mint)}`;
    case 'crossing':return `<path d="M341 346L386 180H414L459 346Z" fill="${steel}" stroke="${ink}" stroke-width="7"/>
      ${dot(400,162,63,ink)}${dot(400,162,51,steel)}${dot(400,162,42,lit?mint:cyan)}${dot(400,162,lit?221:66,'url(#_glow)')}
      <path d="M400 116L409 151L446 162L409 172L400 208L390 173L354 162L390 151Z" fill="white"/>
      ${whale(209,176,.8)}${whale(636,206,1.08,true)}`;
  }
}
function foreground(id,hasCase,taken,lit) {
  const art=`<path d="M0 373L75 350L190 401L320 384L450 396L580 371L710 401L800 337V440H0Z" fill="#07162c"/>
    ${plant(40,420,1.28,'url(#_coral)')}${plant(765,420,1.49,cyan)}
    ${plant(210,458,.86,cyan)}${plant(585,450,1,'url(#_coral)')}`;
  const console=`<path d="M657 391L668 277H717L728 391" fill="${steel}" stroke="${ink}" stroke-width="5"/>
    ${box(632,246,120,86,13,steel,ink,6)}${box(641,256,102,66,8,'#0d2441')}
    ${repeat(10,i=>box(652+8*i,286-(i*i*7)%19,4,8+2*((i*i*7)%19),2,i===2||i===7?gold:mint))}
    ${box(673,342,38,7,4,ink)}`;
  const crate=`<path d="M80 309V285H130V309" stroke="${ink}" fill="none" stroke-width="13"/>
    ${box(44,298,122,86,11,'url(#_sun)',ink,6)}
    ${box(50,321,110,8,3,ink)}${box(64,302,14,78,4,ink)}${box(132,302,14,78,4,ink)}
    ${box(91,314,28,24,4,steel,ink)}${box(96,319,18,6,2,taken?mint:gold)}
    ${taken?box(52,304,106,46,6,ink,steel):''}`;
  return (id==='pier'?'':art)+console+(hasCase?crate:'')+
    `<g class="hover"><image href="./art/lumen.webp" x="631" y="13" width="113" height="87"/></g>`;
}
function frame(id,inside,prefix){
  return (`<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 800 440" class="stage" preserveAspectRatio="xMidYMid slice">${defs(id)}${inside}</svg>`).replaceAll('id="_','id="'+prefix+'-').replaceAll('url(#_','url(#'+prefix+'-');
}
export function scene(r,s,map=false) {
  const lit=s.done.includes(r.id);
  const item={pier:'fuse',bell:'coil',gate:'key'}[r.id];
  const calf=!['pier','gate','crossing','reef','kelp'].includes(r.id)?whale(142,174,.61):'';
  return frame(r.id,(r.id==='pier'?sky():water(r.id))+calf+station(r.id,lit)+
    foreground(r.id,!!item&&(r.id==='pier'||lit),s.found.includes(item),lit),(map?'map':'room')+r.id);
}
export function filmArt(n) {
  if(n===0) return frame('pier',sky()+`<g transform="translate(393 272) scale(1.14)">${whale(0,0,1)}</g>
    ${whale(435,361,.47,true)}`,'opener');
  if(n===4) return frame('crossing',water('crossing')+whale(375,223,1.7)+whale(468,318,.81,true)+
    plant(226,457,1.5,'url(#_coral)')+plant(592,490,2,cyan),'ending');
  if(n===2) return frame('trench',water('trench')+whale(423,226,1.19)+dot(390,214,180,'none','stroke="#72f9ef" stroke-width="2" opacity=".4"')+plant(238,454,1.4,cyan)+plant(532,492,1.9,'url(#_coral)'),'lost');
  const id=n===1?'post':'pier';
  return frame(id,(n===1?water(id):sky())+station(id,false),'film');
}
export function iconArt(){
  return frame('bell',water('bell')+dot(400,220,191,'none','stroke="#70f5d7" stroke-width="8" opacity=".65"')+whale(440,219,1.26)+
    '<path d="M483 54L495 91L532 103L495 115L483 152L471 115L434 103L471 91Z" fill="#ffcc7b"/>','app').replace('viewBox="0 0 800 440"','viewBox="180 0 440 440" width="512" height="512"');
}
