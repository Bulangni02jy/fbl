(() => {
 'use strict';
 const base=new URL('assets/audio/',document.currentScript.src);
 const steps={bottle:{1:'bottle-line-1',3:'bottle-line-2'},marks:{1:'marks-line-1',3:'marks-line-2'},wear:{2:'balcony-line-1',4:'balcony-line-2'}};
 let player=null;
 function stop(){if(player){player.pause();player=null;window.MessageSound?.syncVoiceVolume?.();}}
 function sync({route,active,step,autoplay=false}){
  stop();const detail=window.VideoFieldDetails?.snapshot().detailView;
  const clip=detail?(detail.id==='flowers'&&detail.step===2?'flowers':null):steps[active]?.[step];
  if(route!=='onsite'||!clip)return;
  const audio=new Audio(new URL('elder-'+clip+'-v02.wav',base));player=audio;audio.preload='auto';audio.volume=(window.MessageSound?.volume()??100)/100;
  for(const event of ['play','pause','ended','error'])audio.addEventListener(event,()=>window.MessageSound?.syncVoiceVolume?.());
  if(autoplay&&!document.hidden&&!document.body.matches('.desk-paused,.blinds-paused'))audio.play().catch(()=>{
   if(player!==audio)return;
   const retry=document.createElement('button');retry.type='button';retry.textContent='播放这句讲述';retry.className='field-voice-retry';retry.onclick=()=>{if(player===audio)audio.play().then(()=>retry.remove()).catch(()=>{});};document.getElementById('softText').append(retry);
  });
 }
 document.addEventListener('click',e=>{if(e.target.closest('#blindCord,#deskCord'))stop();},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 window.VideoFieldVoice={sync,stop,getPlayer:()=>player};
})();
