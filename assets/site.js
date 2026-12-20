(function(){
var DICT={en:{
nav_deals:"Today's Deals",nav_guides:"Guides",nav_how:"How it works",subscribe:"Subscribe",
eyebrow:"DAILY · LOCAL · ORLANDO",h1:"Orlando clearance deals, <u>updated daily</u>",
lead:"I check Home Depot clearance across Orlando and publish the biggest markdowns. Top 3 is free. Brand, model, store addresses and stock are in the full daily bulletin.",
cta_sub:"Subscribe — $19.99/month",cta_see:"See today's deals",
fact_deals:"<b>{n}</b> deals at 75%+ off today",fact_stores:"<b>{n}</b> stores checked",fact_stock:"Stock checked <b>{t}</b>",
founder:"Founder & deal scout",
top3_h:"Top 3 deals today",top3_p:"Open to everyone — with store address and stock",
picks_h:"Today's picks",picks_p:"Tap a picture to unlock the store address",
mem_h:"More deals for members",mem_p:"75%+ off. Brand, model, store addresses and stock are in the full daily bulletin.",
lock:"Store address in the full bulletin, $19.99/month",
cta_h:"Get the full daily bulletin",cta_p:"Every category, every store, brand and model, addresses, stock counts and resale estimates.",cta_small:"Cancel anytime",
guides_h:"Guides",guides_p:"How to read the bulletin and shop clearance smartly",
g1_t:"How to read the daily bulletin",g1_d:"Categories, prices, stock, resale estimates and what each label means.",
g2_t:"Before you drive: check price and stock",g2_d:"Why stock can lag and a short checklist before you head to the store.",
g3_t:"What's free, what's for members",g3_d:"What you see on the site and what the paid bulletin adds.",
was:"was",off:"OFF",stock:"stock",low:"LOW STOCK",left:"in stock",
stockchecked:"Stock checked",notrefreshed:"(the source had not refreshed since that day)",
note_site:"Prices and stock can change. Check the store before driving. No price or stock is guaranteed. List prices are not independently verified. Resale figures are estimates, not guarantees. Independent community, not affiliated with any store.",
note_list:"Addresses and stock are in the <a href=\"{pay}\" target=\"_blank\" rel=\"noopener\">full daily bulletin ($19.99/month)</a>.",
group:"Join the free group",foot:"Orlando Clearance Finds by Dino Jeyss",
back:"← Back to today's deals",photo_alt:"Product photo",name_alt:"Brand and model in the full bulletin",
d75:"75%+ off today",storeword:"Home Depot"},
es:{
nav_deals:"Ofertas de hoy",nav_guides:"Guías",nav_how:"Cómo funciona",subscribe:"Suscribirse",
eyebrow:"DIARIO · LOCAL · ORLANDO",h1:"Ofertas de liquidación en Orlando, <u>al día</u>",
lead:"Reviso las liquidaciones de Home Depot en Orlando y publico las rebajas más grandes. El Top 3 es gratis. Marca, modelo, direcciones de tiendas y existencias están en el boletín diario completo.",
cta_sub:"Suscribirse — $19.99/mes",cta_see:"Ver las ofertas de hoy",
fact_deals:"<b>{n}</b> ofertas con 75%+ de descuento hoy",fact_stores:"<b>{n}</b> tiendas revisadas",fact_stock:"Existencias revisadas <b>{t}</b>",
founder:"Fundador y buscador de ofertas",
top3_h:"Top 3 de hoy",top3_p:"Abierto para todos — con dirección de la tienda y existencias",
picks_h:"Selección de hoy",picks_p:"Toca una imagen para desbloquear la dirección de la tienda",
mem_h:"Más ofertas para miembros",mem_p:"75%+ de descuento. Marca, modelo, direcciones y existencias están en el boletín diario completo.",
lock:"Dirección de la tienda en el boletín completo, $19.99/mes",
cta_h:"Recibe el boletín diario completo",cta_p:"Todas las categorías, todas las tiendas, marca y modelo, direcciones, existencias y estimaciones de reventa.",cta_small:"Cancela cuando quieras",
guides_h:"Guías",guides_p:"Cómo leer el boletín y comprar liquidaciones con cabeza",
g1_t:"Cómo leer el boletín diario",g1_d:"Categorías, precios, existencias, estimaciones de reventa y qué significa cada etiqueta.",
g2_t:"Antes de manejar: revisa precio y existencias",g2_d:"Por qué las existencias pueden estar desfasadas y una lista corta antes de ir a la tienda.",
g3_t:"Qué es gratis y qué es para miembros",g3_d:"Lo que ves en el sitio y lo que añade el boletín de pago.",
was:"antes",off:"DESC.",stock:"existencias",low:"POCAS EXISTENCIAS",left:"disponibles",
stockchecked:"Existencias revisadas",notrefreshed:"(la fuente no se había actualizado desde ese día)",
note_site:"Los precios y las existencias pueden cambiar. Revisa la tienda antes de manejar. No se garantiza ningún precio ni existencia. Los precios de lista no están verificados de forma independiente. Las cifras de reventa son estimaciones, no garantías. Comunidad independiente, sin afiliación con ninguna tienda.",
note_list:"Las direcciones y existencias están en el <a href=\"{pay}\" target=\"_blank\" rel=\"noopener\">boletín diario completo ($19.99/mes)</a>.",
group:"Únete al grupo gratuito",foot:"Orlando Clearance Finds por Dino Jeyss",
back:"← Volver a las ofertas de hoy",photo_alt:"Foto del producto",name_alt:"Marca y modelo en el boletín completo",
d75:"75%+ de descuento hoy",storeword:"Home Depot"}};
var PAY="https://buy.stripe.com/bJe00l2sifvTapC220grS00";
function getLang(){var l=null;try{l=new URLSearchParams(location.search).get("lang")||localStorage.getItem("lang")}catch(e){}
return l==="es"?"es":"en"}
function T(l,k){var d=DICT[l]||{};return (d[k]!=null?d[k]:DICT.en[k])||""}
function apply(l){
document.documentElement.lang=l;
document.querySelectorAll("[data-i18n]").forEach(function(el){
var s=T(l,el.getAttribute("data-i18n")).replace("{pay}",PAY);
var n=el.getAttribute("data-n"),t=el.getAttribute("data-t");
if(n!=null)s=s.replace("{n}",n);if(t!=null)s=s.replace("{t}",t);
if(el.hasAttribute("data-alt")){el.setAttribute("alt",s)}else{el.innerHTML=s}});
document.querySelectorAll("time[data-fmt]").forEach(function(el){
var d=new Date(el.getAttribute("datetime")+"T12:00:00Z");
try{el.textContent=new Intl.DateTimeFormat(l==="es"?"es-US":"en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric",timeZone:"UTC"}).format(d)}catch(e){}});
document.querySelectorAll(".lang button").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-l")===l?"true":"false")});
}
document.addEventListener("DOMContentLoaded",function(){
var l=getLang();apply(l);
document.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){
var nl=b.getAttribute("data-l");try{localStorage.setItem("lang",nl)}catch(e){}apply(nl)})});
});
})();
