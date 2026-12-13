(()=>{
const el=id=>document.getElementById(id),log=el('chat-log'),field=el('whisper-msg'),form=el('whisper-form');
const options=el('chat-actions'),suggestions=el('chat-suggestions'),mail='as7732761@gmail.com';
const commands=['/message','/hire','/email','/resume','/github','/linkedin','/projects','/whoami','/help','/clear','/cancel','/ping','/coffee','/sudo','/secret'];
let ready=false,step='',draft={},history=[],index=0;
if(location.protocol.startsWith('http'))fetch('/api/contact').then(r=>r.json()).then(data=>{ready=data.ready===true;if(step==='review')reviewButtons()}).catch(()=>{});
function line(text,visitor=false){
 const row=document.createElement('p');row.textContent=(visitor?'> ':'[Server] ')+text;
 row.style.color=visitor?'#ffe1af':'#c6efc6';log.append(row);
 log.scrollTop=log.scrollHeight;return row;
}
function button(parent,label,fn){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;parent.append(b);return b;
}
function link(parent,label,url){
 const a=document.createElement('a');a.href=url;a.textContent=label;a.target='_blank';a.rel='noopener';parent.append(' ',a);return a;
}
const questions={name:'What’s your name?',email:'Which email should Ashutosh reply to?',message:'What would you like to say?'};
function ask(next){
 step=next;field.value=draft[next]||'';field.type=next==='email'?'email':'text';
 field.maxLength=({name:80,email:254,message:2000})[next]||2000;
 field.placeholder=questions[next]||'Type a message or /help';
 field.disabled=next==='review'||next==='sending';form.querySelector('button').disabled=field.disabled;
 options.replaceChildren();suggestions.replaceChildren();
 if(questions[next]){line(questions[next]);button(options,'Cancel',reset)}
 if(!field.disabled)field.focus();
}
function reset(){draft={};ask('');line('Ready. Use /message or /help.')}
function reviewButtons(){
 options.replaceChildren();
 if(ready)button(options,'Send message',send);
 const subject=draft.kind==='hire'?'Hiring enquiry':'Portfolio message';
 const body=draft.message+'\n\n'+draft.name+' · '+draft.email;
 link(options,'Open email draft','mailto:'+mail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body));
 button(options,'Edit',()=>{draft.id='';draft.editing=true;ask('name')});button(options,'Cancel',reset);
}
function envelope(){
 const icon=document.createElement('span');icon.className='mail-flight';icon.setAttribute('aria-hidden','true');icon.textContent='✉';options.prepend(icon);
 setTimeout(()=>icon.remove(),1050);
}
async function send(){
 if(step!=='review'||!ready)return;
 if(!draft.id){const bytes=crypto.getRandomValues(new Uint8Array(18));draft.id=Array.from(bytes,x=>x.toString(16).padStart(2,'0')).join('')}
 ask('sending');const pending=line('Sending…');envelope();
 try{
  const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(draft),signal:AbortSignal.timeout(16000)});
  if(!r.ok||(await r.json()).accepted!==true)throw Error(String(r.status));
  pending.textContent='[Server] ✓ Message accepted for delivery. Thanks, '+draft.name+'!';
  draft={};ask('');envelope();
 }catch(err){
  pending.textContent=err.message==='429'?'[Server] Please wait a few minutes before retrying.':'[Server] Delivery unconfirmed. Retry or open an email draft.';
  ask('review');reviewButtons();
 }
}
function handle(value){
 if(step==='sending')return;
 const text=value.trim(),cmd=text.toLowerCase();if(!text)return;
 if(cmd==='/cancel')return reset();
 if(step==='review')return;
 if(step){
  if(step==='email'&&!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(text)){line('Enter a valid reply address.');return}
  draft[step]=text;line(text,true);
  if(step==='name')return ask('email');
  if(step==='email'&&(!draft.message||draft.editing))return ask('message');
  delete draft.editing;ask('review');line('Review before sending\n'+draft.name+' · '+draft.email+'\n'+draft.message);reviewButtons();envelope();return;
 }
 field.value='';suggestions.replaceChildren();
 if(!text.startsWith('/')||cmd==='/message'||cmd==='/hire'){
  draft={kind:cmd==='/hire'?'hire':'message',message:text.startsWith('/')?'':text};
  return ask('name');
 }
 history.push(cmd);index=history.length;line(text,true);
 if(cmd==='/clear'){log.replaceChildren();return}
 if(cmd==='/projects'){location.hash='projects';return}
 if(cmd==='/email'){
  const row=line(mail);button(row,'Copy',async()=>{try{await navigator.clipboard.writeText(mail);line('Email copied.')}catch{line('Select the address above to copy it.')}});return
 }
 const links={'/github':'https://github.com/itsCallisto','/linkedin':'https://linkedin.com/in/ashutosh-singh-0a012a315','/resume':'assets/resume.pdf'};
 if(links[cmd]){const a=link(line(''),cmd.slice(1)+' ↗',links[cmd]);if(cmd==='/resume')a.download='Resume.pdf';return}
 const replies={'/help':commands.join('  '),'/whoami':'Ashutosh Singh · Backend developer · Kerala, India','/ping':'Pong!','/coffee':'☕ Coffee acquired. Productivity +10.','/sudo':'Permission denied. Nice try!','/secret':'★ Hidden achievement unlocked: Workbench explorer.'};
 line(replies[cmd]||'Unknown command. Try /help.');
}
form.noValidate=true;form.onsubmit=e=>{e.preventDefault();handle(field.value)};
function matches(){return step||!field.value.startsWith('/')?[]:commands.filter(c=>c.startsWith(field.value.toLowerCase()))}
field.oninput=()=>{suggestions.replaceChildren();for(const c of matches())button(suggestions,c,()=>{field.value=c;suggestions.replaceChildren();field.focus()})};
field.onkeydown=e=>{
 if(step)return;
 if(e.key==='Tab'&&!e.shiftKey&&matches().length&&field.value!==matches()[0]){e.preventDefault();field.value=matches()[0];suggestions.replaceChildren()}
 if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();index=Math.max(0,Math.min(history.length,index+(e.key==='ArrowUp'?-1:1)));field.value=history[index]||'';suggestions.replaceChildren()}
};
document.querySelectorAll('[data-chat-cmd]').forEach(b=>b.onclick=()=>{if(!step)handle(b.dataset.chatCmd);else if(step!=='sending')line('Finish or cancel the current message first.')});
})();
