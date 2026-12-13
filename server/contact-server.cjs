const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const types={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css',ttf:'font/ttf',svg:'image/svg+xml',png:'image/png',pdf:'application/pdf'};
function createServer(env=process.env,request=fetch,dev=false){
 let revision=Date.now();
 const watchers=dev?['index.html','css','data','js','assets'].map(file=>fs.watch(path.join(root,file),{recursive:file!=='index.html'},()=>revision++)):[];
 const ready=Boolean(env.RESEND_API_KEY&&env.RESEND_FROM);
 const attempts=new Map();
 const server=http.createServer(async(req,res)=>{
  function reply(code,data){
   res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});
   res.end(JSON.stringify(data));
  }
  const route=req.url.split('?')[0];
  if(dev && route==='/__revision')return reply(200,revision);
  if(route!='/api/contact'){
   const file=route==='/'?'index.html':route.slice(1);
   if(req.method!=='GET'||!/^(?:index\.html|(?:data|js)\/[\w.-]+\.js|css\/[\w-]+\.css|assets\/(?:resume\.pdf|models\/camp\.js|fonts\/[\w-]+\.ttf|images\/[\w-]+\.(?:svg|png)))$/.test(file))return reply(404,{});
   return fs.readFile(path.join(root,file),(err,data)=>{
    if(err)return reply(404,{});
    if(dev&&file==='index.html')data=data.toString().replace('</body>',`<script>setInterval(async()=>{try{if(await (await fetch('/__revision')).json()!==${revision})location.reload()}catch{}},800)</script></body>`);
    res.writeHead(200,{'Content-Type':types[file.split('.').pop()],'Cache-Control':'no-cache'});res.end(data);
   });
  }
  if(req.method==='GET')return reply(200,{ready});
  if(!ready)return reply(503,{ready:false});
  if(req.method!=='POST'||req.headers['content-type']!=='application/json'||req.headers['sec-fetch-site']==='cross-site')return reply(403,{});
  let data;
  try{
   let body='';req.setEncoding('utf8');
   for await(const part of req){body+=part;if(body.length>12000)return reply(413,{})}
   data=JSON.parse(body);
  }catch{return reply(400,{})}
  const {name,email,message,kind,id}=data||{};
  if(![name,email,message,id].every(v=>typeof v==='string'&&v.trim())||
     name.length>80||message.length>2000||email.length>254||/[\r\n]/.test(name+email)||
     !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)||
     !['hire','message'].includes(kind)||!/^[-a-f0-9]{36}$/.test(id))return reply(400,{});
  const ip=req.socket.remoteAddress,now=Date.now();
  for(const [key,record] of attempts)if(record.until<=now)attempts.delete(key);
  const record=attempts.get(ip)||{count:0,until:now+600000};
  attempts.set(ip,record);
  if(++record.count>5)return reply(429,{});
  try{
   const response=await request('https://api.resend.com/emails',{
    method:'POST',signal:AbortSignal.timeout(12000),
    headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'portfolio/'+id},
    body:JSON.stringify({from:env.RESEND_FROM,to:['as7732761@gmail.com'],reply_to:email,
     subject:kind==='hire'?'Portfolio · Hiring enquiry':'Portfolio · New message',
     text:name+' <'+email+'>\n\n'+message})
   });
   if(response.ok&&(await response.json()).id)return reply(200,{accepted:true});
  }catch{}
  reply(502,{accepted:false});
 });
 server.on('close',()=>watchers.forEach(w=>w.close()));
 return server;
}
if(require.main===module)createServer().listen(Number(process.env.PORT||3000));
module.exports=createServer;
