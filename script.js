"use strict";
const loader=document.getElementById("loader");
window.addEventListener("load",()=>setTimeout(()=>loader.classList.add("hide"),1700));
document.getElementById("year").textContent=new Date().getFullYear();
const menu=document.getElementById("menu"),nav=document.getElementById("nav");
menu.addEventListener("click",()=>{nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(nav.classList.contains("open")));menu.textContent=nav.classList.contains("open")?"✕":"☰";});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.textContent="☰";menu.setAttribute("aria-expanded","false");}));
const progress=document.getElementById("progress"),topButton=document.getElementById("top");
function scrollFX(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+"%";topButton.classList.toggle("show",scrollY>400);}
addEventListener("scroll",scrollFX,{passive:true});scrollFX();
topButton.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
const glow=document.getElementById("glow");
if(matchMedia("(pointer:fine)").matches)addEventListener("pointermove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";},{passive:true});
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");revealObserver.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)nav.querySelectorAll("a").forEach(a=>a.classList.toggle("active",a.hash==="#"+e.target.id));}),{rootMargin:"-35% 0px -55% 0px"});
document.querySelectorAll("main section[id]").forEach(s=>sectionObserver.observe(s));
if(matchMedia("(pointer:fine)").matches)document.querySelectorAll(".card").forEach(card=>{card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.transform=`perspective(800px) rotateX(${(0.5-y)*7}deg) rotateY(${(x-0.5)*7}deg)`;});card.addEventListener("pointerleave",()=>card.style.transform="");});
document.getElementById("print").addEventListener("click",()=>window.print());