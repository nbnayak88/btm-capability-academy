/* Small BPMN-style editor: start, task, gateway, end */
window.Canvas=(()=>{
const E=Lab.esc,W={start:44,end:44,gateway:56,task:150},H={start:44,end:44,gateway:56,task:58};
function layout(m){const lv={};m.nodes.forEach(n=>lv[n.id]=0);
 const out={};m.edges.forEach(e=>(out[e.from]=out[e.from]||[]).push(e.to));
 const state={},back=new Set(),order=[];const dfs=u=>{state[u]=1;(out[u]||[]).forEach(v=>{if(state[v]===1)back.add(u+'>'+v);else if(!state[v])dfs(v)});state[u]=2;order.unshift(u)};
 [...m.nodes.filter(n=>n.type==='start'),...m.nodes].forEach(n=>{if(!state[n.id])dfs(n.id)});
 order.forEach(u=>(out[u]||[]).forEach(v=>{if(!back.has(u+'>'+v))lv[v]=Math.max(lv[v],lv[u]+1)}));
 const rows={},per=4,pos={},tall=[];m.nodes.forEach(n=>{const l=lv[n.id],k=rows[l]=(rows[l]??-1)+1,b=Math.floor(l/per);pos[n.id]=[l,k,b];tall[b]=Math.max(tall[b]||1,k+1)});
 const top=[60];for(let b=1;b<tall.length;b++)top[b]=top[b-1]+(tall[b-1]||1)*95+75;
 m.nodes.forEach(n=>{const[l,k,b]=pos[n.id];n.x=110+(l%per)*190;n.y=top[b]+k*95});return m}
function validate(m){const out=[],inn=id=>m.edges.filter(e=>e.to===id).length,outn=id=>m.edges.filter(e=>e.from===id).length;
 if(!m.nodes.some(n=>n.type==='start'))out.push('Add a start event.');
 if(!m.nodes.some(n=>n.type==='end'))out.push('Add an end event.');
 m.nodes.forEach(n=>{const l=`"${n.label}"`;if(n.type!=='start'&&!inn(n.id))out.push(l+' has no incoming flow.');if(n.type!=='end'&&!outn(n.id))out.push(l+' has no outgoing flow.');
  if(n.type==='task'&&outn(n.id)>1)out.push(l+' splits without a gateway.');if(n.type==='task'&&n.label.trim().split(/\s+/).length<2)out.push(l+' should be named verb + object.');
  if(n.type==='gateway'&&outn(n.id)<2&&inn(n.id)<2)out.push(l+' neither splits nor joins.')});return out}
function xml(m,name='Process'){const tag={start:'startEvent',end:'endEvent',gateway:'exclusiveGateway',task:'task'},id=s=>'id_'+String(s).replace(/[^\w]/g,'_');
 return `<?xml version="1.0" encoding="UTF-8"?>\n<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="defs" targetNamespace="http://successlabsacademy.com/process-lab">\n<bpmn:process id="proc" name="${E(name)}">\n`
 +m.nodes.map(n=>`<bpmn:${tag[n.type]} id="${id(n.id)}" name="${E(n.label)}"/>`).join('\n')+'\n'
 +m.edges.map((e,i)=>`<bpmn:sequenceFlow id="f${i}" sourceRef="${id(e.from)}" targetRef="${id(e.to)}" name="${E(e.label||'')}"/>`).join('\n')
 +`\n</bpmn:process>\n<bpmndi:BPMNDiagram id="dia"><bpmndi:BPMNPlane id="plane" bpmnElement="proc">\n`
 +m.nodes.map(n=>`<bpmndi:BPMNShape id="s_${id(n.id)}" bpmnElement="${id(n.id)}"><dc:Bounds x="${Math.round(n.x-W[n.type]/2)}" y="${Math.round(n.y-H[n.type]/2)}" width="${W[n.type]}" height="${H[n.type]}"/></bpmndi:BPMNShape>`).join('\n')+'\n'
 +m.edges.map((e,i)=>{const a=m.nodes.find(n=>n.id===e.from),b=m.nodes.find(n=>n.id===e.to);return `<bpmndi:BPMNEdge id="e${i}" bpmnElement="f${i}"><di:waypoint x="${Math.round(a.x)}" y="${Math.round(a.y)}"/><di:waypoint x="${Math.round(b.x)}" y="${Math.round(b.y)}"/></bpmndi:BPMNEdge>`}).join('\n')
 +`\n</bpmndi:BPMNPlane></bpmndi:BPMNDiagram>\n</bpmn:definitions>`}
const wrap=(s,n=19)=>{const out=[''];s.split(/\s+/).forEach(w=>{if((out.at(-1)+' '+w).trim().length>n&&out.at(-1))out.push(w);else out[out.length-1]=(out.at(-1)+' '+w).trim()});return out.slice(0,3)};
function editor(el,model,opt={}){
 let m=model,sel=null,mode=null,from=null,seq=1,bg=null;const edit=opt.edit!==false;
 el.innerHTML=(edit?`<div class="bar"><button class="btn" data-a="task">+ Task</button><button class="btn" data-a="gateway">+ Gateway</button><button class="btn" data-a="start">+ Start</button><button class="btn" data-a="end">+ End</button><button class="btn" data-a="connect">Connect</button><button class="btn" data-a="delete">Delete</button><button class="btn" data-a="layout">Auto layout</button><button class="btn" data-a="xml">Export BPMN</button></div><div class="bar"><input type="text" data-a="name" placeholder="Select a shape to rename it" aria-label="Name of selected shape" style="flex:1"><span data-a="hint" role="status"></span></div>`:'')+`<div class="stage"><svg></svg></div>`;
 const svg=el.querySelector('svg'),name=el.querySelector('[data-a=name]'),hint=el.querySelector('[data-a=hint]');
 const node=id=>m.nodes.find(n=>n.id===id),say=t=>{if(hint)hint.textContent=t};
 const clip=(a,b)=>{const dx=b.x-a.x,dy=b.y-a.y;if(!dx&&!dy)return[a.x,a.y];const t=Math.min((W[a.type]/2)/Math.abs(dx||1e-9),(H[a.type]/2)/Math.abs(dy||1e-9));return[a.x+dx*t,a.y+dy*t]};
 function draw(){const w=Math.max(opt.minW||700,...m.nodes.map(n=>n.x+110)),h=Math.max(opt.minH||220,...m.nodes.map(n=>n.y+70));svg.setAttribute('width',w);svg.setAttribute('height',h);
  svg.innerHTML=`<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2E5A12"/></marker></defs>`+(bg?`<image href="${bg}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="xMinYMin meet" opacity=".45"/>`:'')
  +m.edges.map(e=>{const a=node(e.from),b=node(e.to);if(!a||!b)return'';const[x1,y1]=clip(a,b),[x2,y2]=clip(b,a),backward=b.x<a.x&&Math.abs(a.y-b.y)<40;const d=backward?`M${a.x} ${a.y+H[a.type]/2}Q${(a.x+b.x)/2} ${a.y+100} ${b.x} ${b.y+H[b.type]/2}`:`M${x1} ${y1}L${x2} ${y2}`;return `<path d="${d}" fill="none" stroke="#2E5A12" stroke-width="1.4" marker-end="url(#ar)"/>`+(e.label?`<text x="${(a.x+b.x)/2}" y="${(a.y+b.y)/2-6}" font-size="11" text-anchor="middle">${E(e.label)}</text>`:'')}).join('')
  +m.nodes.map(n=>{const s=sel===n.id?'#d18a00':'#2E5A12',sw=sel===n.id?3:1.6;let g;
   if(n.type==='task')g=`<rect x="${n.x-75}" y="${n.y-29}" width="150" height="58" rx="10" fill="#fff" stroke="${s}" stroke-width="${sw}"/>`+wrap(n.label).map((l,i,a)=>`<text x="${n.x}" y="${n.y+4+(i-(a.length-1)/2)*14}" font-size="11.5" text-anchor="middle">${E(l)}</text>`).join('');
   else if(n.type==='gateway')g=`<path d="M${n.x} ${n.y-28}L${n.x+28} ${n.y}L${n.x} ${n.y+28}L${n.x-28} ${n.y}Z" fill="#fff7d6" stroke="${s}" stroke-width="${sw}"/><text x="${n.x}" y="${n.y+5}" text-anchor="middle" font-size="15">×</text><text x="${n.x}" y="${n.y-34}" text-anchor="middle" font-size="11">${E(n.label)}</text>`;
   else g=`<circle cx="${n.x}" cy="${n.y}" r="21" fill="${n.type==='start'?'#e4f6c4':'#f6d5d2'}" stroke="${s}" stroke-width="${n.type==='end'?4:sw}"/><text x="${n.x}" y="${n.y+37}" text-anchor="middle" font-size="11">${E(n.label)}</text>`;
   return `<g data-id="${E(n.id)}" tabindex="0" style="cursor:${edit?'move':'default'}" aria-label="${E(n.type+' '+n.label)}">${g}</g>`}).join('');
  opt.onchange&&opt.onchange(m)}
 const pick=id=>{if(mode==='connect'){if(!from){from=id;sel=id;say('Now click the target shape.')}else{if(from!==id&&!m.edges.some(e=>e.from===from&&e.to===id))m.edges.push({from,to:id});from=null;mode=null;sel=id;el.querySelector('[data-a=connect]').classList.remove('on');say('Connected.')}}else sel=id;if(name)name.value=node(sel).label;draw()};
 let drag=null;
 if(edit){
  svg.addEventListener('pointerdown',ev=>{const g=ev.target.closest('g[data-id]');if(!g){sel=null;name.value='';draw();return}const id=g.dataset.id;pick(id);const n=node(id),r=svg.getBoundingClientRect();drag={id,dx:ev.clientX-r.left-n.x,dy:ev.clientY-r.top-n.y}});
  svg.addEventListener('keydown',ev=>{const g=ev.target.closest('g[data-id]');if(g&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();pick(g.dataset.id)}});
  window.addEventListener('pointermove',ev=>{if(!drag)return;const n=node(drag.id),r=svg.getBoundingClientRect();n.x=Math.max(30,ev.clientX-r.left-drag.dx);n.y=Math.max(30,ev.clientY-r.top-drag.dy);draw()});
  window.addEventListener('pointerup',()=>drag=null);window.addEventListener('pointercancel',()=>drag=null);
  name.oninput=()=>{if(sel){node(sel).label=name.value;draw()}};
  el.querySelectorAll('button[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;
   if(['task','gateway','start','end'].includes(a)){let id;do id='u'+seq++;while(node(id));const st=el.querySelector('.stage');m.nodes.push({id,type:a,label:{task:'New task',gateway:'Decide?',start:'Start',end:'End'}[a],x:st.scrollLeft+100+(seq%4)*40,y:st.scrollTop+60+(seq%3)*40});sel=id;name.value=node(id).label;draw()}
   else if(a==='connect'){mode=mode?null:'connect';from=null;b.classList.toggle('on',!!mode);say(mode?'Click the source shape, then the target.':'')}
   else if(a==='delete'){if(!sel){say('Select a shape first.');return}m.nodes=m.nodes.filter(n=>n.id!==sel);m.edges=m.edges.filter(e=>e.from!==sel&&e.to!==sel);sel=null;name.value='';draw()}
   else if(a==='layout'){layout(m);draw()}
   else if(a==='xml')Lab.download('process.bpmn',xml(m),'application/xml')});
 }
 if(m.nodes.some(n=>n.x===undefined))layout(m);draw();
 return{get model(){return m},set(v){m=v;sel=null;if(m.nodes.some(n=>n.x===undefined))layout(m);draw()},background(u){bg=u;draw()}}}
return{editor,layout,validate,xml};
})();
