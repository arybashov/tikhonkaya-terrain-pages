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
 $('#walk3').href='tour.html?stop='+id;$('#pano').href='tour-360.html?stop='+id;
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
