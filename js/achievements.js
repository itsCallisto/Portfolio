import * as T from 'three';
const byId=id=>document.getElementById(id);
const stage=byId('space-stage'),buttons=[...byId('award-list').children],toast=byId('award-toast');
// awards comes from data/achievements.js
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const slotFor=i=>awards[i]?.[2]==='cup'?1:0;
const slots=[0,1].map(slot=>awards.map((_,i)=>i).filter(i=>slotFor(i)===slot));
let selected=-1,unlock=0,timer;
function select(i){
 selected=slotFor(i);unlock=performance.now();
 buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
 const heading=document.createElement('h2');heading.textContent=(trophyHeading==='Achievements' && achievementRows[i].event ? achievementRows[i].event+' · ' : '')+awards[i][0];
 byId('award-info').replaceChildren(heading,awards[i][1]);
 toast.textContent='Achievement unlocked · '+awards[i][0];toast.hidden=false;
 clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,1800);
 if(!motion.matches)toast.animate([{opacity:0,top:'-18px'},{opacity:1,top:'10px'}],{duration:270});
}
buttons.forEach((b,i)=>b.onclick=()=>select(i));
function build(){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));stage.append(renderer.domElement);
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-6,6,3,-3,.1,100);
 camera.position.set(0,2,17);camera.lookAt(0,0,0);
 const cube=new T.BoxGeometry(),gold=0xf2ac42,ivory=0xfff2d3,bronze=0xce7847;
 function group(parent,x=0,y=0,z=0){const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
 function box(parent,x,y,z,w,h,d,color){
  const m=new T.Mesh(cube,new T.MeshStandardMaterial({color,roughness:.52,metalness:.23}));m.scale.set(w,h,d);m.position.set(x,y,z);parent.add(m);return m
 }
 scene.add(new T.HemisphereLight(0xfff9e8,0x887ec9,2));
 const sun=new T.DirectionalLight(0xffedcc,3);sun.position.set(5,8,6);scene.add(sun);
 const edge=new T.DirectionalLight(0x96caff,3);edge.position.set(-5,2,-3);scene.add(edge);
 const objects=[0,1].map(i=>{
  const stand=group(scene,(i-.5)*6,-1.75);stand.visible=slots[i].length>0;
  for(let j=0;j<3;j++)box(stand,0,j*.15,0,2.6-j*.3,.15,2.2-j*.3,[0x293956,gold,0x425779][j]);
  const g=group(scene,(i-.5)*6);g.visible=stand.visible;g.userData.index=i;return g
 });
 const [nomination,cup]=objects;
 const earth=group(nomination),medals=group(nomination,0,-.72,1.15);
 medals.scale.setScalar(.46);
 for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)for(let z=-4;z<=4;z++){
  const r=x*x+y*y+z*z;if(r>19||r<11)continue;
  const color=Math.abs(y)===4?ivory:Math.sin(x*1.3+y*.7)+Math.cos(z+y*.5)>.35?0x72b794:0x417ac5;
  box(earth,x*.224,y*.224,z*.224,.225,.225,.225,color)
 }
 const ring=new T.Mesh(new T.TorusGeometry(1.27,.036,6,32),new T.MeshBasicMaterial({color:gold}));ring.rotation.x=1.18;ring.rotation.y=.32;earth.add(ring);
 for(const side of [-1,1]){
  const medal=group(medals,side*.62,side*.14);
  for(const a of [-1,1])box(medal,a*.16,.54,0,.23,1.12,.12,a<0?0xb34840:0x306dad).rotation.z=-a*.29;
  for(let i=0;i<3;i++)box(medal,0,-.4,0,1.08-i*.24,.6+i*.24,.25,gold);
  box(medal,0,-.4,.16,.61,.61,.12,0xffdd83).rotation.z=.785;
 }
 for(let i=0;i<4;i++)box(cup,0,.03+i*.24,0,.76+i*.27,.26,.72+i*.15,bronze);
 box(cup,0,-.43,0,.36,.76,.36,gold);box(cup,0,-.87,0,1.24,.24,.88,bronze);
 for(const sign of [-1,1]){box(cup,sign*.91,.36,0,.18,.72,.18,gold);for(const y of [.04,.68])box(cup,sign*.73,y,0,.44,.18,.18,gold)}
 const pilot=group(scene,-4.9,1.95,1);
 box(pilot,0,.2,0,.57,.53,.48,ivory);box(pilot,0,.21,.26,.48,.29,.08,0x334c72);box(pilot,-.12,.28,.31,.15,.05,.04,0xa6faff);
 box(pilot,0,-.27,0,.45,.45,.36,ivory);box(pilot,0,-.2,.2,.22,.12,.06,bronze);
 for(const a of [-1,1]){box(pilot,a*.31,-.21,0,.14,.4,.18,ivory).rotation.z=a*.75;box(pilot,a*.14,-.62,0,.19,.31,.24,ivory)}
 function particles(n,color,size){
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(n*3),3));
  const dots=new T.Points(geo,new T.PointsMaterial({color,size,sizeAttenuation:false,transparent:true}));dots.frustumCulled=false;scene.add(dots);return dots
 }
 const stars=particles(210,0xffeed3,2),dust=particles(50,gold,5);
 const sky=stars.geometry.attributes.position;
 for(let i=0;i<sky.count;i++)sky.setXYZ(i,Math.random()*22-11,Math.random()*12-6,-5);
 const ray=new T.Raycaster();
 function hit(e){
  const rect=renderer.domElement.getBoundingClientRect();
  ray.setFromCamera(new T.Vector2((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2),camera);
  let obj=ray.intersectObjects(objects.filter(g=>g.visible),true)[0]?.object;
  while(obj&&obj.userData.index===undefined)obj=obj.parent;
  if(!obj)return;
  const list=slots[obj.userData.index];
  const current=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true');
  return list[(list.indexOf(current)+1)%list.length]
 }
 stage.onclick=e=>{const i=hit(e);if(i!==undefined)select(i)};
 stage.onpointermove=e=>stage.style.cursor=hit(e)===undefined?'default':'pointer';
 function resize(){
  const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
  renderer.setSize(w,h,false);const half=Math.max(6,3.15*w/h);
  camera.left=-half;camera.right=half;camera.top=half*h/w;camera.bottom=-camera.top;camera.updateProjectionMatrix();
  objects.forEach((g,i)=>{g.position.x=slots.every(s=>s.length)?(i-.5)*half:0;g.userData.x=g.position.x});
  scene.children.filter(g=>g.isGroup&&g.position.y===-1.75).forEach((g,i)=>g.position.x=objects[i].position.x)
 }
 new ResizeObserver(resize).observe(stage);resize();
 let frame;
 function draw(now){
  const t=motion.matches?0:now/1000;
  pilot.position.y=1.95+.14*Math.sin(t*1.5);pilot.rotation.z=.4+.12*Math.sin(t);
  stars.position.y=.15*Math.sin(t*.4);
  objects.forEach((g,i)=>{
   const active=selected===i;const scale=active?1.27:selected<0?1:.8;
   g.scale.setScalar(T.MathUtils.lerp(g.scale.x,scale,motion.matches?1:.12));
   g.position.y=(active?.18:0)+.09*Math.sin(t*1.7+i);
   g.position.z=active?1:0;if(i===0)earth.rotation.y=t*.38;else g.rotation.y=.35*Math.sin(t+i);
   g.traverse(m=>{if(m.isMesh){m.userData.tint??=m.material.color.clone();m.material.color.copy(m.userData.tint).multiplyScalar(active||selected<0?1:.4)}});
  });
  const age=(now-unlock)/970;dust.visible=!motion.matches&&selected>=0&&age<1;
  if(dust.visible){
   dust.material.opacity=1-age;const pos=dust.geometry.attributes.position;
   for(let i=0;i<pos.count;i++){const radius=(i%5*.4+1)*age;pos.setXYZ(i,objects[selected].position.x+Math.cos(i*9)*radius,.4+Math.sin(i*9)*radius+age-1.4*age*age,3)}
   pos.needsUpdate=true
  }
  renderer.render(scene,camera);frame=requestAnimationFrame(draw)
 }
 new IntersectionObserver(entries=>{cancelAnimationFrame(frame);if(entries[0].isIntersecting)frame=requestAnimationFrame(draw)}).observe(stage)
}
build()

