/* Sector x APQC scenarios. One generator for all 11 sector labs; also runs in Node. Times are hours. */
(function(W){
/* id: [customer, product, asset, worker, mandatory check, three sites] */
const S={
'energy':['fuel buyer','fuel','refinery unit','field technician','safety sign-off',['Mumbai','Houston','Rotterdam']],
'materials':['industrial buyer','steel coil','rolling mill','mill operator','quality release',['Jamshedpur','Duisburg','Gary']],
'industrials':['fleet customer','gearbox','CNC line','assembly engineer','conformity inspection',['Pune','Stuttgart','Ohio']],
'consumer-discretionary':['shopper','e-scooter','showroom','store advisor','warranty validation',['Bengaluru','Milan','Austin']],
'consumer-staples':['retail chain','packaged food','bottling line','line lead','food safety release',['Nagpur','Lyon','Sao Paulo']],
'health-care':['patient','treatment plan','scanner','nurse','clinical sign-off',['Delhi','Leeds','Boston']],
'financials':['account holder','loan','payment switch','relationship manager','credit and AML check',['Mumbai','London','Singapore']],
'information-technology':['subscriber company','software subscription','server cluster','support engineer','security review',['Hyderabad','Dublin','Seattle']],
'communication-services':['mobile subscriber','broadband plan','cell tower','network technician','identity verification',['Kolkata','Madrid','Toronto']],
'utilities':['household','electricity supply','substation','line crew','grid safety permit',['Jaipur','Porto','Phoenix']],
'real-estate':['tenant','office lease','building plant','facility manager','legal title check',['Gurugram','Dubai','Chicago']]};
/* [name, APQC process group, case prefix, "step:typical wait hours" list] */
const C=[
['Strategy initiative approval','1.3','IN',['Propose {prod} initiative:0','Assess value:30','Check risk and {check}:24','Approve funding:48','Assign owner:8','Baseline measures:20']],
['New offer development','2.3','NP',['Capture idea for {prod}:0','Screen idea:20','Design {prod}:60','Test with {cust}:40','Pass {check}:30','Launch offer:16']],
['Lead to order','3.5','SO',['Capture {cust} enquiry:0','Qualify need:8','Prepare quote for {prod}:16','Approve discount:24','Confirm order:12','Hand over to delivery:6']],
['Procure to receive','4.2','PO',['Raise request for {asset} parts:0','Approve request:18','Select supplier:36','Send purchase order:6','Receive goods:72','Match invoice:20']],
['Order to delivery','5.4','DL',['Receive {prod} request:0','Plan delivery:10','Assign {staff}:12','Pass {check}:18','Deliver to {cust}:24','Confirm completion:8']],
['Contact to resolution','6.2','CS',['Log {cust} contact:0','Classify issue:3','Assign {staff}:6','Investigate:20','Resolve:10','Confirm with {cust}:14']],
['Recruit to onboard','7.2','HR',['Open {staff} vacancy:0','Approve headcount:40','Shortlist candidates:80','Interview:60','Make offer:24','Onboard {staff}:120']],
['Incident to restore','8.7','IT',['Log system incident:0','Triage:1','Assign support:2','Diagnose:6','Approve change:8','Restore service:3','Close incident:12']],
['Invoice to pay','9.6','AP',['Receive supplier invoice:0','Capture data:6','Match to order:14','Approve invoice:40','Schedule payment:20','Pay supplier:48']],
['Asset maintenance','10.3','WO',['Report {asset} fault:0','Plan work order:12','Pass {check}:24','Assign {staff}:8','Execute work:16','Inspect work:6','Close order:4']],
['Compliance issue to closure','11.2','CM',['Raise finding:0','Assess impact:24','Assign action owner:16','Fix control:96','Verify evidence:40','Close finding:12']],
['Regulator request to response','12.2','RQ',['Receive regulator request:0','Assign lead:8','Collect evidence:72','Legal review:36','Approve response:30','Submit response:6']],
['Change request to adoption','13.4','CR',['Submit change request:0','Assess impact on {cust}:30','Approve change:48','Design change:60','Train {staff}:80','Confirm adoption:100']]];
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function build(sector,i,n=300){
  const s=S[sector],c=C[i];if(!s||!c)throw Error('Unknown sector or category');
  const fill=x=>x.replace(/\{(\w+)\}/g,(_,k)=>({cust:s[0],prod:s[1],asset:s[2],staff:s[3],check:s[4]})[k]);
  const base=c[3].map(x=>{const k=x.lastIndexOf(':');return[fill(x.slice(0,k)),+x.slice(k+1)]});
  const r=rng(hash(sector+'/'+i)),last=base.length-1,pick=(a,b)=>a+Math.floor(r()*(b-a+1));
  const hot=pick(1,last),slow=pick(0,2),redo=pick(1,last-1),skip=1+((redo+pick(1,last-2))%(last-1));
  const pRedo=.08+r()*.14,pSkip=.03+r()*.06,worst=Math.max(...base.map(b=>b[1]));
  const log=[];
  for(let k=0;k<n;k++){
    const site=Math.floor(r()*3),steps=base.map((b,j)=>[b[0],j===hot?worst*2.2*(site===slow?1.5:1):b[1]]);
    const x=r();if(x<pRedo)steps.splice(redo+1,0,[base[redo][0],base[redo][1]*.8]);else if(x<pRedo+pSkip)steps.splice(skip,1);
    let t=k*2+r()*2;
    steps.forEach(([act,w])=>{const start=t+w*(.5+r()),end=start+.2+r()*2;log.push({case:c[2]+'-'+(1000+k),act,start,end,site:s[5][site]});t=end})}
  return{sector,i,name:c[0],apqc:c[1],steps:base.map(b=>b[0]),sites:s[5],terms:{cust:s[0],prod:s[1],asset:s[2],staff:s[3],check:s[4]},log}}
/* the figures the mission checks */
function answers(sc){
  const m=new Map();sc.log.forEach(e=>{(m.get(e.case)||m.set(e.case,[]).get(e.case)).push(e)});
  const cs=[...m.values()],mean=a=>a.reduce((x,y)=>x+y,0)/a.length,wait={},site={};
  let follow=0,redo=0;
  cs.forEach(ev=>{ev.forEach((e,j)=>{if(j)(wait[e.act]=wait[e.act]||[]).push(e.start-ev[j-1].end)});
    if(ev.map(e=>e.act).join('|')===sc.steps.join('|'))follow++;
    if(new Set(ev.map(e=>e.act)).size<ev.length)redo++;
    (site[ev[0].site]=site[ev[0].site]||[]).push((ev[ev.length-1].end-ev[0].start)/24)});
  const waits=Object.entries(wait).map(([a,v])=>[a,mean(v),v.length]).sort((a,b)=>b[1]-a[1]);
  const sites=Object.entries(site).map(([a,v])=>[a,mean(v),v.length]).sort((a,b)=>b[1]-a[1]);
  const cycle=mean(cs.map(ev=>(ev[ev.length-1].end-ev[0].start)/24));
  return{cases:cs.length,waits,sites,cycle,bottleneck:waits[0][0],conformance:follow/cs.length*100,rework:redo/cs.length*100,slowest:sites[0][0],
    halved:cycle-waits[0][1]*waits[0][2]/2/cs.length/24}}
const csv=sc=>'case,activity,start,end,site\n'+sc.log.map(e=>{const t=h=>new Date(Date.UTC(2026,0,5)+Math.round(h*3600000)).toISOString();return[e.case,'"'+e.act+'"',t(e.start),t(e.end),e.site].join(',')}).join('\n');
W.Scen={sectors:Object.keys(S),categories:C.map(c=>({name:c[0],apqc:c[1]})),build,answers,csv};
if(typeof module!=='undefined')module.exports=W.Scen;
})(typeof window!=='undefined'?window:globalThis);
