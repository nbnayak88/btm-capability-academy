/* Exercise engine: X(feature, task, fields, run, solution). run(values) returns [passed, html]. */
window.EXS={};
const X=(n,task,fields,run,sol)=>{EXS[n]={task,fields,run,sol}};
const S=(k,l,o)=>({k,l,t:'s',o:['Choose',...o],d:'Choose'}),N=(k,l,d=0)=>({k,l,t:'n',d}),Tx=(k,l,d='')=>({k,l,t:'x',d}),A=(k,l,d='')=>({k,l,t:'a',d}),M=(k,l,o)=>({k,l,t:'m',o,d:[]});
const tb=(h,rows)=>PI.table(h,rows),P=s=>`<p>${s}</p>`,kp=a=>`<div class="kpis">${a.map(([l,v])=>`<div class="kpi"><b>${PI.E(v)}</b><span>${PI.E(l)}</span></div>`).join('')}</div>`;
const same=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x)),nf=(x,d=1)=>Lab.fmt(x,d),near=(a,b,t)=>Math.abs(a-b)<=t;
/* pick-the-right-set exercises: show what each choice would do */
const sets=(rows,head)=>tb(head,rows);
