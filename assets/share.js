// 홈의 '13편 3장 →' 같은 바로가기로 들어오면 그 장의 '자세히 읽기'를 펼쳐요.
(function(){
  function open(){ var s = location.hash && document.getElementById(location.hash.slice(1)); var d = s && s.querySelector("details.more"); if (d) d.open = true; }
  open(); window.addEventListener("hashchange", open);
})();
// 각 편 끝의 '가족에게 보내기' · '링크 복사' 버튼. 방문자 정보는 어디에도 보내지 않아요.
(function(){
  var box = document.querySelector(".endbox .sh");
  if (!box) return;
  var c = document.querySelector('link[rel="canonical"]'), url = c ? c.href : location.href.split(/[?#]/)[0];
  var send = box.querySelector(".sh-send"), copy = box.querySelector(".sh-copy"), msg = box.querySelector(".sh-msg");

  // 휴대폰: 카카오톡·문자 같은 앱을 고르는 창이 열려요. 안 되는 브라우저에서는 '링크 복사'만 보여요.
  if (navigator.share){
    send.hidden = false;
    send.onclick = function(){
      navigator.share({ title: document.title, url: url }).catch(function(e){ if (e.name !== "AbortError") doCopy(); });
    };
  } else copy.classList.add("main");

  function old(){
    var t = document.createElement("textarea"), ok = false;
    t.value = url; t.readOnly = true; t.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(t); t.select(); t.setSelectionRange(0, url.length);
    try{ ok = document.execCommand("copy"); }catch(e){}
    t.remove(); done(ok);
  }
  function done(ok){ msg.textContent = ok ? "복사했어요! 카카오톡 대화창에 붙여 넣어 보내세요." : "이 주소를 길게 눌러 복사해 주세요: " + url; }
  function doCopy(){
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function(){ done(true); }, old);
    else old();
  }
  copy.onclick = doCopy;
})();
