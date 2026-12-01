import assert from 'node:assert/strict';
import {approvedLogo} from '../packages/mobile/data/brand-logo-policy.ts';
assert.equal(approvedLogo(undefined),false);
const r={brandId:'test',source:'https://example.org',permission:'written approval',asset:'logo.png'};
assert.equal(approvedLogo(r),true);
for(const x of [{permission:''},{asset:undefined},{source:'http://example.org'}]) assert.equal(approvedLogo({...r,...x}),false);
console.log('PASS logo policy');
