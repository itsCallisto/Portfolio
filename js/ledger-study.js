// Read-only case study. All figures are illustrative and stay in the browser.
(() => {
 const root=document.createElement('article');
 root.id='ledger-study';
 root.hidden=true;
 const route=[
  ['Express','The transfer route receives two account numbers, an amount in paise and an idempotency key that identifies the request.'],
  ['JWT auth','Middleware checks the token. The service also verifies that the sender account belongs to the signed-in user.'],
  ['Controller','The controller reads the request and passes the user ID, transfer details and retry key to the service.'],
  ['Service','The service validates both accounts, checks for a previous request and coordinates the debit, credit and ledger entries.'],
  ['MongoDB','A single database transaction covers both balances, the transfer record and the two ledger entries. A failed write rolls back the group.']
 ];
 const steps=[
  ['Authenticate','Check the session token and identify the owner of account A.'],
  ['Validate','Check the accounts are distinct, active and use the same currency. ₹1,000 becomes 100,000 paise.'],
  ['Check for a retry','Look up the sender’s request key. A matching transfer returns its existing result. A new key lets this example continue.'],
  ['Debit A','Subtract ₹1,000 only if the available balance covers it. This write is still provisional.'],
  ['Credit B','Add ₹1,000 to the recipient in the same database transaction. A failure here also rolls back the debit.'],
  ['Record both entries','Link the transfer to a ₹1,000 debit on A and a ₹1,000 credit on B.'],
  ['Commit','Both balances and the ledger entries become visible together. The combined balance is still ₹7,000.']
 ];
 const decisions=[
  ['Why store integer paise?','Decimal arithmetic can introduce rounding errors. I store ₹125.50 as 12,550 paise so additions and comparisons use whole numbers.'],
  ['What if the request arrives twice?','A unique index pairs the initiating user with the idempotency key. If a retry changes the transfer details, the service rejects it with HTTP 409.'],
  ['What if a write fails midway?','A MongoDB session groups the balance updates, transfer and ledger entries in withTransaction(). An aborted transaction leaves no partial debit.'],
  ['What if two transfers compete for funds?','The debit query requires enough balance at the moment it updates the account. Checking that condition together with the decrement avoids relying on an earlier balance read.'],
  ['How can a mismatch be traced?','Account reconciliation compares the balance against credits minus debits. Transaction reconciliation checks that each completed transfer has exactly one debit and one credit with the correct accounts, amounts and currencies.'],
  ['Who can see a transaction?','Passwords are hashed with bcrypt. The API checks a short-lived JWT and scopes history queries to the signed-in user’s accounts. Results are paginated, newest first.']
 ];
 const scenarios=[
  ['Balanced','₹6,500','₹0','Balances agree','₹10,000 in credits minus ₹3,500 in debits matches the recorded balance.'],
  ['Mismatch','₹6,300','−₹200','Balance mismatch','The account shows ₹200 less than the ledger. This check reports the difference without rewriting either record.'],
  ['Missing entry','₹1,000 debit','No credit','Incomplete pair','The completed transfer has a debit for A but no matching credit for B. The transaction check flags the missing entry.']
 ];
 root.innerHTML=`
 <div class="ls-head"><span>Banking Ledger / Case study</span><button type="button" data-close>Close ×</button></div>
 <h2>What if a transfer fails halfway?</h2>
 <p>I built a banking API that keeps both accounts and their ledger entries in sync, even when a request fails or a client retries it.</p>
 <ul class="ls-tags"><li>ACID transactions</li><li>Double-entry ledger</li><li>Safe retries</li><li>Reconciliation</li></ul>
 <section><h3>01 / Request path</h3>
 <div class="ls-path" role="group" aria-label="Architecture components"></div>
 <p class="ls-explain" aria-live="polite"></p></section>
 <section><h3>02 / Follow ₹1,000</h3>
 <div class="ls-story">
 <div class="ls-visual">
 <div class="ls-caption">Illustration · No live transfers</div>
 <div class="ls-accounts"><div>Sender A<b></b></div><span aria-hidden="true">→</span><div>Recipient B<b></b></div></div>
 <div class="ls-track" aria-hidden="true"><i></i></div>
 <div class="ls-state"></div>
 <div class="ls-meter" aria-hidden="true"></div>
 <div class="ls-mobile" aria-live="polite"><strong></strong><p></p></div>
 <div class="ls-controls"><button type="button" data-prev>← Back</button><span></span><button type="button" data-next>Next →</button></div>
 </div>
 <div class="ls-steps" aria-label="Transfer stages"></div>
 </div></section>
 <section><h3>03 / Reconciliation</h3>
 <div class="ls-cases" role="group" aria-label="Example scenarios"></div>
 <div class="ls-receipt" aria-live="polite"><dl></dl><strong></strong><p></p></div></section>
 <section><h3>04 / Engineering decisions</h3>
 ${decisions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
 <details><summary>Implementation notes</summary><p class="ls-notes"></p></details></section>
 <section><h3>05 / Integration tests</h3>
 <div class="ls-terminal"><strong>$ tests/integration/</strong>
 <div>auth &nbsp; · Login and invalid credentials</div>
 <div>account · Ownership and access checks</div>
 <div>transfer · Paired entries and retries</div>
 <div>ledger · Balance discrepancies</div>
 <a data-tests target="_blank" rel="noopener">Read the test cases ↗</a></div></section>
 <section><h3>What I learned</h3><p>A balance is a snapshot. The ledger gives me a second way to calculate it and a record to inspect when the numbers disagree.</p>
 <div class="ls-end"><a data-source target="_blank" rel="noopener">View GitHub ↗</a><button type="button" data-project>Next project →</button></div></section>`;
 const get=s=>root.querySelector(s);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const compact=matchMedia('(max-width:767px),(max-height:540px)');
 const pane=vault.closest('[data-stitch-vh]');
 detailPanel.prepend(root);
 const standard=[...detailPanel.children].filter(el=>el!==root&&el!==closeDetails);
 function group(selector,items,change){
  const parent=get(selector);
  const buttons=items.map(([name],i)=>{
   const b=document.createElement('button');b.type='button';b.textContent=name;
   b.onclick=()=>choose(i);parent.append(b);return b;
  });
  function choose(i){
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   change(i);
  }
  choose(0);return choose;
 }
 const pathSelect=group('.ls-path',route,i=>get('.ls-explain').textContent=route[i][1]);
 const scenario=group('.ls-cases',scenarios,i=>{
  const [,value,diff,label,explanation]=scenarios[i];
  get('dl').innerHTML=i===2?`<dt>Sender A</dt><dd>${value}</dd><dt>Recipient B</dt><dd>${diff}</dd>`:
   `<dt>Expected</dt><dd>₹6,500</dd><dt>Recorded</dt><dd>${value}</dd><dt>Difference</dt><dd>${diff}</dd>`;
  get('.ls-receipt').classList.toggle('ls-alert',i!==0);
  get('.ls-receipt strong').textContent=label;get('.ls-receipt p').textContent=explanation;
 });
 let step=-1;
 const buttons=steps.map(([title,text],i)=>{
  const b=document.createElement('button');b.type='button';
  b.innerHTML=`<strong>0${i+1} / ${title}</strong><span>${text}</span>`;
  b.onclick=()=>draw(i);get('.ls-steps').append(b);
  get('.ls-meter').append(document.createElement('i'));return b;
 });
 function draw(i){
  if(i===step)return;
  step=i;
  buttons.forEach((b,j)=>{
   b.setAttribute('aria-pressed',String(j===i));
   get('.ls-meter').children[j].classList.toggle('lit',j<=i);
  });
  const amounts=root.querySelectorAll('.ls-accounts b');
  amounts[0].textContent=i>=3?'₹4,000':'₹5,000';
  amounts[1].textContent=i>=4?'₹3,000':'₹2,000';
  get('.ls-track i').style.left=i<3?'0%':i===3?'46%':'92%';
  get('.ls-state').textContent=['Awaiting transfer','100,000 paise','New request','₹1,000 pending','Both writes pending','Debit = credit','Committed · ₹7,000 total'][i];
  get('.ls-mobile strong').textContent=steps[i][0];get('.ls-mobile p').textContent=steps[i][1];
  get('[data-prev]').disabled=i===0;get('[data-next]').textContent=i===6?'Replay':'Next →';
  get('.ls-controls span').textContent=(i+1)+' / 7';
 }
 get('[data-prev]').onclick=()=>draw(Math.max(0,step-1));
 get('[data-next]').onclick=()=>draw((step+1)%7);
 function follow(){
  if(vault.hidden||detailPanel.hidden||root.hidden||compact.matches||reduced.matches)return;
  const box=get('.ls-steps').getBoundingClientRect();
  const frame=pane.getBoundingClientRect();
  const middle=Math.max(0,frame.top)+Math.min(innerHeight,frame.height)*.5;
  if(box.bottom<middle||box.top>middle)return;
  draw(Math.max(0,buttons.findLastIndex(b=>b.getBoundingClientRect().top<=middle)));
 }
 for(const target of [window,pane])target.addEventListener('scroll',follow,{passive:true});
 get('[data-close]').onclick=()=>setInspection(false,true);
 get('[data-project]').onclick=()=>{
  cycle();$('btn-inspect-blueprint').focus({preventScroll:true});showProjectArea(vault);
 };
 function update(){
  const item=catalog[active],visible=active==='ledger'&&!!item;
  root.hidden=!visible;
  standard.forEach(el=>el.hidden=visible);
  if(!visible)return;
  get('.ls-notes').textContent=item.note;
  get('[data-source]').href=$('vault-source').href;
  get('[data-tests]').href=$('vault-source').href+'/tree/HEAD/tests/integration';
  for(const link of root.querySelectorAll('a'))link.hidden=!item.repo;
  get('[data-project]').hidden=keys.length<2;
  pathSelect(0);scenario(0);draw(0);
  root.querySelectorAll('details').forEach(d=>d.open=false);
 }
 vault.addEventListener('projectchange',update);
 update();
})();
