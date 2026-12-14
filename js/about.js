document.querySelector('.about-content').innerHTML = profileMarkup;
document.querySelector('#trophies h1').textContent=trophyHeading;
if(!awards.length)document.getElementById('award-info').textContent='No achievements on display yet.';
for (const [index, [title]] of awards.entries()) {
  const button = document.createElement('button');
  button.textContent = title;
  if (awardDates[index]) button.append(document.createElement('br'), awardDates[index]);
  document.getElementById('award-list').append(button);
}

// Keep the profile in place until a visitor explicitly opens a case study.
(() => {
 const sheet=document.querySelector('.character-sheet');
 const tags=sheet.querySelector('.profile-tags');
 const panel=sheet.querySelector('#specialty-info');
 const slots=sheet.querySelector('.gear-slots');
 const info=sheet.querySelector('.gear-info');

 function addStudies(container,ids){
  const links=document.createElement('div');
  links.className='profile-studies';
  for(const id of ids){
   if(!id||!Object.hasOwn(catalog,id))continue;
   const button=document.createElement('button');
   button.type='button';
   button.textContent=catalog[id].title+' →';
   button.setAttribute('aria-label','Open case study: '+catalog[id].title);
   button.onclick=()=>{
    selectProject(id);
    openSection('projects');
    location.hash='projects';
    // Let the router reset the section scroll before opening the detail panel.
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
     if(location.hash==='#projects'&&active===id&&!vault.hidden)setInspection(true,true);
    }));
   };
   links.append(button);
  }
  if(links.childElementCount)container.append(links);
 }

 for(const [title,description,ids] of specialties){
  const tag=document.createElement('button');
  tag.type='button';tag.textContent=title;
  tag.setAttribute('aria-controls',panel.id);
  tag.setAttribute('aria-expanded','false');
  tag.onclick=()=>{
   const expand=tag.getAttribute('aria-expanded')!=='true';
   for(const item of tags.children)item.setAttribute('aria-expanded',String(expand&&item===tag));
   panel.hidden=!expand;
   panel.replaceChildren();
   if(expand){panel.textContent=description;addStudies(panel,ids)}
  };
  tags.append(tag);
 }

 const items=equippedIcons.map(icon=>skills.find(skill=>skill[1]===icon)).filter(Boolean);
 sheet.querySelector('.equipped').hidden=!items.length;
 info.id='gear-info';
 for(const [name,icon,,description,project] of items){
  const button=document.createElement('button'),image=document.createElement('img');
  image.src='assets/images/'+icon+'.svg';image.alt='';
  button.type='button';button.title=name;button.append(image,name);
  button.setAttribute('aria-controls',info.id);
  button.onclick=()=>{
   for(const item of slots.children)item.setAttribute('aria-pressed',String(item===button));
   const label=document.createElement('strong');
   label.textContent=name;
   info.replaceChildren(label,' · '+description);
   addStudies(info,project?[project]:icon==='git'?['ledger','brand']:[]);
  };
  slots.append(button);
 }
 slots.firstElementChild?.click();
})();
