/* Synthetic OmniVerse Energy data. Seeded, so everyone sees the same numbers. Times are hours. */
window.Data=(()=>{
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const T0=Date.UTC(2026,0,5);
function build(seed,n,gen){const r=rng(seed),log=[];for(let i=0;i<n;i++){let t=i*3+r()*3;const c=gen(r,i);c.steps.forEach(([act,wait,dur])=>{const w=wait*(.5+r()),d=dur*(.6+.8*r());log.push({case:c.id,act,start:t+w,end:t+w+d,...c.attr});t+=w+d})}return log}
const maintenance=()=>build(11,400,(r,i)=>{
  const crew=r()<.45?'Contractor':'Internal',site=['Mumbai refinery','Houston terminal','Rotterdam hub'][Math.floor(r()*3)];
  const slow=site==='Mumbai refinery'?1.35:1;
  const s=[['Create work request',0,.5],['Plan work order',5,2],['Sign off safety',30*slow,1],['Assign crew',3,.5],['Execute work',crew==='Contractor'?12:6,9],['Inspect work',4,1.5],['Close order',2,.3]];
  const x=r();
  if(x<.05){const sg=s.splice(2,1)[0];s.splice(4,0,[sg[0],2,1])}                 /* work starts before sign-off */
  else if(x<.17){s.splice(6,0,['Execute work',5,4],['Inspect work',3,1])}       /* rework */
  else if(x<.25){s.splice(3,0,['Plan work order',8,1],['Sign off safety',26*slow,1])} /* replanning */
  return {id:'WO-'+(10001+i),steps:s,attr:{crew,site}}});
const billing=()=>build(23,400,(r,i)=>{
  const segment=r()<.6?'Retail station':'Industrial customer',site=['India','USA','Netherlands'][Math.floor(r()*3)];
  const s=[['Receive order',0,.2],['Check credit',2,.3],['Approve price',6,.5],['Schedule delivery',4,.5],['Deliver fuel',18,3],['Create invoice',9,.3],['Receive payment',segment==='Retail station'?72:240,.1]];
  const x=r();
  if(x<.2){s.splice(3,0,['Change price',5,.5],['Approve price',14,.5])}          /* price changed after approval */
  else if(x<.25){s.splice(1,1)}                                                   /* credit check skipped */
  return {id:'SO-'+(50001+i),steps:s,attr:{segment,site}}});
const flows={
 maintenance:['Create work request','Plan work order','Sign off safety','Assign crew','Execute work','Inspect work','Close order'],
 billing:['Receive order','Check credit','Approve price','Schedule delivery','Deliver fuel','Create invoice','Receive payment']};
const line=(steps,prefix='n')=>{const nodes=[{id:prefix+'s',type:'start',label:'Start'},...steps.map((l,i)=>({id:prefix+i,type:'task',label:l})),{id:prefix+'e',type:'end',label:'End'}];return{nodes,edges:nodes.slice(1).map((m,i)=>({from:nodes[i].id,to:m.id}))}};
/* process repository used by landscape, variant and network tools */
const P=(id,name,apqc,owner,age,conf,steps)=>({id,name,apqc,owner,age,conf,steps:steps.split(';')});
const repo=[
 P('P01','Maintain refinery equipment','10.3','Carlos Mendes',120,71,'Create work request;Plan work order;Sign off safety;Assign crew;Execute work;Inspect work;Close order'),
 P('P02','Maintain terminal pumps','10.3','',540,64,'Create work request;Plan work order;Sign off safety;Assign crew;Execute work;Close order'),
 P('P03','Maintain wind turbines','10.3','Carlos Mendes',90,83,'Create work request;Plan work order;Sign off safety;Assign crew;Execute work;Inspect work;Close order;Report energy loss'),
 P('P04','Bill retail fuel customers','9.2','Michael Reed',60,78,'Receive order;Check credit;Approve price;Deliver fuel;Create invoice;Receive payment'),
 P('P05','Bill industrial customers','9.2','Michael Reed',400,69,'Receive order;Check credit;Approve price;Schedule delivery;Deliver fuel;Create invoice;Receive payment'),
 P('P06','Bill EV charging sessions','9.2','',30,88,'Record charging session;Rate session;Create invoice;Receive payment'),
 P('P07','Manage fuel sales orders','3.5','Grace Okafor',200,74,'Receive order;Check credit;Approve price;Schedule delivery'),
 P('P08','Purchase spare parts','4.2','Wei Zhang',150,81,'Request part;Approve purchase;Send purchase order;Receive goods;Pay supplier'),
 P('P09','Purchase contractor services','4.2','Wei Zhang',610,58,'Request service;Approve purchase;Send purchase order;Confirm service;Pay supplier'),
 P('P10','Plan refinery production','4.1','Meera Iyer',80,86,'Forecast demand;Plan crude supply;Schedule units;Release plan'),
 P('P11','Deliver fuel to stations','4.3','Grace Okafor',210,76,'Schedule delivery;Load tanker;Deliver fuel;Confirm receipt'),
 P('P12','Onboard field employees','7.2','Nina Kohli',300,79,'Create hire record;Issue access;Train on safety;Assign site'),
 P('P13','Manage safety permits','11.3','',720,55,'Request permit;Assess risk;Sign off safety;Close permit'),
 P('P14','Close monthly accounts','9.3','Michael Reed',45,92,'Collect balances;Reconcile accounts;Post adjustments;Publish results'),
 P('P15','Manage system access','8.3','Omar Haddad',100,84,'Request access;Approve access;Grant access;Review access'),
 P('P16','Handle billing complaints','6.2','Grace Okafor',500,61,'Receive complaint;Check invoice;Correct invoice;Reply to customer')];
/* handovers: from feeds to */
const links=[['P10','P11'],['P07','P11'],['P07','P05'],['P11','P04'],['P11','P05'],['P04','P14'],['P05','P14'],['P06','P14'],['P04','P16'],['P05','P16'],['P01','P08'],['P01','P09'],['P02','P08'],['P03','P09'],['P13','P01'],['P13','P02'],['P13','P03'],['P08','P14'],['P09','P14'],['P12','P15'],['P15','P01'],['P01','P10'],['P16','P07'],['P16','P14']];
return {rng,maintenance,billing,flows,line,repo,links,T0};
})();
