/* Discovery, variants, conformance, waiting time and queue simulation */
window.Mine=(()=>{
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
function cases(log){const m=new Map();log.forEach(e=>{if(!m.has(e.case))m.set(e.case,[]);m.get(e.case).push(e)});m.forEach(v=>v.sort((a,b)=>a.start-b.start));return[...m.entries()].map(([id,ev])=>({id,ev,key:ev.map(e=>e.act).join(' → '),cycle:ev[ev.length-1].end-ev[0].start}))}
function variants(cs){const m=new Map();cs.forEach(c=>{const v=m.get(c.key)||{key:c.key,n:0,cyc:[]};v.n++;v.cyc.push(c.cycle);m.set(c.key,v)});return[...m.values()].map(v=>({key:v.key,n:v.n,share:v.n/cs.length*100,cycle:mean(v.cyc)})).sort((a,b)=>b.n-a.n)}
function dfg(cs){const nodes=new Map(),edges=new Map();cs.forEach(c=>c.ev.forEach((e,i)=>{const n=nodes.get(e.act)||{act:e.act,n:0,wait:[],pos:[]};n.n++;n.pos.push(i);if(i)n.wait.push(Math.max(0,e.start-c.ev[i-1].end));nodes.set(e.act,n);const from=i?c.ev[i-1].act:'▶';const k=from+'|'+e.act;edges.set(k,(edges.get(k)||0)+1);if(i===c.ev.length-1){const z=e.act+'|■';edges.set(z,(edges.get(z)||0)+1)}}));
 return{nodes:[...nodes.values()].map(n=>({act:n.act,n:n.n,wait:mean(n.wait),pos:mean(n.pos)})).sort((a,b)=>a.pos-b.pos),edges:[...edges].map(([k,n])=>{const[from,to]=k.split('|');return{from,to,n}})}}
/* conformance against one reference path: every handover, the start and the end must be in the model */
function conformance(cs,ref){const ok=new Set(['▶|'+ref[0],ref[ref.length-1]+'|■',...ref.slice(1).map((a,i)=>ref[i]+'|'+a)]),dev=new Map();let good=0;
 cs.forEach(c=>{const s=['▶',...c.ev.map(e=>e.act),'■'],bad=new Set();for(let i=1;i<s.length;i++)if(!ok.has(s[i-1]+'|'+s[i]))bad.add(s[i-1]+' → '+s[i]);if(!bad.size)good++;bad.forEach(b=>dev.set(b,(dev.get(b)||0)+1))});
 return{rate:cs.length?good/cs.length*100:0,good,dev:[...dev].sort((a,b)=>b[1]-a[1])}}
/* queue simulation of work orders: sign-off officers then crews, first come first served */
function simulate(p){const r=Data.rng(p.seed||7),N=p.n||600,exp=m=>-Math.log(1-r())*m;
 const jobs=[];let t=0;for(let i=0;i<N;i++){t+=exp(p.gap);jobs.push({arrive:t,sd:p.signHours*(.6+.8*r()),ed:p.execHours*(.6+.8*r())})}
 const serve=(list,k,ready,dur)=>{const free=Array(k).fill(0);let busy=0;const waits=[];[...list].sort((a,b)=>a[ready]-b[ready]).forEach(j=>{let s=0;for(let i=1;i<k;i++)if(free[i]<free[s])s=i;const st=Math.max(j[ready],free[s]);waits.push(st-j[ready]);free[s]=st+j[dur];busy+=j[dur];j['end_'+dur]=free[s]});return{wait:mean(waits),end:Math.max(...free),busy}};
 const a=serve(jobs,p.officers,'arrive','sd');const b=serve(jobs,p.crews,'end_sd','ed');
 return{cycle:mean(jobs.map(j=>j.end_ed-j.arrive)),signWait:a.wait,crewWait:b.wait,signUtil:a.busy/(p.officers*a.end)*100,crewUtil:b.busy/(p.crews*b.end)*100}}
return{cases,variants,dfg,conformance,simulate,mean};
})();
