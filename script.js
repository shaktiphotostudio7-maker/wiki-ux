const menuButton=document.querySelector(".menu-toggle"),navigation=document.querySelector(".nav");
const backToTop=document.querySelector(".back-to-top"),viewer=document.querySelector(".image-viewer");
const viewerImage=viewer.querySelector("img"),viewerCaption=viewer.querySelector(".viewer-caption"),viewerClose=viewer.querySelector(".viewer-close");
menuButton.addEventListener("click",()=>{const opened=navigation.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(opened));menuButton.textContent=opened?"×":"☰";});
navigation.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{navigation.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.textContent="☰";}));
backToTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
window.addEventListener("scroll",()=>backToTop.classList.toggle("visible",window.scrollY>450),{passive:true});
document.querySelectorAll("img.zoomable").forEach(img=>{img.tabIndex=0;img.setAttribute("role","button");img.setAttribute("aria-label","Ampliar imagen: "+img.alt);
const openViewer=()=>{viewerImage.src=img.currentSrc||img.src;viewerImage.alt=img.alt;viewerCaption.textContent=img.alt;viewer.hidden=false;document.body.classList.add("viewer-open");viewerClose.focus();};
img.addEventListener("click",openViewer);img.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openViewer();}});});
function closeViewer(){viewer.hidden=true;viewerImage.src="";document.body.classList.remove("viewer-open");}
viewerClose.addEventListener("click",closeViewer);viewer.addEventListener("click",e=>{if(e.target===viewer)closeViewer();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!viewer.hidden)closeViewer();});
const sections=[...document.querySelectorAll("main section[id]")],navLinks=[...navigation.querySelectorAll("a")];
if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(link=>link.classList.toggle("current",link.getAttribute("href")==="#"+entry.target.id));}),{rootMargin:"-30% 0px -60% 0px"});sections.forEach(section=>observer.observe(section));}
