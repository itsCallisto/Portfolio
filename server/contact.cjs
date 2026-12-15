module.exports=function contact(env=process.env,request=fetch){
 const ready=Boolean(env.RESEND_API_KEY&&env.RESEND_FROM);
 const attempts=new Map();
 return async function handler(req,res){
  function reply(code,data){
   res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});
   res.end(JSON.stringify(data));
  }
  if(req.method==='GET')return reply(200,{ready});
  if(!ready)return reply(503,{ready:false});
  if(req.method!=='POST'||req.headers['content-type']!=='application/json'||req.headers['sec-fetch-site']==='cross-site')return reply(403,{});
  let data;
  try{
   if(req.body!==undefined){
    data=typeof req.body==='string'?JSON.parse(req.body):req.body;
    if(JSON.stringify(data).length>12000)return reply(413,{});
   }else{
   let body='';req.setEncoding('utf8');
   for await(const part of req){body+=part;if(body.length>12000)return reply(413,{})}
   data=JSON.parse(body);
   }
  }catch{return reply(400,{})}
  const {name,email,message,kind,id}=data||{};
  if(![name,email,message,id].every(v=>typeof v==='string'&&v.trim())||
     name.length>80||message.length>2000||email.length>254||/[\r\n]/.test(name+email)||
     !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)||
     !['hire','message'].includes(kind)||!/^[-a-f0-9]{36}$/.test(id))return reply(400,{});
  const ip=(env.VERCEL && req.headers['x-vercel-forwarded-for']?.split(',')[0]) || req.socket.remoteAddress,now=Date.now();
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
 };
};
