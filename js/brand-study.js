// Portfolio illustration only. The samples and report text never leave this page.
(()=>{
 const study=document.createElement('article');
 study.id='brand-study';
 study.hidden=true;
 detailPanel.prepend(study);
 const find=s=>study.querySelector(s);
 const architecture=[
  ['Collect','Search selected subreddits for a brand. The collector supports PRAW and Apify, with public fallbacks when a provider is unavailable.'],
  ['Filter','Compare post URLs with stored mentions and URLs already seen in this run. The API also rejects duplicate records.'],
  ['Classify','Batch pending mentions for a language model. Each result contains sentiment, topic and urgency. Groq and Gemini are supported.'],
  ['Store','The HTTPX client sends updates to FastAPI. The API checks ownership and writes the results to PostgreSQL through SQLAlchemy.'],
  ['Compare','Streamlit retrieves each brand’s mentions through the API. Plotly charts show sentiment and recurring topics alongside a weighted score.']
 ];
 const samples=[
  ['Complaint','The update broke checkout. Customers have been unable to pay all morning.','Negative','Checkout','High','Investigate payment failures first. A blocked checkout can affect every customer trying to order.'],
  ['Praise','Support found my missing order in ten minutes and called back to confirm delivery.','Positive','Support','Low','The follow-up stood out. Check whether the same practice could help other support teams.'],
  ['Question','Does the new version support exporting reports as CSV?','Neutral','Exports','Low','This is a feature question. Point the reader to the export guide or log the request if the option is missing.']
 ];
 const reports=[
  ['Praise','Customers mention quick replies and follow-up calls. Compare response times across support channels.'],
  ['Complaints','Checkout failures interrupt purchases. Separate those reports from lower-priority questions about exports.'],
  ['Actions','Check payment errors first, publish a status update, then add export instructions to the help center.'],
  ['Comparison','In the starting sample, Brand A has more positive mentions and fewer urgent reports than Brand B. Its weighted score leads by 16 points.']
 ];
 const decisions=[
  ['How do I handle collection failures?','Provider adapters normalize posts from different sources. If a source is unavailable, the collector can try alternatives before filtering duplicate URLs.'],
  ['Why analyze mentions in batches?','Grouping pending posts reduces model requests. The pipeline retries incomplete results and can fall back to Neutral, Unknown and Low. A fallback label can hide uncertainty, so I would track it separately in a future version.'],
  ['How are accounts kept separate?','FastAPI uses JWT authentication. Read and update queries include the signed-in user’s ID so each user sees their own mentions.'],
  ['Where does the competitor come from?','A model suggests a competitor for the chosen brand. The application collects and analyzes its mentions before comparing the two samples. A suggestion still needs human review.'],
  ['What does the score leave out?','The weights are a design choice. A small sample can score as highly as a large one, and Reddit users may not represent all customers. The score describes the collected posts.']
 ];
 study.innerHTML=`
 <div class="bs-top"><span>Brand Monitoring / Case study</span><button data-close>Close ×</button></div>
 <h2>Which mentions need attention first?</h2>
 <p>I built a dashboard that turns Reddit discussions into topics, sentiment and urgency. A team can investigate complaints, spot patterns and compare two brands.</p>
 <section><h3>01 / From Reddit to dashboard</h3>
 <div class="bs-path" role="group" aria-label="Pipeline stages"></div><p class="bs-route" aria-live="polite"></p></section>
 <section><h3>02 / Inside a mention</h3>
 <div class="bs-options" role="group" aria-label="Illustrative posts"></div>
 <div class="bs-signal">
  <div class="bs-radar" aria-hidden="true"><i></i><b></b></div>
  <div class="bs-analysis" aria-live="polite"><small>Illustrative post · Preclassified</small><blockquote></blockquote>
  <dl></dl><p></p></div>
 </div></section>
 <section><h3>03 / Competitive score</h3>
 <p>Adjust Brand A’s sample of 100 mentions. Neutral fills the remaining share. Urgency can overlap any sentiment.</p>
 <div class="bs-grid"><div class="bs-sliders">
 ${['Positive','Negative','High urgency'].map((name,i)=>`<label>${name}<output></output><input aria-label="${name} share" type="range" min="0" max="100" value="${[65,15,10][i]}"></label>`).join('')}
 <button data-reset>Reset sample</button></div>
 <div class="bs-chart"><small>Weighted points · 0 to 50</small>
 ${['A','B'].map(letter=>`<div class="bs-row"><strong>Brand ${letter}</strong><b></b><meter min="0" max="50"></meter><span></span></div>`).join('')}
 <div class="bs-delta" aria-live="polite"></div></div></div>
 <details><summary>How is this calculated?</summary><p>Multiply the positive share by 50 and the neutral share by 20. Subtract 40 times the negative share and 10 times the high-urgency share. Each share is a fraction between 0 and 1. The result floors at zero and can reach 50 points.</p></details>
 </section>
 <section><h3>04 / Sample reports</h3>
 <div class="bs-terminal"><small>Prepared examples · Original sample</small><div class="bs-reports" role="group" aria-label="Report examples"></div><p aria-live="polite"></p></div></section>
 <section><h3>05 / Engineering decisions</h3>
 ${decisions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
 <details><summary>Implementation notes</summary><p class="bs-note"></p></details></section>
 <section><h3>06 / Testing &amp; infrastructure</h3>
 <p>Docker Compose runs the API and PostgreSQL. Alembic tracks schema changes. GitHub Actions runs Ruff and Pytest on code changes.</p>
 <details><summary>What do the tests check?</summary><p>The suite covers password hashing, the health endpoint, login form encoding and the request payload for new mentions. It does not measure model accuracy.</p><a data-tests target="_blank" rel="noopener">Read the tests ↗</a></details>
 <div class="bs-end"><a data-source target="_blank" rel="noopener">View GitHub ↗</a><button data-project>Next project →</button></div></section>`;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 function reveal(el){
  if(!motion.matches&&el.animate)el.animate([{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
 }
 function picker(selector,rows,onSelect){
  const container=find(selector);
  const controls=rows.map(([label],i)=>{
   const button=document.createElement('button');button.type='button';button.textContent=label;
   button.onclick=()=>choose(i);container.append(button);return button;
  });
  function choose(i){
   controls.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   onSelect(rows[i],i);
  }
  return choose;
 }
 const stage=picker('.bs-path',architecture,([,text])=>{
  find('.bs-route').textContent=text;reveal(find('.bs-route'));
 });
 const mention=picker('.bs-options',samples,([,quote,sentiment,topic,urgency,action],i)=>{
  find('blockquote').textContent='“'+quote+'”';
  find('dl').replaceChildren();
  for(const [label,value] of [['Sentiment',sentiment],['Topic',topic],['Urgency',urgency]]){
   const cell=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');
   dt.textContent=label;dd.textContent=value;cell.append(dt,dd);find('dl').append(cell);
  }
  find('.bs-analysis p').textContent=action;
  find('.bs-signal').dataset.sample=i;
  reveal(find('.bs-analysis'));
 });
 const report=picker('.bs-reports',reports,([,text])=>{
  const target=find('.bs-terminal p');target.textContent=text;reveal(target);
 });
 const sliders=[...study.querySelectorAll('input')];
 const outputs=study.querySelectorAll('output');
 function score(row,p,n,u){
  const neutral=100-p-n;
  const points=Math.max(0,50*p+20*neutral-40*n-10*u)/100;
  row.querySelector('b').textContent=points.toFixed(2);
  const meter=row.querySelector('meter');meter.value=points;
  meter.setAttribute('aria-label',row.querySelector('strong').textContent+' score');
  row.querySelector('span').textContent=p+'% positive · '+neutral+'% neutral · '+n+'% negative · '+u+'% urgent';
  return points;
 }
 function redraw(changed){
  const [positive,negative]=sliders;
  if(+positive.value + +negative.value>100){
   const other=changed===positive?negative:positive;
   other.value=100-Number(changed.value);
  }
  sliders.forEach((el,i)=>{outputs[i].value=el.value+'%';el.setAttribute('aria-valuetext',el.value+'%')});
  const rows=study.querySelectorAll('.bs-row');
  const delta=score(rows[0],...sliders.map(el=>+el.value))-score(rows[1],45,30,20);
  find('.bs-delta').textContent=Math.abs(delta)<.005?'Scores are tied':(delta>0?'A':'B')+' leads by '+Math.abs(delta).toFixed(2)+' points';
 }
 sliders.forEach(el=>{
  el.oninput=()=>redraw(el);
  el.onkeydown=e=>e.stopPropagation();
 });
 function reset(){sliders.forEach(el=>el.value=el.defaultValue);redraw()}
 find('[data-reset]').onclick=reset;
 find('[data-close]').onclick=()=>setInspection(false,true);
 find('[data-project]').onclick=()=>{cycle();$('btn-inspect-blueprint').focus({preventScroll:true});showProjectArea(vault)};
 function update(){
  study.hidden=active!=='brand'||!catalog[active];
  if(study.hidden)return;
  for(const el of detailPanel.children)if(el!==study&&el!==closeDetails)el.hidden=true;
  const item=catalog[active];
  find('.bs-note').textContent=item.note;
  find('[data-source]').href=$('vault-source').href;
  find('[data-tests]').href=$('vault-source').href+'/tree/HEAD/tests';
  study.querySelectorAll('a').forEach(a=>a.hidden=!item.repo);
  find('[data-project]').hidden=keys.length<2;
  study.querySelectorAll('details').forEach(el=>el.open=false);
  stage(0);mention(0);report(0);reset();
 }
 vault.addEventListener('projectchange',update);
 update();
})();
