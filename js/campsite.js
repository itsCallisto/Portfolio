import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/examples/jsm/loaders/DRACOLoader.js';
import decoder from './decoder.txt';
const stage=document.querySelector('#camp-view'), atlas=document.querySelector('#atlas'),hint=document.querySelector('#camp-hint');
const map={dog:'about',backpack:'skills',stump_notebook:'projects',painting:'advancements',lantern:'contact',lantern_glass:'contact',easel:'advancements'};
const names={about:'About',skills:'Skills',projects:'Projects',advancements:'Achievements',contact:'Contact'};
async function mount(){
 const r=new T.WebGLRenderer({antialias:true,alpha:true});stage.append(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,1.6));r.toneMapping=T.ACESFilmicToneMapping;
 const loader=new DRACOLoader();loader.setDecoderConfig({type:'js'});loader._loadLibrary=async()=>decoder;
 const bytes=Uint8Array.from(atob(window.campModel),c=>c.charCodeAt(0));
 const g=await new GLTFLoader().setDRACOLoader(loader).parseAsync(bytes.buffer,'');
 const scene=g.scene,cam=g.cameras[0];scene.traverse(obj=>{
 if(obj.isLight)obj.intensity/=683;
 if(obj.isMesh){const geo=obj.geometry;if(!geo.attributes.normal)geo.computeVertexNormals();const colors=geo.attributes.color;if(colors&&colors.array instanceof Uint16Array)colors.normalized=true;}
 });scene.add(new T.HemisphereLight(0xffebd6,0x59644d,0.85));
 const ray=new T.Raycaster(), pointer=new T.Vector2(),targets=[];
 for(const [key,dest] of Object.entries(map)){const obj=scene.getObjectByName(key);obj?.traverse(m=>{if(m.isMesh){m.userData.destination=dest;targets.push(m)}})}
 scene.updateMatrixWorld(true);const base=cam.position.clone(),motion=matchMedia('(prefers-reduced-motion: reduce)');
 function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;r.setSize(w,h,false);const size=Math.max(5.9,7*h/w);cam.top=size;cam.bottom=-size;cam.right=size*w/h;cam.left=-cam.right;cam.updateProjectionMatrix()}
 new ResizeObserver(resize).observe(stage);resize();let hover='',timer,dx=0,dy=0;
 function cancel(){clearTimeout(timer);hover='';hint.hidden=true;stage.style.cursor=''}
 function point(e){const rect=stage.getBoundingClientRect();pointer.set(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height);ray.setFromCamera(pointer,cam);return ray.intersectObjects(targets,false)[0]?.object.userData.destination}
 stage.onpointermove=e=>{const dest=point(e);dx=pointer.x*.35;dy=pointer.y*.2;if(dest!==hover){cancel();if(dest){hover=dest;hint.hidden=false;hint.textContent=names[dest];stage.style.cursor='pointer';}}if(dest){hint.style.left=Math.min(innerWidth-115,e.clientX+10)+'px';hint.style.top=Math.max(10,e.clientY-45)+'px'}};
 stage.onpointerleave=cancel;stage.onclick=e=>{const dest=point(e);if(dest){location.hash=dest;cancel()}};
 addEventListener('hashchange',cancel);
 const mix=new T.AnimationMixer(scene);g.animations.forEach(a=>mix.clipAction(a).play());let last=performance.now();
 function frame(now){requestAnimationFrame(frame);if(document.hidden)return;const dt=Math.min(.05,(now-last)/1000);last=now;if(!motion.matches){mix.update(dt);cam.position.x+=(base.x+dx-cam.position.x)*.05;cam.position.y+=(base.y+dy-cam.position.y)*.05}r.render(scene,cam)}
 r.render(scene,cam);stage.classList.add('ready');document.body.classList.add('camp-ready');requestAnimationFrame(frame)
}mount().catch(()=>{stage.hidden=true;window.finishCampsiteLoading()});
