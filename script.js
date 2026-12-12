const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
menuButton?.addEventListener("click",()=>{const isOpen=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(isOpen));});
document.querySelectorAll(".nav a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton?.setAttribute("aria-expanded","false");}));
const progress=document.getElementById("progressBar");
const topbar=document.querySelector(".topbar");
let ticking=false;
function updateScroll(){
  const max=document.documentElement.scrollHeight-window.innerHeight;
  const amount=max>0?Math.min(100,Math.max(0,window.scrollY/max*100)):0;
  if(progress)progress.style.width=amount+"%";
  topbar?.classList.toggle("scrolled",window.scrollY>40);
  ticking=false;
}
window.addEventListener("scroll",()=>{if(!ticking){window.requestAnimationFrame(updateScroll);ticking=true;}},{passive:true});
updateScroll();
const scenes=[...document.querySelectorAll(".scene")];
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("scene-enter");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.18});
  scenes.forEach(scene=>observer.observe(scene));
}else{scenes.forEach(scene=>scene.classList.add("scene-enter"));}
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener("click",event=>{
  const target=document.querySelector(link.getAttribute("href"));
  if(target){event.preventDefault();target.scrollIntoView({behavior:"smooth",block:"start"});}
}));