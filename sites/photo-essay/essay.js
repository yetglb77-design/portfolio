(() => {
  'use strict';
  const one = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  const pad = n => String(n).padStart(2, '0');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const scroll = (el,block='start') => el.scrollIntoView({behavior:motion.matches?'instant':'smooth',block});
  const video = one('#film');
  function swipe(target, fn) {
    let origin;
    target.addEventListener('touchstart', e => {origin = e.touches.length === 1 ? e.touches[0] : null}, {passive:true});
    target.addEventListener('touchend', e => {
      if (!origin) return;
      const x=e.changedTouches[0].clientX-origin.clientX, y=e.changedTouches[0].clientY-origin.clientY;
      if (Math.abs(x)>45 && Math.abs(x)>Math.abs(y)*1.4) fn(x<0?1:-1);
      origin=null;
    },{passive:true});
  }
  const links=all('.chapters a'), chapters=links.map(l=>one(l.hash));
  const nav=one('.chapters');
  let active=-1, waiting=false;
  function highlight() {
    waiting=false;
    let k=-1;
    const edge=nav.offsetHeight+innerHeight*.14;
    chapters.forEach((s,i)=>{if(s.getBoundingClientRect().top<=edge)k=i});
    if(k===active)return;
    active=k;
    links.forEach((a,i)=>{if(i===k)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
  }
  function schedule(){if(!waiting){waiting=true;requestAnimationFrame(highlight)}}
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  highlight();
  for(const link of all('a[href^="#"]'))link.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
    const target=one(link.hash); if(!target)return;
    e.preventDefault();
    if(link.hash!=='#film-roll')video.pause();
    try{history.replaceState(null,'',link.hash)}catch{}
    target.focus({preventScroll:true});scroll(target);
  });
  const slider=one('.compare input');
  const compare=()=>{
    one('.compare-pane').style.setProperty('--split',slider.value+'%');
    slider.setAttribute('aria-valuetext','灰度 '+slider.value+'%，局部保色 '+(100-slider.value)+'%');
  };
  slider.oninput=compare;compare();
  const photos=all('a[data-photo]'), dialog=one('dialog'), img=one('dialog img');
  let current=0;
  function view(i){
    current=(i+photos.length)%photos.length;
    const photo=photos[current];
    img.src=photo.href;img.alt=photo.dataset.title;
    one('#caption').textContent=photo.dataset.title;
    one('.viewer-foot p').textContent=photo.dataset.note;
    one('.index').textContent=photo.closest('section').querySelector('h2').textContent+'　'+pad(current+1)+' / '+photos.length;
  }
  photos.forEach((photo,i)=>photo.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||!dialog.showModal)return;
    e.preventDefault();video.pause();view(i);dialog.showModal();
  }));
  one('[data-prev]').onclick=()=>view(current-1);
  one('[data-next]').onclick=()=>view(current+1);
  one('[data-close]').onclick=one('.canvas').onclick=()=>dialog.close();
  swipe(one('.canvas'),change=>view(current+change));
  dialog.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();view(current+(e.key==='ArrowRight'?1:-1))}};
  const cues=all('[data-seek]');
  function update(){for(const c of cues){
    if(video.currentTime>=+c.dataset.seek && video.currentTime<+c.dataset.end)c.setAttribute('aria-current','time');
    else c.removeAttribute('aria-current');
  }}
  video.addEventListener('timeupdate',update);
  for(const cue of cues)cue.onclick=()=>{
    video.currentTime=+cue.dataset.seek;update();
    video.play().catch(()=>video.focus({preventScroll:true}));
    const r=video.getBoundingClientRect();
    if(r.top<nav.offsetHeight||r.bottom>innerHeight)scroll(video,'center');
  };
})();