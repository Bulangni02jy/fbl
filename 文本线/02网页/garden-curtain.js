(() => {
  const garden=document.querySelector('.garden'),image=new Image();
  const canvas=document.createElement('canvas');canvas.className='garden-curtain';canvas.width=1585;canvas.height=992;canvas.setAttribute('aria-hidden','true');garden.append(canvas);
  const c=canvas.getContext('2d');
  const finale=document.querySelector('.garden-finale'),copy=finale.querySelector('.garden-finale-copy');
  const dialogue=document.querySelector('.dialogue');
  const channel=new URLSearchParams(location.search).get('line')==='video'?'video-ending-garden':'text-ending-garden';
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let phase='reading',wait=0,progress=0,last=null,ready=false,automatic=true;
  function send(type,details={}){parent.postMessage({channel,type,...details},location.protocol==='file:'?'*':location.origin);}
  function state(next){
    phase=next;
    garden.classList.toggle('garden-curtain-active',next!=='reading');
    dialogue.inert=next!=='reading';
    finale.hidden=next!=='closed';
    garden.dataset.curtainPhase=next;
    send('curtain',{phase:next});
  }
  function paint(p){
    c.clearRect(0,0,1585,992);if(p<=0||!ready)return;
    const e=p*p*(3-2*p),w=762*(.10+.90*e);
    c.save();c.beginPath();c.roundRect(30,31,1526,889,13);c.clip();c.globalAlpha=Math.min(1,p/.3);
    const sx=image.naturalWidth/1585,sy=image.naturalHeight/992;
    c.drawImage(image,30*sx,31*sy,762*sx,889*sy,30,31,w,889);
    c.drawImage(image,792*sx,31*sy,764*sx,889*sy,1556-w,31,w,889);
    c.restore();
  }
  function reset(){wait=0;progress=0;automatic=true;state('reading');paint(0);}
  document.getElementById('garden-reread').onclick=()=>{automatic=false;state('opening');};
  document.getElementById('garden-home').onclick=()=>{
    if(parent===window){location.href='../../index.html#opened';return;}
    send('home');
  };
  document.getElementById('replay').addEventListener('click',reset);
  function frame(now){
    const dt=last===null?0:Math.min(.1,(now-last)/1000);last=now;
    const player=window.GardenPlayer?.snapshot();
    if(ready&&player&&!document.hidden&&(!player.paused||phase==='opening')){
      if(phase==='reading'&&automatic){
        if(!document.getElementById('finished').hidden){wait+=dt;if(wait>=45)state('closing');}else wait=0;
      }else if(phase==='closing'){
        progress=reduced.matches?1:Math.min(1,progress+dt/2.6);paint(progress);
        if(progress===1){state('closed');copy.focus({preventScroll:true});}
      }else if(phase==='opening'){
        progress=reduced.matches?0:Math.max(0,progress-dt/2.2);paint(progress);
        if(progress===0){state('reading');dialogue.focus({preventScroll:true});}
      }
    }
    garden.dataset.curtainWait=wait.toFixed(3);garden.dataset.curtainProgress=progress.toFixed(4);requestAnimationFrame(frame);
  }
  image.onload=()=>{ready=true;garden.dataset.curtainReady='true';};
  image.fetchPriority='low';image.src='assets/images/ui/ending-garden/curtain-web-v1.webp';state('reading');requestAnimationFrame(frame);
})();
