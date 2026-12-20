(function(){
function lang(){var l=null;try{l=new URLSearchParams(location.search).get("lang")||localStorage.getItem("plang")}catch(e){}
return l==="en"||l==="es"?l:"tr"}
var LOC={tr:"tr-TR",en:"en-US",es:"es-US"};
function views(n,l){if(n<1000)return String(n);var v=(n/1000).toFixed(1);
if(l==="tr")return v.replace(".",",")+" B";if(l==="es")return v.replace(".",",")+" mil";return v+"K"}
function apply(l){
document.documentElement.lang=l;
document.querySelectorAll("[data-tr]").forEach(function(el){var s=el.getAttribute("data-"+l)||el.getAttribute("data-tr");
if(el.hasAttribute("data-alt"))el.setAttribute("alt",s);else el.innerHTML=s});
document.querySelectorAll("[data-views]").forEach(function(el){
var n=parseInt(el.getAttribute("data-views"),10),d=new Date(el.getAttribute("data-date")+"T12:00:00Z");
var w={tr:" görüntülenme",en:" views",es:" vistas"}[l];
var ds="";try{ds=new Intl.DateTimeFormat(LOC[l],{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"}).format(d)}catch(e){}
el.textContent=views(n,l)+w+" · "+ds});
document.querySelectorAll("[data-asof]").forEach(function(el){
var d=new Date(el.getAttribute("data-asof")+"T12:00:00Z"),ds="";
try{ds=new Intl.DateTimeFormat(LOC[l],{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"}).format(d)}catch(e){}
var p={tr:"Kaynak: YouTube ve Instagram herkese açık sayfaları, ",en:"Source: public YouTube and Instagram pages, ",es:"Fuente: páginas públicas de YouTube e Instagram, "}[l];
el.textContent=p+ds});
document.querySelectorAll("[data-num]").forEach(function(el){var n=parseInt(el.getAttribute("data-num"),10);
try{el.textContent=new Intl.NumberFormat(LOC[l]).format(n)}catch(e){el.textContent=n}});
document.querySelectorAll(".lang button").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-l")===l?"true":"false")});
}
function countdown(){
var box=document.getElementById("cd");if(!box)return;var t=Date.parse(box.getAttribute("data-start"));if(!t){box.hidden=true;return}
function tick(){var s=Math.max(0,Math.floor((t-Date.now())/1000));
box.querySelector("[data-k=d]").textContent=Math.floor(s/86400);box.querySelector("[data-k=h]").textContent=Math.floor(s%86400/3600);box.querySelector("[data-k=m]").textContent=Math.floor(s%3600/60)}
tick();setInterval(tick,30000)}
document.addEventListener("DOMContentLoaded",function(){
apply(lang());countdown();
document.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){
var l=b.getAttribute("data-l");try{localStorage.setItem("plang",l)}catch(e){}apply(l)})});
});
})();
