import {writeFileSync} from 'node:fs';
import {manufacturerSpecs, currentCoverageFor, compressorFrequencyCoverageFor} from '../packages/mobile/data/manufacturer-specs.ts';
import assert from 'node:assert/strict';
const fields = {
 tension: s => Boolean(s.voltage),
 MCA: s => s.mcaOutdoor != null,
 protection: s => s.mocpOutdoor != null || s.maxBreaker != null,
 courant_nominal_deux_modes: s => currentCoverageFor(s).rated,
 courant_min_deux_modes: s => currentCoverageFor(s).minimum,
 courant_max_deux_modes: s => currentCoverageFor(s).maximum,
 tuyauterie: s => Boolean(s.refrigerantPiping?.liquidIn && s.refrigerantPiping?.suctionIn && s.refrigerantPiping?.maxLengthFt != null && s.refrigerantPiping?.maxLiftFt != null),
 charge_publiee: s => (s.refrigerantPiping?.factoryChargeOz ?? s.chargeSpecification?.oz ?? s.lgSubmittal?.chargeLb) != null,
 charge_additionnelle_par_pied: s => s.refrigerantPiping?.additionalChargeOzPerFt != null,
 plage_frequence_compresseur: s => compressorFrequencyCoverageFor(s) === 'complete',
 diagnostic_composants: s => Boolean(s.componentResistance || s.compressorWinding),
};
const brands = [...new Set(manufacturerSpecs.map(s => s.brandId))].sort();
assert.equal(brands.length, 50);
assert.equal(manufacturerSpecs.length, 206);
const row = (brand, records) => [brand, records.length, ...Object.values(fields).map(has => records.filter(s=>!has(s)).length)].join(',');
const lines = ['marque,paires,'+Object.keys(fields).join(','),
 ...brands.map(brand=>row(brand,manufacturerSpecs.filter(s=>s.brandId===brand))),
 row('TOTAL',manufacturerSpecs)];
writeFileSync(new URL('../docs/JM-COUVERTURE-111.csv', import.meta.url), lines.join('\n')+'\n');
console.log(lines.at(-1));
