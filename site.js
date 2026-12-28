const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const bar=$('#topbar'),burger=$('#burger');
function menu(on){
 bar.classList.toggle('open',on);burger.setAttribute('aria-expanded',on)
}
burger.onclick=()=>menu(!bar.classList.contains('open'));
bar.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function sticky(){bar.classList.toggle('pinned',scrollY>70)}
addEventListener('scroll',sticky,{passive:true});sticky();
function activate(nodes,i){nodes.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))}
const photos=[
 ['assets/valley.webp','Проект посёлка у подножия гор в Уймонской долине'],
 ['assets/photo/main71.jpg','Двор с высоты'],
 ['assets/photo/main77.jpg','Терраса со стороны сада'],
 ['assets/photo/main41.jpg','Вид из кухни'],
 ['assets/photo/rune1.jpg','Руна Звука']
];
let slide=0;
function choosePhoto(n){
 slide=(n+photos.length)%photos.length;
 const [src,alt]=photos[slide];
 const img=$('#lead');
 if(img.getAttribute('src')!==src){img.alt=alt;img.src=src;img.dataset.frame=slide}
 activate(all('#thumbs button'),slide);
 $('#position').textContent='0'+(slide+1);
 $('.hero-controls i').style.setProperty('--pos',(1+slide)*20+'%')
}
photos.forEach(([src,alt],i)=>{
 const btn=document.createElement('button');btn.setAttribute('aria-label',alt);
 btn.innerHTML='<img alt="" src="assets/frame'+i+'.webp" fetchpriority="low">';
 btn.onclick=()=>choosePhoto(i);$('#thumbs').append(btn)
});
function arrows(parent,go){
 $(parent+' .prev').onclick=()=>go(-1);$(parent+' .next').onclick=()=>go(1);
 const el=$(parent);let finger;
 el.addEventListener('touchstart',e=>finger=e.touches.length===1?e.touches[0]:null,{passive:true});
 el.addEventListener('touchend',e=>{
  if(!finger||e.target.closest('.tabrow'))return;
  const dx=e.changedTouches[0].clientX-finger.clientX,dy=e.changedTouches[0].clientY-finger.clientY;
  if(Math.abs(dx)>Math.max(45,1.5*Math.abs(dy)))go(-Math.sign(dx));finger=null
 },{passive:true})
}
arrows('.hero',d=>choosePhoto(slide+d));choosePhoto(0);
const projects=[
 ['Барн 128','1403','8 × 16 м с террасой','Широкая терраса занимает весь торец дома. Из кухни-гостиной можно выйти к обеденному столу под крышей, а дальше спуститься по ступеням в сад.','barn128','house-interior'],
 ['Барн 144','1381','9 × 16 м с террасой','Под общей крышей с домом расположены терраса и хозблок с отдельным входом. В глубине сада дорожка ведёт к очагу.','barn','144'],
 ['Z561','1394','7,5 × 8,4 м без террасы','Для небольшого участка выбрали дом площадью 63 м² по внешним размерам. Терраса выходит в сад.','mini','1394']
];
const buttons=all('#plans button');
function house(i){
 const [title,plot,size,copy,image,anchor]=projects[i];
 activate(buttons,i);$('#plot').textContent='Участок '+plot;
 $('#house-title').textContent=title;$('#size').textContent=size;$('#house-copy').textContent=copy;
 const pic=$('.model img');pic.src='assets/photo/'+image+'.jpg';pic.alt='Планировка · '+title;
 $('#open-house').href='village.html?back=house#'+anchor;
 if(!$('#model144')){const a=document.createElement('a');a.id='model144';a.href='barn144/index.html';a.textContent='Снять крышу и изучить план ↗';$('#open-house').after(a)}
 $('#model144').hidden=i!==1
}
buttons.forEach((b,i)=>b.onclick=()=>house(i));house(0);
const stops=[
 ['valley','Долина','С высоты','Дорога идёт через луга к подножию гор. За поворотом видны первые крыши.','assets/above.webp'],
 ['street','Улица','У входа в дом','С улицы видны въезд и место для машины. За домом открывается сад.','assets/photo/main72.jpg'],
 ['garden','Сад','В глубине сада','От беседки между деревьями по лужайке тянется дорожка из каменных плит.','assets/photo/main68.jpg'],
 ['terrace','Терраса','Завтрак на террасе','Крыша дома продолжается над столом. Здесь можно собраться всей семьёй даже в дождь.','assets/photo/main45.jpg'],
 ['interior','Гостиная','Окна в сад','От кухонного стола до террасы всего несколько шагов. В окно видно беседку в глубине сада.','assets/photo/main41.jpg'],
 ['bedroom','Спальня','В конце коридора','За окном спальни видны лужайка, молодые деревья и горные склоны.','assets/bedroom.webp']
];
let stop=1;
function chooseStop(n){
 stop=(n+stops.length)%stops.length;
 const [id,label,title,copy,src]=stops[stop];
 const album={
  valley:[['plot','Участок 1403 сверху']],street:[['main56','Вид из кабинета на улицу']],
  garden:[['main77','Сад перед террасой'],['yard','Очаг у Барна 144']],
  terrace:[['main70','Светильник под крышей террасы']],
  interior:[['main46','Диван в гостиной']],bedroom:[['main54','Окно в сад']]
 };
 const list=[[src,label],...album[id].map(([file,text])=>['assets/photo/'+file+'.jpg',text])];
 const gallery=$('#albumstrip');gallery.replaceChildren();
 for(const [url,desc] of list){
  const b=document.createElement('button');b.setAttribute('aria-label',desc);
  const photo=document.createElement('img');photo.loading='lazy';photo.src=url;photo.alt='';b.append(photo);
  b.onclick=()=>{img.src=url;img.alt=desc;$('.scene figcaption').textContent=desc;activate([...gallery.children],list.findIndex(x=>x[0]===url))};
  gallery.append(b)
 }
 activate([...gallery.children],0);
 $('.scene figcaption').textContent=label;
 const img=$('.scene .zoom img');img.alt=label;img.src=src;
 $('#view-title').textContent=title;$('#view-copy').textContent=copy;
 $('#walk3').href='tour.html?stop='+id+'&v=49';$('#pano').href='tour-360.html?stop='+id;
 activate(all('#views button'),stop);
 const el=all('#views button')[stop];
 $('#views').scrollLeft=el.offsetLeft-($('#views').clientWidth-el.offsetWidth)/2;
}
stops.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s[1];b.onclick=()=>chooseStop(i);$('#views').append(b)});
arrows('#route',d=>chooseStop(stop+d));
function jump(){
 if(/^#([1-9]|1\d|20)$/.test(location.hash)){location.replace('deck.html'+location.hash);return}
 const model=['#house-128','#house-144','#house-561'].indexOf(location.hash);
 if(model>=0){house(model);$('#house').scrollIntoView();return}
 const i=stops.findIndex(s=>location.hash==='#route-'+s[0]);
 if(i>=0){chooseStop(i);$('#route').scrollIntoView()}
}
chooseStop(1);addEventListener('hashchange',jump);jump();
const viewer=$('#viewer'),big=$('#viewer img');
for(const button of all('.zoom,[data-view]')){
 const img=button.querySelector('img');
 button.onclick=()=>{
  big.src=button.dataset.view||img.src;big.alt=img?.alt||'Уймонская долина на карте';
  viewer.showModal()
 }
}
viewer.onclick=e=>{if(e.target!==big)viewer.close();else viewer.classList.toggle('expanded')};
viewer.onclose=()=>viewer.classList.remove('expanded');

// The park and walking poses come from the village renderer. Only the
// walkers on this path run here. The full scene loads after a click.
function parkPreview(){
 const panel=$('.park-peek'),canvas=panel.querySelector('canvas'),ctx=canvas.getContext('2d');
 if(!ctx)return;
 const toggle=panel.querySelector('button'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const park=new Image(),people=new Image();
 park.src='assets/mini-park.webp';people.src='assets/mini-people.webp';
 const path=[[102,-50],[136,28],[161,66],[216,100],[269,121],[328,135],[405,146],[459,138],[545,111]];
 const distances=[0];
 for(let i=1;i<path.length;i++){
  const [x,y]=path[i],a=path[i-1];
  distances.push(distances[i-1]+Math.hypot(x-a[0],y-a[1]))
 }
 const length=distances[distances.length-1];
 // Pairs share their pace. Walkers keep to their side on the bend.
 const walkers=[[0,244,24],[2,269,24],[3,407,-23],[1,378,-23],[4,133,-23]];
 function pose([model,start,speed],t){
  const sign=Math.sign(speed),s=((start+t*speed)%length+length)%length;
  let i=1;while(i<path.length-1&&distances[i]<s)i++;
  const [x,y]=path[i-1],dx=path[i][0]-x,dy=path[i][1]-y;
  const f=(s-distances[i-1])/(distances[i]-distances[i-1]);
  const turn=dy/dx>.26?0:dy/dx<-.10?2:1;
  const step=Math.floor(t*Math.abs(speed)*8/(model===2?18:24))%8;
  return {x:x+dx*f,y:y+dy*f+sign*5,u:40*(step+(speed<0?8:0)),v:52*(model*3+turn)}
 }
 function draw(t){
  ctx.drawImage(park,0,0);
  const group=walkers.map(w=>pose(w,t)).sort((a,b)=>a.y-b.y);
  for(const {x,y,u,v} of group){
   ctx.fillStyle='#51381c49';ctx.beginPath();ctx.ellipse(x+7,y-3,11,4,-.47,0,2*Math.PI);ctx.fill();
   ctx.drawImage(people,u,v,40,52,Math.round(x)-24,Math.round(y)-54,48,62)
  }
  // Restore the foreground solar lamp and the tip of the spruce.
  ctx.save();ctx.beginPath();
  ctx.rect(223,84,5,60);ctx.rect(230,84,13,6);
  ctx.moveTo(427,159);ctx.lineTo(440,129);ctx.lineTo(449,159);
  ctx.closePath();ctx.clip();ctx.drawImage(park,0,0);ctx.restore()
 }
 let visible=false,running=!reduce.matches&&!navigator.connection?.saveData;
 let elapsed=0,previous=0,timer;
 function tick(){
  const now=performance.now();
  elapsed+=Math.min(.2,(now-previous)/1000);previous=now;
  draw(elapsed);timer=setTimeout(tick,1000/15)
 }
 function update(){
  clearTimeout(timer);
  toggle.setAttribute('aria-label',running?'Остановить миниатюру':'Запустить миниатюру');
  panel.classList.toggle('paused',!running);
  toggle.querySelector('path').setAttribute('d',running?'M5 3v10M11 3v10':'M4 3l8 5-8 5Z');
  if(visible&&running&&!document.hidden){previous=performance.now();tick()}
 }
 Promise.all([park.decode(),people.decode()]).then(()=>{
  draw(0);toggle.hidden=false;toggle.onclick=()=>{running=!running;update()};
  document.addEventListener('visibilitychange',update);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;update()
  }).observe(panel);
  else{visible=true;update()}
 }).catch(()=>{toggle.hidden=true})
}
parkPreview();
