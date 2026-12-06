// 휴대폰용 그림 (세로 화면에 맞춘 큰 글씨 HTML). diagrams*.js 다음, 본문 스크립트 전에 로드.
// 화면 폭 640px 이하에서만 DIAGRAMS[key]를 이 버전으로 바꿔요. PC는 원래 SVG 그대로.
(function(){
const br=s=>String(s).replace(/\n/g,"<br>");
const B=(c,t,b)=>`<div class="mb ${c||""}">${t?`<b>${br(t)}</b>`:""}${b?`<span>${br(b)}</span>`:""}</div>`;
const A=(l,c)=>`<div class="ma ${c||""}">↓${l?` <i>${l}</i>`:""}</div>`;
const F=(...xs)=>`<div class="mf">${xs.map(x=>typeof x==="string"?x:A(x.l,x.c)).join("")}</div>`;
const G=(...xs)=>`<div class="mg">${xs.join("")}</div>`;
const N=(t,c)=>`<p class="mn ${c||""}">${br(t)}</p>`;
const H=t=>`<p class="mh">${br(t)}</p>`;
const BONE=(id,w)=>`<svg viewBox="-34 -4 68 188" width="${w||70}" aria-hidden="true">${typeof _bone==="function"?_bone(0,0,1,id):""}</svg>`;
const T=(head,rows,hot,cls)=>`<table class="mt ${cls||""}">${head?`<tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr>`:""}${rows.map((r,i)=>`<tr${hot===i?' class="hot"':""}>${r.map(d=>`<td>${br(d)}</td>`).join("")}</tr>`).join("")}</table>`;

const M={
dev5: H("5가지 발달은 함께 자라요")
  +T(null,[["신체","척수 수초화 · 18~24개월"],["사회·심리","자율성 · 주도성 · 근면감"],["도덕","어릴 때 기준 제시"],["인지","구체적 조작기 · 만 6세"],["성(性)","2차 성징"]])
  +N("모두 연결되어 함께 자라야 → 성장","band")+N("한쪽(키·신체)에만 집중하면 → 심리가 위축돼요","r"),

spine: H("척수 신경이 아래로 다 덮이면")
  +F(B("b","🧠 뇌"),{l:"척수"},B("","목까지","목을 가눔"),{},B("","가슴 뒤까지","손을 움직임"),{},B("r","항문까지","손끝 사용 · 대소변 가리기"))
  +N("= 18~24개월(만 2세) 수초화 완성","r")
  +B("y","18~24개월 무렵","✔ 자율성 발달 '내가! 내가!'\n✔ 대천문 닫힘\n✔ 뇌 급성장은 2세까지"),

erikson: T(["시기","키워 줄 마음","못 키우면"],[["18개월~3세","자율성","수치감"],["3~6세","주도성","죄책감"],["초등학생","근면감","열등감"]],-1,"x"),

hpg: F(B("b","🧠 뇌 (허락!)"),{l:"FSH · LH"},B("","여: 난소(난포)","남: 고환이 반응"))
  +G(B("r","FSH → 난포 성장","에스트로겐 ↑\n→ 유방 발달 · 음모"),B("y","LH → 난포 터짐","배란\n(난자가 나옴)")),

tanner: T(["","👧 여자","👦 남자"],[["2단계","유방 몽우리\n+ 음모","고환 커짐\n+ 음모"],["3단계 ★","음모 넓어짐\n키 급성장","음경·목 길어짐\n변성·급성장"],["4단계","초경","몽정\n남자 목소리"],["5단계","겨드랑이털\n골반·체중 ↑","수염·여드름\n겨드랑이털"]],1)
  +N("2차 성징 시작 후 키 + 여 약 20cm · 남 약 30cm","band")+N("초경·몽정 이후엔 성장 속도가 크게 줄어요"),

truefalse: G(
  `<div class="mcol"><p class="mh b">진성</p>`+F(B("b","뇌가 먼저 시작"),{l:"명령"},B("","생식계 발달"))+N("원인: 여아는 대부분 불명","s")+`</div>`,
  `<div class="mcol"><p class="mh r">가성</p>`+F(B("w","뇌: 정상","(명령 없음)"),B("r","환경호르몬","(유사 호르몬)"),{c:"r"},B("","생식계만 발달"))+N("예) 8세 유방·고환 발달 + 뇌 정상\n희귀: 난소종양 · 맥큔-올브라이트","s")+`</div>`),

refinery: H("석유를 정제하면")
  +`<div class="mchips">${["가스","휘발유","등유","경유","중유"].map((n,i)=>`<span style="background:${["#f6f6f6","#ececec","#e0e0e0","#d2d2d2","#c4c4c4"][i]}">${n}</span>`).join("")}<span class="dark">타르</span></div>`
  +A("남은 타르로")+`<div class="mchips r"><span>아스팔트</span><span>색소</span><span>방부제</span></div>`
  +N("환경호르몬 = 석유에서 온 물질","band r"),

banana: G(B("g","A","진짜 바나나\n+ 우유"),B("r","B","우유 + 색소\n+ 방부제\n+ 액상과당"))
  +N("아이들은 모두 B를 고른다\n→ B = 석유로 만든 맛","r"),

cistrans: G(
  `<div class="mcol">${B("g","시스형 (천연)")}<svg viewBox="0 0 120 92" class="mmol"><text x="30" y="16" fill="#2f6f5e">H</text><text x="90" y="16" fill="#2f6f5e">H</text><line x1="30" y1="22" x2="30" y2="38"/><line x1="90" y1="22" x2="90" y2="38"/><text x="30" y="56">C</text><text x="90" y="56">C</text><line x1="42" y1="46" x2="78" y2="46"/><line x1="42" y1="54" x2="78" y2="54"/></svg>${N("H가 같은 방향","s")}</div>`,
  `<div class="mcol">${B("r","트랜스형")}<svg viewBox="0 0 120 92" class="mmol"><text x="30" y="16" fill="#b8452f">H</text><line x1="30" y1="22" x2="30" y2="38"/><text x="30" y="56">C</text><text x="90" y="56">C</text><line x1="42" y1="46" x2="78" y2="46"/><line x1="42" y1="54" x2="78" y2="54"/><line x1="90" y1="62" x2="90" y2="76"/><text x="90" y="90" fill="#b8452f">H</text></svg>${N("H가 반대 방향 (천연 아님)","s")}</div>`)
  +N("튀김 기름을 고온에서 여러 번 쓰면\n→ 산화·변성 (치킨)","r"),

pathway: F(B("y","먹거리 · 플라스틱 · 영수증 등"),{},B("","몸 안으로"),{},B("r","호르몬 흉내 (가짜 열쇠)"),{c:"r"},B("r","생식계 자극 '커져라!'"))
  +B("y","","비만(뱃살·내장지방)도 사춘기를 앞당기는 요인\n기름에 잘 녹는 일부 물질은 지방에 머물기도 해요")
  +N("→ 노출 줄이기 + 체중 관리","g"),

bpa: G(B("","단단한 투명\n플라스틱"),B("","캔 코팅 ·\n영수증"))
  +A()+`<div class="mcirc">비스페놀A</div>`+A("","r")
  +G(B("r","호르몬 교란"),B("r","생식 기능 저하"),B("r","불임 위험"),B("y","사춘기 시기 변화")),

bone: `<div class="mbone"><div class="mcol">${B("b","😴 질 좋은 수면","성장호르몬\n(신호)")}${B("y","☀️ 비타민D","칼슘을\n뼈로 운반")}</div>`
  +`<div class="mid">${BONE("mbn",64)}<small>주황 =<br>성장판</small></div>`
  +`<div class="mcol">${B("g","🥛 칼슘","단단하게\n채우는 재료")}${B("g","🥚 단백질","뼈대·콜라겐을\n만듦")}</div></div>`
  +N("성장호르몬만으로는 안 커요 — 재료가 필요해요","r"),

gh: H("자극 검사로 본 성장호르몬 반응")
  +`<div class="mbar"><span style="flex:5;background:#b8452f">0~5</span><span style="flex:5;background:#e39a86">5~10</span><span style="flex:14;background:#2f6f5e">10 ng 이상 = 정상</span></div>`
  +N("10ng 미만(특히 5 미만) → 성장호르몬 결핍증","r")
  +B("r","결핍증","약 3,500~1만 명 중 1명")+B("y","특발성 저신장증","100명 중 1·2번 (3백분위 미만)\n수치는 10ng 근처"),

timeline: `<div class="mtl">${[["1985년경","치료제 개발 (결핍증 대상)",""],["이후","터너 증후군 · 특발성 저신장 등",""],["요즘","결핍이 아닌 아이까지 주사","r"]].map(([y,t,c])=>`<div class="${c}"><b>${y}</b><span>${t}</span></div>`).join("")}</div>`
  +N("정상 아이의 장기 결과는 아직 부족해요","r"),

drug: F(B("b","성호르몬 억제약","(타목시펜 등)"),{c:"r"})
  +G(B("r","폐경"),B("r","혈전증"),B("r","뇌졸중"),B("y","키가 오히려\n안 자람")),

diag: G(B("","골연령"),B("","성장호르몬 분비"))+A()
  +B("y","한 순간의 결과로 판단 불가","→ 반복해서 확인해요"),

psych: F(B("r","엄마가 키(신체)에 집착"),{},B("","아이가 눈치 봄"),{c:"r"},B("r","죄책감 · 정서 불안","(무의식에 남음)"))
  +B("","성장호르몬 주사","비급여 = 본인부담 100% (심사 없음)\n50~150만 원 · 연 약 1천만 원")
  +B("g","부모 역할","정보를 알고 · 포기·내색하지 않기\n몸의 치유 능력을 믿기\n'온 동네가 함께 키운다'"),

concern: F(B("r","엄마의 걱정: 최종 키"),{},B("g","핵심: 전체 성장과 발달"))
  +H("부모가 바라는 3가지 (서로 연결됨)")
  +`<div class="mchips y"><span>① 성장·발달</span><span>② 키·외모 (열등감 없이)</span><span>③ 밝고 긍정적인 아이</span></div>`
  +N("성조숙증 기준: 여 만 8세 · 남 만 9세 전 사춘기 시작","r"),

food: G(B("r","✖ 가공식품·음료","색소·방부제\n액상과당"),B("g","✔ 자연식품","+ 집에서 요리"))
  +N("엄마의 역할이 가장 커요","band")+N("\"제발 환경호르몬 먹이지 말자\"","g"),

ghaxis: F(B("b","시상하부"),{l:"자극 호르몬"},B("b","뇌하수체","→ 성장호르몬"),{l:"혈액"},B("","간"),{},B("y","IGF-1","+ 결합 단백질"),{c:"g"},`<div class="mb o mrow">${BONE("mgx",20)}<b>성장판</b></div>`)
  +B("r","단백질·영양이 부족하면","IGF-1 감소 → 성장이 더뎌져요")
  +N("키 크는 길: 뇌 → 간 → 성장판","band"),

growthplate: `<div class="mgp"><div class="mid">${BONE("mgp",72)}<small>주황 =<br>성장판<br>(연골)</small></div><div class="mcol">`
  +`<div class="mstep"><svg viewBox="0 0 60 34"><g fill="#fbe3dc" stroke="#c0533a" stroke-width="1.5">${[0,1,2,3].map(i=>`<circle cx="${9+i*14}" cy="10" r="5.5"/><circle cx="${9+i*14}" cy="25" r="5.5"/>`).join("")}</g></svg><span>① IGF-1 신호로<br>연골세포가 분열</span></div>`
  +`<div class="mstep"><svg viewBox="0 0 60 34"><g fill="#fde8d6" stroke="#c88a6a" stroke-width="1.3">${[0,1,2].map(r=>[0,1,2].map(i=>`<ellipse cx="${10+i*20}" cy="${7+r*10}" rx="8.5" ry="4.2"/>`).join("")).join("")}</g></svg><span>② 세포가 커지며<br>줄지어 쌓이고</span></div>`
  +`<div class="mstep"><svg viewBox="0 0 60 34"><rect x="2" y="2" width="56" height="30" rx="5" fill="#ecdcbb" stroke="#8a7f6a" stroke-width="1.5"/><g fill="#f7f0e1"><circle cx="14" cy="12" r="3.5"/><circle cx="32" cy="22" r="3.5"/><circle cx="46" cy="11" r="3.5"/></g></svg><span>③ 단단한 뼈로<br>바뀌어요</span></div>`
  +`</div></div>`+N("→ 뼈 끝이 계속 길어짐 = 키가 큼","band")+N("사춘기가 끝나면 성장판이 닫혀요","s"),

feedback: G(
  `<div class="mcol"><p class="mh r">부족 → 채워 주는 게 치료</p><div class="mcup"><i style="height:35%;background:#f3b8a8"></i></div>${N("성장호르몬 결핍증\n터너 증후군\n특발성 저신장","s")}</div>`,
  `<div class="mcol"><p class="mh g">이미 가득 → 더 넣으면?</p><div class="mcup"><i style="height:92%;background:#a9d6bf"></i></div>${N("정상 아이","s")}</div>`)
  +B("y","뇌가 스스로 분비를 줄여요","(음성 되먹임 = 몸의 항상성)"),

predict: B("b","👦 남자아이","(아빠 키 + 엄마 키 + 13) ÷ 2")+B("r","👧 여자아이","(아빠 키 + 엄마 키 − 13) ÷ 2")
  +A()+B("y","= 유전으로 본 예상 키","잠·영양·운동으로 타고난 키를 다 키워요"),

spurt: H("사춘기 급성장 약 3년")
  +[["👧 여자아이","연 약 7cm","≈ 20cm",7,"#f3b8a8","r"],["👦 남자아이","연 약 10cm","≈ 30cm",10,"#b6cdea","b"]].map(([n,r,t,v,c,k])=>
    `<div class="mspurt"><b class="${k}">${n} <small>${r}</small></b><div>${[1,2,3].map(y=>`<span style="flex:0 0 ${v*2.1}%;background:${c}">${y}년</span>`).join("")}<em class="${k}">${t}</em></div></div>`).join("")
  +G(B("r","초경 후","성장 속도 크게 둔화"),B("b","몽정·수염 후","성장 속도 둔화")),

sleep: `<svg viewBox="0 0 330 150" class="mhyp"><polyline points="40,22 62,22 74,52 88,82 100,112 146,112 160,82 178,52 190,22 214,22 228,52 244,82 268,82 282,22 322,22" fill="none" stroke="#2f5f9e" stroke-width="3"/><rect x="96" y="96" width="56" height="30" rx="7" fill="#fff1bd" opacity=".85"/><text x="124" y="116" text-anchor="middle" fill="#b8452f" font-weight="700">GH ↑↑</text><text x="2" y="26">얕은 잠</text><text x="2" y="116">깊은 잠</text><text x="40" y="144" fill="#888">잠들기</text><text x="322" y="144" text-anchor="end" fill="#888">아침</text></svg>`
  +N("성장호르몬은 근육이 풀리는 깊은 잠(3·4단계)에서 가장 많이 나와요","band")+N("잠든 직후 첫 깊은 잠이 가장 중요해요"),

protein: H("필수 아미노산 9가지")
  +`<div class="maa">${[1,2,3,4,5,6,7,8,9].map(n=>`<span>${n}</span>`).join("")}</div>`
  +N("몸이 못 만들어서 꼭 먹어야 하는 재료 — 이어 붙여 근육·피부·뼈·점막을 만들어요","s")
  +B("g","✔ 9가지가 고루 든 단백질","달걀·생선·고기·콩·우유\n'아미노산 스코어' 높을수록 좋아요")
  +B("r","✖ 한두 가지만 많은 단백질","체인을 못 만들어 남은 질소는\n간이 해독해야 해요 (부담)"),

bonemat: `<div class="meq">${B("g","단백질","콜라겐\n= 철근")}<i>+</i>${B("y","칼슘","미네랄\n= 시멘트")}<i>=</i>${B("","🦴","튼튼하게\n자라는 뼈")}</div>`
  +B("b","☀️ 비타민D","칼슘을 뼈 안으로 넣어 줘요\n(낮에 햇볕 + 바깥 놀이)")
  +B("g","🏃 운동 (뛰고 점프하기)","성장판을 자극하는 호르몬이 나와요"),

boneloss: B("g","⬆ 들어감","칼슘 + 비타민D")+A("","g")+`<div class="mcirc bone">🦴 뼈</div>`+A("빠져나감","r")
  +B("r","산화 스트레스","흡연 · 간접흡연\n콜라 등 탄산음료 과다"),

sugar: F(B("r","정제당 (단 음식)"),{},B("","인슐린 급증"),{},B("","IGF-1 짝꿍 단백질 줄어듦"),{c:"r"},B("r","IGF-1 혼자 떠돎"),{c:"r"},B("r","피지·여드름 ↑","세포 과잉 자극"))
  +N("키(성장판)로 가야 할 신호가 엉뚱한 곳으로","band r"),

ghshot: B("b","원래 치료 대상","· 성장호르몬 결핍증\n· 터너 증후군\n· 특발성 저신장 (100명 중 1·2번)")
  +B("r","알아둘 점","· 일반 아이는 비급여(전액 부담)\n· 거의 매일 주사, 2~3년\n· 정상 아이 장기 결과는 아직 부족")
  +B("y","결정 전","우리 아이가 어느 경우인지,\n기대 효과·비용·부작용을 전문의와 충분히"),

value: F(B("b","초등 3학년 무렵","'착한 아이' 단계"),{},B("","존경하는 어른의 기준","= 나의 가치"),{c:"r"},B("r","\"키가 커야 해\"","→ 가치 = 키"))
  +G(B("r","키가 안 크면","죄책감 · 열등감"),B("r","키가 크면","우월감"))
  +N("둘 다 건강한 마음이 아니에요","r"),
};
window.MDG=M;
if(typeof DIAGRAMS!=="undefined"&&window.matchMedia&&matchMedia("(max-width:640px)").matches){
  for(const k in M) if(k in DIAGRAMS) DIAGRAMS[k]=`<div class="mdg">${M[k]}</div>`;
}
})();
