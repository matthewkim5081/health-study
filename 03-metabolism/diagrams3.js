// 대사와 항산화 도식. diagrams.js(헬퍼 _svg,_t,_box,_a,DC) 다음에 로드. 키는 모두 mx_ 접두사
const MXY="#d9b44a",MXN="#27466e";
function _mxCircle(cx,cy,r,fill,stroke,t,o={}){return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${o.sw||2}" ${o.dash?'stroke-dasharray="5 4"':""}/>`+(t?_t(cx,cy,t,o):"");}
Object.assign(DIAGRAMS,{
mx_three:_svg(680,300,
  [[20,"💧 물 · 🌫️ 공기","잔류 염소 · 미세먼지",DC.lb,DC.b,"혈관 안쪽",DC.b,"동맥경화"],
   [240,"☀️ 햇빛","자외선",DC.ly,MXY,"피부 (겉)","#a5761a","주름 · 기미 · 피부암"],
   [460,"🫁 숨쉬기 · 에너지 만들기","대사 → 활성산소",DC.lg,DC.g,"세포 속",DC.g,"세포·DNA 손상(노화)"]].map(([x,a,b,f,s,c,cc,r])=>
    _box(x,18,200,62,"",f,s)+_t(x+100,40,a,{b:1,fs:15,c:cc})+_t(x+100,62,b,{fs:13,c:"#555"})
    +_a(x+100,80,x+100,108,s)+_box(x+30,112,140,44,c,DC.w,s,{b:1,c:cc})
    +_a(x+100,156,x+100,184,DC.r)+_box(x+10,188,180,44,r,DC.lr,DC.r,{b:1,fs:14,c:DC.r})).join("")
  +`<rect x="20" y="250" width="640" height="38" rx="10" fill="${MXN}"/>`+_t(340,269,"산화 = 몸이 '녹스는' 일   →   막는 힘 = 항산화",{c:"#fff",b:1,fs:16})),

mx_plaque:_svg(690,360,
  [["혈관 안쪽 벽이\n손상돼요",DC.lr,DC.r],["혈소판·응고인자가\n구멍을 막아요",DC.w,"#999"],["대식세포가\n산화된 LDL을 삼켜요",DC.ly,MXY],
   ["노란 지방 덩어리\n'죽종'이 생겨요",DC.ly,MXY],["칼슘이 붙어\n딱딱해져요",DC.w,"#8a7f6a"],["혈관이 좁아짐\n→ 허혈 · 파열",DC.lr,DC.r]].map(([t,f,s],i)=>{
    const x=20+(i%3)*225,y=16+Math.floor(i/3)*92;
    return _box(x,y,200,70,t,f,s,{fs:14,b:i===5,c:i===5?DC.r:DC.k})+`<circle cx="${x+4}" cy="${y+4}" r="13" fill="${MXN}"/>`+_t(x+4,y+4,String(i+1),{c:"#fff",b:1,fs:13})
      +(i%3<2?_a(x+202,y+35,x+222,y+35):"");}).join("")
  // 혈관 단면 그림
  +`<rect x="40" y="214" width="610" height="96" rx="20" fill="#fbe9e4" stroke="#c97a68" stroke-width="3"/>`
  +`<path d="M300,214 C340,214 360,262 420,262 C480,262 500,214 540,214 Z" fill="#f6d77a" stroke="${MXY}" stroke-width="2"/>`
  +[[392,236],[420,248],[448,238],[434,224],[404,224]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="#8a7f6a" stroke-width="1.5"/>`).join("")
  +_a(70,282,640,282,DC.r)+_t(150,270,"혈액 흐름",{fs:13,c:DC.r})
  +_t(420,206,"죽종 + 칼슘 = 동맥경화 (좁아짐)",{fs:13,b:1,c:"#8a5d00"})
  +_t(345,336,"심장에 생기면 심근경색, 뇌에 생기면 뇌경색 — 피가 못 가는 '허혈'",{fs:14,b:1,c:DC.r})),

mx_ldlhdl:_svg(660,270,
  _mxCircle(160,92,62,"#fff6d6",MXY,"",{dash:1,sw:3})+_t(160,80,"LDL",{b:1,fs:24,c:"#8a5d00"})+_t(160,108,"저밀도 지단백",{fs:13,c:"#555"})
  +_mxCircle(500,92,40,"#e3ecf8",DC.b,"",{sw:4})+_t(500,86,"HDL",{b:1,fs:20,c:DC.b})+_t(500,106,"고밀도",{fs:12,c:"#555"})
  +_t(160,176,"흐물흐물 → 산화되기 쉬워요",{fs:14,b:1,c:DC.r})+_t(160,198,"산화되면 혈관 벽에 쌓여요",{fs:14})
  +_t(500,176,"단단 · 동글",{fs:14,b:1,c:DC.b})+_t(500,198,"쌓인 콜레스테롤을 간으로 회수",{fs:14})
  +_t(330,30,"둘 다 '지방을 싣고 다니는 단백질'(지단백)",{fs:14,b:1,c:"#555"})
  +`<rect x="40" y="220" width="580" height="38" rx="10" fill="${DC.lg}" stroke="${DC.g}" stroke-width="1.5"/>`
  +_t(330,239,"HDL ↑ 운동 · 금연  /  LDL ↓ 포화·트랜스지방 줄이기",{fs:15,b:1,c:DC.g})),

mx_skin:_svg(690,320,
  // 해와 자외선
  `<circle cx="70" cy="44" r="26" fill="#ffd35a"/>`+[0,1,2,3,4,5,6,7].map(k=>{const a=k*Math.PI/4;return `<line x1="${70+Math.cos(a)*32}" y1="${44+Math.sin(a)*32}" x2="${70+Math.cos(a)*42}" y2="${44+Math.sin(a)*42}" stroke="#f0a92a" stroke-width="3"/>`;}).join("")
  +_t(70,98,"자외선",{fs:13,b:1,c:"#a5761a"})
  +[[120,70,160,122],[130,60,190,190]].map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#e0902a" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#ah)"/>`).join("")
  // 피부 층
  +`<rect x="140" y="110" width="250" height="40" fill="#f9dccf" stroke="#c97a68" stroke-width="1.5"/>`
  +[160,190,230,270,320,360].map((x,i)=>`<circle cx="${x}" cy="${126+(i%2)*8}" r="4.5" fill="#7a4a2a"/>`).join("")
  +`<rect x="140" y="150" width="250" height="78" fill="#fdf1ec" stroke="#c97a68" stroke-width="1.5"/>`
  +[0,1,2].map(k=>`<path d="M150,${170+k*20} q20,-10 40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="${k===1?"#3a8fb7":"#d7a28c"}" stroke-width="${k===1?2.5:3}"/>`).join("")
  +`<rect x="140" y="228" width="250" height="62" fill="#fff6d6" stroke="#c97a68" stroke-width="1.5"/>`
  +[0,1,2,3,4,5].map(k=>`<circle cx="${162+k*42}" cy="259" r="18" fill="#f7df8c" stroke="${MXY}" stroke-width="1.5"/>`).join("")
  +_t(132,130,"표피",{fs:13,b:1,a:"end"})+_t(132,189,"진피",{fs:13,b:1,a:"end"})+_t(132,259,"피하지방",{fs:13,b:1,a:"end"})
  +_t(265,304,"● 멜라닌   ∼ 콜라겐   ∼ 엘라스틴(파랑)",{fs:12,c:"#777"})
  // 결과
  +_a(394,130,430,72,DC.r)+_box(434,30,240,72,"표피 세포 DNA 손상\n→ 피부암 위험 ↑",DC.lr,DC.r,{fs:14,b:1,c:DC.r})
  +_a(394,189,430,160)+_box(434,124,240,72,"콜라겐·엘라스틴 손상\n→ 주름 · 처짐 (광노화)",DC.ly,MXY,{fs:14,b:1})
  +_a(394,240,430,248,DC.b)+_box(434,218,240,72,"멜라닌 = 자외선 방패\n남으면 기미·잡티",DC.lb,DC.b,{fs:14,b:1,c:DC.b})),

mx_energy:_svg(690,310,
  `<ellipse cx="345" cy="130" rx="118" ry="66" fill="#fde8d6" stroke="#c88a6a" stroke-width="3"/>`
  +`<path d="M245,130 q12,-40 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0" fill="none" stroke="#c88a6a" stroke-width="2.5"/>`
  +_t(345,92,"미토콘드리아",{b:1,fs:17,c:"#9a4a2a"})+_t(345,172,"세포 속 에너지 공장",{fs:13,c:"#9a4a2a"})
  +_box(14,28,180,52,"장작: 탄수화물\n단백질 · 지방",DC.ly,MXY,{fs:14,b:1})+_a(194,58,236,100)
  +_box(14,104,180,50,"산소 + 물",DC.lb,DC.b,{fs:15,b:1,c:DC.b})+_a(194,129,226,129,DC.b)
  +_box(14,178,180,52,"도우미: 비타민B군\n미네랄",DC.lg,DC.g,{fs:14,b:1,c:DC.g})+_a(194,200,236,160,DC.g)
  +_a(463,108,500,70,DC.g)+_box(504,34,172,50,"에너지(ATP)\n= 생명 활동",DC.lg,DC.g,{fs:14,b:1,c:DC.g})
  +_a(463,140,500,140)+_box(504,114,172,52,"물 + 이산화탄소\n소변 · 숨으로",DC.w,"#999",{fs:14})
  +_a(440,180,500,214,DC.r)+_box(504,190,172,52,"활성산소\n(공해 산소)",DC.lr,DC.r,{fs:14,b:1,c:DC.r})
  +`<rect x="14" y="262" width="662" height="36" rx="10" fill="${DC.lr}"/>`+_t(345,280,"쓰는 산소의 약 1~2%가 활성산소로 새어 나와요 — 숨만 쉬어도 생겨요",{fs:14,b:1,c:DC.r})),

mx_kcal:_svg(660,250,
  [["탄수화물","4",DC.ly,MXY],["단백질","4",DC.lg,DC.g],["지방","9",DC.lr,DC.r]].map(([n,k,f,s],i)=>{const x=40+i*200;
    return _box(x,16,180,76,"",f,s)+_t(x+90,38,n,{b:1,fs:15})+_t(x+90,70,`1g = ${k} kcal`,{b:1,fs:20,c:s===MXY?"#8a5d00":s});}).join("")
  +_t(330,122,"하루에 쓰는 에너지",{b:1,fs:15})
  +`<rect x="40" y="136" width="390" height="44" fill="${MXN}"/><rect x="430" y="136" width="150" height="44" fill="#6f8fb8"/><rect x="580" y="136" width="40" height="44" fill="#b9c9de"/>`
  +_t(235,158,"기초대사 약 60~70%",{c:"#fff",b:1,fs:15})+_t(505,158,"활동 20~30%",{c:"#fff",b:1,fs:13})+_t(600,158,"소화",{fs:11,c:MXN,b:1})
  +_t(330,208,"기초대사 = 숨쉬기 · 심장 · 뇌 · 간 해독처럼 가만히 있어도 쓰는 에너지",{fs:14})
  +_t(330,232,"성인 여성 약 1,200~1,400kcal · 남성 약 1,500~1,800kcal (체격·나이에 따라 달라요)",{fs:13,c:"#666"})),

mx_radical:_svg(690,280,
  // 정상 분자: 전자 2개 짝
  _mxCircle(80,90,40,DC.lb,DC.b,"")+_t(80,84,"O",{b:1,fs:22,c:DC.b})+`<circle cx="70" cy="110" r="5" fill="${DC.b}"/><circle cx="90" cy="110" r="5" fill="${DC.b}"/>`
  +_t(80,150,"짝이 맞으면 안정",{fs:13,b:1,c:DC.b})
  +_mxCircle(250,90,40,DC.lr,DC.r,"",{sw:3})+_t(250,84,"•OH",{b:1,fs:20,c:DC.r})+`<circle cx="250" cy="110" r="5" fill="${DC.r}"/><circle cx="268" cy="112" r="5" fill="none" stroke="${DC.r}" stroke-dasharray="2 2"/>`
  +_t(250,150,"활성산소: 전자 1개 부족",{fs:13,b:1,c:DC.r})
  +_a(296,90,384,90,DC.r)+_t(340,76,"빼앗음",{fs:13,c:DC.r,b:1})
  +_mxCircle(430,90,40,"#fff",DC.r,"",{dash:1})+_t(430,84,"세포막\nDNA",{fs:13,b:1})
  +_a(476,90,560,90,DC.r)+_mxCircle(605,90,40,DC.lr,DC.r,"",{sw:3})+_t(605,90,"새 활성\n산소",{fs:13,b:1,c:DC.r})
  +_t(518,150,"연쇄 반응 (좀비처럼 번져요)",{fs:13,b:1,c:DC.r})
  +`<path d="M250,170 L250,200" stroke="${DC.g}" stroke-width="2" marker-end="url(#ah)"/>`
  +_box(110,204,280,58,"항산화 물질이 전자를 내줌\n→ 안정 · 연쇄가 멈춰요",DC.lg,DC.g,{fs:14,b:1,c:DC.g})
  +_box(420,204,250,58,"비타민C · E · 셀레늄 등\n채소·과일의 파이토케미컬",DC.w,DC.g,{fs:13})),

mx_targets:_svg(690,300,
  _mxCircle(345,150,58,DC.r,DC.r,"")+_t(345,142,"활성산소",{c:"#fff",b:1,fs:17})+_t(345,164,"(과하면)",{c:"#fff",fs:12})
  +[[20,18,"미토콘드리아","뇌·심장·간 → 기력·집중 ↓"],[470,18,"DNA","변형 → 노화·암 위험"],
    [20,124,"세포막(인지질)","녹슬면 세포·뇌 신경 손상"],[470,124,"혈관","산화 LDL → 동맥경화"],
    [245,232,"뼈","뼈 깎는 세포(파골세포) ↑ → 골다공증"]].map(([x,y,h,t],i)=>{
      const w=i===4?270:200;x=i===4?210:x;const cx=x+w/2,cy=y+30;
      return `<line x1="345" y1="150" x2="${cx}" y2="${cy}" stroke="#e6a99a" stroke-width="2.5"/>`+_box(x,y,w,60,"",DC.lr,DC.r)+_t(cx,y+20,h,{b:1,fs:15,c:DC.r})+_t(cx,y+42,t,{fs:12.5});}).join("")
  +_mxCircle(345,150,58,DC.r,DC.r,"")+_t(345,142,"활성산소",{c:"#fff",b:1,fs:17})+_t(345,164,"(과하면)",{c:"#fff",fs:12})),

mx_team:_svg(690,334,
  `<rect x="10" y="10" width="440" height="310" rx="18" fill="#fbe9e4"/>`+_t(80,32,"혈액 · 체액(물)",{fs:13,b:1,c:"#b05a45"})
  +`<circle cx="230" cy="180" r="128" fill="#fffdf6" stroke="#e0902a" stroke-width="14"/>`
  +_t(230,84,"세포막 (기름 = 인지질)",{fs:12,b:1,c:"#a5600f"})
  +`<ellipse cx="180" cy="215" rx="58" ry="32" fill="#fde8d6" stroke="#c88a6a" stroke-width="2"/><path d="M130,215 q8,-22 16,0 t16,0 t16,0 t16,0 t16,0 t16,0" fill="none" stroke="#c88a6a" stroke-width="2"/>`
  +_t(180,262,"미토콘드리아",{fs:12,c:"#9a4a2a",b:1})
  +`<circle cx="270" cy="140" r="36" fill="#e3ecf8" stroke="${DC.b}" stroke-width="2"/>`+_t(270,140,"DNA",{fs:13,b:1,c:DC.b})
  // 라벨 박스 (오른쪽)
  +_box(470,14,210,52,"비타민C\n물(혈액) 쪽을 지켜요",DC.ly,MXY,{fs:13,b:1})+`<line x1="470" y1="40" x2="420" y2="40" stroke="${MXY}" stroke-width="2"/>`
  +_box(470,84,210,52,"비타민E\n세포막(기름)을 지켜요",DC.ly,MXY,{fs:13,b:1})+`<line x1="470" y1="110" x2="352" y2="140" stroke="${MXY}" stroke-width="2"/>`
  +`<path d="M520,68 l0,14" stroke="${DC.g}" stroke-width="1.6" marker-end="url(#ah)"/>`+_t(530,75,"C가 E를 재생",{fs:11,c:DC.g,b:1,a:"start"})
  +_box(470,148,210,52,"코엔자임Q10\n미토콘드리아 에너지",DC.lg,DC.g,{fs:13,b:1})+`<line x1="470" y1="174" x2="238" y2="210" stroke="${DC.g}" stroke-width="2"/>`
  +_box(470,210,210,52,"셀레늄\n항산화 효소의 재료",DC.lb,DC.b,{fs:13,b:1})+`<line x1="470" y1="236" x2="306" y2="146" stroke="${DC.b}" stroke-width="2"/>`
  +_box(470,272,210,52,"비타민A·베타카로틴\n점막(코·기관지·폐)",DC.lr,DC.r,{fs:13,b:1})),
});
