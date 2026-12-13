import * as T from 'three';
const host=document.querySelector('#vault-model'),section=document.querySelector('#section-projects');
const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));host.append(renderer.domElement);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(33,1,.1,80);
const group=(parent,x=0,y=0,z=0)=>{const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g};
const base=group(scene),vault=group(base),radar=group(base);
const cube=new T.BoxGeometry();
function block(parent,x,y,z,w,h,d,color,lit=false){
 const mat=lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.62,metalness:.28});
 const mesh=new T.Mesh(cube,mat);mesh.position.set(x,y,z);mesh.scale.set(w,h,d);parent.add(mesh);return mesh
}
const gold=0xd8a45e,brass=0x916038,steel=0x465057,black=0x192329,light=0xffd789,green=0x83ffcd;
scene.add(new T.HemisphereLight(0xfff4e3,0x85819c,1.7));
const key=new T.DirectionalLight(0xffe7c7,3);key.position.set(4,6,5);scene.add(key);
const rim=new T.DirectionalLight(0x98aed4,3);rim.position.set(-4,3,-5);scene.add(rim);
for(let i=0;i<3;i++)block(base,0,-1.58+i*.13,0,4.1-i*.34,.13,3.1-i*.32,[black,brass,steel][i]);
for(const side of [-1,1]){
 block(vault,side*1.19,0,0,.24,2.64,1.8,steel);
 block(vault,0,side*1.19,0,2.16,.24,1.8,steel);
 for(const y of [-1.16,1.16])block(vault,side*1.16,y,.94,.32,.32,.13,brass);
}
block(vault,0,0,-.84,2.4,2.4,.15,black);
for(let i=0;i<3;i++)for(let j=0;j<3-i;j++)block(vault,j*.56-.56+i*.28,-.88+i*.34,.17,.53,.31,1.05,gold);
const door=group(vault,-1.09,0,.99);
block(door,1.09,0,0,2.16,2.16,.2,brass);
block(door,1.09,0,.11,1.97,1.97,.14,black);
block(door,1.09,0,.19,1.78,1.78,.08,steel);
const wheel=group(door,1.09,0,.35);
for(let i=0;i<8;i++){
 const arm=group(wheel);arm.rotation.z=i*Math.PI/4;
 block(arm,0,.61,0,.51,.11,.14,gold);
 if(i%2===0)block(arm,0,.3,0,.1,.62,.12,brass);
}
block(wheel,0,0,.05,.34,.34,.24,light);
for(const y of [-.72,.72])block(door,0,y,.06,.22,.39,.32,gold);
block(radar,0,-.1,0,2.86,2.3,1.3,steel);
block(radar,0,.03,.69,2.6,1.76,.16,black);
for(let i=-3;i<=3;i++){
 block(radar,i*.32,.03,.78,.012,1.6,.01,0x28534b);
 block(radar,0,i*.24+.03,.78,2.4,.012,.01,0x28534b)
}
for(const r of [.32,.67]){const ring=new T.Mesh(new T.RingGeometry(r,r+.018,32),new T.MeshBasicMaterial({color:0x468c77}));radar.add(ring);ring.position.set(0,.03,.8)}
const sweep=group(radar,0,.03,.83);block(sweep,.35,0,0,.7,.026,.02,green,true);
for(const [x,y] of [[.35,.42],[-.22,-.31],[-.48,.22]])block(radar,x,y,.81,.075,.075,.03,green,true);
for(let i=0;i<4;i++)block(radar,-1+i*.18,-1,.68,.11,.09,.08,i===0?green:brass,true);
const aerial=block(radar,.82,1.36,0,.07,.75,.08,steel);aerial.rotation.z=-.4;
block(radar,.96,1.71,0,.12,.12,.12,green,true);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let progress=0,yaw=0,start=0,drag=false,last=0;
host.onpointerdown=e=>{start=e.clientX;drag=false;host.setPointerCapture(e.pointerId)};
host.onpointermove=e=>{if(!host.hasPointerCapture(e.pointerId))return;const delta=e.clientX-start;if(Math.abs(delta)>4){drag=true;yaw+=delta*.012;start=e.clientX}};
host.onclick=e=>{if(!drag||!e.detail)document.getElementById('btn-inspect-blueprint').click();drag=false};
new ResizeObserver(()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}).observe(host);
// Move the plinth with each exhibit in camera space.
for(const plinth of [...base.children].filter(child=>child.isMesh)){
 vault.add(plinth);
 radar.add(plinth.clone());
}
scene.add(vault,radar);
let previous='',slide=0,origin=0,changedAt=0;
function place(model,offset,angle){
 model.visible=Math.abs(offset)<1;
 model.position.set(offset*(4+3*camera.aspect),-.24*Math.abs(offset),-1.4*Math.abs(offset));
 model.rotation.y=angle+offset*.48;
}
function frame(now){
 requestAnimationFrame(frame);if(section.hidden||document.hidden)return;
 const dt=Math.min((now-last)/1000,.05);last=now;
 const target=section.dataset.item==='brand'?1:0;
 if(previous!==section.dataset.item){
  origin=previous?slide:target;changedAt=now;previous=section.dataset.item;
  yaw=0;progress=0;
 }
 const fraction=reduced.matches?1:T.MathUtils.smootherstep(now-changedAt,0,780);
 slide=origin+(target-origin)*fraction;
 const angle=yaw-.35+(reduced.matches?0:Math.sin(now*.0006)*.07);
 place(vault,-slide,angle);
 place(radar,1-slide,angle);
 key.color.setHex(0xffe7c7).lerp(new T.Color(0xaafeda),slide);
 const open=section.classList.contains('inspecting');
 progress=reduced.matches?Number(open):T.MathUtils.clamp(progress+(open?1:-1)*dt*1.2,0,1);
 wheel.rotation.z=Math.min(1,progress*3)*Math.PI*.78;
 door.rotation.y=-T.MathUtils.smoothstep(progress,.26,1)*1.65;
 if(!reduced.matches)sweep.rotation.z=now*.0018;
 const distance=(9.2-progress*.75)*Math.max(1,1/camera.aspect);
 camera.position.set(0,distance*.32,distance);camera.lookAt(0,-.1,0);
 renderer.render(scene,camera)
}
host.classList.add('rendering');requestAnimationFrame(frame);
