// 6편 피부 — 실제 피부 단면처럼 그린 그림 (PC·휴대폰 공통 SVG). diagrams.js 다음에 로드.
(function(){
const W="#fff";
const svg=(w,h,body,lbl)=>`<svg viewBox="0 0 ${w} ${h}" class="dsvg skart" role="img" aria-label="${lbl}" xmlns="http://www.w3.org/2000/svg" font-family="Pretendard,Malgun Gothic,sans-serif">${body}</svg>`;
// 흰 테두리가 있는 글씨 (그림 위에서도 잘 보이게)
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||16}" font-weight="${o.w||800}" fill="${o.c||"#2b2b2b"}" text-anchor="${o.a||"middle"}" dominant-baseline="middle" stroke="${o.halo===0?"none":W}" stroke-width="${o.halo||4}" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
const pill=(x,y,w,t,c)=>`<rect x="${x}" y="${y-13}" width="${w}" height="26" rx="13" fill="${c}" opacity=".92"/>`+tx(x+w/2,y+1,t,{c:W,halo:0,fs:15});
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(7);
const R=(a,b)=>a+(b-a)*rnd();

/* ───────── ① 피부 단면 전체 ───────── */
function cross(){
  const DEJ=x=>130+9*Math.sin(x*2*Math.PI/60);
  let o="";
  o+=`<defs><clipPath id="skc"><rect x="0" y="80" width="480" height="452" rx="16"/></clipPath>
  <linearGradient id="skd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fae3da"/><stop offset=".25" stop-color="#f6d3c7"/><stop offset="1" stop-color="#f1c4b6"/></linearGradient></defs>`;
  o+=`<g clip-path="url(#skc)">`;
  // 피하지방
  o+=`<rect x="0" y="356" width="480" height="180" fill="#fbe7b4"/>`;
  for(let r=0;r<6;r++)for(let c=0;c<15;c++){const x=c*34+(r%2?17:0)+R(-3,3),y=378+r*28+R(-3,3);
    o+=`<ellipse cx="${x}" cy="${y}" rx="${R(14,17)}" ry="${R(11,13)}" fill="#f8d77c" stroke="#e2b54c" stroke-width="1.5"/>`;}
  // 진피
  o+=`<rect x="0" y="100" width="480" height="258" fill="url(#skd)"/>`;
  for(let k=0;k<11;k++){const y=190+k*16;let p=`M0,${y}`;for(let x=0;x<=480;x+=40)p+=` Q${x+20},${y+(k%2?6:-6)} ${x+40},${y}`;
    o+=`<path d="${p}" fill="none" stroke="#eab3a4" stroke-width="1.4" opacity=".7"/>`;}
  // 혈관 (얕은 그물 · 깊은 그물 · 잇는 혈관 · 모세혈관 고리)
  const wave=(y,a)=>{let p=`M0,${y}`;for(let x=0;x<=480;x+=60)p+=` Q${x+30},${y+a} ${x+60},${y}`;return p;};
  o+=`<path d="${wave(168,-6)}" fill="none" stroke="#d63c33" stroke-width="3.5"/><path d="${wave(176,6)}" fill="none" stroke="#3d66c4" stroke-width="4"/>`;
  [[108,1],[440,1]].forEach(([x])=>{o+=`<path d="M${x},168 C${x-8},230 ${x+8},290 ${x},346" fill="none" stroke="#d63c33" stroke-width="4"/><path d="M${x+12},176 C${x+4},236 ${x+20},296 ${x+12},354" fill="none" stroke="#3d66c4" stroke-width="4.5"/>`;});
  [45,105,285,465].forEach(x=>{const t=DEJ(x)+2;o+=`<path d="M${x-4},168 L${x-4},${t+6} Q${x},${t-4} ${x+4},${t+6}" fill="none" stroke="#d63c33" stroke-width="2.4"/><path d="M${x+4},${t+6} L${x+4},176" fill="none" stroke="#3d66c4" stroke-width="2.4"/>`;});
  o+=`<path d="${wave(346,-8)}" fill="none" stroke="#d63c33" stroke-width="7"/><path d="${wave(356,8)}" fill="none" stroke="#3d66c4" stroke-width="8"/>`;
  // 표피
  let ep=`M0,80 L176,80 Q186,80 188,86 Q192,92 196,86 Q198,80 208,80 L388,80 Q393,80 395,84 Q398,88 401,84 Q403,80 408,80 L480,80 L480,${DEJ(480)}`;
  for(let x=480;x>=0;x-=4)ep+=` L${x},${DEJ(x).toFixed(1)}`;ep+="Z";
  o+=`<path d="${ep}" fill="#f0bf9f"/>`;
  o+=`<rect x="0" y="80" width="480" height="9" fill="#e4a985" opacity=".8"/>`;
  for(let x=4;x<480;x+=9)o+=`<line x1="${x}" y1="83" x2="${x+5}" y2="83" stroke="#cf9270" stroke-width="1.2"/><line x1="${x+3}" y1="86.5" x2="${x+8}" y2="86.5" stroke="#cf9270" stroke-width="1.2"/>`;
  let bl="";for(let x=0;x<=480;x+=4)bl+=(x?" L":"M")+`${x},${(DEJ(x)-2).toFixed(1)}`;
  o+=`<path d="${bl}" fill="none" stroke="#b97456" stroke-width="3.5" opacity=".75"/>`;
  for(let x=6;x<480;x+=13)o+=`<circle cx="${x}" cy="${(DEJ(x)-5).toFixed(1)}" r="1.8" fill="#6b3f26"/>`;
  // 감각신경 · 압각 소체(파치니) · 촉각 소체(마이스너)
  o+=`<path d="M246,540 C250,500 256,480 258,478 M258,432 C250,360 268,280 300,214 S340,150 345,138" fill="none" stroke="#dcae1d" stroke-width="3"/>`;
  o+=`<path d="M318,182 C312,160 314,140 318,128 M318,128 l-6,-10 M318,128 l2,-12 M318,128 l8,-9" fill="none" stroke="#dcae1d" stroke-width="2"/>`;
  o+=`<path d="M300,214 C280,230 250,262 192,300" fill="none" stroke="#dcae1d" stroke-width="2"/>`;
  [20,15,10,5].forEach((r,i)=>o+=`<ellipse cx="258" cy="455" rx="${r}" ry="${r*1.35}" fill="${i%2?"#fbefb6":"#f5df84"}" stroke="#c9a53a" stroke-width="1.3"/>`);
  o+=`<ellipse cx="345" cy="131" rx="5.5" ry="8.5" fill="#f3d35a" stroke="#a8841a" stroke-width="1.3"/>`;
  for(let i=-1;i<=1;i++)o+=`<line x1="341" y1="${131+i*3.5}" x2="349" y2="${131+i*3.5}" stroke="#a8841a" stroke-width="1"/>`;
  // 땀샘(에크린) — 뭉친 관 + 위로 올라가는 관 + 땀구멍
  [[360,398,22,10,-20],[376,404,19,11,30],[366,412,17,9,70],[374,392,15,9,-60],[356,408,14,8,10]].forEach(([x,y,a,b,r])=>o+=`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})" fill="none" stroke="#d36d98" stroke-width="6"/>`);
  o+=`<path d="M380,390 C394,330 378,262 390,200 S386,144 396,126 C405,116 389,108 398,100 C406,93 392,88 398,84" fill="none" stroke="#d36d98" stroke-width="5" stroke-linecap="round"/>`;
  // 털 · 모낭 · 모구 · 피지선 · 털세움근(입모근)
  o+=`<path d="M183,262 C230,250 290,190 320,138" fill="none" stroke="#b5524a" stroke-width="9" stroke-linecap="round"/><path d="M183,262 C230,250 290,190 320,138" fill="none" stroke="#d98074" stroke-width="2" stroke-dasharray="3 5"/>`;
  [[206,170,13],[222,186,12],[205,195,11],[224,163,10],[214,153,8]].forEach(([x,y,r])=>o+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#f6e1a2" stroke="#cfa54e" stroke-width="1.6"/><circle cx="${x-3}" cy="${y-2}" r="2" fill="#d9b45c"/><circle cx="${x+3}" cy="${y+3}" r="1.6" fill="#d9b45c"/>`);
  o+=`<path d="M192,172 L182,174" stroke="#cfa54e" stroke-width="5"/>`;
  o+=`<path d="M135,392 L177,82 L207,86 L165,396 Z" fill="#e6b296" stroke="#c08467" stroke-width="1.6"/>`;
  o+=`<ellipse cx="150" cy="394" rx="23" ry="26" fill="#b9765a" stroke="#8f5440" stroke-width="1.6"/><ellipse cx="150" cy="410" rx="9" ry="11" fill="#f2ab95"/><path d="M146,420 Q150,398 154,420" fill="none" stroke="#d63c33" stroke-width="2"/>`;
  o+=`</g>`;
  o+=`<rect x="0" y="80" width="480" height="452" rx="16" fill="none" stroke="#d9b8a8" stroke-width="2"/>`;
  o+=`<path d="M152,388 L192,80 Q204,44 236,12" fill="none" stroke="#5a3a22" stroke-width="7" stroke-linecap="round"/>`;
  // 이름표
  o+=pill(8,104,52,"표피","#c2703f")+pill(8,262,52,"진피","#b44a4a")+pill(8,452,82,"피하지방","#b8901a");
  o+=tx(246,22,"털",{a:"start"})+tx(180,66,"모공",{a:"end"})+tx(398,62,"땀구멍")
    +tx(132,302,"모낭",{a:"end"})+tx(108,406,"털뿌리",{a:"end",fs:14})
    +tx(234,138,"피지선",{a:"start",fs:15})+tx(246,266,"털세움근",{a:"start",fs:15})
    +tx(372,448,"땀샘")+tx(274,316,"신경",{a:"start",c:"#8a6a00",fs:15})
    +tx(284,480,"압각 소체",{a:"start",fs:14})+tx(338,106,"촉각 소체",{a:"end",fs:14})
    +tx(472,332,"동맥",{a:"end",c:"#c3312a",fs:15})+tx(472,378,"정맥",{a:"end",c:"#2f58b4",fs:15});
  return svg(480,540,o,"피부 단면: 표피, 진피, 피하지방과 털, 피지선, 땀샘, 혈관, 신경");
}

/* ───────── ② 표피 5층 확대 ───────── */
function epi(){
  let o=`<defs><clipPath id="sep"><rect x="0" y="8" width="292" height="330" rx="14"/></clipPath></defs><g clip-path="url(#sep)">`;
  o+=`<rect x="0" y="0" width="292" height="340" fill="#fbf3ea"/>`;
  // 진피
  o+=`<rect x="0" y="292" width="292" height="50" fill="#f6d3c7"/><path d="M60,342 L60,312 Q70,298 80,312 L80,342" fill="none" stroke="#d63c33" stroke-width="3"/><path d="M200,342 L200,314 Q210,300 220,314 L220,342" fill="none" stroke="#d63c33" stroke-width="3"/>`;
  // 기저층
  const cells=[];for(let i=0;i<14;i++)cells.push(4+i*21);
  cells.forEach((x,i)=>{if(i===5)return;o+=`<rect x="${x}" y="254" width="19" height="38" rx="7" fill="#eab79b" stroke="#ba8164" stroke-width="1.4"/><ellipse cx="${x+9.5}" cy="276" rx="5" ry="8" fill="#7d4f3c"/>`;
    if(i%3===0)for(let k=0;k<5;k++)o+=`<circle cx="${x+4+k*2.8}" cy="${266-Math.sin(k/4*Math.PI)*3}" r="1.5" fill="#4a2a17"/>`;});
  let bm="M0,293";for(let x=0;x<=292;x+=8)bm+=` L${x},${(293+3*Math.sin(x/14)).toFixed(1)}`;o+=`<path d="${bm}" fill="none" stroke="#a5634b" stroke-width="2.5"/>`;
  // 유극층 (가시 모양 세포)
  const hex=(cx,cy,r)=>Array.from({length:6},(_,k)=>{const a=Math.PI/6+k*Math.PI/3;return `${(cx+r*Math.cos(a)).toFixed(1)},${(cy+r*Math.sin(a)*0.78).toFixed(1)}`;}).join(" ");
  for(let r=0;r<5;r++)for(let c=0;c<11;c++){const cx=c*28+(r%2?14:0),cy=156+r*22;
    o+=`<polygon points="${hex(cx,cy,15.5)}" fill="#f2d3bd" stroke="#c69377" stroke-width="1.6" stroke-dasharray="3 1.6"/><circle cx="${cx}" cy="${cy}" r="4" fill="#9b6a55"/>`;}
  // 랑게르한스 세포 (면역)
  o+=`<g stroke="#8e5bb5" stroke-width="3.2" stroke-linecap="round" fill="none"><path d="M196,200 L176,186"/><path d="M196,200 L214,180"/><path d="M196,200 L222,208"/><path d="M196,200 L182,222"/><path d="M196,200 L206,226"/></g><circle cx="196" cy="200" r="8" fill="#a879cc" stroke="#7a4aa0" stroke-width="1.5"/>`;
  // 과립층
  for(let r=0;r<2;r++)for(let c=0;c<7;c++){const cx=c*48+(r?24:0)+2,cy=112+r*17;
    o+=`<ellipse cx="${cx}" cy="${cy}" rx="24" ry="8" fill="#efc9ad" stroke="#c08a6b" stroke-width="1.4"/>`;
    for(let k=0;k<6;k++)o+=`<circle cx="${cx-14+k*5.5}" cy="${cy+(k%2?2.5:-2.5)}" r="1.6" fill="#5e3e2c"/>`;}
  // 투명층
  o+=`<rect x="0" y="86" width="292" height="16" fill="#fdfaf3"/><line x1="0" y1="91" x2="292" y2="91" stroke="#eadfcd"/><line x1="0" y1="97" x2="292" y2="97" stroke="#eadfcd"/>`;
  // 각질층 (납작한 죽은 세포 여러 겹)
  for(let r=0;r<6;r++)for(let c=-1;c<6;c++){const x=c*56+(r%2?28:0),y=26+r*10;
    o+=`<rect x="${x}" y="${y}" width="54" height="8.5" rx="3.5" fill="#f5e6d2" stroke="#c7a283" stroke-width="1.2"/>`;}
  o+=`<rect x="40" y="13" width="50" height="8" rx="3.5" fill="#f5e6d2" stroke="#c7a283" stroke-width="1.2" transform="rotate(-9 65 17)"/><rect x="170" y="11" width="46" height="8" rx="3.5" fill="#f5e6d2" stroke="#c7a283" stroke-width="1.2" transform="rotate(7 193 15)"/>`;
  // 멜라닌세포
  o+=`<g stroke="#5a3218" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M114,276 C108,256 96,244 84,236"/><path d="M114,276 C118,252 134,240 148,232"/><path d="M114,276 C112,258 110,236 104,218"/><path d="M114,276 C124,262 142,262 160,254"/></g><ellipse cx="114" cy="278" rx="10" ry="13" fill="#6b3f26"/>`;
  [[84,236],[148,232],[104,218],[160,254]].forEach(([x,y])=>o+=`<circle cx="${x}" cy="${y}" r="3" fill="#3d2010"/>`);
  o+=`</g><rect x="0" y="8" width="292" height="330" rx="14" fill="none" stroke="#d9b8a8" stroke-width="2"/>`;
  // 그림 속 이름표
  o+=tx(210,240,"면역세포",{fs:13,c:"#6a3f8f"})+tx(62,312,"멜라닌세포",{fs:13,c:"#5a3218"});
  // 오른쪽 층 이름
  const L=[[54,44,"각질층","죽은 세포 · 장벽"],[94,92,"투명층","손·발바닥에만"],[120,140,"과립층","수분을 지켜요"],[200,196,"유극층","가장 두꺼움"],[273,252,"기저층","새 세포가 태어나요"],[318,312,"진피","혈관이 영양 공급"]];
  L.forEach(([ly,y,n,d])=>{o+=`<path d="M292,${ly} L300,${ly} L306,${y}" fill="none" stroke="#999" stroke-width="1.5"/>`+tx(312,y-6,n,{a:"start",fs:17,c:"#27466e"})+tx(312,y+14,d,{a:"start",fs:13,w:600,c:"#555"});});
  o+=`<path d="M10,378 L10,356" stroke="#27466e" stroke-width="3"/>`+`<path d="M4,360 L10,350 L16,360" fill="none" stroke="#27466e" stroke-width="3"/>`
    +tx(24,368,"아래에서 태어나 위로 밀려 올라가요 · 약 28일",{a:"start",fs:15,c:"#27466e"});
  return svg(480,390,o,"표피 다섯 층: 각질층, 투명층, 과립층, 유극층, 기저층");
}

/* ───────── ③ 멜라닌 — 자외선이 오면 ───────── */
function mel(){
  let o=`<defs><clipPath id="sml"><rect x="0" y="92" width="480" height="198" rx="14"/></clipPath></defs>`;
  // 해와 자외선
  o+=`<circle cx="46" cy="40" r="20" fill="#f6b82c"/>`;for(let k=0;k<8;k++){const a=k*Math.PI/4;o+=`<line x1="${46+26*Math.cos(a)}" y1="${40+26*Math.sin(a)}" x2="${46+34*Math.cos(a)}" y2="${40+34*Math.sin(a)}" stroke="#f6b82c" stroke-width="3" stroke-linecap="round"/>`;}
  [[150,250],[230,320],[310,380]].forEach(([x1,x2])=>{let p=`M${x1-70},14`;for(let i=1;i<=8;i++)p+=` L${x1-70+i*(x2-x1+70)/8*0.5+(i%2?5:-5)},${14+i*10}`;o+=`<path d="${p}" fill="none" stroke="#8a5cc4" stroke-width="2.5"/>`;});
  o+=tx(80,80,"자외선",{a:"start",c:"#6c3fae",fs:16});
  o+=`<g clip-path="url(#sml)"><rect x="0" y="92" width="480" height="200" fill="#f6dcc8"/><rect x="0" y="92" width="480" height="10" fill="#e9c3a5"/>`;
  // 위쪽 각질세포 (핵 위에 멜라닌 우산)
  for(let r=0;r<3;r++)for(let c=0;c<12;c++){const cx=c*42+(r%2?21:0),cy=124+r*34;
    o+=`<ellipse cx="${cx}" cy="${cy}" rx="20" ry="15" fill="#f2cdb3" stroke="#c48f70" stroke-width="1.4"/><circle cx="${cx}" cy="${cy+2}" r="5.5" fill="#9b6a55"/>`;
    if((c+r)%2===0)for(let k=0;k<7;k++){const a=Math.PI+k*Math.PI/6;o+=`<circle cx="${(cx+9*Math.cos(a)).toFixed(1)}" cy="${(cy+2+9*Math.sin(a)).toFixed(1)}" r="1.8" fill="#4a2a17"/>`;}}
  // 기저층
  for(let i=0;i<24;i++){const x=i*21;if(i===11)continue;o+=`<rect x="${x}" y="226" width="19" height="40" rx="7" fill="#eab79b" stroke="#ba8164" stroke-width="1.3"/><ellipse cx="${x+9.5}" cy="248" rx="5" ry="8" fill="#7d4f3c"/>`;}
  o+=`<rect x="0" y="268" width="480" height="30" fill="#f6d3c7"/><path d="M0,268 L480,268" stroke="#a5634b" stroke-width="2.5"/>`;
  o+=`<g stroke="#5a3218" stroke-width="4" stroke-linecap="round" fill="none"><path d="M241,250 C228,222 206,200 186,186"/><path d="M241,250 C252,220 274,200 296,188"/><path d="M241,250 C240,220 236,196 230,160"/><path d="M241,250 C260,236 290,232 318,226"/><path d="M241,250 C222,240 196,236 170,230"/></g><ellipse cx="241" cy="252" rx="12" ry="15" fill="#6b3f26"/>`;
  [[186,186],[296,188],[230,160],[318,226],[170,230]].forEach(([x,y])=>{for(let k=0;k<4;k++)o+=`<circle cx="${x+R(-4,4)}" cy="${y+R(-4,4)}" r="2" fill="#3d2010"/>`;});
  o+=`</g><rect x="0" y="92" width="480" height="198" rx="14" fill="none" stroke="#d9b8a8" stroke-width="2"/>`;
  o+=tx(262,280,"멜라닌세포 (기저층)",{a:"start",fs:14,c:"#5a3218"});
  o+=`<path d="M378,150 L420,112" stroke="#555" stroke-width="1.5"/>`+tx(472,104,"핵을 덮는 우산",{a:"end",fs:14});
  o+=tx(472,318,"→ 많이 쌓이면 기미 · 잡티",{a:"end",fs:15,c:"#b23a2b"})+tx(8,318,"멜라닌이 위로 전달돼요",{a:"start",fs:15,c:"#27466e"});
  return svg(480,334,o,"자외선을 받으면 멜라닌세포가 멜라닌을 만들어 위쪽 세포의 핵을 덮어요");
}

/* ───────── ④ 진피 — 젊은 피부와 나이 든 피부 ───────── */
function dermis(){
  let o="";
  const panel=(y0,aged)=>{
    const id="sdm"+(aged?1:0);let p=`<defs><clipPath id="${id}"><rect x="8" y="${y0+28}" width="464" height="186" rx="14"/></clipPath></defs>`;
    p+=tx(8,y0+12,aged?"나이 든 피부 · 자외선을 많이 받은 피부":"젊은 피부",{a:"start",fs:17,c:aged?"#b23a2b":"#27466e"});
    p+=`<g clip-path="url(#${id})"><rect x="0" y="${y0+20}" width="480" height="200" fill="#f8dbcd"/>`;
    // 콜라겐 (교차하는 굵은 다발)
    for(let k=-6;k<16;k++)[1,-1].forEach(s=>{const x0=k*42,y=y0+70;let d=`M${x0},${s>0?y:y+150}`;for(let i=1;i<=6;i++)d+=` Q${x0+i*25-12+(i%2?6:-6)},${(s>0?y:y+150)+s*(i*25-12)} ${x0+i*25},${(s>0?y:y+150)+s*i*25}`;
      p+=`<path d="${d}" fill="none" stroke="#e8a291" stroke-width="${aged?4:7}" ${aged?'stroke-dasharray="16 15"':""}/><path d="${d}" fill="none" stroke="#fff" stroke-width="${aged?1.8:3.4}" ${aged?'stroke-dasharray="16 15"':""}/>`;});
    // 엘라스틴 (가는 보라 곡선)
    for(let r=0;r<4;r++){const y=y0+92+r*34;let d=`M0,${y}`;for(let x=0;x<480;x+=24)d+=` q6,-8 12,0 q6,8 12,0`;p+=`<path d="${d}" fill="none" stroke="#9a6fc8" stroke-width="2" ${aged?'stroke-dasharray="10 22"':""}/>`;}
    // 히알루론산 (물방울)
    for(let i=0;i<(aged?14:44);i++){const x=R(20,460),y=R(y0+84,y0+208);p+=`<path d="M${x},${y-5} C${x+4},${y} ${x+4},${y+4} ${x},${y+4} C${x-4},${y+4} ${x-4},${y} ${x},${y-5}Z" fill="#4f9fe0" opacity=".85"/>`;}
    // 섬유아세포
    for(let i=0;i<(aged?4:12);i++){const x=R(30,450),y=R(y0+90,y0+200);p+=`<ellipse cx="${x}" cy="${y}" rx="8" ry="3.8" transform="rotate(${R(-40,40)} ${x} ${y})" fill="#5fbf95" stroke="#3e9a72"/>`;}
    // 표피
    let top,dej;
    if(!aged){top=`M0,${y0+40} L480,${y0+40}`;dej=x=>y0+70+11*Math.sin(x/480*Math.PI*14);}
    else{top=`M0,${y0+40} L200,${y0+40} Q228,${y0+44} 240,${y0+70} Q252,${y0+44} 280,${y0+40} L480,${y0+40}`;dej=x=>y0+68+2*Math.sin(x/30)+(Math.abs(x-240)<45?24*(1-Math.abs(x-240)/45):0);}
    let ep=top+` L480,${dej(480)}`;for(let x=480;x>=0;x-=4)ep+=` L${x},${dej(x).toFixed(1)}`;ep+="Z";
    p+=`<rect x="0" y="${y0+20}" width="480" height="20" fill="#fff"/><path d="${ep}" fill="#efc0a0"/><path d="${top}" fill="none" stroke="#d59473" stroke-width="3"/>`;
    p+=`</g><rect x="8" y="${y0+28}" width="464" height="186" rx="14" fill="none" stroke="#d9b8a8" stroke-width="2"/>`;
    if(aged)p+=tx(300,y0+58,"주름",{a:"start",fs:15,c:"#b23a2b"})+`<path d="M298,${y0+58} L252,${y0+60}" stroke="#b23a2b" stroke-width="1.8"/>`;
    return p;};
  o+=panel(0,0)+panel(232,1);
  return svg(480,450,o,"젊은 피부와 나이 든 피부의 진피 비교: 콜라겐, 엘라스틴, 히알루론산");
}
const LG=(xs)=>`<div class="sklg">${xs.map(([c,n,d])=>`<span><i style="background:${c}"></i><b>${n}</b>${d}</span>`).join("")}</div>`;

DIAGRAMS.sk_cross=cross()+LG([["#5a3a22","털 · 모낭","털이 자라는 주머니"],["#e8c15a","피지선","기름(피지)을 내보내요"],["#b5524a","털세움근","추우면 닭살"],["#d36d98","땀샘","땀으로 체온 조절"],["#d63c33","혈관","영양 · 산소 배달"],["#dcae1d","신경 · 소체","촉각 · 압력 · 통증"]]);
DIAGRAMS.sk_epiart=epi();
DIAGRAMS.sk_melart=mel();
DIAGRAMS.sk_dermart=dermis()+LG([["#f3b3a4","콜라겐","버팀 기둥 · 진피의 대부분"],["#9a6fc8","엘라스틴","고무줄처럼 탄력"],["#4f9fe0","히알루론산","수분을 붙잡아요"],["#5fbf95","섬유아세포","콜라겐을 만드는 세포"]]);
})();
