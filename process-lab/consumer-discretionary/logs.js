/* OmniVibe event logs: customer returns and season buying. Loaded only in the Consumer Discretionary lab,
   by assets/run.js. All data is synthetic and seeded. */
window.SectorLogs=(()=>{
const make=(seed,n,gap,gen)=>{const r=Data.rng(seed),log=[];for(let i=0;i<n;i++){let t=i*gap+r()*gap;const c=gen(r,i);c.steps.forEach(([act,wait,dur])=>{const w=wait*(.5+r()),d=dur*(.6+.8*r());log.push({case:c.id,act,start:t+w,end:t+w+d,...c.attr});t+=w+d})}return log};
const pick=(r,a)=>a[Math.floor(r()*a.length)],r1=x=>Math.round(x*10)/10,at=(c,a)=>c.ev.findIndex(e=>e.act===a),has=(c,a)=>at(c,a)>=0,pct=(a,b)=>b?a/b*100:0,avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const topWait=g=>g.nodes.slice().sort((a,b)=>b.wait-a.wait)[0].act;

const returns={id:'walk-r',label:'Returns (request to refund)',apqc:'6.2.4 and 4.4.2',
 st:'Why are refunds so slow at peak?',
 story:'OmniVibe wants a new returns process before the peak season. Adrian Tan, Group CFO, wants it live now. Lin Chen, Digital Commerce Director, says the current paths must be measured first. Some blame the parcel carriers. One case is one returned item.',
 groups:['route','season','category'],
 kpis:[['decisionDays','Days to refund or reject',1],['markdown','Resold at markdown %',0]],
 flow:['Request return','Approve return','Send item back','Receive item','Inspect item','Refund customer','Restock item'],
 next:'An item restocked too late misses its selling window and goes out at a markdown. Write the refund control you want in <a href="company-memory.html">Company Memory</a>.',
 build:()=>{const log=make(6211,420,2,(r,i)=>{
  const route=r()<.4?'Returned in store':'Sent by parcel',season=r()<.45?'Peak season':'Normal weeks',category=pick(r,['Fashion','Beauty','Home']),parcel=route==='Sent by parcel',peak=season==='Peak season';
  const early=parcel&&r()<(peak?.3:.05),bad=r()<.2;
  const s=[['Request return',0,.1],['Approve return',parcel?6:.2,.1],['Send item back',parcel?48:.5,parcel?36:.1],['Receive item',parcel?5:.2,.3],['Inspect item',parcel?(peak?150:30):1,.4],['Refund customer',8,.1],['Restock item',peak?20:8,.5]];
  if(early){const p=s.splice(5,1)[0];s.splice(3,0,[p[0],2,.1])}                                     /* refund before the item is seen */
  if(bad){if(early)s[s.length-1]=['Write off item',4,.3];else{const k=s.findIndex(x=>x[0]==='Refund customer');s.splice(k,2,['Reject return',6,.2],['Send item to customer',24,30])}}
  return{id:'RT-'+(80001+i),steps:s,attr:{route,season,category,decisionDays:0,markdown:0}}});
  const first={},paid={},stocked={},r=Data.rng(77);log.forEach(e=>{if(!(e.case in first))first[e.case]=e.start;if(e.act==='Refund customer'||e.act==='Reject return')paid[e.case]=e.end;if(e.act==='Restock item')stocked[e.case]=e.end});
  const md={};Object.keys(first).forEach(k=>md[k]=k in stocked&&r()<((stocked[k]-first[k])/24>9?.7:.12)?100:0);
  log.forEach(e=>{e.decisionDays=e.case in paid?r1((paid[e.case]-first[e.case])/24):0;e.markdown=md[e.case]});return log},
 missions:(cs,g)=>{const par=cs.filter(c=>c.ev[0].route==='Sent by parcel'),wait=(set,a)=>avg(set.map(c=>{const i=at(c,a);return i>0?c.ev[i].start-c.ev[i-1].end:null}).filter(x=>x!==null));
  const pk=par.filter(c=>c.ev[0].season==='Peak season'),nm=par.filter(c=>c.ev[0].season!=='Peak season');
  const grow=['Send item back','Receive item','Inspect item','Restock item'].map(a=>[a,wait(pk,a)-wait(nm,a)]).sort((a,b)=>b[1]-a[1])[0][0];
  const early=cs.filter(c=>has(c,'Inspect item')&&has(c,'Refund customer')&&at(c,'Refund customer')<at(c,'Inspect item')),lost=cs.filter(c=>has(c,'Write off item')).length;
  return[
  {q:'For parcel returns, which step’s wait grows most in peak season?',options:['Send item back','Receive item','Inspect item','Restock item'],a:grow,hint:'Filter by season and compare the hours under each step.',why:'The inspection queue, not the carrier: transit time hardly changes.'},
  {q:'How many returns were refunded before the item was inspected?',a:early.length,hint:'Look for "Refund customer → Receive item" in the conformance table.',why:'Refunding early hides the queue and gives up the check.'},
  {q:'How many of those items then had to be written off?',a:lost,hint:'Look for the step "Write off item".',why:'The money had already gone back to the customer.'},
  {q:'What do you tell the CFO?',options:['Add peak inspection capacity and keep the refund after inspection','Change the parcel carrier before peak','Refund every return as soon as it is requested'],a:'Add peak inspection capacity and keep the refund after inspection',why:'The queue is at inspection. Refunding blind would turn more faulty returns into write-offs.'}]}};

const buying={id:'walk-y',label:'Season buying (forecast to markdown)',apqc:'3.4.1, 4.1.2 and 4.2.4',
 st:'Why is so much stock marked down?',
 story:'Adrian Tan wants to buy deep on the season’s bestsellers to avoid stock-outs. Lin Chen warns that buying deep means heavy markdowns if the trend turns. One case is one style in one season.',
 groups:['buy','demand','category'],
 kpis:[['markdownPct','Units sold at markdown %',0],['soldOut','Sold out %',0]],
 flow:['Forecast demand','Approve buy budget','Place buy order','Receive stock','Allocate to stores','Launch style','Review sell-through','Close season'],
 next:'The designed path has no markdown, so every markdown shows as a departure from it. Neither way of buying wins outright: one buys markdowns, the other buys stock-outs. Record who may skip the sell-through review, if anyone, in <a href="company-memory.html">Company Memory</a>.',
 build:()=>make(3313,360,5,(r,i)=>{
  const deep=r()<.55,buy=deep?'Deep single buy':'Test then repeat',demand=r()<.45?'Trend style':'Core style',category=pick(r,['Fashion','Beauty','Home']),trend=demand==='Trend style';
  const markdownPct=Math.round(Math.max(0,(deep?(trend?38:17):(trend?15:9))+(r()-.5)*18)),soldOut=r()<(deep?.05:trend?.28:.1)?100:0;
  const skipReview=r()<(deep?.3:.03),noBudget=r()<.06,mark=markdownPct>20;
  const s=[['Forecast demand',0,8],['Approve buy budget',60,1],['Place buy order',20,2],['Receive stock',deep?1400:700,6],['Allocate to stores',30,3],['Launch style',48,1],['Review sell-through',320,3],['Close season',300,4]];
  if(!deep)s.splice(7,0,['Place repeat order',24,2],['Receive stock',420,6]);
  if(mark)s.splice(s.length-1,0,['Transfer stock between stores',60,8],['Apply markdown',120,2]);
  if(skipReview)s.splice(s.findIndex(x=>x[0]==='Review sell-through'),1);
  if(noBudget)s.splice(1,1);
  return{id:'ST-'+(40001+i),steps:s,attr:{buy,demand,category,markdownPct,soldOut}}}),
 missions:(cs,g)=>{const tr=cs.filter(c=>c.ev[0].demand==='Trend style'),by=(set,b,k)=>avg(set.filter(c=>c.ev[0].buy===b).map(c=>c.ev[0][k])),noB=cs.filter(c=>!has(c,'Approve buy budget')).length;
  return[
  {q:'Before which step is the longest average wait?',options:g.nodes.map(n=>n.act),a:topWait(g),why:'Lead time is why the buy has to be decided before anyone knows the trend.'},
  {q:'For trend styles, how many more points of units go to markdown with a deep buy than with test then repeat? (whole number)',a:Math.round(by(tr,'Deep single buy','markdownPct')-by(tr,'Test then repeat','markdownPct')),tol:1,hint:'Filter to trend styles, or average the markdown column in the CSV.',why:'This is the price of certainty about stock.'},
  {q:'Which way of buying sells out more often?',options:['Test then repeat','Deep single buy'],a:by(cs,'Test then repeat','soldOut')>by(cs,'Deep single buy','soldOut')?'Test then repeat':'Deep single buy',why:'The CFO has a point: the repeat order can arrive too late.'},
  {q:'How many styles were bought without an approved budget?',a:noB,hint:'Look for "Forecast demand → Place buy order".',why:'A spend control failure, separate from the buying strategy.'},
  {q:'What do you recommend?',options:['Buy core styles deep, and test trend styles before repeating','Buy every style deep','Test and repeat every style'],a:'Buy core styles deep, and test trend styles before repeating',why:'Match the buy to how sure you are. One rule for all styles pays either in markdowns or in empty shelves.'}]}};

window.SectorPrimer={title:'How the business works',files:[['Returns event log (CSV)','consumer-discretionary/data/omnivibe-returns-event-log.csv'],['Season buying event log (CSV)','consumer-discretionary/data/omnivibe-season-buying-event-log.csv']],rows:[
 ['Season buying','Demand is forecast and a budget approved, styles are bought from suppliers months ahead, allocated to stores, launched, reviewed and cleared.','Sell-through, markdown, stock-outs, supplier lead time'],
 ['Returns','A shopper asks to return an item, sends or brings it back, it is inspected, refunded and restocked while it can still be sold.','Refund time, inspection queue at peak, refunds before inspection, resale value']]};
return{returns,buying};
})();
