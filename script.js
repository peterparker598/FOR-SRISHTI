const pages=[...document.querySelectorAll(".page")];
const showPage=id=>{
  pages.forEach(p=>p.classList.toggle("active",p.id===id));
  window.scrollTo({top:0,behavior:"smooth"});
};
document.querySelectorAll("[data-page]").forEach(btn=>btn.addEventListener("click",()=>showPage(btn.dataset.page)));

const heart=(x=innerWidth/2,y=innerHeight/2)=>{
  const h=document.createElement("div"); h.className="heart";
  h.textContent=["❤️","💗","💕","✨","🌷"][Math.floor(Math.random()*5)];
  h.style.left=x+"px"; h.style.top=y+"px"; h.style.fontSize=(16+Math.random()*22)+"px";
  document.body.appendChild(h); setTimeout(()=>h.remove(),1500);
};
document.getElementById("heartBtn").addEventListener("click",e=>{
  for(let i=0;i<14;i++) setTimeout(()=>heart(e.clientX+(Math.random()*120-60),e.clientY+(Math.random()*60-30)),i*60);
});
document.querySelectorAll(".love-card").forEach(card=>card.addEventListener("click",e=>{
  card.classList.toggle("revealed");
  heart(e.clientX,e.clientY);
}));
document.getElementById("foreverBtn").addEventListener("click",e=>{
  document.getElementById("finalMessage").classList.add("show");
  for(let i=0;i<22;i++) setTimeout(()=>heart(Math.random()*innerWidth,innerHeight-50),i*70);
  e.textContent="Okay, now stop making me blush 😭❤️";
});

for(let i=0;i<12;i++){
  const h=document.createElement("div"); h.className="heart"; h.textContent="·";
  h.style.opacity=".15"; h.style.left=Math.random()*100+"vw"; h.style.top=Math.random()*100+"vh";
  h.style.animation=`float ${3+Math.random()*4}s ease-in-out infinite`;
  document.querySelector(".hearts").appendChild(h);
}
