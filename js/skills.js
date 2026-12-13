(()=>{
const byId=id=>document.getElementById(id);
const cube=byId('tech-cube'),orbit=byId('skill-orbit'),grid=byId('skill-grid'),detail=byId('skill-detail');
const filters=byId('skill-filters'),learning=byId('learning');
const angles=[[0,0],[0,90],[0,180],[0,-90],[90,0],[-90,0]];
let category=0;
function image(key){
 const img=document.createElement('img');img.alt='';img.src='assets/images/'+key+'.svg';return img
}
function inspectSkill(skill,button){
 const [name,,group,description,project]=skill;
 for(const el of [...grid.children,...learning.children])el.setAttribute('aria-pressed',String(el===button));
 const title=document.createElement('strong'),status=document.createElement('small'),body=document.createElement('p');
 title.textContent=name;status.textContent=categories[group]+' · '+(studying.includes(skill)?'Learning':project?'Applied':'Familiar');
 body.textContent=description;detail.replaceChildren(title,status,body);
 if(project&&Object.hasOwn(catalog,project)){
  const link=document.createElement('a');link.href='#projects';
  link.textContent='Explore '+catalog[project].title+' →';
  link.onclick=()=>{selectProject(project);openSection('projects');document.getElementById('vault-title').scrollIntoView({block:'center'})};detail.append(link)
 }
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)detail.animate([{opacity:.6,transform:'translateX(-6px)'},{opacity:1,transform:'none'}],{duration:210});
}
function slot(skill){
 const button=document.createElement('button');button.type='button';button.append(image(skill[1]),skill[0]);
 button.onclick=()=>{inspectSkill(skill,button);if(innerWidth<=680)detail.scrollIntoView({block:'nearest'})};return button
}
function selectCategory(index){
 category=index;
 const [x,y]=angles[index];
 cube.style.transform='rotateX(-13deg) rotateY(-18deg) rotateY('+(-y)+'deg) rotateX('+(-x)+'deg)';
 Array.from(filters.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
 const list=skills.filter(item=>!index||item[2]===index);
 grid.replaceChildren(...list.map(slot));
 if(list.length)inspectSkill(list[0],grid.firstChild);else detail.textContent='No skills in this category yet.'
}
categories.forEach((label,i)=>{
 const face=document.createElement('span'),[x,y]=angles[i];
 face.style.transform='rotateX('+x+'deg) rotateY('+y+'deg) translateZ(calc(var(--edge) / 2))';
 face.append(image(['github','nodedotjs','mongodb','react','python','git'][i]),label);cube.append(face);
 const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>selectCategory(i);filters.append(b)
});
studying.forEach((item,i)=>{const b=slot(item);b.style.setProperty('--delay',(-i*1.25)+'s');learning.append(b)});
let origin;
orbit.onpointerdown=e=>{if(!e.isPrimary)return;e.preventDefault();origin=e.clientX;orbit.setPointerCapture(e.pointerId)};
orbit.onpointercancel=()=>{origin=undefined};
orbit.onpointerup=e=>{
 if(origin===undefined||!e.isPrimary)return;
 const direction=e.clientX-origin>20?-1:1;origin=undefined;selectCategory((category+direction+categories.length)%categories.length)
};
if(!studying.length){learning.previousElementSibling.hidden=true;learning.hidden=true}
selectCategory(0)
})();
