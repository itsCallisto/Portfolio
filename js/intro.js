
(function(){
const canvas=document.getElementById('world');let ctx=canvas.getContext('2d');
const still=matchMedia('(prefers-reduced-motion: reduce)');
const ink=(hex,k)=>'#'+hex.match(/\w\w/g).map(v=>Math.min(255,Math.round(parseInt(v,16)*k)).toString(16).padStart(2,'0')).join('');
const pieces=[];
function block(x,y,z,w,d,h,color,kind=''){pieces.push({x,y,z,w,d,h,color,kind})}
for(let x=0;x<9;x++)for(let y=0;y<8;y++){
 if((x===0||x===8)&&(y===0||y===7))continue;
 const n=(x*11+y*17)%5,depth=1+n*.24;
 block(x,y,-depth,1,1,depth,['857361','867963','766f65','827568','726d60'][n]);
 block(x,y,0,1,1,.22,['889850','94a35e','829552','98a35d','889855'][n]);
}
function tree(x,y,h){block(x,y,.22,.55,.55,h,'806041');block(x-.6,y-.6,h,1.75,1.75,1.05,'526d46');block(x-.35,y-.35,h+1,1.3,1.3,.75,'74884c');block(x-.1,y-.1,h+1.7,.8,.8,.48,'8e9f5b')}
tree(.9,1,2.1);tree(6.8,.8,2.8);
for(let x=1;x<8;x++)for(let y=3;y<7;y++)block(x,y,.22,1,.96,.17,((x+y)%2)?'b38b5a':'c69d68');
for(const x of [2.3,6.4])for(const y of [3.5,4.9])block(x,y,.39,.35,.35,1.45,'846041');
block(2.1,3.3,1.78,4.9,2.15,.3,'cba674');
block(2.9,3.7,2.08,.9,.65,.17,'403f37');block(3.2,3.8,2.25,.3,.3,.45,'514e43');
block(2.35,3.7,2.65,2,.48,1.44,'414b45');block(2.5,4.18,2.8,1.7,.06,1.13,'8db9a1');
for(let i=0;i<3;i++)block(2.65,4.25,3.55-i*.21,.83-i*.19,.035,.06,'325348');
block(2.68,4.26,2.98,.18,.035,.08,'dcffcd','cursor');
block(2.8,4.6,2.08,1.55,.54,.12,'5a5950');
block(5.4,4.15,2.08,1.13,.88,.12,'4c4031','ledger');block(5.43,4.18,2.2,1.08,.83,.22,'e0ca96','ledger');block(5.4,4.15,2.42,1.13,.88,.1,'504531','ledger');block(5.85,4.82,2.46,.24,.24,.1,'dec079','ledger');
block(7.4,5.8,.22,.19,.19,1.2,'7b5941');block(7.35,5.75,1.42,.3,.3,.38,'f3b45a','flame');
// Objects use the same isometric projection as the desk and island.
function timber(x,y,z,w,d,h){block(x,y,z,w,d,h,'946a45')}
function person(x,y){const z=.39;
 block(x,y,z,.37,.38,.75,'424957');block(x+.43,y,z,.37,.38,.75,'424957');
 block(x-.04,y-.03,z+.75,.88,.48,.83,'407369');
 block(x-.22,y,z+.83,.2,.35,.58,'ac7954');block(x+.84,y,z+.83,.2,.35,.58,'ac7954');
 block(x+.05,y-.08,z+1.58,.72,.67,.7,'b5815a');block(x+.02,y-.1,z+2.17,.78,.7,.2,'49372d');
 block(x+.15,y+.6,z+1.92,.52,.045,.12,'35413c')}
person(1.7,5.7);
timber(5.4,6.2,.39,1.6,.91,.74);block(5.34,6.16,1.13,1.72,1,.19,'6a4836');block(6.1,7.13,.92,.28,.07,.29,'d8b85c');
timber(.7,3,.22,.2,.28,1.7);timber(2.1,3,.22,.2,.28,1.7);timber(.65,3,1.55,1.7,.25,.22);
for(let n=0;n<3;n++){timber(.92+n*.45,3.24,1.02,.13,.14,.58);block(.84+n*.45,3.24,1.52,.32,.18,.22,['9ba797','667979','bcac79'][n])}
block(6.6,2.6,.22,1.25,1,.95,'8e816b');block(6.91,2.84,1.17,.59,.54,.14,'685740');block(7.1,3,1.31,.22,.2,.36,'c99e45');block(6.85,2.77,1.67,.77,.64,.44,'e2bd62');
pieces.sort((a,b)=>(a.x+a.w/2+a.y+a.d/2+a.z+a.h/2)-(b.x+b.w/2+b.y+b.d/2+b.z+b.h/2));
function poly(points,color){ctx.fillStyle=color;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()}

const loader=document.querySelector('#loader'),skipIntro=document.querySelector('#skipIntro');
const segments=Array.from({length:8},()=>document.querySelector('#segments').appendChild(document.createElement('i')));
let loading=false, introStart,frame,pulling=false;
function finish(){
 if(!loading)return;loading=false;cancelAnimationFrame(frame);
 canvas.getAnimations().forEach(a=>a.cancel());loader.close();loader.classList.remove('reveal');

}
function pullBack(){
 if(pulling||!sceneReady)return;pulling=true;
 const a=canvas.getBoundingClientRect(),b={left:0,top:0,width:innerWidth,height:innerHeight};
 const anim=canvas.animate([{transform:'none',opacity:1},{transform:'translate('+(b.left+b.width/2-a.left-a.width*.12)+'px,'+(b.top+b.height/2-a.top-a.height*.12)+'px) scale(.24)',opacity:0}],{duration:450,easing:'ease-in-out',fill:'forwards'});
 loader.classList.add('reveal');anim.onfinish=finish;
}
function paint(ms){
 if(introStart===undefined)introStart=ms;
 const elapsed=loading?Math.min(1000,(ms-introStart)/1.48):1000;
 if(loading){segments.forEach((el,row)=>el.classList.toggle('lit',elapsed>=row*72+180));if(elapsed>=1000)pullBack()}
 const t=still.matches?0:ms*.001,bob=Math.sin(t*.85)*4;
 ctx.clearRect(0,0,840,640);
 for(let i=0;i<3;i++){const cx=(90+i*293+t*(3+i))%960-60,cy=72+(i%2)*46;ctx.fillStyle='#f3ecd8';ctx.fillRect(cx,cy,91,12);ctx.fillRect(cx+19,cy-11,45,12)}
 ctx.fillStyle='#b4b9a5';ctx.beginPath();ctx.ellipse(433,532,206,39,0,0,2*Math.PI);ctx.fill();
 const proj=(x,y,z)=>[410+(x-y)*36,263+(x+y)*17-z*39+bob];
 for(const b of pieces){let {x,y,z,w,d,h,color,kind}=b;const terrain=z<.39;
 const start=terrain?Math.floor(y)*72:690+Math.min(75,z*15);
 const progress=Math.max(0,Math.min(1,(elapsed-start)/(terrain?180:150)));
 if(progress===0)continue;
 z+=(terrain?-2.8:1.7)*Math.pow(1-progress,3);
 if(color==='8db9a1' && elapsed<865)color='38423b';
 if((color==='325348'||kind==='cursor')&&elapsed<865)continue;
 if(kind==='cursor'&&(elapsed<910||(!still.matches&&Math.cos((ms-introStart-910)*.004)<-.25)))continue;if(kind==='flame')h+=Math.sin(t*7)*.09;
 if(kind==='ledger')z+=.10+.10*Math.sin(t*2);
 const a=proj(x,y,z+h),r=proj(x+w,y,z+h),f=proj(x+w,y+d,z+h),l=proj(x,y+d,z+h),bottom=proj(x+w,y+d,z);
 poly([l,f,bottom,proj(x,y+d,z)],ink(color,.78));poly([r,f,bottom,proj(x+w,y,z)],ink(color,.62));poly([a,r,f,l],'#'+color)}
 if(elapsed>=850)for(let i=0;i<4;i++){let phase=(t*.5+i/4)%1;let [x,y]=proj(7.5,5.9,1.9+phase);ctx.fillStyle='rgba(157,104,55,'+(1-phase)*.7+')';ctx.fillRect(x+phase*9,y,4,4)}
 
}

function tick(now){if(!loading)return;paint(now);if(!pulling)frame=requestAnimationFrame(tick)}
function play(){if(loading||still.matches)return;loading=true;pulling=false;introStart=undefined;loader.showModal();frame=requestAnimationFrame(tick)}
skipIntro.onclick=finish;loader.oncancel=e=>{e.preventDefault();finish()};still.addEventListener('change',()=>{if(still.matches)finish()});
document.querySelector('#replay-arrival').onclick=play;


const island=document.querySelector('#island-view'),banner=island.closest('figure');
let visible=true,ambient;
function drawIsland(ms){
 if(!visible||document.hidden||loading)return;
 ctx=island.getContext('2d');paint(ms);ctx=canvas.getContext('2d');
 if(!still.matches)ambient=requestAnimationFrame(drawIsland);
}
function resume(){cancelAnimationFrame(ambient);drawIsland(performance.now())}
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;resume()}).observe(banner);
document.addEventListener('visibilitychange',resume);still.addEventListener('change',resume);
loader.addEventListener('close',resume);
function chooseBook(){location.hash='projects';openSection('projects');selectProject('ledger');document.querySelector('#btn-inspect-blueprint').click()}

document.querySelector('#island-book').onclick=chooseBook;

const atlas=document.getElementById('atlas'),map=document.getElementById('map-world'),field=document.getElementById('map-field'),back=document.getElementById('map-return');
let timer,mapFrame,lastPin;
function drawMap(ms){cancelAnimationFrame(mapFrame);if(document.body.classList.contains("camp-ready")||atlas.hidden||document.hidden||loading)return;ctx=map.getContext('2d');paint(ms);ctx=canvas.getContext('2d');if(!still.matches)mapFrame=requestAnimationFrame(drawMap)}
function cancelEntry(){clearTimeout(timer);atlas.querySelectorAll('.charging').forEach(b=>b.classList.remove('charging'))}
function enter(pin){if(!pin||atlas.hidden)return;lastPin=pin;location.hash=pin.dataset.destination;syncMap()}
function syncMap(){cancelEntry();const id=location.hash==='#achievements'?'advancements':location.hash.slice(1),pin=[...atlas.querySelectorAll('.pin')].find(b=>b.dataset.destination===id);atlas.hidden=Boolean(pin);back.hidden=!pin;if(pin){openSection(id);cancelAnimationFrame(mapFrame);back.focus({preventScroll:true})}else{drawMap(performance.now());if(lastPin)lastPin.focus({preventScroll:true})}window.scrollTo(0,0)}
for(const pin of atlas.querySelectorAll('.pin')){
 pin.onclick=()=>enter(pin);pin.onpointerenter=e=>{if(e.pointerType!=='mouse'||loading||!matchMedia('(hover:hover)').matches)return;cancelEntry();pin.classList.add('charging');pin.title=pin.dataset.hint};
 pin.onpointerleave=cancelEntry;
}
field.onpointermove=e=>{if(still.matches||e.pointerType!=='mouse')return;const r=field.getBoundingClientRect();field.style.setProperty('--dx',((e.clientX-r.left)/r.width-.5)*14+'px');field.style.setProperty('--dy',((e.clientY-r.top)/r.height-.5)*8+'px')};
field.onpointerleave=()=>{field.style.removeProperty('--dx');field.style.removeProperty('--dy')};
back.onclick=()=>{location.hash='map'};document.querySelectorAll('.waypoint-tab').forEach(tab=>tab.addEventListener('click',()=>{location.hash=tab.dataset.section}));
addEventListener('hashchange',syncMap);document.addEventListener('visibilitychange',()=>{cancelEntry();drawMap(performance.now())});loader.addEventListener('close',()=>drawMap(performance.now()));still.addEventListener('change',()=>drawMap(performance.now()));
let sceneReady=false;
window.finishCampsiteLoading=()=>{
 sceneReady=true;
 document.documentElement.classList.remove('starting');
};
syncMap();play();resume();
})();