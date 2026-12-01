import assert from 'node:assert/strict';
import {parseElectrical} from '../packages/mobile/data/electrical.ts';
assert.deepEqual(parseElectrical({min:'2,5',max:'12',mca:'15',mocp:'20'},'Manual p. 5'),{source:'Manual p. 5',min:2.5,max:12,mca:15,mocp:20});
for(const raw of [{min:'-1'},{max:'Infinity'},{min:'12',max:'2'},{mca:'0'},{min:'1e2'},{max:'NaN'}]) assert.equal(parseElectrical(raw,'manual'),null);
assert.equal(parseElectrical({min:'2'},' '),null);
assert.deepEqual(parseElectrical({},''),{source:''});
assert.deepEqual(parseElectrical({mca:'15',mocp:'20'},'plate'),{source:'plate',mca:15,mocp:20});
console.log('PASS electrical');
assert.equal(parseElectrical({hzMin:'100',hzMax:'20'},'manual'),null);
assert.equal(parseElectrical({vMin:'250',vMax:'200'},'manual'),null);
assert.equal(parseElectrical({wMin:'900',wMax:'100'},'manual'),null);
assert.deepEqual(parseElectrical({hzMin:'20',hzMax:'100'},'manual'),{source:'manual',hzMin:20,hzMax:100});

assert.deepEqual(parseElectrical({min:"0",hzMin:"0",wMin:"0"},"manual"),{source:"manual",min:0,hzMin:0,wMin:0});
assert.equal(parseElectrical({vMin:"0"},"manual"),null);
