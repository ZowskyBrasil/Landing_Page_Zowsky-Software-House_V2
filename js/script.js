document.querySelectorAll(".pl").forEach(a=>a.addEventListener("click",()=>document.getElementById("privacidade").open=true));

(()=>{const n=document.getElementById("novo"),b=document.getElementById("balao"),set=o=>{b.hidden=!o;n.setAttribute("aria-expanded",o);if(o){document.getElementById("chat").hidden=true}};
n.addEventListener("click",()=>set(b.hidden));document.getElementById("x").addEventListener("click",()=>{set(false);n.focus()});document.getElementById("saiba").addEventListener("click",()=>set(false));
document.getElementById("fab").addEventListener("click",()=>set(false));addEventListener("keydown",e=>{if(e.key==="Escape"&&!b.hidden)set(false)});
document.querySelector("[data-r]").addEventListener("click",()=>{document.querySelector("#f select").value="Registro de marca ou software"})})();
const WHATSAPP=""; // ex.: "5511900000000"
let assunto="";const $=i=>document.getElementById(i);
document.querySelectorAll("[data-s]").forEach(el=>el.addEventListener("click",()=>{assunto=el.dataset.s;document.querySelectorAll(".chip").forEach(c=>c.setAttribute("aria-pressed",c.dataset.s===assunto))}));
document.querySelectorAll(".wa").forEach(a=>{a.href="#";a.addEventListener("click",e=>{e.preventDefault();if(!WHATSAPP){$("aviso").hidden=false;setTimeout(()=>$("aviso").hidden=true,3500);return}window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent("Olá, Zowsky!"+(assunto?" Quero falar sobre "+assunto+".":"")),"_blank","noopener")})});
const tog=(btn,fn)=>$(btn).addEventListener("click",()=>$(btn).setAttribute("aria-expanded",fn()));
tog("burger",()=>$("nav").classList.toggle("open"));tog("fab",()=>!($("chat").hidden=!$("chat").hidden));
$("nav").addEventListener("click",()=>$("nav").classList.remove("open"));
$("f").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.target);if(!WHATSAPP){$("aviso").hidden=false;setTimeout(()=>$("aviso").hidden=true,3500);return}window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(`Olá! Sou ${d.get("nome")} (${d.get("contato")}). Assunto: ${d.get("assunto")}. ${d.get("msg")}`),"_blank","noopener")});
</script><script>
(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
const bar=document.getElementById("prog"),img=document.querySelector(".hero>img");
const scroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${max>0?scrollY/max:0})`;if(img&&scrollY<900)img.style.transform=`translateY(${scrollY*.18}px) rotate(${scrollY*.03}deg)`};
addEventListener("scroll",scroll,{passive:true});scroll();
if(!("IntersectionObserver" in window))return;
document.documentElement.classList.add("js");
const count=b=>{const m=b.textContent.match(/^(\D*)(\d+)(\D*)$/);if(!m)return;const t0=performance.now(),end=+m[2];const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/1400));b.textContent=m[1]+Math.round(end*(1-Math.pow(1-k,3)))+m[3];if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const io=new IntersectionObserver(l=>l.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add("on");e.target.querySelectorAll("b").forEach(b=>{if(e.target.matches(".stat"))count(b)})}),{threshold:.15});
document.querySelectorAll("main h2, .card, .it, .stat, blockquote, details:not(#privacidade), .cta form").forEach(el=>{el.classList.add("rv");el.style.transitionDelay=([...el.parentNode.children].indexOf(el)%4)*90+"ms";io.observe(el)});
})();