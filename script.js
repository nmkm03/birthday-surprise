const surpriseButton = document.getElementById("surpriseButton");
const modal = document.getElementById("surpriseModal");
const closeModal = document.getElementById("closeModal");
const modalDone = document.getElementById("modalDone");
const wishButton = document.getElementById("wishButton");
const wishResponse = document.getElementById("wishResponse");
const musicToggle = document.getElementById("musicToggle");

function openSurprise(){ modal.hidden = false; document.body.style.overflow = "hidden"; }
function hideSurprise(){ modal.hidden = true; document.body.style.overflow = ""; }
surpriseButton.addEventListener("click", openSurprise);
closeModal.addEventListener("click", hideSurprise);
modalDone.addEventListener("click", hideSurprise);
modal.addEventListener("click", (event) => { if(event.target === modal) hideSurprise(); });
document.addEventListener("keydown", (event) => { if(event.key === "Escape" && !modal.hidden) hideSurprise(); });

wishButton.addEventListener("click", () => {
  wishResponse.textContent = "💋 Sending you a million hugs, kisses, and birthday wishes!";
  for(let i=0;i<18;i++) createHeart();
});

function createHeart(){
  const heart = document.createElement("span");
  heart.textContent = Math.random() > .5 ? "♥" : "♡";
  heart.style.position = "fixed";
  heart.style.left = (10 + Math.random()*80) + "vw";
  heart.style.bottom = "-30px";
  heart.style.zIndex = "20";
  heart.style.color = ["#c66b7e","#a83f59","#d7a85c"][Math.floor(Math.random()*3)];
  heart.style.fontSize = (16 + Math.random()*24) + "px";
  heart.style.pointerEvents = "none";
  document.body.appendChild(heart);
  const drift = (Math.random()-.5)*120;
  const animation = heart.animate([
    { transform:"translate(0,0) rotate(0deg)", opacity:1 },
    { transform:`translate(${drift}px,-105vh) rotate(35deg)`, opacity:0 }
  ], { duration:2500 + Math.random()*1800, easing:"ease-out" });
  animation.onfinish = () => heart.remove();
}

// Decorative sparkles
const sparkleLayer = document.querySelector(".sparkle-layer");
for(let i=0;i<24;i++){
  const s=document.createElement("span");
  s.className="sparkle";
  s.textContent="✦";
  s.style.left=Math.random()*100+"vw";
  s.style.top=Math.random()*100+"vh";
  s.style.fontSize=(8+Math.random()*13)+"px";
  s.style.animationDelay=(Math.random()*5)+"s";
  sparkleLayer.appendChild(s);
}

// No audio file is bundled. This control is a gentle visual toggle, ready to connect to your own licensed song.
musicToggle.addEventListener("click", () => {
  const active = musicToggle.getAttribute("aria-pressed") === "true";
  musicToggle.setAttribute("aria-pressed", String(!active));
  musicToggle.innerHTML = !active ? "♫ <span>Music: on (add your song)</span>" : "♫ <span>Music: off</span>";
});
