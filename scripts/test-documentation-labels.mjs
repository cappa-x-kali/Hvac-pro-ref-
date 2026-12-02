import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../packages/mobile/data/brands.ts',import.meta.url),'utf8');
const links=[...source.matchAll(/\{\s*label:\s*"([^"]+)",\s*url:\s*g\(/g)];
for(const [,label] of links) assert.ok(label.startsWith('Recherche externe non validée :'),label);
assert.equal(links.length, (source.match(/url:\s*g\(/g)||[]).length);
console.log(`PASS documentation: ${links.length} recherches externes explicitement signalées`);
const models=readFileSync(new URL('../packages/mobile/data/models.ts',import.meta.url),'utf8');
const multi=readFileSync(new URL('../packages/mobile/data/multizone.ts',import.meta.url),'utf8');
for(const line of models.split('\n').filter(l=>l.includes('senville')&&l.includes('CD-ILL'))) assert.ok(line.includes('refrigerant: "R454B"'));
const moa=multi.split('\n').filter(l=>l.includes('senville')&&l.includes('/MOA'));
assert.equal(moa.length,2);
for(const line of moa) assert.ok(line.includes('r: "R454B"'));
console.log('PASS Senville refrigerant generation checks');

assert.ok(models.includes('caps: ["09", "12", "18", "24", "30", "36"], refrigerant: "R454B"'));
assert.ok(models.includes('const leto220: Model[] = ["09", "12"]'));
console.log("PASS LETO catalogue variants");

const qc=readFileSync(new URL('../packages/mobile/data/catalog-qc.ts',import.meta.url),'utf8');
for(const line of qc.split('\n').filter(l=>l.includes('"senville"') && /SENL[^" ]*(?:[/-]IY|[/-]OY|[/-]IX|[/-]OX)"/.test(l))) assert.ok(line.includes('"R410A"'),line);
assert.ok(qc.includes('"SENL/18CD/OY", "SENL/18CD/IY", 18000, "R410A"'));
console.log('PASS Senville historical LETO refrigerant checks');
