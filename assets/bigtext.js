// 큰 글씨 보기: 눈이 불편한 분도 편하게 읽도록 화면 전체(글씨·그림·퀴즈)를 크게 보여 줘요.
// 한 번 켜면 이 기기에 기억돼요. 주소 끝에 ?big=1 을 붙이면 처음부터 큰 글씨로 열려요 (?big=0 은 끄기).
(function(){
  var K = "hs-bigtext", d = document.documentElement;
  function save(on){ try{ localStorage.setItem(K, on ? "1" : "0"); }catch(e){} }
  var m = /[?&]big=([01])/.exec(location.search);
  if (m) save(m[1] === "1");
  try{ if (localStorage.getItem(K) === "1") d.classList.add("bigtext"); }catch(e){}

  function label(b){
    var on = d.classList.contains("bigtext");
    b.innerHTML = '<span class="g" aria-hidden="true">가</span>' + (on ? "보통 글씨" : "큰 글씨");
    b.setAttribute("aria-pressed", on ? "true" : "false");
    b.title = on ? "원래 크기로 보기" : "글씨를 크게 보기";
  }
  document.addEventListener("DOMContentLoaded", function(){
    var b = document.createElement("button");
    b.type = "button"; b.className = "fsbtn"; label(b);
    b.onclick = function(){ save(d.classList.toggle("bigtext")); label(b); };
    var h = document.querySelector("header.hero");
    if (h) h.appendChild(b); else { b.classList.add("float"); document.body.appendChild(b); }
  });
})();
