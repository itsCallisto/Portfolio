// The 3D workshop scrolls inside a frame. Its 2D fallback scrolls the page.
(() => {
  const pane = document.querySelector('[data-stitch-vh]');
  const header = pane.querySelector('header');
  const atlas = document.getElementById('atlas');
  const loader = document.getElementById('loader');
  const hud = document.getElementById('explore-hud');
  const meter = document.getElementById('explore-xp');
  const down = document.getElementById('explore-down');
  const next = document.getElementById('explore-next');
  const tabs = [...pane.querySelectorAll('.waypoint-tab')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current, frame, scroller, distance, reveal;
  const sections = [...pane.querySelectorAll('.biome-section')];
  const labels = {about:'About', projects:'Projects', skills:'Skills', advancements:'Achievements', contact:'Contact'};

  function revealSection(section) {
    reveal?.disconnect();
    if (reduced.matches || !window.IntersectionObserver || !section.animate) return;
    // Animate on entry only. Content stays readable if animation is unavailable.
    reveal = new IntersectionObserver((entries, observer) => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (reduced.matches || entry.target.matches(':focus-within')) continue;
        entry.target.animate([
          {opacity:0.12, translate:'0 18px'},
          {opacity:1, translate:'0 0'}
        ], {duration:480, delay:Math.min(order++,3)*65, easing:'cubic-bezier(.19,1,.35,1)', fill:'backwards'});
      }
    }, {root:scroller===pane ? pane : null});
    section.querySelectorAll('.island-banner,.about-content > article,.vault-stage,.vault-nav,#vault-detail,#skill-filters,#skill-shelf,#skill-detail,#learning,#space-stage,#award-list,#award-info,#section-contact > div > div').forEach(el=>reveal.observe(el));
  }

  function update() {
    frame = 0;
    const section = sections.find(el=>!el.hidden);
    hud.hidden = !atlas.hidden || loader.open || !section;
    if (hud.hidden) {
      reveal?.disconnect();
      current = null;
      return;
    }
    scroller = getComputedStyle(pane).position==='fixed' ? pane : document.scrollingElement;
    const box = scroller===pane ? pane.getBoundingClientRect() : null;
    hud.style.inset = box ? [box.top,innerWidth-box.right,innerHeight-box.bottom,box.left].map(v=>v+'px').join(' ') : '0';
    if (section !== current) {
      current = section;
      const index = tabs.findIndex(tab=>'section-'+tab.dataset.section===section.id);
      const key = tabs[index+1]?.dataset.section;
      next.href = '#'+(key || 'map');
      next.textContent = key ? 'Continue to '+labels[key]+' →' : 'Back to workshop map ↑';
      scroller.scrollTop = 0;
      revealSection(section);
    }
    const max = Math.max(0,scroller.scrollHeight-scroller.clientHeight);
    const top = Math.max(0,scroller.scrollTop);
    const percent = max<=1 ? 100 : Math.min(100,100*top/max);
    meter.style.setProperty('--read',percent+'%');
    meter.setAttribute('aria-valuenow',Math.round(percent));
    const sticky = getComputedStyle(header).position==='sticky' ? header.offsetHeight : 0;
    distance = Math.max(80,(scroller.clientHeight-sticky)*0.78);
    down.hidden = max-top<=2 || !!pane.querySelector('input:focus,textarea:focus');
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  down.addEventListener('click',()=>{
    scroller.scrollBy({top:distance,behavior:reduced.matches?'instant':'smooth'});
  });
  const changes = new MutationObserver(schedule);
  for (const el of [atlas,loader,...sections]) changes.observe(el,{attributes:true,attributeFilter:['hidden','open']});
  changes.observe(document.body,{attributes:true,attributeFilter:['class']});
  const sizes = new ResizeObserver(schedule);
  for (const el of [pane,header,pane.querySelector('main'),...sections]) sizes.observe(el);
  for (const target of [window,pane]) target.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  pane.addEventListener('focusin',schedule);
  pane.addEventListener('focusout',schedule);
  schedule();
})();
