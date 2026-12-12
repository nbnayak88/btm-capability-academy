/* Shared page shell, missions and helpers */
window.Lab=(()=>{
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem('plab:'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('plab:'+k,JSON.stringify(v))}catch(e){}}};
const fmt=(n,d=1)=>Number(n).toLocaleString('en-IN',{maximumFractionDigits:d});
function shell(title,sub,base='../',lab={id:'energy',sector:'Energy',company:'OmniVerse'}){
  const h=document.createElement('header');h.className='top';
  h.innerHTML=`<img src="${base}assets/sla-logo.png" alt="SuccessLabs Academy"><div><h1>${esc(title)}</h1><p><b>${esc(lab.company)} ${esc(lab.sector)} Process Lab</b> · ${esc(sub)}</p></div><nav><a href="${base}${lab.id}/index.html">${esc(lab.sector)} lab home</a><a href="${base}index.html">All 11 labs</a><a href="${base}catalog.html">Catalog</a><a href="${base}../index.html">Transformation Hub</a></nav>`;
  document.body.prepend(h);
  const f=document.createElement('footer');
  f.innerHTML=`SuccessLabs Academy learning prototype. ${esc(lab.company)} ${esc(lab.sector)} is a fictional enterprise and all data is synthetic. Independent of SAP and other vendors; product names belong to their owners and no vendor screens are reproduced. ${window.APQC?'<br>'+esc(APQC.notice):''}`;
  document.body.append(f);
}
/* qs: [{q, a (string|number), tol, options, why}] */
function mission(el,id,qs){
  const done=store.get('m:'+id,{});
  el.innerHTML=`<h2>Your mission</h2><p>Answer from what you see and do on this page.</p>`+qs.map((q,i)=>`<div class="q"><p>${i+1}. ${esc(q.q)}</p><div class="row">${q.options?`<select aria-label="Answer ${i+1}"><option value="">Choose</option>${q.options.map(o=>`<option>${esc(o)}</option>`).join('')}</select>`:`<input type="text" aria-label="Answer ${i+1}" placeholder="Your answer">`}<button class="btn">Check</button></div><div class="fb" role="status">${done[i]?'<span class="ok">Solved earlier.</span>':''}</div></div>`).join('')+`<div class="score"></div>`;
  const score=()=>{const n=qs.filter((_,i)=>done[i]).length;$('.score',el).innerHTML=`<b>${n} of ${qs.length} solved</b>`+(n===qs.length?' · mission complete':'');store.set('s:'+id,[n,qs.length])};
  el.querySelectorAll('.q').forEach((d,i)=>{const go=()=>{const q=qs[i],v=$('input,select',d).value.trim(),a=typeof q.a==='function'?q.a():q.a,fb=$('.fb',d);
    if(!v){fb.textContent='Enter an answer first.';return}
    const ok=typeof a==='number'?v!==''&&Math.abs(parseFloat(v.replace(/[,%]/g,''))-a)<=(q.tol??0):v.toLowerCase()===String(a).toLowerCase();
    if(ok){done[i]=1;store.set('m:'+id,done);fb.innerHTML=`<span class="ok">Correct. ${esc(q.why||'')}</span>`}else fb.innerHTML=`<span class="bad">Not yet. ${esc(q.hint||'Look again at the data.')}</span>`;score()};
    $('button',d).onclick=go;$('input,select',d).onkeydown=e=>{if(e.key==='Enter')go()}});
  score();
}
const download=(name,text,type='text/plain')=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.append(a);a.click();a.remove()};
return {$,esc,store,fmt,shell,mission,download};
})();
