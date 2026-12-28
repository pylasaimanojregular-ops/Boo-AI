export default{async fetch(req,env){
const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'content-type'};
if(req.method!=='POST')return new Response(null,{headers:cors});
const {messages}=await req.json();
if(!Array.isArray(messages)||JSON.stringify(messages).length>30000)return new Response('Bad request',{status:400,headers:cors});
const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':env.ANTHROPIC_API_KEY,'anthropic-version':'2023-06-01'},body:JSON.stringify({model:'claude-haiku-5-5',max_tokens:2000,messages})});
if(!r.ok)return new Response('Error',{status:r.status,headers:cors});
const d=await r.json();
return Response.json({text:d.content.filter(c=>c.type==='text').map(c=>c.text).join('')},{headers:cors});
}}
