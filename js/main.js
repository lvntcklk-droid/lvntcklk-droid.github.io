/********** Template Main JS **********/
document.addEventListener("DOMContentLoaded",()=>{
 const preloader=document.querySelector(".preloader");
 const finishLoading=()=>{preloader?.classList.add("hide");document.body.classList.remove("loading")};
 window.addEventListener("load",finishLoading,{once:true});
 setTimeout(finishLoading,1800);
 document.querySelector("#year")?.replaceChildren(document.createTextNode(new Date().getFullYear()));
 const nav=document.querySelector(".navbar"),topBtn=document.querySelector(".back-top");
 const onScroll=()=>{nav?.classList.toggle("scrolled",scrollY>30);topBtn?.classList.toggle("show",scrollY>450)};
 window.addEventListener("scroll",onScroll,{passive:true});onScroll();
 topBtn?.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target)}}),{threshold:.12});
 document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));
 const counterObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target,target=Number(el.dataset.count||0);let start=0;const duration=1500,step=16,inc=target/(duration/step);const timer=setInterval(()=>{start=Math.min(target,start+inc);el.textContent=Math.floor(start).toLocaleString();if(start>=target)clearInterval(timer)},step);counterObserver.unobserve(el)}),{threshold:.6});
 document.querySelectorAll("[data-count]").forEach(el=>counterObserver.observe(el));
 document.querySelectorAll(".navbar .nav-link").forEach(link=>link.addEventListener("click",()=>{const menu=document.querySelector("#mainNav");if(menu?.classList.contains("show"))bootstrap.Collapse.getOrCreateInstance(menu).hide()}));
 document.querySelectorAll(".newsletter-form").forEach(form=>form.addEventListener("submit",e=>{e.preventDefault();const note=form.querySelector(".form-note");note.textContent="Thank you! Connect this form to your email platform to activate subscriptions.";form.reset()}));
 const lightbox=document.querySelector(".lightbox");
 document.querySelectorAll("[data-lightbox]").forEach(img=>img.addEventListener("click",()=>{if(!lightbox)return;lightbox.querySelector("img").src=img.src;lightbox.querySelector("img").alt=img.alt;lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false")}));
 const closeLightbox=()=>{lightbox?.classList.remove("open");lightbox?.setAttribute("aria-hidden","true")};
 lightbox?.querySelector(".lightbox-close")?.addEventListener("click",closeLightbox);
 lightbox?.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox()});
 const cursor=document.querySelector(".custom-cursor");
 if(cursor&&matchMedia("(pointer:fine)").matches){window.addEventListener("mousemove",e=>{cursor.style.left=e.clientX+"px";cursor.style.top=e.clientY+"px"});document.querySelectorAll("a,button,.gallery-img").forEach(el=>{el.addEventListener("mouseenter",()=>cursor.classList.add("hover"));el.addEventListener("mouseleave",()=>cursor.classList.remove("hover"))})}
 document.querySelectorAll(".needs-validation").forEach(form=>form.addEventListener("submit",e=>{e.preventDefault();e.stopPropagation();form.classList.add("was-validated");if(form.checkValidity()){const msg=form.querySelector(".form-success");if(msg)msg.textContent="Thank you for reaching out. This demo form is validated; connect a backend to receive messages.";form.reset();form.classList.remove("was-validated")}},false));
 document.querySelectorAll("[data-donation]").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll("[data-donation]").forEach(b=>b.classList.remove("active"));btn.classList.add("active");const amount=document.querySelector("#donationAmount");if(amount)amount.value=btn.dataset.donation}));
});
