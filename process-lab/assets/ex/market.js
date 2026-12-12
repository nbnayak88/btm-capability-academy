(()=>{
const B=PI.load('billing'),ev=c=>c.ev.map(e=>e.act),has=(c,a)=>ev(c).includes(a),pick=(n,task,label,opts,right,out)=>X(n,task,[S('a',label,opts)],v=>[v.a===right,v.a==='Choose'?'':out(v.a)],{a:right});
const hrs=c=>(c.ev[c.ev.length-1].end-c.ev[0].start);
/* Celonis */
const inv=[['SO-7','Order','—'],['DL-71','Delivery','SO-7'],['DL-72','Delivery','SO-7'],['IN-90','Invoice','DL-71'],['IN-91','Invoice','DL-72']],when={'SO-7':'02 Mar','DL-71':'03 Mar','DL-72':'11 Mar','IN-90':'04 Mar','IN-91':'22 Mar'};
pick('Celonis: Instance Explorer','Order SO-7 is paid late. Follow its linked objects and pick the object that lost the most time after its parent.','Object',['DL-71','DL-72','IN-90','IN-91'],'IN-91',()=>tb(['Object','Type','Linked to','Created'],inv.map(o=>[...o,when[o[0]]])));
const pay=Array.from({length:30},(_,i)=>{const ready=1+i%27,paid=ready<=15?15:30;return[ready,paid]});
X('Celonis: Performance Spectrum','Each line joins "invoice approved" to "invoice paid" (day of month). On which two days are payments released in batches?',[N('a','First batch day'),N('b','Second batch day')],v=>[v.a==15&&v.b==30,`<svg viewBox="0 0 640 110" style="width:100%" role="img" aria-label="Spectrum">${pay.map(([r,p])=>`<line x1="${r*20}" y1="15" x2="${p*20}" y2="95" stroke="#2E5A12" opacity=".5"/>`).join('')}<text x="2" y="12" font-size="11">approved</text><text x="2" y="108" font-size="11">paid</text>${[1,5,10,15,20,25,30].map(d=>`<text x="${d*20-5}" y="108" font-size="10">${d}</text>`).join('')}</svg>`],{a:15,b:30});
const acts=[['Open ERP order','ERP',1],['Copy order number','ERP',14],['Paste into spreadsheet','Spreadsheet',14],['Copy price','Spreadsheet',14],['Paste price into ERP','ERP',14],['Save order','ERP',1]];
X('Celonis: Task Mining with AI Task Discovery','A desktop log of one user for one order is shown. Name the automation candidate and what must not be captured.',[S('t','Candidate',['Opening the order','Retyping prices through a spreadsheet','Saving the order']),M('p','Exclude from capture',['Passwords','Private chats and personal websites','Application and screen names'])],v=>[v.t.startsWith('Retyping')&&same(v.p,['Passwords','Private chats and personal websites']),tb(['Action','Application','Times'],acts)],{t:'Retyping prices through a spreadsheet',p:['Passwords','Private chats and personal websites']});
const who=['Person','Rule-based automation','AI agent'];
X('Celonis: Orchestration Engine','Assign each step of a blocked order: (1) fetch credit data from two systems, (2) read the customer email and draft a reply, (3) release an order above the credit limit.',[S('a','Fetch credit data',who),S('b','Read email and draft',who),S('c','Release above limit',who)],v=>[v.a===who[1]&&v.b===who[2]&&v.c===who[0],tb(['Step','Done by'],[['Fetch credit data',v.a],['Read and draft',v.b],['Release above limit',v.c]])],{a:who[1],b:who[2],c:who[0]});
const ctx=['KPI target: release within 1 day','Rule: limit breaches need finance approval','Customer payment history','Office canteen menu','Every HR record'];
X('Celonis: Context Model','An agent decides what to do with a blocked order. Give it the context it needs and nothing more.',[M('c','Context provided',ctx)],v=>[same(v.c,ctx.slice(0,3)),P(v.c.includes(ctx[4])?'Over-sharing: personal data the task does not need.':v.c.includes(ctx[1])?'The agent routes the breach to finance.':'Without the approval rule the agent releases the order on its own.')],{c:ctx.slice(0,3)});
const chg=B.filter(c=>has(c,'Change price')),acts2=PI.activities(B);
const nx={};B.forEach(c=>{const s=ev(c);s.forEach((a,i)=>{if(a==='Approve price'&&i+1<s.length)nx[s[i+1]]=(nx[s[i+1]]||0)+1})});
const top=Object.entries(nx).sort((a,b)=>b[1]-a[1])[0];
pick('Celonis: Prediction models','A running order has just had "Approve price". Predict the most likely next step from history.','Next step',acts2,top[0],()=>tb(['Next step after approval','Times seen'],Object.entries(nx))+P('A frequency count stands in for a prediction model.'));
/* ARIS */
const open=[['Asha Traders',[4000,2500]],['Bay Fuels',[9000]],['Coast Ltd',[1000,1200,800]]];
X('ARIS: Object-centric mining with a query language','Question not tied to one case: which customer has the most open invoice value, and how much?',[S('c','Customer',open.map(o=>o[0])),N('v','Open value')],v=>[v.c==='Bay Fuels'&&v.v==9000,tb(['Customer','Open invoices'],open.map(o=>[o[0],o[1].join(', ')]))],{c:'Bay Fuels',v:9000});
const el=['Start event','Task','Exclusive gateway','Parallel gateway','End event'];
X('ARIS: AI Companion model generation','Text: "After the order arrives, check credit. If the limit is exceeded, finance approves; otherwise ship." Correct the generated draft: which element represents the "if"?',[S('g','Element for the decision',el),N('t','Number of tasks')],v=>[v.g==='Exclusive gateway'&&v.t==3,tb(['Generated elements'],[['Start: order arrives'],['Task: check credit'],[(v.g==='Choose'?'?':v.g)+': limit exceeded?'],['Task: finance approves'],['Task: ship'],['End']])],{g:'Exclusive gateway',t:3});
X('ARIS: Bring your own LLM, on premises','Policy: process documents must not leave the company network. Choose a setup.',[S('a','Setup',['Public cloud model, default settings','Company-hosted model connected to the on-premises tool','Paste documents into a free chatbot'])],v=>[v.a.startsWith('Company'),tb(['Where the prompt and document go'],[[v.a.startsWith('Company')?'stays inside the network':v.a==='Choose'?'—':'leaves the network']])],{a:'Company-hosted model connected to the on-premises tool'});
const epc=[['C1','Approve by manager'],['C2','Approve by director'],['C3','Approve by manager, approve by director'],['C4','(no approval)'],['C5','Approve by manager']];
X('ARIS: Conformance check against EPC models','The EPC has an XOR after "Order received": exactly one of manager or director approves. Which cases break it?',[M('c','Breaking cases',epc.map(e=>e[0]))],v=>[same(v.c,['C3','C4']),tb(['Case','Approvals'],epc)],{c:['C3','C4']});
const ctr=[['Create supplier','Four-eyes check'],['Create purchase order','Spend limit'],['Change bank details','none'],['Release payment','Payment approval']];
pick('ARIS: Governed model with risk and control','The model lists each step and its control. Which fraud-prone step has no control?','Step',ctr.map(c=>c[0]),'Change bank details',()=>tb(['Step','Control'],ctr));
/* Pega */
const main=Mine.variants(B)[0].key.split(' → ');
X('Pegasystems: Mined process to application design','Draft a three-stage case design from the mined main path. Where does the credit check belong, and should a price-change loop be designed in as a normal stage?',[S('s','Credit check stage',['Capture order','Fulfil','Bill and collect']),S('l','Price change',['Normal stage','Exception path with approval'])],v=>[v.s==='Capture order'&&v.l.startsWith('Exception'),tb(['Mined main path'],main.map(a=>[a]))],{s:'Capture order',l:'Exception path with approval'});
const tk=[['Read order','ERP',1],['Look up price list','PDF file',6],['Type price','ERP',1],['Wait for manager','Email',2]];
pick('Pegasystems: Task and process mining together','Process mining says "Approve price" is slow. The desktop log below explains why. What causes most of the hands-on minutes?','Cause',['Reading the order','Searching a PDF price list','Typing the price'],'Searching a PDF price list',()=>tb(['Desktop step','Application','Minutes'],tk));
/* UiPath */
const late=c=>c.days>7,combos=[];['Retail station','Industrial customer'].forEach(s=>['India','USA','Netherlands'].forEach(p=>{const x=B.filter(c=>c.attr.segment===s&&c.attr.site===p);combos.push([s+' + '+p,x.filter(late).length/x.length*100])}));
const worst=combos.reduce((a,b)=>b[1]>a[1]?b:a)[0];
pick('UiPath: Multi-field root cause analysis','Look at segment and site together. Which combination has the highest share of orders over 7 days?','Combination',combos.map(c=>c[0]),worst,()=>PI.bars(combos));
const hand=[['Sales → Credit',420],['Credit → Warehouse',405],['Warehouse → Billing',398],['Billing → Warehouse',3],['Sales → Warehouse',31]];
pick('UiPath: Process Insights anomalies','Which handover is the rare backwards one worth investigating?','Handover',hand.map(h=>h[0]),'Billing → Warehouse',()=>tb(['Handover','Times'],hand));
X('UiPath: Automation potential simulation','2,000 orders a month. "Enter order" takes 6 minutes by hand; automation handles 70% of them. Hours saved per month?',[N('h','Hours saved')],v=>[near(v.h,140,.5),kp([['Manual hours today',200]])],{h:140});
X('UiPath: Autopilot for business logic','You asked for "share of late orders". The assistant wrote: COUNT(late) / COUNT(late). Correct the denominator.',[S('d','Denominator',['COUNT(late)','COUNT(all cases)','COUNT(all events)'])],v=>[v.d==='COUNT(all cases)',kp([['Result %',v.d==='COUNT(all cases)'?nf(B.filter(late).length/B.length*100):v.d==='COUNT(late)'?100:v.d==='Choose'?'-':nf(B.filter(late).length/B.reduce((s,c)=>s+c.ev.length,0)*100)]])],{d:'COUNT(all cases)'});
/* Microsoft */
const rec=[['Anil','Open form → check ID → save'],['Bela','Open form → save → check ID → save'],['Chen','Open form → check ID → save'],['Dina','Open form → save → check ID → save']];
pick('Microsoft: Shared task recordings','Four people recorded the same task. What is the common mistake?','Mistake',['Saving before the ID check, then saving again','Opening the form','Checking the ID'],'Saving before the ID check, then saving again',()=>tb(['Person','Recorded path'],rec));
const bots=[['Invoice bot',900,27],['Price bot',300,45],['Report bot',1200,12]];
pick('Microsoft: Desktop flow run analysis','Which bot has the highest failure rate?','Bot',bots.map(b=>b[0]),'Price bot',()=>tb(['Bot','Runs','Failed'],bots));
/* Apromore */
const hist=[['approval done by day 2',300,12],['approval not done by day 2',100,71]],running=[['SO-881','done on day 1'],['SO-882','still open on day 3'],['SO-883','done on day 2']];
pick('Apromore: Predictive process monitoring','From history, which running order is at high risk of missing its deadline?','Order',running.map(r=>r[0]),'SO-882',()=>tb(['History','Orders','Missed deadline'],hist)+tb(['Running order','Price approval'],running));
X('Apromore: What-if copilot','Approvals arrive at 9 an hour. One approver handles 4 an hour. What is the smallest number of approvers that stops the queue growing?',[N('n','Approvers',1)],v=>{const q=Math.max(0,(9-4*v.n)*8);return[v.n==3,kp([['Queue after an 8-hour day',v.n>0?q:72]])]},{n:3});
/* IBM */
const staff=[['Mon',40,40],['Tue',40,40],['Wed',40,16],['Thu',40,40],['Fri',40,38]];
pick('IBM: Simulation with queue explanations','The simulated queue spikes. Which day is explained by missing staff availability?','Day',staff.map(s=>s[0]),'Wed',()=>tb(['Day','Staff hours needed','Staff hours available'],staff));
const dec=[[800,'auto'],[4900,'auto'],[5200,'manual'],[12000,'manual'],[4700,'auto'],[5100,'manual'],[300,'auto']];
X('IBM: Decision rules mining','Find the threshold that explains the routing. Give the amount above which orders go to manual approval (a round thousand).',[N('t','Threshold',0)],v=>[v.t==5000,tb(['Amount','Route','Your rule says'],dec.map(([a,r])=>[a,r,v.t>0?(a>v.t?'manual':'auto'):'—']))],{t:5000});
/* Appian */
const tools=['read_bottlenecks','read_variants','delete_dataset','change_permissions'];
X('Appian: Bottleneck analysis for external agents','An outside agent should only diagnose bottlenecks. Grant the tools it needs.',[M('t','Tools granted',tools)],v=>[same(v.t,tools.slice(0,2)),tb(['Agent can'],v.t.map(t=>[t]))],{t:tools.slice(0,2)});
/* iGrafx */
const wk=[3.1,2.9,3.3,3.0,3.2,4.8,3.1,3.0].map((x,i)=>['W'+(i+1),x]);
pick('iGrafx: Continuous process monitoring','The control limit is 4.0 days. In which week did the process drift out of control?','Week',wk.map(w=>w[0]),'W6',()=>PI.bars(wk,1,x=>x>4));
/* mpmX */
X('mpmX: Working capital focus','A supplier invoice of 50,000 offers 2% discount if paid within 10 days. It was paid on day 18. Discount lost?',[N('d','Lost amount')],v=>[v.d==1000,tb(['Invoice','Terms','Paid'],[[50000,'2% in 10 days','day 18']])],{d:1000});
/* QPR */
const obj=['Customer','Material','Sales order','Delivery','Invoice'];
X('QPR: Master and transaction object types','Mark the master data objects, so that process views follow only transactions.',[M('m','Master data',obj)],v=>[same(v.m,['Customer','Material']),tb(['Object','Type'],obj.map(o=>[o,v.m.includes(o)?'master':'transaction']))],{m:['Customer','Material']});
X('QPR: BPMN from the event log','The log shows: after "Pack", cases do both "Print label" and "Book carrier", in either order. Which gateway should the generated diagram use?',[S('g','Gateway',['Exclusive (XOR)','Parallel (AND)','Inclusive (OR)'])],v=>[v.g==='Parallel (AND)',tb(['Case','Path after Pack'],[['1','Print label, Book carrier'],['2','Book carrier, Print label'],['3','Print label, Book carrier']])],{g:'Parallel (AND)'});
/* ServiceNow */
const runs=[['A1','classify → answer → close'],['A2','classify → search → search → search → search → hand over'],['A3','classify → search → answer → close']];
pick('ServiceNow: Agentic AI log mining','Which agent run is stuck in a loop?','Run',runs.map(r=>r[0]),'A2',()=>tb(['Run','Agent actions'],runs));
})();
