
const $=id=>document.getElementById(id);

let active=Object.keys(catalog)[0];const visited=new Set();
const vault=$('section-projects');

function setInspection(open){
 vault.classList.toggle('inspecting',open);$('vault-detail').hidden=!open;
 $('btn-inspect-blueprint').textContent=open?'Close details':'Explore project';
 $('btn-inspect-blueprint').setAttribute('aria-expanded',String(open));
}
function selectProject(key){
 if(!Object.hasOwn(catalog,key)){
  if(!keys.length){
   vault.querySelector('.vault-stage').hidden=true;
   vault.querySelector('.vault-nav').hidden=true;
   const empty=document.createElement('p');empty.textContent='No projects on display yet.';empty.style.padding='2rem';vault.append(empty);
  }
  return;
 }
 active=key;vault.dataset.item=catalog[key].model==='radar'?'brand':'ledger';setInspection(false);
 const item=catalog[key];const [category,flow,note]=notes[key];
 $('vault-count').textContent=String(keys.indexOf(key)+1).padStart(2,'0')+' / '+String(keys.length).padStart(2,'0');
 $('vault-title').textContent=item.title;$('vault-type').textContent=category;
 $('vault-tools').textContent=item.tech.join(' · ');$('vault-summary').textContent=item.desc;
 $('vault-flow').textContent=flow;$('vault-note').textContent=note;
 $('vault-source').hidden=!item.repo;
 $('vault-source').href='https://github.com/'+(item.repo.includes('/')?'':'itsCallisto/')+item.repo;
 const demo=$('vault-demo'),setting=window.portfolioDemos?.[key];demo.hidden=true;demo.removeAttribute('href');
 if(setting?.enabled===true){try{const u=new URL(setting.url);if(u.protocol==='https:'&&!u.username&&!u.password){demo.href=u.href;demo.hidden=false}}catch{}}
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)vault.querySelector('.vault-copy').animate([{opacity:.2,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:260});
}
$('btn-inspect-blueprint').onclick=()=>setInspection(!vault.classList.contains('inspecting'));
const keys=Object.keys(catalog);
for(const id of ['vault-prev','vault-next'])$(id).disabled=keys.length<2;
function cycle(step=1){if(keys.length<2)return;selectProject(keys[(keys.indexOf(active)+step+keys.length)%keys.length])}
$('vault-prev').onclick=()=>cycle(-1);$('vault-next').onclick=()=>cycle();
document.addEventListener('keydown',e=>{if(!vault.hidden&&!e.repeat&&['ArrowLeft','ArrowRight'].includes(e.key)&&!e.altKey&&!e.ctrlKey)cycle(e.key==='ArrowLeft'?-1:1)});
// A single wheel gesture advances one exhibit. Let visitors scroll through expanded notes.
const galleryStage=vault.querySelector('.vault-stage');
let wheelTotal=0,lastWheel=-Infinity,lockedUntil=0;
function canMove(direction){
 return !vault.classList.contains('inspecting') &&
  ((direction>0&&active!==keys.at(-1))||(direction<0&&active!==keys[0]));
}
galleryStage.addEventListener('wheel',event=>{
 if(event.ctrlKey||event.metaKey||Math.abs(event.deltaX)>Math.abs(event.deltaY)||!event.deltaY)return;
 const now=performance.now();
 if(now<lockedUntil){event.preventDefault();return}
 if(!canMove(event.deltaY)){wheelTotal=0;return}
 event.preventDefault();
 if(now-lastWheel>170||Math.sign(wheelTotal)!==Math.sign(event.deltaY))wheelTotal=0;
 lastWheel=now;
 wheelTotal+=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1);
 if(Math.abs(wheelTotal)>=38){wheelTotal=0;lockedUntil=now+780;cycle(event.deltaY>0?1:-1)}
},{passive:false});
let touchStart;
galleryStage.addEventListener('touchstart',event=>{
 touchStart=event.touches.length===1?event.touches[0]:null;
},{passive:true});
galleryStage.addEventListener('touchmove',event=>{
 if(matchMedia('(max-width:767px),(max-height:500px) and (pointer:coarse)').matches){touchStart=null;return}
 if(!touchStart||event.touches.length!==1){touchStart=null;return}
 const dy=touchStart.clientY-event.touches[0].clientY;
 const dx=touchStart.clientX-event.touches[0].clientX;
 if(Math.abs(dx)>=Math.abs(dy)||!canMove(dy))return;
 if(event.cancelable)event.preventDefault();
 if(Math.abs(dy)>48){touchStart=null;cycle(dy>0?1:-1)}
},{passive:false});
