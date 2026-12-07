window.TextGarden=(()=>{
 let root,iframe,tools,originalParent,mascot,previousTab='overview';
 function progress(){const advice=TextEndingAdvice.resolve(state);if(!state.endingGarden||state.endingGarden.groupId!==advice.id)state.endingGarden={groupId:advice.id,count:1,elapsed:0,paused:false,open:false};return state.endingGarden;}
 function close(){if(!root)return;progress().open=false;if(mascot&&originalParent){mascot.style.removeProperty('width');mascot.style.removeProperty('height');originalParent.prepend(mascot);}mascot=null;originalParent=null;root.remove();root=null;iframe=null;document.getElementById('app').inert=false;state.finalTab=state.endingGarden?.returnTab||previousTab;TextPerception.save();document.querySelector('[data-action="final-tab-tips"]')?.focus({preventScroll:true});}
 function mount(){
  if(root||state.view!=='text'||state.storyStep!=='final')return;
  root=document.createElement('section');root.id='textGarden';root.setAttribute('aria-label','花田中的写作建议');root.style.cssText='position:fixed;inset:0;z-index:9000;background:#b7b9d5';
  iframe=document.createElement('iframe');iframe.title='吉祥物的生活建议';iframe.src='ending-garden.html?v=20261207-finale';iframe.style.cssText='width:100%;height:100%;border:0;display:block';
  const go=action=>{
   close();
   document.querySelector(`.final-review-footer [data-action="${action}"]`)?.click();
  };
  tools=EndingGardenTools(iframe,'text-ending-garden',{restart:()=>go('reset'),home:()=>go('home')});
  root.addEventListener('keydown',event=>{if(event.key==='Escape'&&!event.defaultPrevented)close();});
  root.append(iframe,tools.overlay);document.body.append(root);document.getElementById('app').inert=true;
 }
 function init(){
  const advice=TextEndingAdvice.resolve(state),look=TextPerception.resolve(state);const fresh=['lively','neutral'].includes(look.mode)&&!state.textMascotMotion?.motion;
  iframe?.contentWindow.postMessage({channel:'text-ending-garden',type:'init',advice:{...advice,showFreshActor:fresh},progress:progress()},location.protocol==='file:'?'*':location.origin);
  iframe?.focus();
  if(!fresh&&!mascot){mascot=document.querySelector('.final-presence [data-mascot-root]');if(mascot){originalParent=mascot.parentElement;const host=document.createElement('aside');host.className='garden-inherited-mascot';host.append(mascot);tools.overlay.append(host);mascot.style.width='100%';mascot.style.height='100%';}}
 }
 addEventListener('message',e=>{if((location.protocol!=='file:'&&e.origin!==location.origin)||e.source!==iframe?.contentWindow||e.data?.channel!=='text-ending-garden')return;const msg=e.data;if(msg.type==='curtain')tools.setCurtain(msg.phase);else if(msg.type==='home')tools.home();else if(msg.type==='ready')init();else if(msg.type==='back')close();else if(msg.type==='progress'&&msg.progress?.groupId===progress().groupId){const p=msg.progress;Object.assign(progress(),{count:Math.max(1,Math.min(3,Number(p.count)||1)),elapsed:Math.max(0,Number(p.elapsed)||0),paused:!!p.paused});tools.setPaused(!!p.paused);TextPerception.save();}});
 function sync(){if(state.view!=='text'||state.storyStep!=='final'){if(root)close();return;}if(state.endingGarden?.open)mount();}
 function open(){previousTab=state.finalTab==='tips'?'overview':state.finalTab;Object.assign(progress(),{open:true,returnTab:previousTab,count:1,elapsed:0,paused:false});TextPerception.save();mount();}
 sync();return {open,close,sync};
})();
