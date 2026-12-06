// 그림 크게 보기: 그림을 누르면 화면 가득 펼쳐 보고, 손가락으로 확대·이동할 수 있어요.
(function(){
  const ov=document.createElement("div");ov.id="zoomov";
  ov.innerHTML='<button type="button" aria-label="닫기">✕ 닫기</button><div class="zin"></div>';
  document.addEventListener("DOMContentLoaded",()=>document.body.appendChild(ov));
  const close=()=>{ov.classList.remove("on");document.body.style.overflow="";};
  ov.querySelector("button").onclick=close;
  ov.addEventListener("click",e=>{if(e.target===ov)close();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
  document.addEventListener("click",e=>{
    const box=e.target.closest&&e.target.closest(".dgbox");
    if(!box||ov.contains(box)||!box.querySelector("svg.dsvg"))return;
    e.stopPropagation();e.preventDefault();
    const zin=ov.querySelector(".zin");zin.innerHTML="";
    box.querySelectorAll("svg.dsvg").forEach(s=>zin.appendChild(s.cloneNode(true)));
    ov.classList.add("on");document.body.style.overflow="hidden";zin.scrollLeft=0;
  },true);
})();
