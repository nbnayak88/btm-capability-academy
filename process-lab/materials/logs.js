/* OmniForge production event logs: quarry to kiln (cement, Pune) and steel heats (Gary).
   Loaded only in the Materials lab, by assets/run.js. All data is synthetic and seeded; limits are
   illustrative training values, not legal or plant limits. */
window.SectorLogs=(()=>{
const make=(seed,n,gap,gen)=>{const r=Data.rng(seed),log=[];for(let i=0;i<n;i++){let t=i*gap+r()*gap;const c=gen(r,i);c.steps.forEach(([act,wait,dur])=>{const w=wait*(.5+r()),d=dur*(.6+.8*r());log.push({case:c.id,act,start:t+w,end:t+w+d,...c.attr});t+=w+d})}return log};
const pick=(r,a)=>a[Math.floor(r()*a.length)],r2=x=>Math.round(x*100)/100,has=(c,a)=>c.ev.some(e=>e.act===a),at=(c,a)=>c.ev.findIndex(e=>e.act===a),pct=(a,b)=>b?a/b*100:0,avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const topWait=g=>g.nodes.slice().sort((a,b)=>b.wait-a.wait)[0].act;

const production={id:'walk-p',label:'Quarry to kiln (cement)',apqc:'4.3.2 and 4.3.3',
 st:'Why is some clinker off spec?',
 story:'Pune cement plant. Thomas van Dijk, Group CFO, says the quarry is sending poor limestone. Priya Nair says the pile test results reach the raw mill too late to correct the mix. One case is one limestone batch, followed from blast to released clinker. A kiln runs continuously, so linking a batch to its clinker is a simplification made for this exercise.',
 groups:['face','lab','shift'],
 kpis:[['freeLime','Free lime %',2],['heat','Heat kcal/kg',0],['nox','NOx mg/Nm³',0]],
 flow:['Blast bench','Haul to crusher','Crush limestone','Stack pre-blend pile','Test pile sample','Reclaim and proportion','Grind raw meal','Homogenise raw meal','Feed kiln','Cool clinker','Test clinker','Release clinker'],
 next:'Test clinker free lime above 1.5% counts as off spec here (training limit). Write the control you want, such as no reclaim before the pile result, in <a href="company-memory.html">Company Memory</a>.',
 build:()=>make(7301,360,4,(r,i)=>{
  const face=r()<.5?'North bench':'South bench',lab=r()<.6?'Manual lab':'Online analyser',shift=pick(r,['A','B','C']),manual=lab==='Manual lab';
  const early=r()<(manual?.28:.03),off=r()<(early?.55:.04)+(face==='South bench'?.04:0);
  const freeLime=r2(off?1.55+r()*.9:.7+r()*.6+(face==='South bench'?.08:0));
  const attr={face,lab,shift,freeLime,heat:Math.round(755+(freeLime-1)*30+(early?22:0)+r()*30),nox:Math.round(650+(early?105:0)+(off?40:0)+r()*110),clinker:Math.round(820+r()*180)};
  const s=[['Blast bench',0,1],['Haul to crusher',2,1.5],['Crush limestone',3,2],['Stack pre-blend pile',1,4],['Test pile sample',manual?19:.3,manual?2:.2],['Reclaim and proportion',3,2],['Grind raw meal',3,3],['Homogenise raw meal',4,1],['Feed kiln',5,8],['Cool clinker',.2,1],['Test clinker',2,1],['Release clinker',1,.2]];
  if(early){const t=s.splice(4,1)[0];s.splice(5,0,[t[0],2,t[2]])}            /* mix proportioned before the pile result */
  if(r()<.08)s[2]=['Crush limestone',17,2];                                  /* crusher stoppage */
  if(off)s.splice(s.length-1,0,['Hold clinker',.5,.2],['Blend back clinker',5,3],['Test clinker',2,1]);
  return{id:'LB-'+(7001+i),steps:s,attr}}),
 missions:(cs,g)=>{const early=cs.filter(c=>at(c,'Reclaim and proportion')<at(c,'Test pile sample')),off=cs.filter(c=>has(c,'Hold clinker')),rate=s=>pct(s.filter(c=>has(c,'Hold clinker')).length,s.length),late=rate(early),ok=rate(cs.filter(c=>!early.includes(c)));
  return[
  {q:'Before which step is the longest average wait?',options:g.nodes.map(n=>n.act),a:topWait(g),why:'The manual lab holds the pile result. The raw mill will not always wait for it.'},
  {q:'How many batches were reclaimed and proportioned before the pile result was in?',a:early.length,hint:'Look for the handover "Stack pre-blend pile → Reclaim and proportion".',why:'The mix was set without knowing its chemistry.'},
  {q:'What percentage of those batches produced off spec clinker? (whole number)',a:Math.round(late),tol:2,hint:'Choose the filter or read the variants: off spec batches pass through "Hold clinker".',why:'Against about '+Math.round(ok)+'% when the result was in first.'},
  {q:'What do you tell the plant head?',options:['Hold reclaim until the result is in, and put an online analyser on the pile','Change to the other quarry face','Burn the kiln hotter on every batch'],a:'Hold reclaim until the result is in, and put an online analyser on the pile',why:'Both quarry faces go off spec; batches set blind go off spec far more often. Burning hotter would raise heat use and NOx.'}]}};

const steel={id:'walk-s',label:'Steel heats (iron to coil)',apqc:'4.3.1 and 4.3.2',
 st:'Why does the rolling mill burn so much gas?',
 story:'Gary steel works. Hassan Al-Farsi, who runs the hot mill, wants a second reheat furnace. Arjun Mehta says slabs are cooling in the yard because the caster and the mill are planned separately. One case is one heat, followed from blast furnace tap to released coil.',
 groups:['plan','caster','grade'],
 kpis:[['chargeTemp','Charge temp °C',0],['reheat','Reheat GJ/t',2]],
 flow:['Tap hot metal','Move hot metal','Desulphurise','Blow in converter','Refine in ladle furnace','Cast slab','Reheat slab','Roll coil','Inspect coil','Release coil'],
 next:'Hot charging means putting a slab into the reheat furnace while it is still hot. Test what a change in planning is worth before asking for capital.',
 build:()=>make(9107,420,1.2,(r,i)=>{
  const plan=r()<.55?'Separate caster and mill plans':'Linked caster and mill plan',caster=pick(r,['Caster 1','Caster 2']),grade=r()<.65?'Structural':'Automotive';
  const yard=r()<(plan[0]==='S'?.78:.12),reblow=r()<(grade==='Automotive'?.2:.08),down=r()<(reblow?.2:.03);
  const attr={plan,caster,grade,chargeTemp:Math.round(yard?30+r()*140:560+r()*200),reheat:r2(yard?1.38+r()*.24:.82+r()*.18),tonnes:Math.round(240+r()*25)};
  const s=[['Tap hot metal',0,.6],['Move hot metal',1,1],['Desulphurise',.5,.5],['Blow in converter',.5,.7],['Refine in ladle furnace',.7,.8],['Cast slab',.8,1],['Reheat slab',yard?1:1.5,yard?4:2.5],['Roll coil',1,.4],['Inspect coil',4,1],['Release coil',6,.3]];
  if(yard)s.splice(6,0,['Stack slab in yard',.5,.3]),s[7]=['Reheat slab',30,4];
  if(reblow)s.splice(4,0,['Blow in converter',.3,.3]);
  if(down)s.splice(s.length-1,0,['Downgrade coil',3,.5]);
  return{id:'HT-'+(90001+i),steps:s,attr}}),
 missions:(cs,g)=>{const y=cs.filter(c=>has(c,'Stack slab in yard')),d=cs.filter(c=>!has(c,'Stack slab in yard')),e=s=>avg(s.map(c=>c.ev[0].reheat));
  return[
  {q:'Before which step is the longest average wait?',options:g.nodes.map(n=>n.act),a:topWait(g),why:'Slabs wait here, and they lose heat while they do.'},
  {q:'What percentage of heats went through the slab yard? (whole number)',a:Math.round(pct(y.length,cs.length)),tol:1,hint:'Count the variants with "Stack slab in yard", or read how often that step ran on the map.',why:'The designed process has no yard stop.'},
  {q:'How much more reheat energy does a yard slab use, in GJ per tonne? (one decimal)',a:Math.round((e(y)-e(d))*10)/10,tol:.1,hint:'Compare the reheat column for the two plan groups, or work it out from the CSV.',why:'Cold slabs must be heated all the way again.'},
  {q:'What do you recommend first?',options:['Plan caster and mill together so slabs are charged hot','Buy a second reheat furnace','Run the caster faster'],a:'Plan caster and mill together so slabs are charged hot',why:'A second furnace would heat the same cold slabs. A faster caster would add to the yard.'}]}};

/* short sector primer for the lab home */
window.SectorPrimer={title:'How the plants work',files:[['Quarry to kiln event log (CSV)','materials/data/omniforge-quarry-to-kiln-event-log.csv'],['Steel heat event log (CSV)','materials/data/omniforge-steel-heat-event-log.csv']],rows:[
 ['Cement','Limestone is blasted, crushed and blended on a pile, ground into raw meal, burnt in a rotary kiln at about 1,450 °C into clinker, then ground with gypsum into cement.','Free lime (burning and mix quality), heat per kg of clinker, NOx, kiln stoppages'],
 ['Steel','A blast furnace makes hot metal, a converter turns it into steel, a ladle furnace adjusts the grade, a caster forms slabs and a hot mill rolls them into coil.','Converter reblows, slab charge temperature, reheat energy, downgraded coil']]};
return{production,steel};
})();
