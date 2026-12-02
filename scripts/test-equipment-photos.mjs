import assert from 'node:assert/strict';
import {photoMetadata,imageSearch} from '../packages/mobile/data/equipment-photos.ts';
assert.deepEqual(photoMetadata('indoor',' MSZ-FS12NA ',' photo personnelle '),{role:'indoor',model:'MSZ-FS12NA',source:'photo personnelle'});
assert.equal(photoMetadata('outdoor','MUZ*','source'),null);
assert.equal(photoMetadata('board','ABC',' '),null);
assert.equal(photoMetadata('unknown','ABC','source'),null);
assert.equal(imageSearch('Mitsubishi','ABC*','indoor'),null);
assert.match(decodeURIComponent(imageSearch('Mitsubishi','ABC-12','outdoor')), /"ABC-12" outdoor unit/);
console.log('PASS equipment photos metadata and search');
