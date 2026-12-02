import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (context.parentURL?.includes('/packages/mobile/data/') && /^\.\/[\w-]+$/.test(specifier)) {
      return nextResolve(specifier + '.ts', context);
    }
    return nextResolve(specifier, context);
  },
});
const {MODELS, modelById} = await import('../packages/mobile/data/models.ts');
const {manufacturerSpecs, manufacturerSpecFor} = await import('../packages/mobile/data/manufacturer-specs.ts');

const key = ({brandId, indoor, outdoor}) => JSON.stringify([brandId, indoor, outdoor]);
const matches = new Map();
for (const model of MODELS) {
  const pair = key(model);
  matches.set(pair, [...(matches.get(pair) ?? []), model]);
}
const enriched = new Set();
for (const spec of manufacturerSpecs) {
  const pair = key(spec);
  assert.ok(!enriched.has(pair), pair);
  enriched.add(pair);
  const models = matches.get(pair);
  assert.equal(models?.length, 1, pair);
  assert.equal(modelById(models[0].id), models[0]);
  assert.equal(manufacturerSpecFor(models[0]), spec);
}

const builder = MODELS.filter(model => model.brandId === 'airtempo' && model.series === 'Builder Series');
assert.equal(builder.length, 3);
for (const model of builder) {
  assert.equal(model.voltage, undefined);
  assert.equal(manufacturerSpecFor(model).sourceFormat, 'certificationRecord');
}
console.log(`PASS: ${enriched.size} unique enriched catalog pairs; AirTempo Builder supply remains undocumented`);
