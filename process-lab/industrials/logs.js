/* OmniWorks event logs: engineer-to-order project delivery and field service.
   Loaded only in the Industrials lab, by assets/run.js. All data is synthetic and seeded. */
window.SectorLogs=(()=>{
const make=(seed,n,gap,gen)=>{const r=Data.rng(seed),log=[];for(let i=0;i<n;i++){let t=i*gap+r()*gap;const c=gen(r,i);c.steps.forEach(([act,wait,dur])=>{const w=wait*(.5+r()),d=dur*(.6+.8*r());log.push({case:c.id,act,start:t+w,end:t+w+d,...c.attr});t+=w+d})}return log};
const pick=(r,a)=>a[Math.floor(r()*a.length)],r1=x=>Math.round(x*10)/10,at=(c,a)=>c.ev.findIndex(e=>e.act===a),has=(c,a)=>at(c,a)>=0,pct=(a,b)=>b?a/b*100:0,avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const topWait=g=>g.nodes.slice().sort((a,b)=>b.wait-a.wait)[0].act;

const delivery={id:'walk-d',label:'Engineer to order (project delivery)',apqc:'3.5.4, 4.2.4 and 4.3.2',
 st:'Why do project orders ship late?',
 story:'OmniWorks builds equipment to order. Sofia Laurent, Group CFO, wants big customers given the shortest delivery date. Ravi Deshpande, VP Manufacturing in Pune, says nobody can promise it until the long-lead castings are confirmed. One case is one customer order.',
 groups:['plant','product','account'],
 kpis:[['late','Late orders %',0],['daysLate','Days late',1]],
 flow:['Receive customer order','Release engineering design','Order long-lead castings','Confirm supplier date','Promise delivery date','Receive castings','Inspect castings','Machine parts','Assemble unit','Test unit','Check export control','Ship equipment'],
 next:'A date promised before the supplier confirms is a guess. Write the control you want, such as no promise without a confirmed casting date, in <a href="company-memory.html">Company Memory</a>.',
 build:()=>make(4409,320,9,(r,i)=>{
  const plant=r()<.55?'Pune':'Stuttgart',product=pick(r,['Gearbox','Automation cell','Traction unit']),account=r()<.35?'Big account':'Standard account';
  const early=r()<(account==='Big account'?.6:.12),redo=r()<.1,late=r()<(early?.62:.09)+(redo?.15:0),skip=r()<.04;
  const daysLate=late?r1(early?8+r()*34:2+r()*12):0,attr={plant,product,account,late:late?100:0,daysLate};
  const s=[['Receive customer order',0,2],['Release engineering design',60,30],['Order long-lead castings',20,2],['Confirm supplier date',96,1],['Promise delivery date',12,1],['Receive castings',late?600:420,4],['Inspect castings',20,4],['Machine parts',48,40],['Assemble unit',36,50],['Test unit',24,12],['Check export control',30,2],['Ship equipment',18,6]];
  if(redo)s.splice(8,0,['Release engineering design',40,16],['Machine parts',30,24]);   /* engineering change */
  if(early){const p=s.splice(4,1)[0];s.splice(1,0,[p[0],6,1])}                           /* date promised at order entry */
  if(skip)s.splice(s.findIndex(x=>x[0]==='Check export control'),1);
  return{id:'PO-'+(30001+i),steps:s,attr}}),
 missions:(cs,g)=>{const early=cs.filter(c=>at(c,'Promise delivery date')<at(c,'Confirm supplier date')),rest=cs.filter(c=>!early.includes(c)),rate=s=>pct(s.filter(c=>c.ev[0].late).length,s.length),skip=cs.filter(c=>!has(c,'Check export control')).length;
  return[
  {q:'Before which step is the longest average wait?',options:g.nodes.map(n=>n.act),a:topWait(g),why:'The castings set the real lead time. Everything after them is short by comparison.'},
  {q:'How many orders had a delivery date promised before the supplier confirmed?',a:early.length,hint:'Look for "Receive customer order → Promise delivery date".',why:'These dates were set without knowing when the castings would arrive.'},
  {q:'What percentage of those orders shipped late? (whole number)',a:Math.round(rate(early)),tol:1,hint:'Compare the late orders column, or work it out from the CSV (late = 100).',why:'Against about '+Math.round(rate(rest))+'% when the supplier had confirmed first.'},
  {q:'How many orders shipped without an export control check?',a:skip,hint:'Look at the conformance table: "Test unit → Ship equipment".',why:'A legal control, not a delay. Escalate it separately.'},
  {q:'What do you tell the CFO?',options:['Promise a date only after the casting date is confirmed','Add a shift in Pune to machine faster','Promise every big account the standard lead time'],a:'Promise a date only after the casting date is confirmed',why:'Machining faster does not bring castings sooner, and a standard lead time is still a guess.'}]}};

const service={id:'walk-f',label:'Field service (fault to fix)',apqc:'6.3',
 st:'Why do engineers visit twice?',
 story:'Elena Brooks, VP Asset Reliability at a transport customer, says faults take too long to fix. Daniel Okafor, Field Service Operations Manager, suspects engineers leave before the right parts are confirmed. Some blame partner engineers. One case is one service call.',
 groups:['engineer','depot','diagnosis'],
 kpis:[['repeat','Second visit %',0],['downtime','Downtime h',0]],
 flow:['Log fault','Diagnose remotely','Plan visit','Reserve spare parts','Dispatch engineer','Repair on site','Test and sign off safety','Close service order'],
 next:'First-time fix is the share of calls closed with one visit. Test what a parts check before dispatch is worth, then record the rule in <a href="company-memory.html">Company Memory</a>.',
 build:()=>make(5527,380,3,(r,i)=>{
  const engineer=r()<.65?'Own engineer':'Partner engineer',depot=pick(r,['Pune','Stuttgart','Ohio']),skipDiag=r()<(depot==='Ohio'?.4:.18),diagnosis=skipDiag?'No remote diagnosis':'Remote diagnosis done';
  const noParts=r()<(skipDiag?.45:.12),repeat=r()<(noParts?.8:.05)+(engineer==='Partner engineer'?.03:0);
  const s=[['Log fault',0,.3],['Diagnose remotely',2,1],['Plan visit',4,.5],['Reserve spare parts',3,.5],['Dispatch engineer',8,3],['Repair on site',1,4],['Test and sign off safety',1,1],['Close service order',5,.3]];
  if(noParts)s.splice(3,1),s.splice(4,0,['Reserve spare parts',2,.5]);   /* engineer leaves before parts are reserved */
  if(repeat){const k=s.findIndex(x=>x[0]==='Test and sign off safety');s.splice(k,0,['Order missing part',3,.5],['Dispatch engineer',52,3],['Repair on site',1,3])}
  if(skipDiag)s.splice(1,1);
  return{id:'SR-'+(70001+i),steps:s,attr:{engineer,depot,diagnosis,repeat:repeat?100:0,downtime:0}}}),
 missions:(cs,g)=>{const blind=cs.filter(c=>at(c,'Dispatch engineer')<at(c,'Reserve spare parts')),rest=cs.filter(c=>!blind.includes(c)),rate=s=>pct(s.filter(c=>c.ev[0].repeat).length,s.length);
  return[
  {q:'What is the first-time fix rate, as a percentage? (whole number)',a:Math.round(100-rate(cs)),tol:1,hint:'Count the calls without "Order missing part".',why:'About one call in five needs a second trip.'},
  {q:'How many calls sent an engineer before the spare parts were reserved?',a:blind.length,hint:'Look for "Plan visit → Dispatch engineer" in the conformance table.',why:'The engineer travelled without knowing the parts were there.'},
  {q:'What percentage of those calls needed a second visit? (whole number)',a:Math.round(rate(blind)),tol:1,hint:'Filter the variants, or use the CSV (repeat = 100).',why:'Against about '+Math.round(rate(rest))+'% when parts were reserved first.'},
  {q:'What do you fix first?',options:['No dispatch until parts are reserved, after a remote diagnosis','Stop using partner engineers','Add more engineers in every depot'],a:'No dispatch until parts are reserved, after a remote diagnosis',why:'Partner and own engineers differ little. Missing parts explain the second visit.'}]}};
/* downtime = hours from fault logged to order closed */
const raw=service.build;service.build=()=>{const log=raw(),first={},last={};log.forEach(e=>{if(!(e.case in first))first[e.case]=e.start;last[e.case]=e.end});log.forEach(e=>e.downtime=Math.round(last[e.case]-first[e.case]));return log};

/* short sector primer for the lab home */
window.SectorPrimer={title:'How the business works',files:[['Project delivery event log (CSV)','industrials/data/omniworks-project-delivery-event-log.csv'],['Field service event log (CSV)','industrials/data/omniworks-field-service-event-log.csv']],rows:[
 ['Engineer to order','An order is taken, engineers release the design, long-lead castings are bought, then parts are machined, assembled, tested, cleared for export and shipped.','On-time delivery, supplier confirmation, engineering changes, export control'],
 ['Field service','A fault is logged and diagnosed remotely, a visit is planned, spare parts are reserved and an engineer repairs, tests and signs off on site.','First-time fix, customer downtime, spare-part availability, safety sign-off']]};
return{delivery,service};
})();
