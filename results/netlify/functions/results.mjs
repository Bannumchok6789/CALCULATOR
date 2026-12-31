export default async function(){
 try{
 const url=process.env.DATA_CENTER_URL,secret=process.env.DATA_CENTER_KEY
 if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)||!/^[a-f0-9]{64}$/i.test(secret))throw Error()
 const res=await fetch(url,{method:'POST',body:JSON.stringify({kind:'bnPublic',secret}),headers:{'Content-Type':'application/json'},redirect:'manual',signal:AbortSignal.timeout(8000)})
 let out=res
 if([302,303].includes(res.status)){
 const next=new URL(res.headers.get('location'))
 if(next.origin!=='https://script.googleusercontent.com')throw Error()
 out=await fetch(next,{redirect:'error',signal:AbortSignal.timeout(7000)})
 }
 const {ok,date,at,rows,closed,unknown,opening}=await out.json()
 if(!out.ok||!ok||!Number.isFinite(at)||Math.abs(Date.now()-at)>600000||Object.keys(rows).length!==58)throw Error()
 return Response.json({date,at,rows,closed,unknown,opening},{headers:{'Cache-Control':'public,max-age=0,must-revalidate','Netlify-CDN-Cache-Control':'public,s-maxage=15'}})
 }catch{return Response.json({error:'Unavailable'},{status:503})}
}
