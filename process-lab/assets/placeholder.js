const L=LABS.find(x=>x.id===document.body.dataset.lab),E=Lab.esc;
Lab.shell(`${L.company} ${L.sector} Process Lab`,'Placeholder, not built yet','../',L);
document.querySelector('header.top p').textContent='Placeholder, not built yet';
document.querySelector('main').innerHTML=`<div class="card"><h2>Coming for ${E(L.sector)}</h2><p>This lab has no data or exercises yet. It will have its own ${E(L.company)} brief, event logs, missions and process dictionary, and will reuse the shared tools.</p><p><a class="btn" href="../energy/index.html">See the Energy lab, the first one built</a></p></div>`;
