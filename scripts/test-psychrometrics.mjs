import assert from 'node:assert/strict';
import {psychro} from '../packages/mobile/data/psychrometrics.ts';
const r=psychro(25,50);
assert.ok(Math.abs(r.dew-13.86)<0.2);
assert.ok(Math.abs(r.W-0.00988)<0.00015);
assert.ok(Math.abs(r.hKj-50.3)<0.5);
assert.ok(r.dew<r.wb && r.wb<25);
for(const [t,h] of [[51,50],[25,100],[25,0],[NaN,50]]) assert.ok(Number.isNaN(psychro(t,h).W));
console.log('PASS psychrometrics (approximation, sanity checks)');

for (const t of [0,10,20,30,40,50]) {
 let previous=0;
 for (const rh of [10,20,40,60,80,95]) {
 const r=psychro(t,rh);
 assert.ok(Object.values(r).every(Number.isFinite));
 assert.ok(r.W>previous); previous=r.W;
 assert.ok(r.dew<=t);
 assert.ok(Math.abs(r.grains-r.W*7000)<1e-9);
 }
}
console.log("PASS psychrometric grid: 36 cases");
