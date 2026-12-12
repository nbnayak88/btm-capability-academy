/* Shared helpers for the Process Intelligence practice tools. Synthetic data; times in hours. */
window.PI=(()=>{
const E=s=>Lab.esc(s),F=(n,d)=>Lab.fmt(n,d),mean=Mine.mean;
const median=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length?(s.length%2?s[m]:(s[m-1]+s[m])/2):0};
const q=(a,p)=>{const s=[...a].sort((x,y)=>x-y);if(!s.length)return 0;const i=(s.length-1)*p,l=Math.floor(i);return s[l]+(s[Math.min(l+1,s.length-1)]-s[l])*(i-l)};
function load(name){
  const log=name==='maintenance'?Data.maintenance():Data.billing(),r=Data.rng(99);
  return Mine.cases(log).map(c=>{const a=c.ev[0],attr=name==='maintenance'?{crew:a.crew,site:a.site}:{segment:a.segment,site:a.site};
    const value=Math.round(name==='maintenance'?800+r()*9000:attr.segment==='Retail station'?2000+r()*18000:20000+r()*180000);
    return{id:c.id,ev:c.ev,key:c.key,attr,value,days:c.cycle/24,week:'W'+String(Math.floor((a.start-Data.T0*0)/168)+1).padStart(2,'0')}})}
const has=(c,a)=>c.ev.some(e=>e.act===a);
const count=(c,a)=>c.ev.filter(e=>e.act===a).length;
const follows=(c,a,b)=>c.ev.some((e,i)=>e.act===a&&c.ev[i+1]&&c.ev[i+1].act===b);
const eventually=(c,a,b)=>{const i=c.ev.findIndex(e=>e.act===a);return i>=0&&c.ev.slice(i+1).some(e=>e.act===b)};
const rework=c=>new Set(c.ev.map(e=>e.act)).size<c.ev.length;
const activities=cs=>[...new Set(cs.flatMap(c=>c.ev.map(e=>e.act)))];
const measures={
 'Case count':cs=>cs.length,
 'Average cycle time (days)':cs=>mean(cs.map(c=>c.days)),
 'Median cycle time (days)':cs=>median(cs.map(c=>c.days)),
 'Total value (USD)':cs=>cs.reduce((s,c)=>s+c.value,0),
 'Rework rate (%)':cs=>cs.length?cs.filter(rework).length/cs.length*100:0};
const group=(cs,f)=>{const m=new Map();cs.forEach(c=>{[].concat(f(c)).forEach(k=>{if(!m.has(k))m.set(k,[]);m.get(k).push(c)})});return m};
const csv=rows=>rows.map(r=>r.map(v=>{const s=String(v);return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}).join(',')).join('\n');
const table=(head,rows,cls)=>`<div class="scroll"><table><tr>${head.map(h=>`<th>${E(h)}</th>`).join('')}</tr>${rows.map((r,i)=>`<tr>${r.map((v,j)=>`<td class="${cls?cls(i,j)||'':''}">${E(v)}</td>`).join('')}</tr>`).join('')}</table></div>`;
/* horizontal bars: [[label,value]] */
const bars=(rows,d=1,bad)=>{const max=Math.max(...rows.map(r=>r[1]),1e-9);return rows.map(([l,v])=>`<div class="hbar"><span>${E(l)}</span><i><b class="${bad&&bad(v)?'over':''}" style="width:${Math.max(0,v/max*100)}%"></b></i><em>${F(v,d)}</em></div>`).join('')};
/* directly-follows map: activities top to bottom in average position order */
function dfg(cs,pct){const g=Mine.dfg(cs),H=64,W=640,x=250,y=new Map([['▶',20]]);g.nodes.forEach((n,i)=>y.set(n.act,20+(i+1)*H));y.set('■',20+(g.nodes.length+1)*H);
  const max=Math.max(...g.edges.map(e=>e.n),1),keep=g.edges.filter(e=>e.n>=max*(100-pct)/100);
  let s='';keep.forEach(e=>{const a=y.get(e.from),b=y.get(e.to),w=1+e.n/max*5,adj=b-a===H;
    if(adj)s+=`<path d="M${x} ${a+17} L${x} ${b-19}" stroke="#78B62E" stroke-width="${w}" fill="none" marker-end="url(#ar)"/><text x="${x+8}" y="${(a+b)/2+4}" font-size="11">${e.n}</text>`;
    else{const side=b>a?1:-1,x0=x+side*105,bend=x+side*(150+Math.abs(b-a)/H*24);s+=`<path d="M${x0} ${a} C ${bend} ${a}, ${bend} ${b}, ${x0+side*8} ${b}" stroke="${b<a?'#b3261e':'#9aa88a'}" stroke-width="${w}" fill="none" marker-end="url(#ar)"/><text x="${x+side*(128+Math.abs(b-a)/H*17)}" y="${(a+b)/2+4}" font-size="11" text-anchor="middle">${e.n}</text>`}});
  s+=[...y].map(([a,py])=>a==='▶'||a==='■'?`<circle cx="${x}" cy="${py}" r="14" fill="#0B0B0B"/><text x="${x}" y="${py+4}" text-anchor="middle" fill="#fff" font-size="11">${a}</text>`:`<rect x="${x-105}" y="${py-17}" width="210" height="34" rx="9" fill="#f3fae6" stroke="#2E5A12"/><text x="${x}" y="${py+4}" text-anchor="middle" font-size="11.5">${E(a)} (${g.nodes.find(n=>n.act===a).n})</text>`).join('');
  return `<svg viewBox="0 0 ${W} ${40+(g.nodes.length+1)*H}" style="min-width:560px;width:100%;max-width:720px" role="img" aria-label="Process map"><defs><marker id="ar" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8z" fill="#2E5A12"/></marker></defs>${s}</svg>`}
const opts=(a,sel)=>a.map(x=>`<option ${x===sel?'selected':''}>${E(x)}</option>`).join('');
return{E,F,mean,median,q,load,has,count,follows,eventually,rework,activities,measures,group,csv,table,bars,dfg,opts};
})();
