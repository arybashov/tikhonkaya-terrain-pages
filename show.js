const q=s=>document.querySelector(s),all=[...document.querySelectorAll('section')],panel=q('#panel'),content=q('#content'),num=n=>String(n).padStart(2,'0');
let current=0,start;
const original=[
[['Усть-Кокса. Туристический портал Республики Алтай','https://altai.travel/tourism/places/katunskaya-strelka']],
[['Уймонская долина. Алтай-Атлас','https://atlas.dcsr.ru/ru/article/Уймонская_долина'],['Вид долины. Алтай Туристский','https://www.vtourisme.com/altaj/geografiya-i-klimat/plato-i-stepi/363-ujmonskaya-step'],['Дом-музей. Культура.РФ','https://www.culture.ru/institutes/97738/memorialnyi-dom-muzei-n-k-rerikha-s-verkh-uimon'],['Фотография музея в Верх-Уймоне','https://altay.sibro.ru/']],
[['Границы и населённые пункты. Natural Earth','https://www.naturalearthdata.com/'],['Республика Алтай и соседние страны','https://altai.travel/about-the-republic/territorial-and-administrative-information'],['Карта проекта. Тихонькая, ул. Восточная, 118','assets/location.svg']],
[['Село Тихонькая. Алтай-Атлас, фото CSR','https://atlas.dcsr.ru/ru/article/село_Тихонькая']],
[],[],[],[],
[['Небо Алтая. Фоторепортаж Натальи Стрелецкой, «Толк»','https://tolknews.ru/respaltay/fotoreportazi/198580-kak-v-gornom-altae-prohodit-perviy-festival-vozduhoplavaniya-foto'],['Отделение почты в Усть-Коксе','https://maintransport.ru/zip/4/649490'],['Пункт выдачи, ул. Советская, 69','https://punkt-vydachi-wildberries.ru/selo-ust-koksa/wildberries-22308392294']],[]];
const sources=[
original[0],
[...original[1].slice(0,2),['Климатический паспорт Республики Алтай, таблица 2, станция Усть-Кокса','https://old.mpr-ra.ru/docs/banners/Klimaticheski_pasport.pdf#page=137']],
[['Белуха. Туристический портал Республики Алтай','https://altai.travel/tourism/places/belukha-mountain']],
[...original[1].slice(2),['Музей самоцветов в Верх-Уймоне. Туристка.ру','https://turistka.ru/altai/info.php?ob=3177']],
[['Маршрут к Верхнему Мультинскому озеру. Катунский заповедник','https://katunskiy.ru/posetitelyam/marshrutyi/v-kray-ozer-i-vodopadov'],original[8][0],['Программа фестиваля «Небо Алтая»','https://taialtay.ru/o-festivale/']],
original[2],
[['Тихоньская школа. Районное управление образования','https://raiono.ru/page.php?id_level_1=10&id_level_2=37&level=2'],['Детский сад «Родничок». Управление образования','https://raiono.ru/page.php?id_level_1=69&id_level_2=165&level=2'],['Больница и поликлиника. Правительство Республики Алтай','https://base.garant.ru/410741188/'],['Автобусы до Горно-Алтайска. Туту','https://bus.tutu.ru/raspisanie/gorod_Ust-Koksa/Gorno_Altajsk_Avtovokzal/'],['Культурный комплекс «Наследие Алтая»','https://xn--i1agddw.xn--p1ai/structure/'],['Уймонский тракт. Алтай-Атлас, фото CSR','https://atlas.dcsr.ru/ru/article/Дорога_Туекта_—_Тюнгур'],...original[8].slice(1)],
original[3],[],[],[],[],[],[],[],[],[],[],[]];
sources.push([]);for(const n of [8,19])sources[n].push(['Площади участков по проекту планировки','https://zveni-gorod.com/#masterplan']);
function go(i){
 current=Math.max(0,Math.min(all.length-1,i));all.forEach((s,j)=>s.classList.toggle('active',j===current));
 history.replaceState(null,'','#'+(current+1));document.title=all[current].dataset.title+' / Звени-город';
 q('#counter').textContent=num(current+1)+' / '+all.length;q('#prev').disabled=!current;q('#next').disabled=current===all.length-1;q('main').scrollTop=0
}
function init(){go((parseInt(location.hash.slice(1))||1)-1)}
function openPanel(title){content.replaceChildren();let h=document.createElement('h3');h.textContent=title;content.append(h);panel.showModal();panel.scrollTop=0}
q('.close').onclick=()=>panel.close();panel.onclick=e=>{if(e.target===panel)panel.close()};
q('#menu').onclick=()=>{openPanel('Звени-город');all.forEach((s,i)=>{let b=document.createElement('button');b.textContent=num(i+1)+'　'+s.dataset.title;b.onclick=()=>{panel.close();go(i)};content.append(b)})}
q('#refs').onclick=()=>{openPanel(all[current].dataset.title);let data=[...sources[current]];if(current===19)content.append('Стоимость земли указана по данным Артура Липатова от 24 декабря 2026 года. ');if(current>=8)content.append('Визуализации выполнены в ImageGen по эскизному макету. Детали могут отличаться. Для части видов доступно сравнение с макетом.');if(current>=8)data.push(['Эскизный 3D-макет Звени-города, версия 5',current===8?'village.html?back=9#village':'village.html#village']);for(let [name,url] of data){let a=document.createElement('a');a.textContent=name;a.href=url;a.target='_blank';a.rel='noopener';content.append(a)}}
q('#prev').onclick=()=>go(current-1);q('#next').onclick=()=>go(current+1)
q('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();document.activeElement?.blur()}catch{openPanel('На весь экран');content.append('Откройте показ в отдельном окне браузера и нажмите F11.')}};
document.onfullscreenchange=()=>q('#full').textContent=document.fullscreenElement?'Выйти':'На весь экран';
onkeydown=e=>{if(panel.open||e.altKey||e.ctrlKey||e.metaKey)return;
if(e.code==='Space'&&e.target.matches('button,a'))return;
let f=({ArrowRight:()=>go(current+1),ArrowDown:()=>go(current+1),PageDown:()=>go(current+1),Space:()=>go(current+1),ArrowLeft:()=>go(current-1),ArrowUp:()=>go(current-1),PageUp:()=>go(current-1),Home:()=>go(0),End:()=>go(all.length-1),KeyF:()=>q('#full').click(),KeyM:()=>q('#menu').click(),KeyI:()=>q('#refs').click()})[e.code];if(f){e.preventDefault();f()}}

for(const img of document.querySelectorAll('img[data-blocking],img[data-art]')){
 const trigger=img.closest('button')||img
 if(trigger===img){
   img.tabIndex=0
   img.setAttribute('role','button')
   img.onkeydown=e=>{if(['Space','Enter'].includes(e.code)){e.preventDefault();e.stopPropagation();img.click()}}
 }
 trigger.setAttribute('aria-label',(img.dataset.blocking?'Увеличить и сравнить с макетом. ':'Увеличить. ')+img.alt)
 trigger.onclick=()=>{
   openPanel(img.alt)
   const big=new Image(),toggle=document.createElement('button')
   big.alt=img.alt
   toggle.className='compare'
   function display(raw){
     big.src=raw?img.dataset.blocking:img.src
     toggle.textContent=raw?'Показать визуализацию':'Показать блокинг'
     toggle.onclick=()=>display(!raw)
   }
   display(false)
   content.append(big);if(img.dataset.blocking)content.append(toggle)
 }
}
q('.map img').onclick=()=>window.open('assets/location.svg','_blank','noopener')
q('main').addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0]:null,{passive:true});
q('main').addEventListener('touchend',e=>{if(!start)return;let dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;if(Math.abs(dx)>50&&Math.abs(dx)>1.5*Math.abs(dy))go(current-Math.sign(dx));start=null},{passive:true});
onhashchange=init;init();
