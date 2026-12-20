const SCENE_SIZES={"all":{"width":1920,"height":1080},"bar":{"width":1920,"height":1080},"front-night":{"width":1920,"height":1080},"front":{"width":1920,"height":1080},"listening":{"width":1920,"height":1080},"night":{"width":1920,"height":1080},"noon":{"width":1920,"height":1080},"rain":{"width":1920,"height":1080},"recipe":{"width":1920,"height":1080},"still-2":{"width":1280,"height":564},"still-3":{"width":1429,"height":627},"still-5":{"width":1280,"height":564},"sunrise":{"width":1920,"height":1080},"sunset":{"width":1920,"height":1080}};
(() => {
  const find = s => document.querySelector(s);
  const list = s => [...document.querySelectorAll(s)];
  const pressed = (els, active) => els.forEach(el => el.setAttribute('aria-pressed', String(el === active)));
  const places = [
    ['海岸', '同一条街，五种天色', '从日出到夜晚，白色小楼始终在街心。手机把远处的海岸拉近到店门，留出同一片天空。', [
      ['日出','sunrise','sunrise','sunrise'], ['正午','noon','home','sun'], ['日落','sunset','sunset','sunset'], ['雨天','rain','rain','rain'], ['夜晚','night','night','moon']]],
    ['店门','跟着窗灯找到入口','傍晚的白墙把小店从两排矮屋中衬了出来。天黑以后，门口的灯接过了引路的任务。', [['傍晚','front','sunset','sunset'],['夜晚','front-night','night','moon']]],
    ['室内','绕过吧台，选一张唱片','从正面看清楼梯和座位的关系，再转向吧台或唱片架。手机上的三个入口，分别通往店内、冲煮台和唱片室。', [['正面','all','inside'],['吧台侧','bar','brew'],['听音侧','listening','disc']]],
    ['落座','把目光放低到杯沿','坐下后，杯子留在视线的近处。越过竹叶和窗框，可以望见日落和月光下的海面。', [['桌前','still-3','inside'],['望海','still-5','seat'],['月夜','still-2','seatnight']]]
  ];
  const scene = (name, group, title) => {
    const url = 'scenes/' + name + '.webp';
    return {url, thumb:url, group, title, ...SCENE_SIZES[name]};
  };
  const gallery = places.flatMap(([place,,,views]) => views.map(([name, art]) => scene(art, place, name)));
  const options = find('.view-options');
  const showShot = (img, shot) => {img.src=shot.thumb; img.alt=shot.title;};
  const locations = list('.location-list button');
  const remembered = [2,0,2,1];
  function locate(n) {
    const [group,title,copy,views] = places[n];
    pressed(locations, locations[n]);
    find('#spot-title').textContent=title;
    find('#spot-copy').textContent=copy;
    options.replaceChildren();
    const choices = views.map(([name,art,id,icon], i) => {
      const b=document.createElement('button');
      b.innerHTML=(icon ? ic(icon,19) : '')+name;
      b.onclick=()=>{
        remembered[n]=i;
        pressed(choices,b);
        const idx=gallery.findIndex(x => x.url==='scenes/'+art+'.webp');
        const phone=shots.findIndex(x=>x.id===id);
        showShot(find('#scene-img'),gallery[idx]);
        showShot(find('#paired-screen'),shots[phone]);
        find('.show-scene').onclick=()=>openSet(gallery,idx);
        find('.show-app').onclick=()=>openSet(shots,phone);
      };
      options.append(b);return b;
    });
    choices[remembered[n]].click();
  }
  locations.forEach((btn,i)=>btn.onclick=()=>locate(i));
  locate(0);
  const chapters=list('.chapters details');
  function showChapter(row) {
    const art=scene(row.dataset.art,'创作过程',row.querySelector('summary').textContent);
    const screen=shots.find(s=>s.id===row.dataset.app);
    const images=list('.process-image img');
    showShot(images[0],art); showShot(images[1],screen);
    find('.process-image').onclick=e=>openSet([art,screen],Number(e.target===images[1]));
  }
  chapters.forEach(el=>el.addEventListener('toggle',()=>{
    if(!el.open) return;
    chapters.forEach(other=>{if(other!==el && other.open) other.open=false;});
    showChapter(el);
  }));
  showChapter(chapters[0]);

  // Every experience is a self-contained export. Mount only the active one, even offline.
  const viewer = find('#experience'), holder=find('.stage-holder');
  const modes=list('button[data-mode]'), links=list('a[data-demo]');
  const destinations=new Map(links.map(a=>[a.dataset.demo,a.href]));
  const loading=find('#stage-wait');
  let frame, opener;
  function unmount() {frame?.remove();frame=null;}
  function selectMode(mode) {
    if(frame?.dataset.mode===mode)return;
    const button=modes.find(el=>el.dataset.mode===mode);
    if (!button) return;
    unmount();
    pressed(modes,button);
    const src=destinations.get(mode);
    find('#detach').href=src;
    loading.hidden=false;
    const next = document.createElement('iframe');
    next.title='竹景咖啡 · '+button.textContent;
    next.dataset.mode=mode;
    next.allow='autoplay; fullscreen';
    next.onload=()=>{if(frame===next)loading.hidden=true;};
    next.src=src;
    frame=next;holder.append(next);
  }
  function launch(mode) {
    if(!viewer.open) viewer.showModal();
    selectMode(mode);
  }
  for(const link of links) link.addEventListener('click',e=>{
    if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.button!==0||!viewer.showModal)return;
    e.preventDefault();opener=link;
    launch(link.dataset.demo);
    history.pushState({experience:link.dataset.demo},'');
  });
  for (const btn of modes) btn.onclick=()=>{
    selectMode(btn.dataset.mode);
    history.replaceState({experience:btn.dataset.mode},'');
  };
  function dismiss(){
    if(!viewer.open)return;
    unmount();viewer.close();opener?.focus({preventScroll:true});
  }
  function leave(){dismiss();if(history.state?.experience)history.back();}
  window.addEventListener('message',event=>{
    if(viewer.open && frame && event.source===frame.contentWindow && event.data==='bamou:leave')leave();
  });
  find('#leave').onclick=leave;
  viewer.oncancel=e=>{e.preventDefault();leave();};
  window.addEventListener('popstate',()=>{
    const mode=history.state?.experience;
    if(destinations.has(mode))launch(mode);else dismiss();
  });
  if(destinations.has(history.state?.experience))launch(history.state.experience);
  let copied;
  find('#copy').onclick=async()=>{
    let ok=false;
    const number=find('#contact [href^="tel:"]').textContent;
    try {await navigator.clipboard.writeText(number);ok=true;}
    catch {
      const text=document.createElement('textarea');
      text.value=number;text.style.cssText='position:fixed;top:0;opacity:0';
      document.body.append(text);text.select();
      try {ok=document.execCommand('copy');}finally{text.remove();}
    }
    const caption=find('#copy span');caption.textContent=ok?'已复制':'请手动复制号码';
    clearTimeout(copied);copied=setTimeout(()=>caption.textContent='复制微信',2000);
  };
})();

;(() => {
  const root = document.querySelector('#brew');
  const find = selector => root.querySelector(selector);
  const pour = find('#pour'), goal = find('#goal'), help = find('#help');
  const initial = [goal.textContent, help.textContent];
  const targets = [45, 150, 225], marks = root.querySelectorAll('.brew-meter span');
  let water = 0, stage = 0, frame = 0, start, base, owner = null;

  function draw() {
    const grams = Math.floor(water);
    find('#grams').textContent = grams;
    find('#liquidLevel').setAttribute('y', 250 - grams * .46);
    find('#progress').style.width = grams / 225 * 100 + '%';
    find('.brew-meter').setAttribute('aria-valuenow', grams);
    marks.forEach((mark, i) => mark.classList.toggle('reached', grams >= targets[i]));
  }
  function stop() {
    cancelAnimationFrame(frame);
    owner = null;
    root.classList.remove('pouring');
  }
  function tick(time) {
    water = Math.min(targets[stage], base + Math.max(0, time - start) * .042);
    draw();
    if (water < targets[stage]) {
      frame = requestAnimationFrame(tick);
      return;
    }
    stop();
    stage++;
    if (stage < targets.length) {
      goal.textContent = (stage === 1 ? '第二段注水至 ' : '最后注水至 ') + targets[stage] + ' g';
      help.textContent = '松开再按住，继续注入 ' + (targets[stage] - water) + ' 克水。';
    } else {
      goal.textContent = '你的手冲完成了';
      help.textContent = '15 克咖啡粉，225 克水，粉水比为 1∶15。';
      pour.disabled = true;
      find('#pour span').textContent = '已完成';
    }
  }
  function begin(input) {
    if (owner !== null || stage === targets.length) return;
    owner = input;
    start = performance.now();
    base = water;
    if (stage > 0) help.textContent = stage === 1 ? '从中心向外绕圈，均匀打湿粉层。' : '收小水流，保持粉层平整。';
    root.classList.add('pouring');
    frame = requestAnimationFrame(tick);
  }
  pour.addEventListener('pointerdown', e => {
    if (e.button || !e.isPrimary) return;
    pour.setPointerCapture(e.pointerId);
    begin(e.pointerId);
  });
  for (const type of ['pointercancel','lostpointercapture','pointerup']) {
    pour.addEventListener(type, e => { if (e.pointerId === owner) stop(); });
  }
  pour.addEventListener('contextmenu', e => e.preventDefault());
  pour.addEventListener('keydown', e => {
    if (e.key !== ' ' && e.key !== 'Enter') return;
    e.preventDefault();
    if (!e.repeat) begin(e.key);
  });
  pour.addEventListener('keyup', e => { if (e.key === owner) stop(); });
  pour.addEventListener('blur', stop);
  window.addEventListener('blur', stop);
  document.addEventListener('visibilitychange', stop);
  find('#reset').addEventListener('click', () => {
    stop();
    stage = water = 0;
    [goal.textContent, help.textContent] = initial;
    find('#pour span').textContent = '按住注水';
    pour.disabled = false;
    draw();
  });
})();
