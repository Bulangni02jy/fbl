(() => {
 'use strict';
 const people=new Map([
  ['我',['我','self']],['你的询问',['我','self']],['我的询问',['我','self']],
  ['现场询问',['我','self']],['我的行动',['我','self']],['我的想法',['我','self']],
  ['老人',['老人','elder']],['委托方',['委托方','client']],['委托方说明',['委托方','client']]
 ]);
 function render(target,role,prefix=''){
  const person=people.get(role);
  if(!person){target.textContent=prefix+(role||'');return target;}
  const [name,key]=person, identity=document.createElement('span'), icon=document.createElement('img');
  identity.className='speaker-identity';
  identity.dataset.speaker=key;
  icon.className='speaker-icon';
  icon.src='assets/ui/speakers/'+key+'.svg?v=soft-pastel-roles';
  icon.alt='';
  icon.draggable=false;
  identity.append(icon,document.createTextNode(name));
  target.replaceChildren(prefix,identity);
  return target;
 }
 window.VideoSpeakerIcons={render};
})();
