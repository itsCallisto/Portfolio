function openSection(k){document.querySelectorAll('.biome-section').forEach(e=>e.hidden=e.id!=='section-'+k);document.querySelectorAll('.waypoint-tab').forEach(b=>{const a=b.dataset.section===k;b.setAttribute('aria-selected',a);b.style.background=a?'#97101d':'#faf6eb';b.style.color=a?'white':'#302f27'});visited.add(k);$('xp-readout').textContent=visited.size+' / 5 areas';$('xp-bar-fill').style.transform='scaleX('+visited.size/5+')';$('biome-progress-badge').textContent=visited.size+'/5 Biomes';$('world-coords').textContent='Location · '+k;$('achievement-count').textContent='Achievements'}
document.querySelectorAll('.waypoint-tab').forEach(b=>b.onclick=()=>openSection(b.dataset.section));
$('btn-achievements').onclick=()=>openSection('advancements');$('btn-reset-bench').onclick=()=>location.href='assets/resume.pdf';
const shortcuts=['projects','projects','skills','advancements','contact'];
function pick(index){openSection(shortcuts[index]);if(index<2&&keys[index])selectProject(keys[index])}
document.addEventListener('keydown',e=>{if(!e.target.closest('input,textarea,[contenteditable=true]')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!document.querySelector('dialog[open]')&&/^[1-5]$/.test(e.key))pick(Number(e.key)-1)});
selectProject(keys[0]);openSection('about');
