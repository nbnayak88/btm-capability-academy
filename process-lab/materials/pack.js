/* OmniForge Materials: everything that differs from the shared (Energy-worded) lab. */
PACK.sector='Materials';PACK.company='OmniForge';PACK.logs=true;
PACK.map={
 'OmniVerse Energy Ltd.':'OmniForge Materials Ltd.','OmniVerse Energy':'OmniForge Materials','OmniVerse':'OmniForge','omniverse':'omniforge','LABID':'materials',
 '617 processes and groups':'549 processes and groups',
 'Maintenance work is late, fuel billing loops back, and two executives disagree about why.':'You work across a cement plant in Pune, a steel works in Gary and a chemical site in Rotterdam. Some clinker is off spec, the hot mill burns too much gas, maintenance is late and dealer billing loops back.',
 'an energy company':'a materials company','For an energy company':'For a materials company',
 /* people, from the OmniForge case */
 'Michael Reed':'Thomas van Dijk','michael.reed':'thomas.vandijk','Michael':'Thomas',
 'Dr. Leila Haddad':'Diego Alvarez','Leila Haddad':'Diego Alvarez',
 'Grace Okafor':'Li Wei','grace.okafor':'li.wei','Grace':'Li Wei','Chief Customer and Retail Officer':'Chief Commercial and Customer Officer',
 'Carlos Mendes':'Elena Petrova','carlos.mendes':'elena.petrova','Carlos':'Elena','his own process view':'her own process view',
 'Meera Iyer':'Priya Nair','meera.iyer':'priya.nair','Meera':'Priya',
 'Nina Kohli':'Arjun Mehta','nina.kohli':'arjun.mehta','Nina':'Arjun',
 'Omar Haddad':'Hassan Al-Farsi','omar.haddad':'hassan.alfarsi',
 'Wei Zhang':'Grace Mensah',
 /* plants, customers, order to cash */
 'Mumbai refinery':'Pune cement plant','Houston terminal':'Gary steel works','Rotterdam hub':'Rotterdam chemical site',
 'ex-mumbai':'ex-pune','ex-houston':'ex-gary',
 'Asha Traders':'Asha Cement Dealers','Bay Fuels':'Bay Builders','Coast Mart':'Coast Hardware',
 'Retail station':'Building dealer','Industrial customers':'Project customers','Industrial customer':'Project customer','industrial customer':'project customer',
 "includes('Industrial')":"includes('Project')",'Industrial payment':'Project payment','industrial payment':'project payment','industrial orders':'project orders','industrial bar':'project bar','Industrial days':'Project days','Retail days':'Dealer days','Retail $limit':'Dealer $limit','Industrial $limit':'Project $limit','Retail Station':'Dealer','for retail':'for dealers','for industrial':'for projects','industrial|retail':'project|dealer',
 'Deliver fuel to stations':'Dispatch cement to dealers','Deliver the fuel':'Dispatch the material','Deliver fuel':'Dispatch material','Fuel delivered':'Material dispatched',
 'Automated meter and fuel billing':'Automated weighbridge billing',
 'Order to cash (fuel)':'Order to cash (cement)','Receive the fuel order':'Receive the dealer order','fuel billing':'dealer billing','Fuel billing':'Dealer billing',"startsWith('Fuel')":"startsWith('Dealer')",'fuel orders':'dealer orders','fuel order':'dealer order',
 /* maintenance and the model repository */
 'Maintain refinery equipment':'Maintain crushing equipment','Maintain terminal pumps':'Maintain kiln drives','Maintain wind turbines':'Maintain rolling mills','Report energy loss':'Report output loss',
 'The pump model':'The kiln drive model','the refinery model':'the crusher model',
 'Bill retail fuel customers':'Bill building dealers','Bill industrial customers':'Bill project customers','Bill EV charging sessions':'Bill ready-mix deliveries','Record charging session':'Record pour ticket','Rate session':'Rate ticket',
 'Manage fuel sales orders':'Manage cement sales orders','Plan refinery production':'Plan kiln production','Plan crude supply':'Plan limestone supply','Schedule units':'Schedule kilns','Load tanker':'Load truck',
 'Report pump fault':'Report conveyor fault','Repair pump':'Repair conveyor','Test pump':'Test conveyor','A refinery outage':'A kiln outage',
 'Meter readings in an S3 bucket':'Kiln sensor readings in an S3 bucket','Utility meter to cash.':'Weighbridge to cash.','Read meter':'Weigh truck','Estimate reading':'Reweigh load',
 /* different data, so different answers */
 'build(11,400':'build(41,400','build(23,400':'build(67,400','crew=r()<.45':'crew=r()<.38','?1.35:1':'?1.5:1',"['Sign off safety',30*slow,1]":"['Sign off safety',34*slow,1]",
 'rng(4242)':'rng(5150)'
};
/* exercises whose options differ for this sector */
PACK.patch=function(){
 if(typeof X!=='function')return;
 X('Industry selection','OmniForge makes steel, cement and chemicals. Set the industry so suggestions fit.',[S('i','Industry',['Manufacturing','Energy and utilities','Retail','Banking'])],v=>{const s={'Manufacturing':['Predictive maintenance for kilns and mills','Predictive quality for clinker and steel grades'],'Energy and utilities':['Outage management'],'Retail':['Shelf replenishment'],'Banking':['Loan origination']}[v.i]||['General: automate invoice matching'];return[v.i==='Manufacturing',tb(['Innovation suggestions now shown'],s.map(x=>[x]))]},{i:'Manufacturing'});
};
