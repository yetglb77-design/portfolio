'use strict';
const story=[["花枝与车轮","一枝花探进车篮，女孩蹲在后轮旁。男孩放下书包，伸手接过车链。","先让观众看到车，再让手从画外伸进来。两张脸第一次同框时，车轮仍挡在中间。",[3,6,12,14,18,27],"车篮 车把 后轮 书包 修车 对视"],["草地上的约定","两个人坐在河堤上，把彼此拍进同一张照片。","从绿色的双人中景切到纯蓝的天空，手指在画面中央相交。后半段手机里的照片沿用了这片蓝色。",[33,39,42,52,55,57],"樱花坡道 河岸 合影 手机 冰棒 手指"],["风穿过草穗","入秋后，两人一前一后走上河堤。她抬起头，等他回望。","让草尖和手指先后遮住夕阳。景别逐渐收紧，到她的近景时，男孩只剩下左边缘的一段轮廓。",[60,65,70,73,82,86],"蓝天 并肩 入秋 草穗 取景 逆光"],["跑向月台","她在岔路口拉起他的手，沿着日落的方向奔跑。","从路边的旁观视角切进被牵着的那个人的视角。手臂形成斜线，视线顺着它回到女孩的脸上。",[90,97,99,103,105,113],"回望 岔路 伸手 牵手 奔跑 月台"],["雪落在站前","月台上还留着夕阳的颜色。画面暗下去，车站外已经下了雪。","站房的冷蓝色占据远景，售货机的橙光只照亮两个人。切近时，手中的热饮接替了那块亮色。",[120,123,130,135,143,148],"月台 笑意 雪夜 灯箱 热饮 依偎"],["桌子两边","他们坐在同一张桌子前。手机亮起来，两人的视线都移向桌面。","先把两人挤在车站画面的一侧，再让餐桌把他们隔开。墙上的钟落在两人之间，桌边的空椅子留在近处。",[153,159,162,169,172,177],"雪中 亮屏 对坐 递看 桌面 低头"],["两盏灯下","修车铺里摆满工具，另一间房里只亮着台灯。两个人隔着手机交谈。","让两边的人都朝画面内侧看。切换空间时保留桌子和手机的位置，用工具墙与橙色灯罩辨认地点。",[186,190,196,201,204,207],"修车铺 台灯 桌边 通话 工具墙 停顿"],["掌心里的蓝天","旧日的照片出现在手机里。她带着相机回到那条路，他也关上了店门。","手机屏幕先占满画面，接着换成手边的相片。切到河堤时，夕阳的亮点正好落在道路尽头。",[211,216,219,225,230,234],"灯下 指尖 旧照片 相纸 关门 相机"],["在岔路重逢","河堤尽头多了一个背影。两个人又走到了同一条路上。","先沿着她的视线看远处，再反打到两人正面。把夕阳放在他们中间，随着两人走近，让脸占据画面。",[240,244,249,252,258,265],"举起相机 回头 并肩 迎面 微笑 回应"],["花又开了","手指在身侧碰到一起。回到站前，两个人分着吃一个饭团，花枝又伸进画面。","先切手部特写，再把视线抬到两个人的脸上。开头的花枝从左上角探进来，结尾换到了右上角。",[270,272,276,280,286,297],"靠近 牵手 站前 饭团 两人 花枝"]],audio={"film":[3,3,3,3,5,3,87,73,20,48,56,35,42,12,31,34,10,6,12,20,48,6,63,55,59,24,55,60,60,42,32,75,26,19,17,19,20,24,34,27,17,17,17,84,44,48,91,72,77,46,92,70,61,45,41,45,47,43,43,40,31,38,39,37,45,43,36,45,35,39,39,34,41,47,36,69,54,43,42,41,68,35,33,42,50,51,51,44,49,51,77,49,48,49,49,51,53,58,91,90,45,62,54,63,69,63,38,48,65,55,69,58,40,20,4,9,50,49,55,55,65,3,7,74,63,32,53,84,83,65,50,52,97,43,25,93,93,83,84,100,96,20,15,40,28,20,29,78,31,20,27,93,84,57,0,0,0,38,9,9,15,49,45,60,74,38,14,8,6,6,22,15,55,46,36,11,85,55,53,47,49,43,43,52,83,69,44,45,46,64,91,48,77,84,46,45,49,50,46,84,78,85,47,80,76,62,69,72,49,40,81,72,50,50,49,49,49,52,49,50,48,48,50,94,50,49,52,50,48,53,43,86,34,39,33,25,39,32,35,33,20,79,87,43,38,36,57,61,65,43,82,89,91,69,74,50,57,94,83,51,72,52,96,69,77,53,79,91,77,58,47,38,45,50,38,71,63,50,49,52,51,50,58,50,50,50,53,48,76,51,40,43,44,30,39,44,45,24,24,13],"filmSeconds":299.88542,"source":[36,34,31,36,44,37,30,33,33,28,40,88,93,93,92,82,90,93,87,88,88,81,88,93,91,55,82,59,74,79,72,69,88,72,90,76,82,81,74,77,71,92,81,75,92,84,71,84,67,57,85,95,93,93,83,92,93,95,89,95,92,91,95,93,78,92,78,86,91,63,48,41,29,41,85,89,74,84,89,95,92,92,82,89,91,72,89,92,71,92,93,82,93,94,91,94,93,90,92,93,85,92,94,92,93,76,95,97,95,95,96,94,94,98,94,95,93,93,94,96,95,95,95,94,93,94,70,66,70,77,69,50,76,61,72,70,40,69,77,77,78,69,59,52,61,84,96,96,97,99,94,97,99,96,97,96,100,98,100,97,96,97,95,95,97,98,86,77,89,57,79,95,95,94,95,93,94,94,93,93,95,95,96,93,60,56,57,64,45,38,63,47,47,49,48,28],"sourceSeconds":195.848707},steps=[["分镜设计","把五分钟的故事分成十段，每段约三十秒。开场，男孩的手从画外伸向车链。到了结尾，两只手在路上慢慢靠近。"],["人物参考","在 TapNow 画布上并排放置角色三视图，对照发型、脸形和侧面轮廓。男孩换下校服、穿上工装后，仍能从背影认出他。"],["场景与光线","保留岔路的走向、河堤的坡度和车站的位置。冬天用售货机的暖光把两个人框在一起，春天让花枝伸进同一个画面。"],["声音与剪辑","奔跑到一半，配乐在约 01:45 暂歇。直到餐桌对话接近尾声，约 02:56，旋律才重新响起。"]],clips=[[12.145,9.042,18],[35.502,8.809,42],[72.739,10.177,73],[98.231,11.812,105],[138.071,9.81,143],[161.261,8.308,169],[194.094,8.942,201],[213.447,8.141,219],[249.716,9.81,252],[286.987,11.211,297]];
const $=id=>document.getElementById(id),pad=n=>String(n).padStart(2,'0'),clock=n=>pad(Math.floor(n/60))+':'+pad(n%60),src=n=>'assets/stills/'+n+'.webp', txt=(id,s)=>$(id).textContent=s, on=(id,f)=>$(id).onclick=f;
function buttons(id,items,fn,click){let box=$(id);box.innerHTML=items.map((x,i)=>'<button>'+fn(x,i)+'</button>').join('');[...box.children].forEach((b,i)=>b.onclick=()=>click(i))}
function choose(id,i){[...$(id).children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i))}
function thumb(n,alt){return '<img src="'+src(n)+'" alt="'+alt+'">'}
function menu(open){$('menu').setAttribute('aria-expanded',open);$('nav').classList.toggle('show',open)}
on('menu',()=>menu(!$('nav').classList.contains('show')));on('nav',()=>menu(false));document.addEventListener('click',e=>{if(!e.target.closest('.bar'))menu(false)});window.addEventListener('scroll',()=>$('up').hidden=scrollY<innerHeight*.95,{passive:true});
const covers=[97,33,42,130,297],names=['岔路','花下','河堤','雪夜','重逢'];let cover=0;
function showCover(i){cover=(i+5)%5;choose('prints',cover);[...$('backdrop').children].forEach((el,j)=>el.classList.toggle('active',j===cover));txt('counter',pad(cover+1)+' / 05')}
$('backdrop').innerHTML=covers.map((n,i)=>'<img src="'+src(n)+'" alt="'+names[i]+'" style="object-position:'+ [54,62,58,48,65][i]+'% center">').join('');buttons('prints',covers,(n,i)=>thumb(n,'切换封面，'+names[i]),showCover);on('prev',()=>showCover(cover-1));on('next',()=>showCover(cover+1));showCover(0);
const frames=story.flatMap(d=>d[3]),labels=story.flatMap(d=>d[4].split(' ')),index=n=>frames.indexOf(n),range=$('film'),slider=document.createElement('input');let shot=0;
function pick(i,sync=true){shot=(i+60)%60;const ch=Math.floor(shot/6),[title,intro,note,list]=story[ch],n=frames[shot];choose('chapters',ch);txt('chapter',title);txt('synopsis',intro);txt('note',note);txt('stamp',pad(ch+1)+' / 10　　 '+clock(n)+'　'+labels[shot]);txt('count',pad(shot+1)+' / 60');$('still').src=src(n);$('still').alt=labels[shot];$('open').setAttribute('aria-label','放大'+labels[shot]);if($('strip').dataset.ch!=String(ch)){buttons('strip',list,(v,j)=>thumb(v,labels[ch*6+j]),j=>pick(ch*6+j));$('strip').dataset.ch=ch}choose('strip',shot%6);if(sync)slider.value=n;range.style.setProperty('--at',slider.value/299*100+'%');txt('current',clock(+slider.value)+'　'+labels[shot]);slider.setAttribute('aria-valuetext',clock(+slider.value)+'，'+title+'，'+labels[shot])}
buttons('chapters',story,(_,i)=>pad(i+1),i=>pick(i*6));[...$('chapters').children].forEach((b,i)=>b.title=story[i][0]);buttons('list',story,([title,,,ns],i)=>thumb(ns[2],'')+'<span>'+pad(i+1)+'　'+title+'</span><small>'+clock(i*30)+'</small>',i=>{$('catalog').close();pick(i*6);$('story').scrollIntoView()});on('all',()=>$('catalog').showModal());on('before',()=>pick(shot-1));on('after',()=>pick(shot+1));
for(const key of ['film','source'])$(key).innerHTML=audio[key].map(n=>'<b style="height:'+Math.max(2,n)+'%"></b>').join('');slider.type='range';slider.min=0;slider.max=299;slider.setAttribute('aria-label','按音轨定位分镜');range.append(slider);slider.oninput=()=>{let n=+slider.value,j=Math.floor(n/30)*6,end=j+6;for(let i=j+1;i<end;i++)if(Math.abs(n-frames[i])<Math.abs(n-frames[j]))j=i;pick(j,false);};pick(0);
const pairs=[['手指',57,219,'从头顶的一整片蓝天，到手机屏幕里的一张照片。'],['岔路',105,249,'第一次跟在她身后跑，重逢时，两人迎面走来。'],['站前',143,297,'售货机旁的两罐热饮，换成了花枝下的一个饭团。'],['花枝',3,297,'开场的车篮旁空无一人，结尾的花枝下多了两张笑脸。']];
const mix=$('mix').querySelector('input');mix.oninput=()=>$('mix').style.setProperty('--mix',mix.value+'%');function compare(i){choose('tabs',i);const [,a,b,note]=pairs[i];txt('why',note);mix.value=50;mix.oninput();[a,b].forEach((n,j)=>{const img=$(j?'second':'first'),id=j?'right':'left';img.src=src(n);img.alt=labels[index(n)];txt(id,clock(n)+'　'+img.alt+' ↗');on(id,()=>view(n))})}buttons('tabs',pairs,d=>d[0],compare);compare(0);
$('steps').innerHTML=steps.map(([name,p],i)=>'<details name="step" '+(!i?'open':'')+'><summary>'+name+'<span>＋</span></summary><p>'+p+'</p></details>').join('');
let page=0;const sets=[[105,39,130,86,297],[33,57,113,190,249],[234,123,143,186,272],[42,3,73,219,97]];function gallery(){buttons('gallery',sets[page],n=>thumb(n,labels[index(n)])+'<span>'+clock(n)+'</span>',i=>view(sets[page][i]))}gallery();on('shuffle',()=>{page=(page+1)%sets.length;gallery()});
let focusFrame,archive=false;function view(n){archive=n===null;focusFrame=index(n);$('viewer').classList.toggle('archive',archive);$('box').classList.remove('zoomed');txt('scale','放大');$('large').src=archive?'assets/canvas.webp':src(n);$('large').alt=archive?'TapNow 工程画布':labels[focusFrame];txt('caption',archive?'TapNow　/　工程画布':clock(n)+'　'+labels[focusFrame]+'　·　第 '+n*30+' 帧');if(!$('viewer').open)$('viewer').showModal()}
on('open',()=>view(frames[shot]));on('workflow',()=>view(null));on('zoom',()=>view(null));on('scale',()=>{const z=$('box').classList.toggle('zoomed');txt('scale',z?'适合窗口':'放大')});on('large',()=>{if(archive)$('scale').click()});on('guide',()=>{$('guides').hidden=!$('guides').hidden;$('guide').setAttribute('aria-pressed',!$('guides').hidden)});on('forward',()=>view(frames[(focusFrame+1)%60]));on('back',()=>view(frames[(focusFrame+59)%60]));document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);if($('viewer').open&&!archive){if(e.key==='ArrowLeft')$('back').click();if(e.key==='ArrowRight')$('forward').click()}});let start; $('space').ontouchstart=e=>start=e.touches[0].clientX;$('space').ontouchend=e=>{let d=e.changedTouches[0].clientX-start;if(!archive&&Math.abs(d)>60)$(d<0?'forward':'back').click()};
// Local files do not share an origin in Chrome. Use Blob links for offline saves.
function prepareDownloads(resources){
  for(const link of document.querySelectorAll('a[download]')){
    const [type,base64]=resources[link.getAttribute('href')];
    const raw=atob(base64), data=new Uint8Array(raw.length);
    for(let i=0;i<raw.length;i++)data[i]=raw.charCodeAt(i);
    link.dataset.file=link.getAttribute('href');
    link.href=URL.createObjectURL(new Blob([data],{type}));
  }
}
if(location.protocol==='file:'){
  const pack=document.createElement('script');pack.src='assets/downloads.js';document.head.append(pack);
}
const player=$('excerpt'), clipDialog=$('clipDialog');
function playClip(i){
  const [start,duration,poster]=clips[i];
  player.pause();
  $('clipError').hidden=true;
  txt('clipNumber',pad(i+1)+' / 10');
  txt('clipTitle',story[i][0]);
  choose('clipList',i);
  player.poster=src(poster);
  player.src='assets/clips/'+pad(i+1)+'.mp4';
  if(!clipDialog.open)clipDialog.showModal();
  const item=$('clipList').children[i];
  const list=$('clipList');
  list.scrollTop=Math.max(0,item.offsetTop-(list.clientHeight-item.offsetHeight)/2);
  list.scrollLeft=Math.max(0,item.offsetLeft-(list.clientWidth-item.offsetWidth)/2);
  player.play().catch(e=>{if(e.name==='NotSupportedError' && clipDialog.open)$('clipError').hidden=false});
}
buttons('clipList',clips,([start,dur,p],i)=>'<span>'+thumb(p,'')+'<time>'+clock(Math.floor(dur))+'</time></span><strong>'+story[i][0]+'</strong>',playClip);
on('watch',()=>playClip(Math.floor(index(covers[cover])/6)));
on('chapterClip',()=>playClip(Math.floor(shot/6)));
clipDialog.addEventListener('close',()=>{player.pause();player.removeAttribute('src');player.load()});
clipDialog.addEventListener('click',e=>{if(e.target===clipDialog)clipDialog.close()});
player.addEventListener('error',()=>{if(clipDialog.open&&player.hasAttribute('src'))$('clipError').hidden=false});
document.addEventListener('visibilitychange',()=>{if(document.hidden)player.pause()});
