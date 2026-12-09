// 9편 추가 그림 (2026-12-09): 뱃살과 염증의 고리. PC·휴대폰 공통 SVG.
(function(){
const W="#fff";
const svg=(w,h,b,l)=>`<svg viewBox="0 0 ${w} ${h}" class="dsvg" role="img" aria-label="${l}" xmlns="http://www.w3.org/2000/svg" font-family="Pretendard,Malgun Gothic,sans-serif"><defs><marker id="fah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" fill="#b23a2b"/></marker></defs>${b}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||16}" font-weight="${o.w||800}" fill="${o.c||"#2b2b2b"}" text-anchor="${o.a||"middle"}" dominant-baseline="middle">${t}</text>`;
const node=(x,y,ic,t,s,fill,st)=>`<rect x="${x-82}" y="${y-40}" width="164" height="80" rx="16" fill="${fill}" stroke="${st}" stroke-width="2"/>`+tx(x,y-16,ic,{fs:22})+tx(x,y+8,t,{fs:15})+tx(x,y+27,s,{fs:12.5,w:600,c:"#666"});
function loop(){
  let o="";
  const P=[[240,52],[388,178],[240,304],[92,178]];
  o+=`<path d="M314,62 Q384,80 392,130" fill="none" stroke="#b23a2b" stroke-width="3.5" marker-end="url(#fah)"/>`;
  o+=`<path d="M392,226 Q384,280 324,300" fill="none" stroke="#b23a2b" stroke-width="3.5" marker-end="url(#fah)"/>`;
  o+=`<path d="M158,300 Q96,282 88,226" fill="none" stroke="#b23a2b" stroke-width="3.5" marker-end="url(#fah)"/>`;
  o+=`<path d="M88,130 Q96,78 162,60" fill="none" stroke="#b23a2b" stroke-width="3.5" marker-end="url(#fah)"/>`;
  o+=node(...P[0],"🫃","뱃살 (내장지방)","염증 물질을 내보내요","#fdecea","#f3c2bb");
  o+=node(...P[1],"🔥","몸속 약한 염증","온몸에 조용히","#fdecea","#f3c2bb");
  o+=node(...P[2],"📵","렙틴이 안 통해요","'그만 먹어' 신호 ↓","#fdecea","#f3c2bb");
  o+=node(...P[3],"🍔","더 먹게 돼요","배불러도 또","#fdecea","#f3c2bb");
  o+=`<circle cx="240" cy="178" r="58" fill="#eef7f1" stroke="#9fd3b6" stroke-width="2"/>`+tx(240,160,"고리 끊기",{fs:15,c:"#2f7a55"})+tx(240,182,"식이섬유 · 걷기",{fs:12.5,w:700})+tx(240,200,"근력 · 잠",{fs:12.5,w:700});
  o+=`<rect x="300" y="350" width="172" height="54" rx="12" fill="#fff6dc" stroke="#e6c76a" stroke-width="2"/>`+tx(386,368,"약한 장벽",{fs:14})+tx(386,388,"세균 조각(LPS) → 염증 ↑",{fs:12.5,w:700,c:"#8a6a00"});
  o+=`<path d="M420,350 L410,224" stroke="#d9a520" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#fah)"/>`;
  o+=tx(8,378,"허리둘레 남 90cm · 여 85cm 이상",{a:"start",fs:13,w:700,c:"#555"})+tx(8,398,"= 복부비만",{a:"start",fs:13,w:700,c:"#555"});
  return svg(480,412,o,"뱃살과 염증의 고리: 내장지방, 염증, 렙틴 저항성, 과식");
}
DIAGRAMS.g1_fatloop=loop();
})();
