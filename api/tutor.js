const fs=require('node:fs');
const bank=JSON.parse(fs.readFileSync(process.cwd()+'/index.html','utf8').split('const bank=')[1].split(';\nconst written=')[0]);
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 const fail=(status,text)=>res.status(status).json({text});
 if(req.method!=='POST')return fail(405,'POST requis');
 const {id,choice}=req.body||{};
 if(!Number.isInteger(id)||!bank[id]||!Number.isInteger(choice)||choice< -1||choice>3)return fail(400,'Question inconnue');
 const token=req.headers.authorization;
 if(!token?.startsWith('Bearer '))return fail(401,'Connexion requise');
 if(!process.env.OPENAI_API_KEY)return fail(503,'Tuteur IA non activé. Utilisez le corrigé détaillé ci-dessus.');
 try{
 const auth=await fetch('https://iwcyzrjydyohbpuajgnw.supabase.co/auth/v1/user',{headers:{authorization:token,apikey:'sb_publishable_IDCxb9Rpz0dvMiAaSHUq0g_FmcmyHax'},signal:AbortSignal.timeout(6000)});
 if(!auth.ok)return fail(401,'Reconnectez-vous');
 const user=await auth.json();
 if(!process.env.TUTOR_USERS?.split(',').map(x=>x.trim()).includes(user.id))return fail(403,'Tuteur réservé aux comptes autorisés.');
 const [subject,topic,question,options,k,explanation]=bank[id];
 const r=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.TUTOR_MODEL||'gpt-4.1-mini',store:false,max_output_tokens:320,instructions:'Explique en français à un élève de terminale la solution fournie et son erreur éventuelle. Donne une méthode en 100 mots maximum, sans conseil médical.',input:JSON.stringify({subject,topic,question,solution:options[k],explanation,answer:options[choice]||'non répondu'})}),signal:AbortSignal.timeout(18000)});
 if(!r.ok)throw Error();
 const text=(await r.json()).output.flatMap(o=>o.content||[]).find(c=>c.type==='output_text')?.text;
 if(!text)throw Error();
 return res.json({text:'Aide IA à vérifier • '+text});
 }catch{return fail(502,'Service temporairement indisponible.')}
};
