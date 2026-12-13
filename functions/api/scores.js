export async function onRequestGet({env}){
  if(!env.API_FOOTBALL_KEY)return Response.json({error:"API_FOOTBALL_KEY secret is not configured."},{status:503});
  try{
    const r=await fetch("https://v3.football.api-sports.io/fixtures?live=all",{headers:{"x-apisports-key":env.API_FOOTBALL_KEY}});
    const data=await r.json();
    if(!r.ok)return Response.json({error:"Football data provider error."},{status:r.status});
    return Response.json(data,{headers:{"Cache-Control":"public, max-age=45"}});
  }catch(e){return Response.json({error:"Could not reach the score provider."},{status:502});}
}
