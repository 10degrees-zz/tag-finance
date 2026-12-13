const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const source=html.slice(html.indexOf('// Financial core:'),html.indexOf('const sum=financeCore.sum;'));
const f=new Function(source+';return financeCore')();
const d={income:[{amount:1895,done:true}],outgoings:[{amount:549,category:'Car'},{amount:175,category:'Savings'},{amount:695}],opening:0};
const t=f.budget(d);
assert.equal(t.left,476);
assert.equal(t.savings,175);
assert.equal(t.car,549);
assert.equal((t.car/t.i*100).toFixed(1),'29.0');
assert.equal(t.cash,1895);
assert.equal(f.budget({...d,opening:-100}).cash,1795);
assert.equal(f.sum([{amount:300/12}]),25);
assert.equal(f.sum([{amount:0.1},{amount:0.2}]),0.3);
assert.equal(f.sum([{amount:Infinity},{amount:-10},{amount:'bad'}]),0);
assert.deepEqual(f.allocation(1000,[{amount:300},{amount:55},{amount:400},{amount:445}]),{available:1000,committed:1200,free:0,shortfall:200});
assert.equal(f.allocation(1000,[{amount:300}]).free,700);
assert.equal(f.scenario(t,600,549),425);
assert.equal(f.budget(d).left,476);
console.log('13 financial regression assertions passed');

// Exercise the actual application commitment logic with legacy overlapping data.
const script=html.split('<script>')[1].split('</script>')[0];
const saved={months:{'2026-12':{income:[{amount:1895}],outgoings:[{amount:1419}],cars:[]}},lastMonth:'2026-12',pots:[{id:'p1',name:'Emergency',balance:1000}],coverage:{'Car:5':{status:'Covered by savings',potId:'p1',reserve:300}},vehicleReview:{fund:'Emergency',serviceCost:300,motCost:55,repairCost:400}};
const dom={};
const run=new Function('document','localStorage','assert',script+`;const p=state.pots[0];assert.equal(financeCore.allocation(p.balance,commitments(p)).free,245);assert.ok(commitmentIssues().some(x=>x.includes('duplicate')));state.coverage['Car:5'].reserve=0;assert.ok(!commitmentIssues().some(x=>x.includes('duplicate')));state.coverage['Health:0']={status:'Covered by savings',potId:p.id,reserve:445};assert.equal(financeCore.allocation(p.balance,commitments(p)).shortfall,200);state.vehicleReview.fundId='';assert.equal(vehiclePot(),undefined);assert.equal(totals().left,476);`);
run({getElementById:id=>dom[id]??(dom[id]={}),querySelectorAll:()=>[]},{getItem:()=>JSON.stringify(saved),setItem:()=>{}},assert);
console.log('Commitment regression assertions passed');

const scenarioData={months:{'2026-12':{income:[{amount:1895}],outgoings:[{name:'Fuel',category:'Car',amount:150},{name:'Insurance',category:'Car',amount:85},{name:'Rent',category:'Housing',amount:150}],cars:[]}},lastMonth:'2026-12'};
new Function('document','localStorage','assert',script+`;let d=current(),a=replacementRows(d,{},true);assert.equal(sum(a),235);let c={replaceIds:[a[0].id,a[0].id]};assert.equal(sum(replacementRows(d,c,true)),150);assert.equal(financeCore.scenario(totals(),200,sum(replacementRows(d,c,true))),1460);assert.equal(totals().o,385);assert.equal(sum(replacementRows(d,{})),0);`)({getElementById:id=>dom[id]??(dom[id]={}),querySelectorAll:()=>[]},{getItem:()=>JSON.stringify(scenarioData),setItem:()=>{}},assert);
console.log('Scenario replacement assertions passed');

const annualData={months:{'2026-12':{income:[{amount:1895,done:true}],outgoings:[{name:'Servicing',category:'Car',amount:25,freq:'annual',done:true,actual:300},{name:'Fuel',category:'Car',amount:0}],cars:[{name:'Car',mode:'cash',price:1000}]}},lastMonth:'2026-12',pots:[{name:'Emergency',balance:1000}],vehicleReview:{fund:'Emergency',serviceCost:300}};
new Function('document','localStorage','assert',script+`;assert.equal(totals().cash,1595);assert.equal(totals().left,1870);delete current().outgoings[0].actual;assert.equal(totals().annualUnknown,true);assert.equal(totals().cash,1895);assert.ok(!cars().includes('data-cfield="name"'));carEdit=0;assert.ok(cars().includes('data-cfield="name"'));assert.ok(!pots().includes('data-pfield="name"'));potEdit=0;assert.ok(pots().includes('data-pfield="name"'));assert.ok(!plan().includes('data-plan="rent"'));planEdit=true;assert.ok(plan().includes('data-plan="rent"'));assert.ok(!vehicleReview().includes('data-vehicle="service"'));vehicleEdit=true;assert.ok(vehicleReview().includes('data-vehicle="service"'));let p=vehiclePot();p.name='Renamed';assert.equal(vehiclePot(),p);assert.ok(reports().includes('data-chart="0"'));assert.ok(entries('outgoings').includes('Not estimated'));assert.ok(guidancePanel().includes('Fuel'));`)({getElementById:id=>dom[id]??(dom[id]={}),querySelectorAll:()=>[]},{getItem:()=>JSON.stringify(annualData),setItem:()=>{}},assert);
console.log('Annual transactions, editing and guidance assertions passed');

const legacy={months:{'2026-12':{income:[{amount:1895}],outgoings:[{name:'Fuel',category:'Car',amount:150},{name:'Fuel',category:'Car',amount:150}],cars:[]}},lastMonth:'2026-12',coverage:{'Car:2':{status:'Budgeted'},'Car:5':{status:'Budgeted'}}};
new Function('document','localStorage','assert',script+`;assert.equal(budgetLinkIssues().length,2);assert.equal(validateBackup(state),state);for(let b of [{months:[]},{months:{'2026-13':{income:[],outgoings:[],cars:[]}}},{months:{},pots:[{balance:-1}]},{months:{},coverage:{a:{history:'bad'}}}])assert.throws(()=>validateBackup(b));assert.ok(overview().includes('Financial preparedness'));`)({getElementById:id=>dom[id]??(dom[id]={}),querySelectorAll:()=>[]},{getItem:()=>JSON.stringify(legacy),setItem:()=>{}},assert);
console.log('Backup and budget linkage assertions passed');
