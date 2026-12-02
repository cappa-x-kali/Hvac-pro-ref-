import {validCurrentRange} from '../packages/mobile/data/manufacturer-specs.ts';
import assert from 'node:assert/strict';
import {manufacturerSpecFor,manufacturerSpecs} from '../packages/mobile/data/manufacturer-specs.ts';
const s=manufacturerSpecs[0];
assert.equal(manufacturerSpecFor(s)?.mcaOutdoor,10);
assert.equal(manufacturerSpecFor({...s,outdoor:'MUZ-GS12NAH-U1'}),undefined);
assert.equal(manufacturerSpecFor({...s,brandId:'other'}),undefined);
assert.equal(manufacturerSpecFor({...s,outdoor:undefined}),undefined);
assert.equal(manufacturerSpecFor({...s,indoor:'msz-gs12na-u1'}),s);
console.log('Manufacturer exact pair matching PASS');

const gs09=manufacturerSpecs[1];
assert.equal(manufacturerSpecFor(gs09),gs09);
assert.equal(manufacturerSpecFor({...gs09,outdoor:s.outdoor}),undefined);
for(const mode of [gs09.performance.cooling,gs09.performance.heating]) assert.ok(mode.minW <= mode.ratedW && mode.ratedW <= mode.maxW);
assert.equal(gs09.performance.heating.maxW,1750);
console.log('GS09 performance and exact matching PASS');

assert.deepEqual(s.performance.cooling,{outdoorC:35,minW:210,ratedW:920,maxW:1860});
assert.deepEqual(s.performance.heating,{outdoorC:8.3,minW:240,ratedW:830,maxW:2020});
console.log('GS12 verified power ranges PASS');

import {thermistorsFor} from '../packages/mobile/data/manufacturer-specs.ts';
for (const model of manufacturerSpecs.slice(0,2)) assert.deepEqual(thermistorsFor(model).map(t=>[t.id,t.connector,t.pins]), [['RT61','CN641','1–2'],['RT62','CN641','3–4'],['RT64','CN642','1–2'],['RT65','CN643','1–2'],['RT68','CN644','1–3']]);
assert.equal(thermistorsFor({...s,outdoor:'MUZ-GS18NAHZ-U1'}),undefined);
console.log('GS09/12 thermistor mapping PASS');

assert.deepEqual(manufacturerSpecFor(s).compressorWinding,{minOhm:1.66,maxOhm:2.26,minC:-10,maxC:40,page:66});
assert.deepEqual(manufacturerSpecFor(gs09).compressorWinding,{minOhm:1.60,maxOhm:2.17,minC:-10,maxC:40,page:66});
assert.equal(manufacturerSpecFor({...gs09,outdoor:s.outdoor})?.compressorWinding,undefined);
console.log('GS09/12 compressor winding criteria PASS');
import {boardConnectorsFor} from '../packages/mobile/data/manufacturer-specs.ts';
for (const model of manufacturerSpecs.slice(0,2)) assert.deepEqual(boardConnectorsFor(model).map(c=>c.id), ['CN724','CN932','CN931','CN721','CN64']);
assert.equal(boardConnectorsFor({...s,outdoor:'MUZ-GS18NAHZ-U1'}),undefined);
console.log('GS09/12 board connector mapping PASS');

for (const model of manufacturerSpecs.slice(0,2)) assert.deepEqual(manufacturerSpecFor(model).componentResistance,{page:67,minC:-10,maxC:40,lev:{minOhm:37,maxOhm:54,pairs:['RED–ORN','RED–WHT','RED–BLU','RED–YLW']},defrostHeater:{minOhm:349,maxOhm:428}});
assert.equal(manufacturerSpecFor({...s,outdoor:'MUZ-GS18NAHZ-U1'})?.componentResistance,undefined);
console.log('GS09/12 LEV and defrost heater resistance PASS');

const gs18=manufacturerSpecs[2];
assert.equal(manufacturerSpecFor(gs18),gs18);
assert.equal(gs18.mcaOutdoor,18);
assert.equal(gs18.mocpOutdoor,20);
assert.equal(gs18.fanOutdoorFLA,0.93);
assert.deepEqual(gs18.performance.heating,{outdoorC:8.3,minW:400,ratedW:1340,maxW:4000});
assert.deepEqual(gs18.performance.cooling,{outdoorC:35,minW:330,ratedW:1340,maxW:2150});
assert.equal(thermistorsFor(gs18),undefined);
assert.equal(boardConnectorsFor(gs18),undefined);
assert.equal(gs18.componentResistance,undefined);

console.log('GS18 official data and diagnostic isolation PASS');
const gs15=manufacturerSpecs[3];
assert.equal(manufacturerSpecFor(gs15),gs15);
assert.deepEqual([gs15.mcaOutdoor,gs15.mocpOutdoor,gs15.mcaIndoor,gs15.fanIndoorFLA,gs15.fanOutdoorFLA],[10,15,1,0.75,0.5]);
assert.deepEqual(gs15.performance.cooling,{outdoorC:35,minW:210,ratedW:1100,maxW:2020});
assert.deepEqual(gs15.performance.heating,{outdoorC:8.3,minW:240,ratedW:1140,maxW:2030});
assert.equal(thermistorsFor(gs15),undefined);
assert.equal(boardConnectorsFor(gs15),undefined);
assert.equal(gs15.componentResistance,undefined);

assert.equal(manufacturerSpecFor({...gs15,outdoor:'MUZ-GS15NAH-U1'}),undefined);
console.log('GS15 official data and diagnostic isolation PASS');
const gs24=manufacturerSpecs[4];
assert.equal(manufacturerSpecFor(gs24),gs24);
assert.deepEqual([gs24.mcaOutdoor,gs24.mocpOutdoor,gs24.mcaIndoor,gs24.fanIndoorFLA,gs24.fanOutdoorFLA],[18,20,1,0.73,0.93]);
assert.deepEqual(gs24.performance.cooling,{outdoorC:35,minW:570,ratedW:1780,maxW:4000});
assert.deepEqual(gs24.performance.heating,{outdoorC:8.3,minW:520,ratedW:1540,maxW:4050});
assert.equal(thermistorsFor(gs24),undefined);
assert.equal(boardConnectorsFor(gs24),undefined);
assert.equal(gs24.componentResistance,undefined);

assert.equal(manufacturerSpecFor({...gs24,outdoor:'MUZ-GS24NAH-U1'}),undefined);
console.log('GS24 official data and diagnostic isolation PASS');
for (const [i,mca,mocp,rla] of [[5,12.3,15,12],[6,12.3,15,12],[7,18.8,20,18.25],[8,19.8,20,18.25]]) {
 const d=manufacturerSpecs[i]; assert.equal(manufacturerSpecFor(d),d); assert.deepEqual([d.mcaOutdoor,d.mocpOutdoor,d.compressorRLA],[mca,mocp,rla]); assert.equal(d.mcaIndoor,undefined); assert.equal(thermistorsFor(d),undefined); assert.equal(boardConnectorsFor(d),undefined); assert.equal(manufacturerSpecFor({...d,outdoor:'RXM00WVJU9'}),undefined);
}
console.log('Daikin Atmosphera exact pair and electrical ratings PASS');
for (const [i,cr,hr] of [[9,2.5,3.3],[10,3.8,4.7]]) {
 const f=manufacturerSpecs[i]; assert.equal(manufacturerSpecFor(f),f); assert.deepEqual([f.operatingCurrent.coolingRated,f.operatingCurrent.heatingRated,f.operatingCurrent.coolingMax,f.operatingCurrent.heatingMax],[cr,hr,9.4,10.9]); assert.equal(thermistorsFor(f),undefined); assert.equal(manufacturerSpecFor({...f,outdoor:f.outdoor.replace('LZAS','LZAH')}),undefined);
}
console.log('Fujitsu exact pair and operating current PASS');
for (const [i,c,h,mca,mocp] of [[11,5.9,7.6,11,15],[12,5.9,7.8,11,15],[13,12.5,16,23,25],[14,14,21.5,25.5,30]]) {
 const g=manufacturerSpecs[i]; assert.equal(manufacturerSpecFor(g),g); assert.deepEqual([g.ratedCurrent.cooling,g.ratedCurrent.heating,g.mcaOutdoor,g.mocpOutdoor],[c,h,mca,mocp]); assert.equal(thermistorsFor(g),undefined); assert.equal(manufacturerSpecFor({...g,outdoor:g.outdoor.replace('R32','')}),undefined);
}
console.log('Gree exact pairs and model-specific rated currents and protection PASS');

const moov = manufacturerSpecs.filter(s=>s.brandId==='moovair');
assert.equal(moov.length,8);
assert.equal(new Set(moov.map(s=>s.indoor+':'+s.outdoor)).size,8);
for(const s of moov){assert.equal(manufacturerSpecFor(s),s);assert.equal(s.mcaOutdoor,undefined);assert.equal(s.mocpOutdoor,undefined);assert.equal(thermistorsFor(s),undefined);assert.ok(s.thermalCapacity.coolingMin<s.thermalCapacity.coolingMax);assert.ok(s.thermalCapacity.heatingMin<s.thermalCapacity.heatingMax);assert.equal(manufacturerSpecFor({...s,outdoor:s.outdoor.replace('MSHEA','MSHMA')}),undefined);}
console.log('Moovair eight exact pairs and unknown electrical values PASS');
const leto = manufacturerSpecs.filter(s=>s.brandId==='senville');
assert.equal(leto.length,2);
assert.deepEqual(leto.map(s=>[s.voltage,s.mcaOutdoor,s.maxFuse,s.mocpOutdoor]),[['115 V',18,20,undefined],['208/230 V',12,15,undefined]]);
assert.deepEqual(leto[0].ratedCurrent,{cooling:6.26,heating:8.7});
assert.equal(leto[1].ratedCurrent,undefined);
assert.equal(manufacturerSpecFor({...leto[0],outdoor:leto[1].outdoor}),undefined);
console.log('Senville voltage variants and fuse distinction PASS');

// Global registry invariants, including future entries.
const keys = new Set();
for (const s of manufacturerSpecs) {
 const key = [s.brandId,s.indoor,s.outdoor].join('|');
 assert.ok(!keys.has(key), `Duplicate pair: ${key}`); keys.add(key);
 assert.equal(manufacturerSpecFor(s),s);
 assert.equal(manufacturerSpecFor({...s,brandId:'unknown'}),undefined);
 assert.equal(manufacturerSpecFor({...s,outdoor:undefined}),undefined);
 assert.equal(manufacturerSpecFor({...s,indoor:' '+s.indoor.toLowerCase()+' ',outdoor:s.outdoor.toLowerCase()}),s);
 assert.equal(new URL(s.url).protocol,'https:');
 assert.ok(s.revision && s.market);
 const gs = s.brandId==='mitsubishi' && ['MSZ-GS09NA-U1','MSZ-GS12NA-U1'].includes(s.indoor) && !!s.componentResistance;
 assert.equal(!!thermistorsFor(s),gs); assert.equal(!!boardConnectorsFor(s),gs);
 for (const k of ['mcaOutdoor','mocpOutdoor','maxFuse','mcaIndoor','fanIndoorFLA','fanOutdoorFLA','compressorRLA']) if(s[k]!==undefined) assert.ok(Number.isFinite(s[k]) && s[k]>0, `${key}: ${k}`);
 if(s.mcaOutdoor!==undefined && s.mocpOutdoor!==undefined) assert.ok(s.mcaOutdoor<=s.mocpOutdoor,key);
}
console.log(`Global registry invariants PASS (${keys.size} exact pairs)`);

// Validate numeric ranges without inventing missing operating values.
for (const s of manufacturerSpecs) {
 const positive = (v, label) => assert.ok(Number.isFinite(v) && v > 0, `${s.indoor}: ${label}`);
 if (s.page !== undefined) assert.ok(Number.isInteger(s.page) && s.page > 0);
 if (s.operatingCurrent) {
  for (const [k,v] of Object.entries(s.operatingCurrent)) positive(v,k);
  for (const mode of ['cooling','heating']) assert.ok(validCurrentRange(s.operatingCurrent[mode+'Min'], s.operatingCurrent[mode+'Rated'], s.operatingCurrent[mode+'Max']));
 }
 if (s.ratedCurrent) for (const [k,v] of Object.entries(s.ratedCurrent)) positive(v,k);
 if (s.performance) for (const mode of ['cooling','heating']) {
  const p=s.performance[mode];
  for(const k of ['minW','ratedW','maxW']) positive(p[k],k);
  assert.ok(p.minW <= p.ratedW && p.ratedW <= p.maxW);
  assert.ok(Number.isFinite(p.outdoorC));
 }
 if (s.thermalCapacity) {
  for(const [k,v] of Object.entries(s.thermalCapacity)) positive(v,k);
  assert.ok(s.thermalCapacity.coolingMin <= s.thermalCapacity.coolingMax);
  assert.ok(s.thermalCapacity.heatingMin <= s.thermalCapacity.heatingMax);
 }
 if (s.maxFuse !== undefined && s.mcaOutdoor !== undefined) assert.ok(s.mcaOutdoor <= s.maxFuse);
}
console.log('Operating current, power, thermal capacity and fuse consistency PASS');

// Coverage is based on explicit fields, never inferred from MCA, RLA or supply Hz.
import {manufacturerCoverage} from '../packages/mobile/data/manufacturer-specs.ts';
assert.deepEqual(manufacturerCoverage(), {pairs:206, brands:50, ratedCurrent:70, maximumCurrent:10, minimumCurrent:0, compressorFrequency:0, compressorFrequencyPartial:0, mca:165});

const f15 = manufacturerSpecFor({brandId:"fujitsu",indoor:"ASUG15LZAS",outdoor:"AOUG15LZAS1"});
assert.deepEqual(f15.operatingCurrent,{coolingRated:4.8,coolingMax:9.9,heatingRated:5.2,heatingMax:13.4,starting:5.2});
assert.equal(f15.mcaOutdoor,16.5); assert.equal(f15.mocpOutdoor,20);
assert.equal(manufacturerSpecFor({...f15,outdoor:"AOUG15LZAH1"}),undefined);

for (const [c,cr,cm,hr,hm] of [["09",2.5,9.4,3.3,11.9],["12",3.8,9.4,4.7,11.9],["15",4.8,9.9,5.2,14.4]]) {
 const m={brandId:"fujitsu",indoor:`ASUH${c}KZAS`,outdoor:`AOUH${c}KZAH1`};
 const s=manufacturerSpecFor(m); assert.deepEqual(s.operatingCurrent,{coolingRated:cr,coolingMax:cm,heatingRated:hr,heatingMax:hm});
 assert.equal(manufacturerSpecFor({...m,outdoor:`AOUG${c}LZAS1`}),undefined);
 assert.equal(s.mcaOutdoor,undefined);
}
console.log("Orion XLTH exact pairs PASS");

import {currentCoverageFor} from '../packages/mobile/data/manufacturer-specs.ts';
assert.deepEqual(currentCoverageFor({}), {rated:false,maximum:false,minimum:false});
assert.equal(currentCoverageFor({operatingCurrent:{coolingMax:9}}).maximum,false);
assert.equal(currentCoverageFor({operatingCurrent:{coolingMax:9,heatingMax:NaN}}).maximum,false);
assert.equal(currentCoverageFor({operatingCurrent:{coolingMin:0,heatingMin:2}}).minimum,false);
assert.equal(currentCoverageFor({ratedCurrent:{cooling:3,heating:4}}).rated,true);
assert.equal(currentCoverageFor({operatingCurrent:{coolingMin:1,heatingMin:2}}).minimum,true);
console.log('Partial current coverage: 6 cases PASS');
import {operatingAmpsFor, formatOperatingAmps} from '../packages/mobile/data/manufacturer-specs.ts';
assert.equal(operatingAmpsFor({}).coolingMin,'N/D');
assert.equal(operatingAmpsFor({ratedCurrent:{cooling:5.9}}).coolingRated,'5.9 A');
assert.equal(operatingAmpsFor({operatingCurrent:{heatingMin:1.2}}).heatingMin,'1.2 A');
assert.equal(operatingAmpsFor({operatingCurrent:{coolingMax:9.4}}).coolingMax,'9.4 A');
assert.equal(operatingAmpsFor({operatingCurrent:{starting:3.3}}).starting,'3.3 A');
for(const v of [undefined,NaN,Infinity,0,-1,'3']) assert.equal(formatOperatingAmps(v),'N/D');
assert.equal(operatingAmpsFor({mcaOutdoor:15}).coolingMax,'N/D');
console.log('Operating current display: 12 cases PASS');
import {compressorFrequencyFor} from '../packages/mobile/data/manufacturer-specs.ts';
for(const s of [{frequency:60},{compressorFrequency:{}},{compressorFrequency:{minHz:90,maxHz:20}},{compressorFrequency:{minHz:0,maxHz:90}},{compressorFrequency:{minHz:10,maxHz:Infinity}}]) assert.deepEqual(compressorFrequencyFor(s),{documented:false,label:'N/D'});
assert.deepEqual(compressorFrequencyFor({compressorFrequency:{minHz:10,maxHz:90}}),{documented:true,label:'10–90 Hz'});
console.log('Compressor frequency validation: 7 cases PASS (synthetic values only)');

for (const args of [[],[1],[undefined,3],[undefined,undefined,5],[1,undefined,5],[1,3,5],[3,3,3]]) assert.equal(validCurrentRange(...args),true);
for (const args of [[5,3],[5,undefined,3],[1,5,3],[0],[NaN],[Infinity],[-1]]) assert.equal(validCurrentRange(...args),false);
console.log('Partial current range validation: 14 cases PASS');
// Coverage must match the individual values actually displayed.
for (const s of [
 {operatingCurrent:{coolingRated:3},ratedCurrent:{heating:4}},
 {operatingCurrent:{heatingRated:4},ratedCurrent:{cooling:3}},
 {operatingCurrent:{coolingRated:NaN},ratedCurrent:{cooling:3,heating:4}},
 {operatingCurrent:{heatingRated:0},ratedCurrent:{cooling:3,heating:4}},
 {},
]) {
 const a=operatingAmpsFor(s);
 assert.equal(currentCoverageFor(s).rated,a.coolingRated!=='N/D' && a.heatingRated!=='N/D');
}
for(const s of manufacturerSpecs){
 const a=operatingAmpsFor(s), c=currentCoverageFor(s);
 for(const [k,suffix] of [['rated','Rated'],['maximum','Max'],['minimum','Min']]) assert.equal(c[k],a['cooling'+suffix]!=='N/D' && a['heating'+suffix]!=='N/D');
}
console.log('Coverage/display consistency: 5 synthetic cases and all catalog pairs PASS');

assert.deepEqual(compressorFrequencyFor({compressorFrequency:{minHz:10}}),{documented:false,label:'Min. 10 Hz · Max. N/D'});
assert.deepEqual(compressorFrequencyFor({compressorFrequency:{maxHz:90}}),{documented:false,label:'Min. N/D · Max. 90 Hz'});
assert.deepEqual(compressorFrequencyFor({compressorFrequency:{minHz:NaN}}),{documented:false,label:'N/D'});
console.log('Partial compressor frequency display: 3 cases PASS');

import {compressorFrequencyCoverageFor} from '../packages/mobile/data/manufacturer-specs.ts';
for (const [s, expected] of [[{frequency:60},'missing'],[{compressorFrequency:{minHz:10}},'partial'],[{compressorFrequency:{maxHz:90}},'partial'],[{compressorFrequency:{minHz:10,maxHz:90}},'complete'],[{compressorFrequency:{minHz:90,maxHz:10}},'missing'],[{compressorFrequency:{minHz:10,maxHz:NaN}},'missing']]) assert.equal(compressorFrequencyCoverageFor(s),expected);
console.log('Compressor frequency coverage: 6 synthetic cases PASS');

import {manufacturerCoverageByBrand} from '../packages/mobile/data/manufacturer-specs.ts';
const grouped = manufacturerCoverageByBrand();
assert.equal(grouped.length, manufacturerCoverage().brands);
for (const key of ['pairs','ratedCurrent','maximumCurrent','minimumCurrent','compressorFrequency','compressorFrequencyPartial','mca']) assert.equal(grouped.reduce((n,r)=>n+r[key],0),manufacturerCoverage()[key]);
console.log('Per-brand coverage: 8 reconciliation assertions PASS');
console.table(grouped);

import {manufacturerCoverageForCatalog} from '../packages/mobile/data/manufacturer-specs.ts';
import {readFileSync as readCatalog} from 'node:fs';
const brandSource = readCatalog(new URL('../packages/mobile/data/brands.ts',import.meta.url),'utf8');
const ids = [...brandSource.matchAll(/^\s*id: "([^"]+)", name:/gm)].map(m=>m[1]);
assert.equal(ids.length,50);
assert.equal(new Set(ids).size,ids.length);
const full = manufacturerCoverageForCatalog(ids);
assert.equal(full.length,50);
assert.equal(full.filter(r=>r.pairs===0).length,0);
assert.equal(full.reduce((n,r)=>n+r.pairs,0),206);
assert.deepEqual(manufacturerCoverageForCatalog([]),grouped);
assert.deepEqual(manufacturerCoverageForCatalog([...ids,...ids]),full);
for(const row of full.filter(r=>r.pairs===0)) for(const [key,value] of Object.entries(row)) if(key!=='brandId') assert.equal(value,0);
console.log('Full catalog coverage PASS: 50 brands, 206 enriched pairs');
const airTempo = manufacturerSpecs.filter(s => s.brandId === 'airtempo');
assert.deepEqual(airTempo.map(s => [s.indoor, s.outdoor, s.ratedPerformance.cooling95F, s.ratedPerformance.seer2]), [
 ['ATCB12K454B-I', 'ATCB12K454B-O', 12000, 25],
 ['ATCB18K454B-I', 'ATCB18K454B-O', 18000, 23.5],
 ['ATCB24K454B-I', 'ATCB24K454B-O', 24000, 22.5],
]);
for (const row of airTempo) {
 assert.equal(manufacturerSpecFor(row), row);
 assert.equal(manufacturerSpecFor({...row, outdoor: row.outdoor + '*'}), undefined);
 assert.equal(row.frequency, undefined);
 assert.equal(row.ratedPerformance.coolingMin, undefined);
}
assert.equal(manufacturerSpecFor({...airTempo[0], outdoor: airTempo[1].outdoor}), undefined);

for (const [c,mca,mop,lra,coolingRLA,heatingRLA] of [['090',10,15,7.5,7,7],['120',10,15,7.5,7,7],['181',19,30,17,12.6,14.3]]) {
 const s=manufacturerSpecFor({brandId:'lg',indoor:`LSN${c}HSV5`,outdoor:`LSU${c}HSV5`});
 assert.equal(s.mcaOutdoor,mca); assert.equal(s.mocpOutdoor,mop); assert.equal(s.protectionLabel,'MOP'); assert.deepEqual(s.compressorRatings,{lra,coolingRLA,heatingRLA});
 assert.equal(s.ratedCurrent?.cooling, c === '181' ? 13.42 : 7.8);
}
const ls180=manufacturerSpecFor({brandId:'lg',indoor:'LSN180HSV5',outdoor:'LSU180HSV5'});
assert.deepEqual([ls180.mcaOutdoor,ls180.mocpOutdoor],[13,20]);
assert.deepEqual(ls180.ratedCurrent,{cooling:10.25,heating:10.25});
assert.equal(ls180.compressorRatings,undefined);
assert.equal(ls180.fanIndoorFLA,undefined);
assert.equal(ls180.fanOutdoorFLA,undefined);
assert.equal(manufacturerSpecFor({...ls180,outdoor:'LSU181HSV5'}),undefined);
assert.equal(manufacturerSpecFor({...ls180,indoor:'LSN181HSV5'}),undefined);
console.log('LG HSV5 exact pairs PASS');

const carrier = manufacturerSpecs.filter(s => s.brandId === 'carrier');
assert.deepEqual(carrier.map(s => [s.indoor, s.outdoor, s.mcaOutdoor, s.mocpOutdoor, s.mcaIndoor, s.compressorRLA]), [
 ['40MUAAQ18XA3', '38MURAQ18AB3', 16, 20, 2.5, 10],
 ['40MUAAQ24XA3', '38MURAQ24AB3', 20.5, 35, 4, 15],
 ['40MUAAQ30XA3', '38MURAQ30AB3', 23, 35, 4.5, 16.5],
 ['40MUAAQ36XA3', '38MURAQ36AB3', 41, 50, 5, 32],
 ['40MUAAQ48XA3', '38MURAQ48AB3', 42, 50, 7.5, 33],
 ['40MUAAQ60XA3', '38MURAQ60AB3', 42, 60, 9, 28],
]);
for (const spec of carrier) {
 assert.equal(manufacturerSpecFor({...spec, outdoor: spec.outdoor.replace('AB3', 'AA3')}), undefined);
 assert.equal(operatingAmpsFor(spec).heatingRated, 'N/D');
}
console.log('Carrier Crossover High Heat exact pairs PASS');

const bryant = manufacturerSpecs.filter(s => s.brandId === 'bryant');
assert.deepEqual(bryant.map(s => [s.mcaOutdoor,s.mocpOutdoor,s.mcaIndoor,s.compressorRLA]), [
 [16,20,2.5,10],[20.5,35,4,15],[23,35,4.5,16.5],[41,50,5,32],[42,50,7.5,33],[42,60,9,28],
]);
for (const s of bryant) {
 assert.match(s.url, /BR-01/);
 assert.equal(manufacturerSpecFor({...s, outdoor:s.outdoor.replace('AB3','AA3')}), undefined);
 assert.equal(operatingAmpsFor(s).coolingRated,'N/D');
}
const bosch = manufacturerSpecs.filter(s => s.brandId === 'bosch' && 'compressorLRA' in s);
assert.deepEqual(bosch.map(s => [s.indoor,s.outdoor,s.mcaIndoor,s.mcaOutdoor,s.mocpOutdoor,s.compressorLRA,s.ahriPerformance.coolingBtuh]), [
 ['BVA-24WN1-M20','BOVA-36HDN1-M20G',3.3,26.3,45,44,24000],
 ['BVA-36WN1-M20','BOVA-36HDN1-M20G',3.8,26.3,45,44,34600],
 ['BVA-48WN1-M20','BOVA-60HDN1-M20G',5.7,38.8,60,52,47500],
 ['BVA-60WN1-M20','BOVA-60HDN1-M20G',5.7,38.8,60,52,54500],
]);
assert.equal(manufacturerSpecFor({...bosch[0], outdoor:bosch[2].outdoor}),undefined);
for (const s of bosch) assert.equal(operatingAmpsFor(s).heatingRated,'N/D');
console.log('Bryant Preferred and Bosch IDS 2.0 exact pairs PASS');

const arcoaire = manufacturerSpecs.filter(s => s.brandId === 'arcoaire');
assert.deepEqual(arcoaire.map(s => [s.voltage, s.mcaOutdoor, s.mocpOutdoor, s.mcaIndoor]),
 [['115 V',15,20,0.3],['208/230 V',9,15,0.2],['208/230 V',9,15,0.2],['208/230 V',17,25,0.22],
  ['208/230 V',20,30,0.25],['208/230 V',20,30,0.5],['208/230 V',25,35,0.5]]);
assert.equal(manufacturerSpecFor({...arcoaire[0], outdoor: arcoaire[2].outdoor}),undefined);
const connected = manufacturerSpecs.filter(s => s.brandId === 'bosch' && 'seer2' in s.ahriPerformance);
assert.deepEqual(connected.map(s => [s.ahriPerformance.coolingBtuh,s.ahriPerformance.seer2,s.mcaOutdoor,s.mocpOutdoor]),
 [[24000,20,26.3,45],[34200,19,26.3,45],[47000,18.5,38.8,60],[52000,18,38.8,60]]);
for (const s of connected) {
 assert.equal(s.compressorLRA,undefined);
 assert.equal(s.ahriPerformance.seer,undefined);
 assert.equal(operatingAmpsFor(s).heatingRated,'N/D');
}
console.log('Arcoaire voltage variants and Bosch BOVB20 SEER2 pairs PASS');

assert.deepEqual(arcoaire.map(s => [s.refrigerantPiping.maxLengthFt,s.refrigerantPiping.maxLiftFt,s.refrigerantPiping.factoryChargeOz,s.compressorRLA]), [
 [82,32,undefined,10.5],[82,32,52.96,5.3],[82,32,52.96,5.7],[98,66,68.8,12.3],
 [98,66,91.68,14],[164,82,96.96,15],[164,82,119.84,17],
]);
for(const s of arcoaire) {
 assert.equal(s.serviceSpecification.table,2);
 assert.equal(operatingAmpsFor(s).heatingRated,'N/D');
}
console.log('Arcoaire service manual piping and unresolved 115 V charge PASS');

for (const size of ['12','18','24']) {
 const s = manufacturerSpecFor({brandId:'gree',indoor:`SAP${size}HP230V1R32AH`,outdoor:`SAP${size}HP230V1R32AO`});
 assert.match(s.url,new RegExp(`submittal-${size}mbh`));
 assert.equal(s.page,2);
 assert.deepEqual(s.supplyRange,{minV:187,maxV:253});
}
assert.deepEqual(leto[0].supplyRange,{minV:103.5,maxV:126.5});
assert.deepEqual(leto[0].ratedInputW,{cooling:720,heating:1000});

const sapphire = manufacturerSpecs.filter(s => s.brandId === 'gree' && s.indoor.startsWith('SAP'));
assert.deepEqual(sapphire.map(s => [s.ratedPerformance.cooling95F,s.ratedPerformance.seer2,s.refrigerantPiping.factoryChargeOz,s.refrigerantPiping.additionalChargeOzPerFt]), [
 [9100,30,35.3,0.2],[12000,28,35.3,0.2],[18000,27.5,47.6,0.4],[22000,27,56.4,0.4],
]);
for (const s of sapphire) {
 const p=s.ratedPerformance;
 assert.ok(p.coolingMin<=p.cooling95F && p.cooling95F<=p.coolingMax);
 assert.ok(p.heatingMin<=p.heating47F && p.heating47F<=p.heatingMax);
}
console.log('Gree Sapphire R32 rated capacities and refrigerant piping PASS');

const hsv5 = manufacturerSpecs.filter(s=>s.brandId==='lg');
assert.deepEqual(hsv5.map(s=>[s.outdoor,s.lgPerformance.coolingRated,s.refrigerantPiping.maxLengthFt,s.refrigerantPiping.prechargeLengthFt,s.refrigerantPiping.additionalChargeOzPerFt]),[
 ['LSU090HSV5',9000,82,41,0.22],['LSU120HSV5',12000,82,41,0.22],
 ['LSU181HSV5',18000,114.8,24.6,0.38],['LSU180HSV5',18000,114.8,24.6,0.38],
]);
assert.equal(ls180.lgPerformance.cop,undefined);
assert.equal(ls180.refrigerantPiping.factoryChargeOz,undefined);
console.log('LG HSV5 performance, source scope and piping PASS');

const zeno = manufacturerSpecs.filter(s => s.indoor.startsWith('WZEN'));
assert.deepEqual(zeno.map(s=>[s.voltage,s.mcaOutdoor,s.mocpOutdoor,s.ratedPerformance.seer2]),[
 ['115 V',19,20,18.5],['115 V',19,20,16],['208/230 V',10,15,18.8],
 ['208/230 V',12,15,16],['208/230 V',13,15,18],['208/230 V',15,20,19],
]);
assert.equal(manufacturerSpecFor({...zeno[0],outdoor:zeno[2].outdoor}),undefined);
assert.equal(zeno[5].refrigerantPiping.additionalChargeOzPerFt,0.1);
console.log('Gree Zeno exact pairs and electrical variants PASS');

for (const [brand, ref] of [['comfortmaker','328-42-0484-01'],['keeprite','328-39-0484-01'],['tempstar','328-22-0484-01']]) {
 const rows = manufacturerSpecs.filter(s=>s.brandId===brand);
 assert.deepEqual(rows.map(s=>[s.voltage,s.mcaOutdoor,s.mocpOutdoor]), [
  ['115 V',15,20],['208/230 V',9,15],['208/230 V',9,15],['208/230 V',17,25],
  ['208/230 V',20,30],['208/230 V',20,30],['208/230 V',25,35],
 ]);
 for (const s of rows) {
  assert.ok(s.url.endsWith(ref+'.pdf'));
  assert.equal(operatingAmpsFor(s).coolingRated,'N/D');
 }
 assert.equal(manufacturerSpecFor({...rows[0],outdoor:rows[2].outdoor}),undefined);
}
console.log('Comfortmaker, KeepRite and Tempstar exact variants PASS');

const tosot = manufacturerSpecFor({brandId:'tosot',indoor:'TWH18AT19D6DI',outdoor:'TWH18AT19D6DO'});
assert.deepEqual([tosot.mcaOutdoor,tosot.mocpOutdoor,tosot.ratedPerformance.cooling95F,tosot.ratedPerformance.cop47F],[13,15,18000,3.9]);
assert.equal(tosot.ratedPerformance.cop5F,undefined);
assert.equal(manufacturerSpecFor({...tosot,outdoor:'TWH09AT19D6DO'}),undefined);
console.log('TOSOT exact pair and COP conditions PASS');

const panasonic = manufacturerSpecs.filter(s=>s.brandId==='panasonic');
assert.deepEqual(panasonic.map(s=>[s.ratedCurrent208V.cooling,s.ratedCurrent208V.heating,s.ratedCurrent.cooling,s.ratedCurrent.heating,s.chargeSpecification.oz]), [
 [2.9,3.6,2.6,3.2,42.4],[4.2,4.2,3.8,3.8,42.4],[6,6.6,5.4,5.8,46.6],
 [6.9,8.7,6.2,7.7,65.3],[11.1,12.8,10.1,11.5,65.3],
]);
for(const s of panasonic) {
 assert.equal(s.mcaOutdoor,undefined);
 assert.equal(s.mocpOutdoor,undefined);
 for(const [min,rated,max] of Object.values(s.capacityRangeBtuh)) assert.ok(min<=rated && rated<=max);
}
assert.equal(manufacturerSpecFor({...panasonic[0],outdoor:panasonic[1].outdoor}),undefined);
console.log('Panasonic XE exact pairs and voltage-specific currents PASS');

const york = manufacturerSpecs.filter(s=>s.brandId==='york');
assert.deepEqual(york.map(s=>[s.voltage,s.mcaOutdoor,s.mocpOutdoor,s.legacyEfficiency.seer]),[
 ['115 V',12,20,23],['115 V',15,25,22],['208/230 V',9,15,23],['208/230 V',9,15,22],
 ['208/230 V',16,25,20],['208/230 V',20,30,20],['208/230 V',12,15,28],
 ['208/230 V',13,20,23],['208/230 V',19,30,21],
]);
assert.equal(manufacturerSpecFor({...york[0],outdoor:york[2].outdoor}),undefined);
assert.equal(york[4].refrigerantPiping.factoryChargeOz,undefined);
assert.equal(york[5].capacityRangeBtuh.cooling[1],22000);
console.log('York X and Z exact pairs, voltage variants and source discrepancy PASS');

const ns18 = manufacturerSpecs.filter(s=>s.brandId==='napoleon');
assert.deepEqual(ns18.map(s=>[s.matchedCapacityBtuh.cooling,s.mcaOutdoor,s.mocpOutdoor,s.ratedCurrent.cooling]),[
 [24000,24,35,13],[36000,24,35,21],[48000,35,45,30],[54000,35,45,30],
]);
assert.equal(manufacturerSpecFor({...ns18[0],outdoor:ns18[2].outdoor}),undefined);
console.log('Napoleon NS18 exact pairs PASS');

const samsung = manufacturerSpecs.filter(s=>s.brandId==='samsung');
assert.deepEqual(samsung.map(s=>[s.mcaOutdoor,s.mocpOutdoor,s.capacityRangeBtuh.cooling[1]]),[[12,20,9000],[12.5,20,12000],[16,25,18000],[20,30,22000]]);
assert.equal(manufacturerSpecFor({...samsung[0],outdoor:samsung[1].outdoor}),undefined);

const trane = manufacturerSpecs.filter(s=>s.brandId==='trane');
assert.deepEqual(trane.map(s=>[s.mcaOutdoor,s.mocpOutdoor,s.ratedCurrent.heating]),[[10,15,7],[10,15,7.5],[15,20,7.6],[20,30,10.3]]);
const durastar = manufacturerSpecFor({brandId:'durastar',indoor:'DRAL0612F2A',outdoor:'DRA1U09S2A'});
assert.deepEqual([durastar.mcaOutdoor,durastar.mcaIndoor,durastar.mocpOutdoor],[12,3,undefined]);

const lennox = manufacturerSpecs.filter(s=>s.brandId==='lennox');
assert.deepEqual(lennox.map(s=>[s.voltage,s.mcaOutdoor,s.mocpOutdoor,s.compressorRLA]),[
 ['115 V',16,20,11.5],['208/230 V',10,15,6.4],['115 V',15,20,10.1],
 ['208/230 V',15,15,6.8],['208/230 V',15,20,10],['208/230 V',20,25,15],
]);
assert.equal(manufacturerSpecFor({...lennox[0],outdoor:lennox[1].outdoor}),undefined);

const kinghome = manufacturerSpecs.filter(s=>s.brandId==='kinghome');
assert.deepEqual(kinghome.map(s=>[s.indoor,s.outdoor,s.mcaOutdoor,s.mocpOutdoor,s.capacityRangeBtuh.cooling[1]]),[
 ['KCAC36FI','KD36UXO',21,25,34000],['KCAC48HI','KU60UXO',39,45,48000],
]);
assert.equal(kinghome[0].seasonalEfficiency.eer2,undefined);
assert.equal(manufacturerSpecFor({...kinghome[0],outdoor:kinghome[1].outdoor}),undefined);

const lgColdWeather = ['090','120','181'].map(code => manufacturerSpecFor({brandId:'lg',indoor:`LSN${code}HSV5`,outdoor:`LSU${code}HSV5`}));
assert.deepEqual(lgColdWeather.map(s => s.lgOperating.maxHeatingBtuhAtOutdoorWbF), [[11080,9570,8310],[13810,11930,10360],[22340,19300,16760]]);
assert.deepEqual(lgColdWeather.map(s => s.lgSubmittal?.chargeLb), [2.21,2.21,3.86]);
assert.deepEqual(lgColdWeather[1].ratedCurrent, {cooling:7.8,heating:7.8});
assert.deepEqual(ls180.lgOperating.maxHeatingBtuhAtOutdoorWbF, [22340,19300,16760]);

assert.deepEqual(lgColdWeather[2].ratedCurrent, {cooling:13.42,heating:15.48});
assert.equal(ls180.lgSubmittal.chargeLb, 3.53);
assert.equal(ls180.ratedCurrent.cooling, 10.25);

const mitsubishiGs = ['09','12','15','18','24'].map(code => manufacturerSpecFor({
 brandId: 'mitsubishi', indoor: `MSZ-GS${code}NA-U1`, outdoor: `MUZ-GS${code}NAHZ-U1`,
}));
assert.deepEqual(mitsubishiGs.map(({refrigerantPiping: p}) => [p.liquidIn,p.suctionIn,p.maxLengthFt,p.maxLiftFt,p.factoryChargeOz]), [
 ['1/4','3/8',65,40,41], ['1/4','3/8',65,40,41], ['1/4','1/2',65,40,41],
 ['1/4','1/2',100,50,55], ['1/4','5/8',100,50,69],
]);

assert.ok(mitsubishiGs.every(s => s.refrigerantPiping.prechargeLengthFt === 25 && s.refrigerantPiping.additionalChargeOzPerFt === 0.216 && s.refrigerantPiping.chargeSource.page === 25));

assert.deepEqual(mitsubishiGs.map(({compressorWinding: w}) => [w.minOhm,w.maxOhm,w.minC,w.maxC,w.page]), [
 [1.60,2.17,-10,40,66], [1.66,2.26,-10,40,66], [1.66,2.26,-10,40,66],
 [0.87,1.18,-10,40,66], [0.87,1.18,-10,40,66],
]);
