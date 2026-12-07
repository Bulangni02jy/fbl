(()=>{
 const $=id=>document.getElementById(id);let data=null,shown=0,elapsed=0,paused=false,last=performance.now(),saveClock=0,reported=false;
 const video=new URLSearchParams(location.search).get('line')==='video';
 const channel=video?'video-ending-garden':'text-ending-garden';
 document.documentElement.classList.toggle('garden-embedded', parent !== window);
 const send=(type,extra={})=>parent.postMessage({channel,type,...extra},location.protocol==='file:'?'*':location.origin);
 if(video){
  $('error').textContent='暂时无法打开尾页，请返回回顾后重试。';
 }
 function duration(){return 3;}
 function snapshot(){return {groupId:data.id,count:shown,elapsed,paused};}
 function save(){if(data)send('progress',{progress:snapshot()});}
 function fitDialogue(){
  const box=document.querySelector('.dialogue'),items=[...document.querySelectorAll('.bubble')];if(!items.length)return;
  items.forEach(p=>p.style.removeProperty('font-size'));
  let size=parseFloat(getComputedStyle(items[0]).fontSize);
  while(box.scrollHeight>box.clientHeight+1&&size>10.5){size-=.5;items.forEach(p=>p.style.fontSize=size+'px');}
  box.scrollTop=0;
 }
 function paint(){
  const host=$('bubbles');while(host.children.length>shown)host.lastElementChild.remove();data.messages.slice(host.children.length,shown).forEach(text=>{const p=document.createElement('p');p.className='bubble';p.textContent=text;host.append(p);});
  $('finished').hidden=shown<data.messages.length;$('pause').textContent=paused?'继续':'暂停';$('progress').textContent=shown+' / '+data.messages.length;
  document.querySelector('.actor').hidden=!data.showFreshActor;document.querySelector('.garden').classList.toggle('is-paused',paused);window.GardenWind?.setPaused(paused);requestAnimationFrame(fitDialogue);
 }
 addEventListener('message',e=>{
  if(e.source!==parent||(location.protocol!=='file:'&&e.origin!==location.origin)||e.data?.channel!==channel)return;
  if(e.data.type==='control'){
   const action=e.data.action;
   if(action==='back'||(data&&['pause','replay','all'].includes(action)))$(action).click();
   return;
  }
  if(e.data.type!=='init'||data)return;
  data=e.data.advice;shown=1;elapsed=0;paused=false;paint();save();
 });
 $('back').onclick=()=>{save();send('back');};$('pause').onclick=()=>{paused=!paused;paint();save();};$('replay').onclick=()=>{$('bubbles').replaceChildren();shown=1;elapsed=0;paused=false;window.GardenActor?.restart();window.GardenWind?.restart();paint();save();};$('all').onclick=()=>{shown=data.messages.length;elapsed=duration(shown-1);window.GardenActor?.setSpeaking(false);paint();save();};
 addEventListener('keydown',e=>{if(e.key==='Escape')$('back').click();});
 function tick(now){const dt=Math.min(.1,(now-last)/1000);last=now;if(data&&!paused&&!document.hidden){window.GardenActor?.setPaused(false);window.GardenWind?.setPaused(false);elapsed+=dt;window.GardenActor?.setSpeaking(elapsed<duration(shown-1));if(shown<data.messages.length){saveClock+=dt;if(elapsed>=duration(shown-1)){shown++;elapsed=0;paint();save();fitDialogue();}else if(saveClock>=1){saveClock=0;save();}}}else {window.GardenActor?.setPaused(true);window.GardenWind?.setPaused(true);}requestAnimationFrame(tick);}
 window.GardenPlayer={snapshot:()=>data?snapshot():null};send('ready');requestAnimationFrame(tick);
 addEventListener('resize',()=>requestAnimationFrame(fitDialogue));
 setTimeout(()=>{if(!data){$('error').hidden=false;}},5000);
})();

