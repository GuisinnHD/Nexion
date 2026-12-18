(()=>{
const $=(s,r=document)=>[...r.querySelectorAll(s)],rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const top=$('.top')[0];
// menu mobile
const b=$('.burger-btn')[0];
b.onclick=()=>{const o=top.classList.toggle('open');b.setAttribute('aria-expanded',o)};
$('nav a').forEach(a=>a.onclick=()=>{top.classList.remove('open');b.setAttribute('aria-expanded',false)});
// header ao rolar + link ativo
const links=$('nav a'),secs=links.map(a=>document.querySelector(a.getAttribute('href')));
const onScroll=()=>{top.classList.toggle('scrolled',scrollY>20);
 let cur=0;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=i});
 links.forEach((a,i)=>a.classList.toggle('on',i===cur))};
addEventListener('scroll',onScroll,{passive:true});onScroll();
// reveal
$('[data-stagger]').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--i',i)));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
$('[data-r],[data-stagger]').forEach(e=>io.observe(e));
// marquee das marcas no mobile
const t=$('.brands .track')[0];t.innerHTML+=t.innerHTML;
const upd=()=>{t.style.display=innerWidth>900?'':'flex';[...t.children].slice(t.children.length/2).forEach(n=>n.style.display=innerWidth>900?'none':'')};
upd();addEventListener('resize',upd);
if(rm||!matchMedia('(hover:hover)').matches)return;
// parallax do N com o mouse
const n=$('[data-par]')[0],hero=$('.hero')[0];
hero.addEventListener('mousemove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 n.style.transform=`translate(${x*-28}px,${y*-20}px) rotateY(${x*8}deg) rotateX(${y*-6}deg)`});
hero.addEventListener('mouseleave',()=>n.style.transform='');
// tilt nos cards
$('.cards article').forEach(c=>{
 c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  c.style.transform=`rotateY(${x*12}deg) rotateX(${y*-12}deg) translateY(-6px)`});
 c.addEventListener('mouseleave',()=>c.style.transform='')});
})();
