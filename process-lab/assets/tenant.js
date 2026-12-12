/* Simulated OmniVerse SAP landscape and Signavio-like tenant. Every value is synthetic. */
window.T=(()=>{
const r=Data.rng(4242),pick=a=>a[Math.floor(r()*a.length)],day=i=>new Date(Date.UTC(2026,0,1)+i*864e5).toISOString().slice(0,10);
const systems=[{id:'ECP100',type:'SAP ERP on premise',client:'100',host:'erp.omniverse.example',plugin:'ST-PI 2025 / ST-A/PI 01V',connection:'direct'},{id:'S4C200',type:'SAP S/4HANA Cloud public edition',client:'200',host:'s4.omniverse.example',plugin:'not needed',connection:'cloud'},{id:'ARB-OMNI',type:'SAP Ariba',client:'realm',host:'ariba.omniverse.example',plugin:'not needed',connection:'cloud'},{id:'ECQ300',type:'SAP ERP on premise',client:'300',host:'test.omniverse.example',plugin:'ST-A/PI 01S (old)',connection:'intermediate'}];
const vbak=Array.from({length:2400},(_,i)=>{const d=Math.floor(i/20);return{VBELN:String(5000001+i),ERDAT:day(d),AEDAT:day(d+(r()<.15?1+Math.floor(r()*20):0)),VKORG:pick(['IN01','IN01','US01','NL01']),KUNNR:'C'+(1000+Math.floor(r()*80)),NETWR:Math.round(500+r()*r()*90000),WAERK:'',ERNAM:pick(['RKUMAR','ASMITH','JDEVRIES','BATCH'])}});
vbak.forEach(o=>o.WAERK={IN01:'INR',US01:'USD',NL01:'EUR'}[o.VKORG]);
const users=[['nina.kohli','HR lead','India'],['carlos.mendes','Maintenance lead','USA'],['michael.reed','Finance lead','USA'],['grace.okafor','Sales lead','Netherlands'],['meera.iyer','Process analyst','India'],['omar.haddad','Workspace administrator','Netherlands']];
/* small event logs for the accelerator domains */
function log(seed,steps,n=120,loop){const q=Data.rng(seed);return Array.from({length:n},(_,i)=>{let t=i*4+q()*4;const s=[...steps];const x=q();if(loop&&x<loop[2])s.splice(s.indexOf(loop[0])+1,0,loop[1],loop[0]);return{id:'C'+(i+1),ev:s.map(a=>{const st=t+2+q()*30;t=st+1;return{act:a,start:st,end:t}}),x:q()}})}
const fx={USD:1,INR:0.012,EUR:1.1};
return{r,day,systems,vbak,users,log,fx};
})();
