const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const refs=[...html.matchAll(/(?:src|href)="((?:css|js|assets|data)\/[^"]+)"/g)].map(m=>m[1]);
const read=p=>fs.readFileSync(p,'utf8');
const code=refs.filter(p=>p.endsWith('.js'));
new vm.Script(code.map(read).join('\n;\n'));
const ctx=vm.createContext({window:{}});
for(const p of code.filter(p=>p.startsWith('data/')))vm.runInContext(read(p),ctx);
const data=vm.runInContext('({catalog,notes,skills,studying,awards,profileMarkup})',ctx);
for(const key in data.catalog)assert.equal(data.notes[key].length,3);
for(const [,icon,,,key] of [...data.skills,...data.studying]){
 refs.push('assets/images/'+icon+'.svg');
 if(key)assert(data.catalog[key]);
}
assert(data.profileMarkup.includes('assets/resume.pdf'));
refs.push('assets/resume.pdf','assets/fonts/Silkscreen.ttf');
const app=require('./contact-server.cjs')({});
async function check(){
 for(const p of new Set(refs)){
  assert(fs.statSync(p).size>0,p);
  await new Promise((resolve,reject)=>app.emit('request',{method:'GET',url:'/'+p},{
   writeHead(status,headers){assert.equal(status,200,p);assert(headers['Content-Type'])},end(body){assert.deepEqual(body,fs.readFileSync(p));resolve()}
  }));
 }
 for(const url of ['/.env','/server/contact-server.cjs','/admin/index.html','/admin/editor.js','/content','/api/contact']){
  app.emit('request',{method:'GET',url},{writeHead(status){assert.equal(status,url==='/api/contact'?200:404)},end(body){if(url==='/api/contact')assert.equal(JSON.parse(body).ready,false)}});
 }
 console.log(new Set(refs).size+' public files passed. Project links, skills and private routes checked.');
}
check().catch(e=>{console.error(e);process.exitCode=1});
