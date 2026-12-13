const FEEDS = [
  ["Futbol","football","https://news.google.com/rss/search?q=futbol&hl=tr&gl=TR&ceid=TR:tr"],
  ["Transfer","football","https://news.google.com/rss/search?q=futbol+transfer&hl=tr&gl=TR&ceid=TR:tr"],
  ["Basketbol","basketball","https://news.google.com/rss/search?q=basketbol&hl=tr&gl=TR&ceid=TR:tr"],
  ["Tenis","tennis","https://news.google.com/rss/search?q=tenis&hl=tr&gl=TR&ceid=TR:tr"],
  ["Formula 1","motorsport","https://news.google.com/rss/search?q=Formula+1&hl=tr&gl=TR&ceid=TR:tr"],
  ["Boks ve MMA","combat","https://news.google.com/rss/search?q=boks+OR+UFC+OR+MMA&hl=tr&gl=TR&ceid=TR:tr"],
  ["Voleybol ve diğer","other","https://news.google.com/rss/search?q=voleybol+OR+olimpiyat+OR+spor&hl=tr&gl=TR&ceid=TR:tr"]
];
function xmlText(node, tag){return node.getElementsByTagName(tag)[0]?.textContent?.trim()||""}
export async function onRequestGet(){
  const all=[];
  await Promise.all(FEEDS.map(async ([label,category,url])=>{
    try{
      const res=await fetch(url,{headers:{"User-Agent":"SporDunyasiNews/1.0"}});
      if(!res.ok)return;
      const xml=await res.text();
      const matches=[...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0,12);
      for(const m of matches){
        const block=m[1],get=t=>{const x=block.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`));return x?x[1].replace(/<!\[CDATA\[|\]\]>/g,"").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").trim():""};
        const title=get("title"),link=get("link"),desc=get("description").replace(/<[^>]*>/g," ").slice(0,220);
        if(title&&link)all.push({title,description:desc,source:label,category,url:link});
      }
    }catch(e){}
  }));
  const seen=new Set(),items=all.filter(x=>{const k=x.title.toLowerCase();if(seen.has(k))return false;seen.add(k);return true}).slice(0,50);
  return Response.json({items,updatedAt:new Date().toISOString()},{headers:{"Cache-Control":"public, max-age=300"}});
}
