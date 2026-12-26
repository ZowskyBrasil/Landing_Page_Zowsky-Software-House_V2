const WHATSAPP="";
const show=f=>{document.querySelectorAll("article").forEach(a=>a.hidden=f!=="tudo"&&a.dataset.c!==f);document.querySelectorAll("[data-f]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===f))};
const fromHash=()=>show(["moda","tech"].includes(location.hash.slice(1))?location.hash.slice(1):"tudo");
document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>show(b.dataset.f));addEventListener("hashchange",fromHash);fromHash();
document.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{if(!WHATSAPP){const s=document.getElementById("st");s.textContent="Prévia: o número de WhatsApp ainda não foi cadastrado.";setTimeout(()=>s.textContent="",3500);return}window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent("Olá! Tenho interesse em: "+b.dataset.p),"_blank","noopener")});
