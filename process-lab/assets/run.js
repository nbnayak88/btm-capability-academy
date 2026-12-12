/* Loads a shared lab page for one sector. The pages and tools are written once (in Energy words);
   the sector pack (<sector>/pack.js) supplies names, activities, plants and data seeds. */
(async()=>{
const me=document.currentScript,root=new URL('../',me.src),q=new URLSearchParams(location.search);
const lab=me.dataset.lab||q.get('lab'),page=me.dataset.page||q.get('p');
const fail=m=>{document.body.textContent='This lab page could not be loaded: '+m};
if(!/^[a-z-]+$/.test(lab||'')||!/^(apps\/)?[a-z-]+\.html$/.test(page||''))return fail('unknown page');
const text=async u=>{const r=await fetch(u);if(!r.ok)throw Error(r.status+' '+u);return r.text()};
try{
 const P={};new Function('PACK',await text(new URL(lab+'/pack.js',root)))(P);
 const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),map=P.map||{};
 const keys=Object.keys(map).sort((a,b)=>b.length-a.length),re=keys.length?new RegExp(keys.map(esc).join('|'),'g'):null;
 const say=s=>re?s.replace(re,m=>map[m]):s;
 const url=new URL(page,root);let html=await text(url);
 /* neutral reference data is never translated */
 const keep=/(apqc|pi-data|market-data|labs)\.js$/;
 const tags=[...html.matchAll(/<script src="([^"]+)"><\/script>/g)];
 const bodies=await Promise.all(tags.map(t=>text(new URL(t[1],url))));
 const extra=P.logs?await text(new URL(lab+'/logs.js',root)):'';
 const inline=s=>'<script>'+s.replace(/<\/script/gi,'<\\/script')+'</scr'+'ipt>';
 html=say(html);
 tags.forEach((t,i)=>{let js=bodies[i];
   /* each sector other than Energy keeps its own progress and header */
   if(/lab\.js$/.test(t[1])&&lab!=='energy')js=js.split("'plab:'").join("'plab:"+lab+":'").replace("lab={id:'energy',sector:'Energy',company:'OmniVerse'}",()=>"lab="+JSON.stringify({id:lab,sector:P.sector,company:P.company}));
   if(!keep.test(t[1]))js=say(js);
   /* sector patch runs after the shared scripts and before the page's own code */
   if(P.patch&&i===tags.length-1)js+='\n;('+P.patch+')()';
   /* the sector's own event logs are already in sector words */
   if(extra&&i===tags.length-1)js+='\n;'+extra;
   /* replacement function: keeps $ signs in the code intact */
   html=html.replace(say(t[0]),()=>inline(js))});
 html=html.replace(/location\.pathname/g,'location.pathname+location.search');
 /* keep links inside this sector: shared pages are re-opened through the loader */
 const links=`(()=>{const root=${JSON.stringify(root.href)},lab=${JSON.stringify(lab)};
const fix=a=>{const h=a.getAttribute('href');if(!h)return;if(h[0]==='#'){a.onclick=e=>{e.preventDefault();location.hash=h};return}
 const u=new URL(h,document.baseURI);if(!u.href.startsWith(root))return;const p=u.pathname.slice(new URL(root).pathname.length);
 if(!/^(apps\\/[a-z-]+|pi|practice|market|catalog)\\.html$/.test(p))return;
 const n=new URL('run.html',root);n.searchParams.set('lab',lab);n.searchParams.set('p',p);u.searchParams.forEach((v,k)=>n.searchParams.set(k,v));n.hash=u.hash;
 if(a.href!==n.href)a.setAttribute('href',n.href)};
const all=()=>document.querySelectorAll('a[href]').forEach(fix);
new MutationObserver(all).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});all()})();`;
 if(lab==='energy')html=html.replace('<head>',()=>'<head><base href="'+new URL('./',url).href+'">');
 else html=html.replace('<head>',()=>'<head><base href="'+new URL('./',url).href+'">').replace('</body>',()=>inline(links)+'</body>');
 document.open();document.write(html);document.close();
}catch(e){fail(e.message)}
})();
