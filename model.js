/* AI Transformation Business Case — original synthetic planning model */
(function(root,factory){const v=factory();
  if(typeof module==='object'&&module.exports)module.exports=v;
  else root.BusinessCase=v})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const INITIATIVES=[
 {id:'knowledge',name:'Knowledge assistant',area:'Enterprise support',pool:'Support knowledge lookup (excluding triage)',selected:true,volume:120000,minutes:7,rate:42,effect:.75,cash:.45,adoption:[.45,.70,.85],setup:110000,opex:55000,owner:'Support operations lead',kpi:'Median time to locate approved answer',verification:'Time study across comparable cases; reconcile approved contractor/overtime reduction with finance.',risk:'Incorrect retrieval or stale sources',gate:'Approved source index, test set, abstention and human escalation'},
 {id:'workflow',name:'Workflow orchestration',area:'Service delivery',pool:'Distinct administrative ticket routing tasks',selected:true,volume:60000,minutes:9,rate:45,effect:.85,cash:.55,adoption:[.35,.60,.80],setup:90000,opex:48000,owner:'Service delivery lead',kpi:'Manual triage minutes per eligible task',verification:'Sample pre/post task effort, review exceptions and validate budget-line changes.',risk:'Incorrect routing, escalation or automation drift',gate:'Policy tests, override, exception monitoring and rollback'},
 {id:'onboarding',name:'Onboarding enablement',area:'Customer success',pool:'Onboarding administration (not support contacts)',selected:false,volume:15000,minutes:18,rate:44,effect:.8,cash:.25,adoption:[.35,.65,.80],setup:65000,opex:30000,owner:'Customer success lead',kpi:'Preparation minutes per onboarding task',verification:'Matched cohorts and quality checks; separate capacity from documented avoided external cost.',risk:'Low adoption, reduced customer context',gate:'Pilot with opt-out, quality checks and adoption baseline'},
 {id:'governance',name:'AI assurance and controls',area:'Risk & compliance',pool:'Governance evidence preparation (non-support workload)',selected:true,volume:10000,minutes:12,rate:50,effect:.8,cash:.2,adoption:[.50,.75,.90],setup:35000,opex:22000,owner:'AI governance lead',kpi:'Evidence preparation time per review',verification:'Capture effort baseline and ledger approval; verify actual paid hours avoided.',risk:'Missing approvals, incomplete evidence',gate:'Independent review, incident process, access and audit controls'}
];
const SCENARIOS={downside:{name:'Downside',adoption:.75,effect:.80,cash:.65,setup:1.15,opex:1.15,volume:.9},base:{name:'Expected',adoption:1,effect:1,cash:1,setup:1,opex:1,volume:1},upside:{name:'Upside',adoption:1.12,effect:1.10,cash:1.10,setup:.95,opex:.95,volume:1.05}};
const DEFAULT={discount:8,setupBudget:250000,runBudget:150000,annualGrowth:2,costInflation:3,governanceGate:true,financeGate:false,qualityGate:false,initiatives:INITIATIVES.map(x=>({...x,adoption:[...x.adoption]}))};
const clone=()=>JSON.parse(JSON.stringify(DEFAULT));
const clamp=(v,min=0,max=1)=>Math.min(max,Math.max(min,v));
function model(config=DEFAULT,scenario='base'){
 const s=SCENARIOS[scenario];if(!s)throw Error('Unknown scenario');
 const active=config.initiatives.filter(p=>p.selected), initial=active.reduce((a,p)=>a+p.setup*s.setup,0);
 const project=active.map(p=>{const setup=p.setup*s.setup;const years=[0,1,2].map(y=>{
  const volume=p.volume*s.volume*Math.pow(1+config.annualGrowth/100,y),adoption=clamp(p.adoption[y]*s.adoption),effect=clamp(p.effect*s.effect),cashFraction=clamp(p.cash*s.cash);
  const grossHours=volume*p.minutes/60*adoption*effect,capacity=grossHours*p.rate,cash=capacity*cashFraction,noncash=capacity-cash,opex=p.opex*s.opex*Math.pow(1+config.costInflation/100,y);
  return {year:y+1,volume,adoption,effect,cashFraction,hours:grossHours,capacity,cash,noncash,opex,net:cash-opex};
 });
 const net=-setup+years.reduce((a,x)=>a+x.net/Math.pow(1+config.discount/100,x.year),0);
 return {...p,setupApplied:setup,years,npv:net};
 });
 const rows=[0,1,2].map(y=>{let row={year:y+1,hours:0,capacity:0,cash:0,noncash:0,opex:0,net:0};
   project.forEach(p=>{for(let k of Object.keys(row))if(k!=='year')row[k]+=p.years[y][k]});
   return row;
 });
 let cumul=-initial,payback=initial===0?0:null;
 rows.forEach(r=>{let prior=cumul;
   cumul+=r.net;
   r.cumulative=cumul;
   r.discounted=r.net/Math.pow(1+config.discount/100,r.year);
   if(payback===null&&prior<0&&cumul>=0&&r.net>0)payback=(r.year-1)*12+(-prior/r.net)*12;
 });
 const sum=k=>rows.reduce((a,r)=>a+r[k],0),cash=sum('cash'),operating=sum('opex'),totalCost=initial+operating,net=cash-totalCost,npv=-initial+sum('discounted'),roi=totalCost>0?net/totalCost:null;
 const runMax=Math.max(0,...rows.map(x=>x.opex)),dependencies=active.every(p=>p.id==='governance'||active.some(x=>x.id==='governance'));
 const gates=[
 {name:'Investment scope selected',pass:active.length>0,reason:'Select one or more distinct effort pools.'},
 {name:'Upfront funding envelope',pass:initial<=config.setupBudget,reason:'Scenario setup cost compared with the funding cap.'},
 {name:'Annual run-rate envelope',pass:runMax<=config.runBudget,reason:'Highest recurring year compared with annual cap.'},
 {name:'Governance dependency',pass:dependencies&&config.governanceGate,reason:'Governance enabler selected and scope/control gate assumed.'},
 {name:'Positive scenario NPV',pass:npv>0,reason:'Discounted modelled cash flows exceed setup cost.'},
 {name:'Finance validation',pass:config.financeGate,reason:'Budget owner attests cash conversion, baseline, and non-overlap; synthetic switch only.'},
 {name:'Quality and safety validation',pass:config.qualityGate,reason:'Pilot evaluation, escalation and customer outcomes; synthetic switch only.'}
 ];
 return {scenario:s.name,initial,rows,project,cash,operating,totalCost,net,npv,roi,payback,runMax,hours:sum('hours'),capacity:sum('capacity'),noncash:sum('noncash'),gates,eligible:gates.every(g=>g.pass),activeCount:active.length};
}
function summary(config,scenario='base'){let a=model(config,scenario);
  const euros=v=>new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(v);
  return '# Illustrative AI transformation investment brief\n\nScenario: '+a.scenario+' | Horizon: 3 years | Discount rate: '+config.discount+'%\n\n**Independent fictional planning exercise — no investment approval or realised savings.**\n\n## Financial case\n- Upfront: '+euros(a.initial)+'\n- Recurring three-year spend: '+euros(a.operating)+'\n- Hypothetical cash-convertible benefit: '+euros(a.cash)+'\n- Additional non-cash capacity value (excluded from ROI/NPV): '+euros(a.noncash)+'\n- NPV: '+euros(a.npv)+'\n- ROI: '+(a.roi===null?'Not defined':(a.roi*100).toFixed(1)+'%')+'\n- Undiscounted interpolated payback: '+(a.payback===null?'Not reached in 36 months':a.payback.toFixed(1)+' months')+'\n\n## Workstreams\n'+a.project.map(p=>'- '+p.name+': '+p.owner+' | KPI: '+p.kpi+' | NPV '+euros(p.npv)+' | Validation: '+p.verification).join('\n')+'\n\n## Review gates\n'+a.gates.map(g=>'- ['+(g.pass?'x':' ')+'] '+g.name+' — '+g.reason).join('\n')+'\n\nDecision status: '+(a.eligible?'Model gates satisfied; formal approval still required.':'Further validation / redesign required.')+'\n\nFinance must confirm independently attributable benefits and evidence of budget-line reductions before claiming actual cash savings. No headcount or employment decision is automated. Quality, privacy and human review remain mandatory.\n';
}
function csv(config,scenario='base'){let a=model(config,scenario);
  let rows=[['workstream','year','volume','adoption_fraction','effective_minutes_saved_fraction','released_hours','gross_capacity_eur','assumed_cash_eur','noncash_capacity_eur','opex_eur','net_cash_eur','setup_eur']];
  for(let p of a.project){rows.push([p.name,0,0,0,0,0,0,0,0,0,-p.setupApplied,p.setupApplied]);
    p.years.forEach(r=>rows.push([p.name,r.year,r.volume,r.adoption,r.effect,r.hours,r.capacity,r.cash,r.noncash,r.opex,r.net,0]));
  }return rows.map(r=>r.map(v=>'"'+String(typeof v==='number'?Math.round(v*10000)/10000:v).replace(/"/g,'""')+'"').join(',')).join('\r\n');
}
return {INITIATIVES,SCENARIOS,DEFAULT,clone,model,summary,csv};
});
