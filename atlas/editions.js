'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
if(new URLSearchParams(location.search).has('preview'))document.documentElement.classList.add('preview');
const pad = n => String(n).padStart(2,'0');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const captions = {
  valley:'Уймонская долина', above:'Посёлок с высоты', court:'Дом и сад с высоты', lane:'Поворот к дому',
  dusk:'Дома в сумерках', barn:'Барн 128', gazebo:'Сад после дождя', path:'Вечер на крыльце',
  terrace:'На террасе', through:'Окно в сад', curtain:'Свет в гостиной', interior:'Кухня-гостиная',
  bedroom:'Спальня с видом на горы', detail:'У изголовья', plan:'Барн 128 · Планировка'
};
const names = Object.keys(captions).filter(k=>k!=='plan');
function setPhoto(img,key) {
  img.src='assets/'+key+'.webp';
  img.alt=captions[key];
}
function swipe(node,move) {
  let start;
  node.addEventListener('touchstart', e=>{
    start=e.touches.length===1 ? e.touches[0] : null;
  },{passive:true});
  node.addEventListener('touchend', e=>{
    if(!start) return;
    const dx=e.changedTouches[0].clientX-start.clientX;
    const dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.5)) move(-Math.sign(dx));
    start=null;
  });
}
function menu(on) {
  $('.mast').classList.toggle('open',on);
  $('.hamburger').setAttribute('aria-expanded',on);
}
$('.hamburger').onclick=()=>menu(!$('.mast').classList.contains('open'));
document.addEventListener('click',e=>{ if(!e.target.closest('.hamburger')) menu(false); });

const stops=all('.stop');
let stage=0;
function selectStop(n){
  stage=Math.max(0,Math.min(n,stops.length-1));
  stops.forEach((s,i)=>{
    const active=i===stage;
    s.classList.toggle('active',active);
    s.querySelector('button').setAttribute('aria-pressed',active);
    s.querySelector('a').tabIndex=active?0:-1;
    $('[data-choice="'+i+'"]').setAttribute('aria-current',active?'step':'false');
  });
  $('#meter').textContent=pad(stage+1)+' / '+pad(stops.length);
  $('[data-move="-1"]').disabled=stage===0;
  $('[data-move="1"]').disabled=stage===stops.length-1;
  $('#onward span').textContent=stops[stage+1]?.querySelector('h3').textContent || 'Два дома';
}
function restoreStop(){
  const target=stops.findIndex(s=>location.hash==='#route-'+s.dataset.key);
  if(target>=0){
    selectStop(target);
    $('#route').scrollIntoView({behavior:'instant'});
  }
}
selectStop(0);
restoreStop();
window.addEventListener('hashchange',restoreStop);
all('[data-stage],[data-choice]').forEach(b=>b.onclick=()=>selectStop(Number(b.dataset.stage??b.dataset.choice)));
all('[data-move]').forEach(b=>b.onclick=()=>selectStop(stage+Number(b.dataset.move)));
$('#onward').onclick=()=>stage===stops.length-1 ? location.hash='house' : selectStop(stage+1);
swipe($('.strips'),d=>selectStop(stage+d));
all('[data-go]').forEach(b=>b.onclick=()=>{
  selectStop(Number(b.dataset.go));
  location.hash='route';
});
if($('.marks')) $('.marks').onclick=()=>{
  const hidden=$('.explorer').classList.toggle('clear');
  $('.marks').setAttribute('aria-pressed',!hidden);
  $('.marks span').textContent=hidden?'Показать метки':'Скрыть метки';
};

const album=['barn','valley','gazebo','terrace','interior','bedroom'];
const writing=['Когда вышло солнце','Далеко за лугами','Сад после дождя','Под крышей террасы','К столу у окна','Утренний свет'];
let leaf=0;
function turn(d){
  leaf=(leaf+d+album.length)%album.length;
  const front=$('.front');
  front.dataset.photo=album[leaf];
  setPhoto($('.front img'),album[leaf]);
  setPhoto($('.back-two img'),album[(leaf+1)%album.length]);
  setPhoto($('.back-one img'),album[(leaf+2)%album.length]);
  $('.front span').textContent=writing[leaf];
  $('.leaf span').textContent=pad(leaf+1)+'  /  '+pad(album.length);
  if(!reduced.matches)front.animate([
    {transform:'translate('+d*24+'%,-8%) rotate('+d*14+'deg)',opacity:.2},
    {transform:'rotate(3deg)',opacity:1}
  ],{duration:480,easing:'cubic-bezier(.15,.83,.2,1)'});
}
all('[data-flip]').forEach(b=>b.onclick=()=>turn(Number(b.dataset.flip)));
if($('.stack'))swipe($('.stack'),turn);

const viewer=$('#lightbox');
let photo=0;
function show(key){
  photo=names.indexOf(key);
  viewer.classList.toggle('plan',key==='plan');
  viewer.classList.remove('zoom');
  setPhoto($('#lightbox img'),key);
  $('#lightbox figcaption').textContent=(photo<0?'':pad(photo+1)+' / '+names.length+'  ·  ')+captions[key];
  if(!viewer.open) viewer.showModal();
  viewer.scrollTo(0,0);
}
function advance(d){
  if(photo>=0) show(names[(photo+d+names.length)%names.length]);
}
all('[data-photo]').forEach(b=>b.onclick=()=>show(b.dataset.photo));
$('#plan').onclick=()=>show('plan');
$('.close').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close();};
$('.previous').onclick=()=>advance(-1);
$('.next').onclick=()=>advance(1);
$('#lightbox img').onclick=()=>{
  if(photo<0)viewer.classList.toggle('zoom');
};
swipe($('#lightbox figure'),advance);

const model=$('#barn144 iframe');
const full=$('#model-full');
function mount(){
  if(!model.hasAttribute('src')) model.src=model.dataset.src;
}
if(!document.documentElement.classList.contains('preview')){
  const observer=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting)){mount();observer.disconnect();}
  },{rootMargin:'500px'});
  observer.observe(model);
} else {
  window.addEventListener('message',e=>{
    if(e.source!==parent || !['cover','route'].includes(e.data?.atlasPreview))return;
    const route=e.data.atlasPreview==='route';
    document.documentElement.classList.toggle('route-preview',route);
    if(route)selectStop(stops.findIndex(s=>s.dataset.key==='garden'));
  });
}
function expand(on){
  if(on)mount();
  document.body.classList.toggle('model-open',on);
  full.setAttribute('aria-expanded',on);
  full.firstChild.nodeValue=on?'Свернуть макет ':'Развернуть макет ';
  if(!on)full.focus({preventScroll:true});
}
full.onclick=()=>expand(!document.body.classList.contains('model-open'));
window.addEventListener('message',e=>{
  if(e.source===model.contentWindow && e.data==='barn144:close') expand(false);
});
function centered(section){
  const r=$(section).getBoundingClientRect();
  return r.top<=innerHeight*.5 && r.bottom>=innerHeight*.5;
}
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(document.body.classList.contains('model-open'))expand(false);
    menu(false);
  }
  if(e.altKey||e.ctrlKey||e.metaKey||document.body.classList.contains('model-open'))return;
  const d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
  if(!d)return;
  if(viewer.open)advance(d);
  else if(centered('.strips'))selectStop(stage+d);
  else if($('.book')&&centered('.book'))turn(d);
});

