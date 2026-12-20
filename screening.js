/* Independent of the site's cinema UI. Only the full screening track is switched. */
(() => {
  'use strict';
  const entry = document.currentScript;
  const key = entry.dataset.film;
  const sizes = {"beginning":[3840,2160,"avc1"],"buxinming":[3386,1440,"avc1"],"campus-opening":[2560,1440,"hvc1"],"choice":[3840,2160,"avc1"],"five-senses":[2560,1440,"hvc1"],"forum-warmup":[2560,1440,"hvc1"],"happiness":[2560,1440,"hvc1"],"photo-essay":[2174,1440,"hvc1"],"snow-night":[2560,1440,"avc1"],"water-dance":[7680,2502,"hvc1"],"xianghai":[3840,2160,"avc1"]};
  if (!Object.hasOwn(sizes,key)) return;
  const [width,height,codec] = sizes[key];
  const href = 'https://github.com/yetglb77-design/portfolio/releases/download/screening-v1/' + key + '.mp4';
  const selector = ({happiness:'#cinema #film','snow-night':'#screen #reel','photo-essay':'.screening #film'})[key] || '.cinema-stage > video';
  const style=document.createElement('style');
  style.textContent = ".film-tier{display:inline-flex;align-items:center;flex:0 0 auto;gap:1px;padding:3px;box-sizing:border-box;position:relative;isolation:isolate;border:1px solid #ffffff40;border-radius:99px;background:rgba(30,31,32,.7);box-shadow:inset 0 2px 4px #0003,0 2px 6px #0001;vertical-align:middle;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);font:500 13px/1.1 -apple-system,BlinkMacSystemFont,\"PingFang SC\",\"Microsoft YaHei\",sans-serif;letter-spacing:0;white-space:nowrap}.cinema-head .film-tier,.screen-head .film-tier{margin-left:auto;margin-right:12px}.film-tier>button,.cues h3 .film-tier>button{display:inline-flex;align-items:center;justify-content:center;border:none;border-radius:99px;box-shadow:none;margin:0;min-width:0;width:56px;min-height:0;height:30px;letter-spacing:.04em;padding:0;cursor:pointer;background:transparent;color:#f4f3f0;font:inherit;white-space:nowrap;transition:background .16s,color .16s;touch-action:manipulation}.film-tier>button:hover,.cues h3 .film-tier>button:hover{background:#ffffff1a}.film-tier>button[aria-pressed=true],.cues h3 .film-tier>button[aria-pressed=true]{background:#f5f4f0;color:#191918;box-shadow:inset 0 1px #fff,0 1px 5px #0002}.film-tier>button:focus-visible{outline:2px solid #ffa76e;outline-offset:2px}.tier-note{position:absolute;z-index:15;left:50%;bottom:21%;transform:translate(-50%,5px);max-width:92%;width:max-content;pointer-events:none;opacity:0;padding:10px 16px;border-radius:20px;background:#131416db;border:1px solid #ffffff2b;color:white;letter-spacing:.03em;font:500 13px/1.5 -apple-system,BlinkMacSystemFont,\"PingFang SC\",\"Microsoft Yahei\",sans-serif;text-align:center;transition:opacity .18s,transform .18s}.tier-note.visible{opacity:1;transform:translate(-50%,0)}.screening{position:relative}.screening .cues h3{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}.screening .cues h3 .film-tier{background:#343533}.screening .tier-note{bottom:25%}@media(max-width:1040px){.cinema-head:has(.film-tier) .now-playing{position:static;transform:none;min-width:0;overflow:hidden;max-width:45vw;margin:0 auto;justify-content:center}.cinema-head:has(.film-tier) .film-tier{margin-left:0}}@media(max-width:760px){.film-tier{font-size:12px;padding:2px}.film-tier>button,.cues h3 .film-tier>button{width:46px;height:30px}.screen-head .film-tier{margin-right:0}.cinema-head:has(.film-tier) .now-playing{display:none}.cinema-head:has(.film-tier) .film-tier{margin-right:0}.movieTop:has(.film-tier){gap:8px}.movieTop:has(.film-tier)>div{gap:10px}.movieTop:has(.film-tier) #kind{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.screen-head:has(.film-tier){gap:7px}.screen-head:has(.film-tier) #screen-title{font-size:clamp(16px,4.3vw,23px)}.tier-note{font-size:12px;padding:8px 13px}}@media(max-width:380px){.movieTop:has(.film-tier) #kind{display:none}.movieTop:has(.film-tier)>div{width:100%;justify-content:space-between}.film-tier>button{width:43px}.screen-head:has(.film-tier) #screen-title{font-size:15px}}@media(prefers-reduced-motion:reduce){.tier-note,.film-tier>button{transition:none}}";
  document.head.append(style);
  const attached = new WeakSet();
  function install(video) {
    if (attached.has(video)) return;
    const cinema=video.closest('.cinema-stage'), dialog=video.closest('dialog');
    const parent=cinema || dialog || video.closest('.screening');
    const head=parent?.querySelector('.cinema-head,.movieTop>div,.screen-head,.cues h3');
    if (!head) return;
    const standard = new URL(entry.dataset.standard, document.baseURI).href;
    const quality = document.createElement('span');
    quality.className='film-tier';quality.setAttribute('role','group');quality.setAttribute('aria-label','播放画质');
    quality.innerHTML='<button type="button" aria-pressed="true">流畅</button><button type="button" aria-pressed="false">原画</button>';
    const [normal, master]=quality.children;
    const spec=width+' × '+height;
    master.title='原画播放 · '+spec;master.setAttribute('aria-label','原画 '+spec);
    normal.title='流畅播放';
    const note=document.createElement('span');note.className='tier-note';note.setAttribute('role','status');note.setAttribute('aria-live','polite');
    if(cinema) head.insertBefore(quality,head.querySelector('.round'));
    else if(key==='photo-essay') head.append(quality);
    else head.insertBefore(quality,head.querySelector('form,#notesToggle'));
    parent.append(note);attached.add(video);
    let timer=0,hide=0,remote=false,switching=false,wantPlay=false,bookmark=0,rate=1,muted=false,volume=1,run=0;
    const active=()=>video.isConnected&&(!dialog||dialog.open);
    const show=(message,ms=3200)=>{clearTimeout(hide);note.textContent=message;note.classList.toggle('visible',!!message);if(ms&&message)hide=setTimeout(()=>note.classList.remove('visible'),ms)};
    const update=()=>{
      normal.setAttribute('aria-pressed',String(!remote));master.setAttribute('aria-pressed',String(remote));
      quality.setAttribute('aria-busy',String(switching));
      video.dataset.quality=remote?'original':'standard';
    };
    function timeout(ms){clearTimeout(timer);timer=setTimeout(()=>{if(remote&&active()&&(switching||(!video.paused&&video.readyState<3)))fallback()},ms)}
    function fallback(){
      if(!remote||!active())return;
      select(false,true);
      show('原画加载较慢，已切回流畅播放');
    }
    function select(original,failed=false){
      if(!active()||original===remote)return;
      if(original&&codec==='hvc1'&&!video.canPlayType('video/mp4; codecs="hvc1.1.6.L150.90"')){
        show('此浏览器不支持 HEVC，保留流畅播放');return;
      }
      if(!switching){
        bookmark=video.currentTime || 0;
        if(!failed||!video.error)wantPlay=!video.paused&&!video.ended;
        rate=video.playbackRate;volume=video.volume;muted=video.muted;
      }
      const ticket=++run;
      switching=true;remote=original;clearTimeout(timer);update();
      if(!failed) show(remote?'正在载入原画 · '+spec:'切换至流畅播放',remote?0:1600);
      video.src=remote?href:standard;
      video.preload='auto';video.load();
      if(remote)timeout(22000);
      if(wantPlay){
        const play=video.play();
        play?.catch(e=>{
          if(ticket!==run||!active()||!remote)return;
          if(e.name==='NotSupportedError')fallback();
          if(e.name==='NotAllowedError'){wantPlay=false;show('轻触画面继续播放')}
        });
      }
    }
    function ready(){
      if(!switching||video.readyState<2||video.seeking)return;
      if(!active()) {video.pause();return}
      switching=false;clearTimeout(timer);update();
      if(remote)show('原画 · '+spec,1750);
    }
    video.addEventListener('loadedmetadata',event=>{
      if(!switching)return;
      event.stopImmediatePropagation();
      if(!active()){video.pause();return}
      video.playbackRate=rate;video.volume=volume;video.muted=muted;
      if(bookmark>0.015)video.currentTime=Math.max(0,Math.min(bookmark,video.duration-.04));
    },true);
    video.addEventListener('error',event=>{
      if(remote){event.stopImmediatePropagation();fallback()}
      else if(switching){switching=false;clearTimeout(timer);update();show('')}
    },true);
    for(const ev of ['canplay','loadeddata','playing','seeked'])video.addEventListener(ev,ready);
    video.addEventListener('playing',()=>{wantPlay=true;clearTimeout(timer)});
    video.addEventListener('pause',()=>{if(!switching&&!video.error)wantPlay=false});
    for(const ev of ['waiting','stalled','seeking'])video.addEventListener(ev,()=>{if(remote&&!switching&&!video.paused)timeout(16000)});
    quality.addEventListener('click',ev=>{const btn=ev.target.closest('button');if(btn){ev.stopPropagation();select(btn===master)}});
    quality.addEventListener('keydown',ev=>{if(ev.key===' '||ev.key==='Enter')ev.stopPropagation()});
    dialog?.addEventListener('close',()=>{
      clearTimeout(timer);clearTimeout(hide);run++;note.classList.remove('visible');
      if(!remote&&!switching)return;
      video.pause();remote=switching=false;update();
      if(video.isConnected&&!cinema){video.preload='none';video.src=standard;video.load()}
    });
    update();
  }
  function mount(){const video=document.querySelector(selector);if(video)install(video)}
  mount();
  if(selector.startsWith('.cinema')) new MutationObserver(records=>{
    if(records.some(r=>Array.from(r.addedNodes).some(n=>n.nodeType===1&&(n.matches(selector)||n.querySelector(selector)))))mount();
  }).observe(document.body,{childList:true,subtree:true});
})();
