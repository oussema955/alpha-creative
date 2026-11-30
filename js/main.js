var M=[
["Adam R.","Mode",24,"Tunis","1,84 m","AR · FR · EN","Mode, Éditorial","★★★",[92,90,78,84],"adam"],
["Malik D.","Défilé",25,"Tunis","1,89 m","FR · EN","Défilé, Mode","★★★",[78,95,82,76],"malik"],
["Lucas M.","Casual",27,"Sousse","1,83 m","FR · EN","Casual, E-commerce","★★",[70,80,92,85],"lucas"],
["Rayan S.","Business",29,"Tunis","1,80 m","AR · FR · EN","Business, Corporate","★★",[76,88,84,81],"rayan"],
["Amine H.","Lifestyle",31,"Tunis","1,82 m","AR · FR · EN","Lifestyle, Mode","★★★",[83,91,86,78],"amine"]
].map(function(a){var u="../images/"+a[9];return{n:a[0],t:a[1],age:a[2],ville:a[3],taille:a[4],lang:a[5],spec:a[6],rar:a[7],img:[u+"-1.jpg",u+"-2.jpg"],s:[["Expression",a[8][0]],["Présence",a[8][1]],["Régularité",a[8][2]],["Polyvalence",a[8][3]]]}});
/* Remplacer les photos : images/adam-1.jpg, adam-2.jpg, etc. */
function im(src,alt){return '<img src="'+src+'" alt="'+alt+'" loading="lazy">'}
var g=document.getElementById("mgrid"),paused=false,cur=0,raf=0,dir=1,reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
M.forEach(function(m,k){var b=document.createElement("button");b.className="mbtn";b.setAttribute("aria-label","Voir le détail de "+m.n);
b.innerHTML=im(m.img[0],m.n)+'<span class="tag">'+m.t+'</span><span class="cap"><b>'+m.n+'</b><span>'+m.ville+' · '+m.age+' ans</span><span class="more">Voir le détail →</span></span>';
b.onclick=function(){openCard(k,b)};g.appendChild(b)});
var kids=g.children;
function upd(){raf=0;var c=g.getBoundingClientRect(),mid=c.left+c.width/2,best=0,bd=1e9,i;
for(i=0;i<kids.length;i++){var r=kids[i].getBoundingClientRect(),d=Math.abs(r.left+r.width/2-mid),k=Math.min(d/(r.width*1.15),1);
kids[i].style.setProperty("--sc",(1.08-.2*k).toFixed(3));kids[i].style.setProperty("--op",(1-.5*k).toFixed(3));if(d<bd){bd=d;best=i}}
for(i=0;i<kids.length;i++)kids[i].classList.toggle("on",i===best);cur=best}
g.addEventListener("scroll",function(){if(!raf)raf=requestAnimationFrame(upd)},{passive:true});
window.addEventListener("resize",upd);upd();
function go(i){i=Math.max(0,Math.min(kids.length-1,i));var b=kids[i];g.scrollTo({left:b.offsetLeft-(g.clientWidth-b.offsetWidth)/2,behavior:"smooth"})}
document.getElementById("pv").onclick=function(){go(cur-1)};document.getElementById("nx").onclick=function(){go(cur+1)};
if(!reduce)setInterval(function(){if(paused||document.hidden)return;if(cur>=kids.length-1)dir=-1;else if(cur<=0)dir=1;go(cur+dir)},4200);
var mw=g.parentNode;["pointerenter","focusin"].forEach(function(e){mw.addEventListener(e,function(){paused=true})});["pointerleave","focusout"].forEach(function(e){mw.addEventListener(e,function(){paused=false})});
var sp="";[[0,0],[1,1],[2,0],[3,1],[4,0],[0,1]].forEach(function(p){sp+='<span>'+im(M[p[0]].img[p[1]],"")+'</span>'});document.getElementById("strip").innerHTML=sp;
var modal=document.getElementById("modal"),stage=document.getElementById("stage"),last;
function openCard(k,from){last=from;paused=true;var m=M[k],cs=m.img[0];
var th=m.img.length>1?'<div class="thumbs">'+m.img.map(function(s,i){return '<button aria-label="Photo '+(i+1)+'" aria-pressed="'+(i==0)+'" data-i="'+i+'">'+im(s,"")+'</button>'}).join("")+'</div>':"";
var st=m.s.map(function(s){return '<div class="stat"><span>'+s[0]+'</span><div class="bar"><i style="width:'+s[1]+'%"></i></div><b>'+s[1]+'</b></div>'}).join("");
stage.innerHTML='<div class="pk" id="pk"><div class="in2"><div class="top"><b>'+m.n+'</b><span>'+m.t+' '+m.rar+'</span></div><div class="main" id="pic">'+im(m.img[0],m.n)+'</div>'+th+'<div class="facts"><span>Âge <b>'+m.age+' ans</b></span><span>Ville <b>'+m.ville+'</b></span><span>Taille <b>'+m.taille+'</b></span><span>Langues <b>'+m.lang+'</b></span></div><div class="st">'+st+'</div></div></div><div class="side glass" style="padding:26px"><h3>'+m.n+'</h3><p>'+m.spec+'. Disponible pour vos shootings, vidéos et campagnes.</p><a class="btn" href="#contact" id="book">Réserver ce modèle</a></div>';
modal.classList.add("open");document.body.style.overflow="hidden";document.getElementById("close").focus();
var pk=document.getElementById("pk");
pk.onpointermove=function(e){var r=pk.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;pk.style.setProperty("--mx",x*100+"%");pk.style.setProperty("--my",y*100+"%");pk.style.setProperty("--ry",(x-.5)*22+"deg");pk.style.setProperty("--rx",(.5-y)*22+"deg")};
pk.onpointerleave=function(){pk.style.setProperty("--rx","0deg");pk.style.setProperty("--ry","0deg")};
stage.querySelectorAll(".thumbs button").forEach(function(t){t.onclick=function(){var i=+t.dataset.i;cs=m.img[i];document.getElementById("pic").innerHTML=im(m.img[i],m.n);stage.querySelectorAll(".thumbs button").forEach(function(o){o.setAttribute("aria-pressed",o===t)})}});
document.getElementById("pic").onclick=function(){lb(cs)};document.getElementById("book").onclick=close}
function lb(src){var d=document.createElement("div");d.className="lb";d.innerHTML='<img src="'+src+'" alt="">';d.onclick=function(){d.remove()};document.body.appendChild(d)}
function close(){modal.classList.remove("open");document.body.style.overflow="";paused=false;if(last)last.focus()}
document.getElementById("close").onclick=close;
modal.addEventListener("click",function(e){if(e.target===modal)close()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){var l=document.querySelector(".lb");if(l)l.remove();else close()}});
document.getElementById("yr").textContent=new Date().getFullYear();
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll("section h2,section .sub,.two,.stats,.mwrap,.car,.promo,.ways,.strip,.ft-cta,.ft-grid").forEach(function(el){el.classList.add("rv");io.observe(el)})}
