// 8편 추가 그림 (2026-12-09): 균의 균형 · 장-뇌 연결. PC·휴대폰 공통 SVG.
(function(){
const W="#fff";
const svg=(w,h,b,l)=>`<svg viewBox="0 0 ${w} ${h}" class="dsvg" role="img" aria-label="${l}" xmlns="http://www.w3.org/2000/svg" font-family="Pretendard,Malgun Gothic,sans-serif">${b}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||16}" font-weight="${o.w||800}" fill="${o.c||"#2b2b2b"}" text-anchor="${o.a||"middle"}" dominant-baseline="middle" stroke="${o.halo===0?"none":W}" stroke-width="4" paint-order="stroke">${t}</text>`;
const bug=(x,y,c,s,r,nt)=>`<g transform="translate(${x},${y}) rotate(${r})">${nt?"":`<path d="M-9,0 q-5,-4 -9,0 q-4,4 -8,0" fill="none" stroke="${s}" stroke-width="1.4"/>`}<rect x="-9" y="-5" width="18" height="10" rx="5" fill="${c}" stroke="${s}" stroke-width="1.4"/></g>`;

function balance(){
  const G=["#4bb07f","#2f8a5e"],N0=["#c3d3c0","#94a891"],N1=["#dcbcb6","#b08a84"],B=["#e0574a","#a8352b"];
  const panel=(y0,good)=>{
    let o=`<rect x="8" y="${y0}" width="464" height="176" rx="14" fill="${good?"#eef7f1":"#fbeeec"}" stroke="${good?"#bfe0cc":"#efc6c0"}" stroke-width="2"/>`;
    o+=tx(22,y0+22,good?"좋은 균형":"균형이 깨지면",{a:"start",fs:17,c:good?"#2f7a55":"#b23a2b"});
    o+=tx(458,y0+22,good?"유익균 25 · 중간균 60 · 유해균 15":"유익균 ↓ · 유해균 ↑",{a:"end",fs:14,w:700,c:"#555"});
    const nG=good?25:10,nB=good?15:30;
    for(let i=0;i<100;i++){const c=i%20,r=Math.floor(i/20),x=36+c*21.8,y=y0+50+r*21;
      const col=i<nG?G:(i>=100-nB?B:(good?N0:N1));
      o+=bug(x,y,col[0],col[1],((i*37)%40)-20,1);}
    o+=tx(240,y0+158,good?"중간균이 유익균 편에 서요 → 장이 편안해요":"중간균이 유해균 편에 서요 → 가스 · 더부룩 · 염증",{fs:14,w:700,c:good?"#2f7a55":"#b23a2b"});
    return o;};
  let o=panel(6,1)+panel(196,0);
  o+=`<g transform="translate(40,392)">`+bug(0,0,G[0],G[1],0)+`</g>`+tx(56,392,"유익균",{a:"start",fs:14})
    +`<g transform="translate(170,392)">`+bug(0,0,N0[0],N0[1],0)+`</g>`+tx(186,392,"중간균 (힘센 쪽 편)",{a:"start",fs:14})
    +`<g transform="translate(360,392)">`+bug(0,0,B[0],B[1],0)+`</g>`+tx(376,392,"유해균",{a:"start",fs:14});
  return svg(480,408,o,"장내 세균 균형: 유익균 25, 중간균 60, 유해균 15");
}

function gutbrain(){
  let o="";
  // 뇌
  o+=`<path d="M170,96 C150,96 136,80 140,62 C132,46 148,28 166,32 C174,16 198,12 212,22 C226,10 254,12 262,26 C282,20 302,34 298,52 C314,62 308,86 290,92 C288,106 268,112 254,104 C242,114 220,114 210,104 C196,112 176,108 170,96Z" fill="#f4c9d6" stroke="#c9849a" stroke-width="2.5"/>`;
  o+=`<path d="M176,52 q14,-10 26,2 M214,40 q10,14 26,6 M250,58 q12,-12 26,0 M180,80 q16,8 30,-4 M232,86 q12,-10 28,0 M220,24 q-4,20 -2,36" fill="none" stroke="#c9849a" stroke-width="2"/>`;
  o+=tx(222,66,"뇌",{fs:18,c:"#8c3e57"});
  // 장 (구불구불)
  o+=`<path d="M150,262 L310,262 Q334,262 334,286 L334,300 Q334,318 312,318 L168,318 Q146,318 146,336 Q146,354 168,354 L300,354 Q322,354 322,372 Q322,392 300,392 L190,392" fill="none" stroke="#e7a97f" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`;
  o+=`<path d="M150,262 L310,262 Q334,262 334,286 L334,300 Q334,318 312,318 L168,318 Q146,318 146,336 Q146,354 168,354 L300,354 Q322,354 322,372 Q322,392 300,392 L190,392" fill="none" stroke="#f6d2b8" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
  [[200,262],[270,318],[220,354],[260,392],[300,262]].forEach(([x,y],i)=>o+=bug(x,y,i%2?"#4bb07f":"#c3d3c0",i%2?"#2f8a5e":"#94a891",i*20));
  o+=tx(240,236,"장 (장 세균)",{fs:16,c:"#9a5a32"});
  // 미주신경 양방향
  o+=`<path d="M222,114 C214,150 230,180 222,222" fill="none" stroke="#dcae1d" stroke-width="7" stroke-linecap="round"/>`;
  o+=`<path d="M206,140 L198,128 M206,140 L216,132" stroke="#27466e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M238,196 L246,208 M238,196 L228,204" stroke="#27466e" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  o+=tx(244,166,"미주신경 · 호르몬 · 면역 신호",{a:"start",fs:14,c:"#8a6a00"});
  // 양쪽 설명
  o+=`<rect x="8" y="128" width="150" height="70" rx="12" fill="#e3eaf4"/>`+tx(83,148,"뇌 → 장",{fs:15,c:"#27466e",halo:0})+tx(83,172,"스트레스 받으면",{fs:13,w:600,halo:0})+tx(83,190,"배부터 아파요",{fs:13,w:600,halo:0});
  o+=`<rect x="352" y="300" width="120" height="96" rx="12" fill="#eef7f1"/>`+tx(412,320,"장 → 뇌",{fs:15,c:"#2f7a55",halo:0})+tx(412,344,"몸 세로토닌",{fs:13,w:600,halo:0})+tx(412,362,"약 90%가",{fs:13,w:600,halo:0})+tx(412,380,"장에서",{fs:13,w:600,halo:0});
  return svg(480,412,o,"장과 뇌는 미주신경으로 서로 신호를 주고받아요");
}
DIAGRAMS.mb_balance=balance();
DIAGRAMS.mb_gutbrain=gutbrain();
})();
