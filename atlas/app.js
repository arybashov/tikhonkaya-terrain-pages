'use strict';
const $ = selector => document.querySelector(selector);
const photos = {
  lane:'Поворот к дому', valley:'Уймонская долина', dusk:'Дома в сумерках', gazebo:'Сад после дождя',
  interior:'Кухня-гостиная', bedroom:'Спальня с видом на горы', barn:'Барн 128',
  terrace:'На террасе', through:'Окно в сад', path:'Вечер на крыльце',
  curtain:'Свет в гостиной', detail:'У изголовья', above:'Посёлок с высоты', court:'Дом и сад с высоты'
};
const slides = ['valley','dusk','gazebo','interior','bedroom'];
const gallery = ['interior','bedroom','gazebo','through','dusk','terrace','detail','path','barn','valley','above','court','lane','curtain'];
const hero = $('.hero');
const scenery = $('.scenery');
const viewer = $('#viewer');
const media = $('#media');
const menu = $('#menu');
const route = $('#route');
const imagePath = name => 'assets/' + name + '.webp';
let current = 0;
let picture = 0;

slides.forEach((name, i) => {
  const button = document.createElement('button');
  button.setAttribute('aria-label',photos[name]);
  button.setAttribute('aria-pressed',String(i===0));
  button.innerHTML = '<img alt="" src="' + imagePath(name+'-sm') + '">';
  button.onclick = () => showSlide(i);
  $('.thumbs').append(button);
});
function showSlide(index) {
  const n = (index + slides.length) % slides.length;
  if (n === current) return;
  current = n;
  const name = slides[n];
  const photo = new Image();
  photo.alt = photos[name];
  photo.className = 'incoming';
  photo.onload = () => {
    if (n !== current) return;
    scenery.append(photo);
    setTimeout(() => {
      if (photo === scenery.lastElementChild) scenery.replaceChildren(photo);
    },800);
  };
  photo.src = imagePath(name);
  $('.counter b').textContent = String(n+1).padStart(2,'0');
  $('.track').style.setProperty('--progress', (n+1)*100/slides.length+'%');
  $('#slide-label').textContent = photos[name];
  [...$('.thumbs').children].forEach((el,i) => el.setAttribute('aria-pressed', String(n===i)));
}
$('.paginator .prev').onclick = () => showSlide(current-1);
$('.paginator .next').onclick = () => showSlide(current+1);
function swipe(el, move) {
  let start;
  el.addEventListener('touchstart', event => {
    start = event.touches.length===1 ? event.touches[0] : null;
  },{passive:true});
  el.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(50,Math.abs(dy)*1.5)) move(dx>0?-1:1);
    start = null;
  });
}
swipe(hero,step=>showSlide(current+step));
swipe(media,step=>{ if(viewer.classList.contains('gallery-mode')) showPicture(picture+step); });

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false); });
document.addEventListener('focusin', e => { if (!e.target.closest('header')) toggleMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key==='Escape') toggleMenu(false);
  if (!['ArrowLeft','ArrowRight'].includes(e.key) || e.altKey || e.ctrlKey || e.metaKey ) return;
  const step = e.key==='ArrowRight' ? 1 : -1;
  if (viewer.open) {
    if(viewer.classList.contains('gallery-mode')) showPicture(picture+step);
  } else if (route.getBoundingClientRect().top < innerHeight*.5 && route.getBoundingClientRect().bottom > innerHeight*.5) {
    showStop(stopIndex + step);
  } else if (hero.getBoundingClientRect().bottom > innerHeight*.55) {
    showSlide(current+step);
  }
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click',event => {
    if(event.target!==dialog) return;
    const r = dialog.getBoundingClientRect();
    if(dialog===viewer || event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close();
  });
});
function showMedia(mode,content,caption) {
  viewer.className = mode+'-mode';
  viewer.setAttribute('aria-label',caption);
  media.replaceChildren(content);
  if(mode==='gallery') {
    const figcaption = document.createElement('figcaption');
    figcaption.textContent = caption;
    media.append(figcaption);
  }
  if(!viewer.open) viewer.showModal();
  viewer.scrollTo(0,0);
}
viewer.addEventListener('close', () => {
  media.replaceChildren();
});
$('#layout').onclick = () => {
  const img = new Image();
  img.alt = 'Планировка Барна 128. Нажмите для увеличения';
  img.src = imagePath('plan');
  img.tabIndex = 0;
  img.setAttribute('role','button');
  img.onclick = e => {
    const rect = img.getBoundingClientRect();
    const x = e.detail ? (e.clientX-rect.x)/rect.width : .5;
    const y = e.detail ? (e.clientY-rect.y)/rect.height : .5;
    if(viewer.classList.toggle('zoomed')) {
      viewer.scrollTo(x*img.width - viewer.clientWidth/2, y*img.height - viewer.clientHeight/2);
    }
  };
  img.onkeydown = e => { if (['Enter',' '].includes(e.key)) { e.preventDefault(); img.click(); } };
  showMedia('layout',img,'Планировка Барна 128');
};
gallery.slice(0,8).forEach(name => {
  const button = document.createElement('button');
  button.className = 'photo';
  button.dataset.photo = name;
  button.innerHTML = '<img loading="lazy" src="'+imagePath(name)+'" alt=""><span>'+photos[name]+'</span>';
  $('.grid').append(button);
});
function showPicture(index){
  picture = (index + gallery.length)%gallery.length;
  const name = gallery[picture];
  const img = new Image();
  img.alt = photos[name];
  img.src = imagePath(name);
  showMedia('gallery',img,photos[name]+'  ·  '+(picture+1)+' / '+gallery.length);
}
document.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>showPicture(gallery.indexOf(b.dataset.photo)));
$('#viewer .prev').onclick = () => showPicture(picture-1);
$('#viewer .next').onclick = () => showPicture(picture+1);

let stopIndex = 0;
const routeSteps = $('#route-steps');
const forward = $('#forward');
journey.forEach(({short},i) => {
  const button = document.createElement('button');
  button.innerHTML = '<span>0'+(i+1)+'</span> '+short;
  button.onclick = () => showStop(i);
  routeSteps.append(button);
});
function showStop(i) {
  stopIndex = Math.max(0, Math.min(journey.length-1, i));
  const stop = journey[stopIndex];
  if(route.dataset.stop === stop.id) return;
  route.dataset.stop = stop.id;
  const photo = new Image();
  photo.loading = i === 0 && !routeSteps.querySelector('[aria-current]') ? 'lazy' : 'eager';
  photo.alt = stop.name;
  photo.onload = () => {
    if(stop.id!==journey[stopIndex].id) return;
    photo.style.opacity = '';
    photo.className='incoming';
    setTimeout(() => {
      if(photo===$('.journey-scene').lastElementChild) $('.journey-scene').replaceChildren(photo);
    },800);
  };
  photo.style.opacity = '0';
  photo.src = imagePath(stop.photo);
  $('.journey-scene').append(photo);
  $('#stop-name').textContent = stop.name;
  $('#stop-description').textContent = stop.text;
  $('#stop-view').href = 'tour.html?stop=' + stop.id + '&from=classic';
  $('.route .prev').disabled = stopIndex===0;
  [...routeSteps.children].forEach((el,j) => el.setAttribute('aria-current',j===stopIndex?'step':'false'));
  forward.firstElementChild.textContent = journey[stopIndex+1]?.name || 'О доме';
}
$('.route .prev').onclick = () => showStop(stopIndex-1);
forward.onclick = () => {
  if(stopIndex===journey.length-1) location.hash='house';
  else showStop(stopIndex+1);
};
swipe(route, step => showStop(stopIndex+step));
const returnStop=()=> {
  const found = journey.findIndex(s=>location.hash==='#route-'+s.id);
  if(found<0) return;
  showStop(found);
  route.scrollIntoView({behavior:'instant'});
};
showStop(0);
returnStop();
window.addEventListener('hashchange', () => {
  if(location.hash==='#route') showStop(0);
  else returnStop();
});
document.querySelectorAll('a[href="#route"]').forEach(a => a.onclick=()=>showStop(0));
