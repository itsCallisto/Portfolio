const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const types={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css',ttf:'font/ttf',svg:'image/svg+xml',png:'image/png',pdf:'application/pdf'};
function createServer(env=process.env,request=fetch,dev=false){
 let revision=Date.now();
 const watchers=dev?['index.html','css','data','js','assets'].map(file=>fs.watch(path.join(root,file),{recursive:file!=='index.html'},()=>revision++)):[];
 const contact=require('./contact.cjs')(env,request);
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
  return contact(req,res);
 });
 server.on('close',()=>watchers.forEach(w=>w.close()));
 return server;
}
if(require.main===module)createServer().listen(Number(process.env.PORT||3000));
module.exports=createServer;
