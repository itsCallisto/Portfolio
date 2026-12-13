
(()=>{
const phone=matchMedia('(max-width:767px),(max-height:500px) and (pointer:coarse)');
const scrollPane=document.querySelector('[data-stitch-vh]');
function resetPanel(){if(phone.matches)scrollPane.scrollTop=0}
addEventListener('hashchange',resetPanel);
document.querySelectorAll('.waypoint-tab,#btn-achievements').forEach(button=>button.addEventListener('click',resetPanel));
const input=document.getElementById('whisper-msg');
function revealInput(){if(phone.matches&&document.activeElement===input)input.scrollIntoView({block:'nearest'})}
window.visualViewport?.addEventListener('resize',revealInput);
})();
