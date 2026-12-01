import assert from 'node:assert/strict';
import { validAttachment, verifiedCopy, verifiedStoredAttachment } from '../packages/mobile/lib/attachment-copy.ts';
const ok={exists:true,size:100};
assert.equal(validAttachment(ok),true);
assert.equal(validAttachment({exists:false}),false);
assert.equal(validAttachment({exists:true,isDirectory:true}),false);
assert.equal(validAttachment({exists:true,size:0}),false);
assert.equal(validAttachment({exists:true,size:NaN}),false);
assert.equal(verifiedCopy(ok,ok),true);
assert.equal(verifiedCopy(ok,{exists:true,size:99}),false);
assert.equal(verifiedCopy(ok,{exists:false}),false);
assert.equal(verifiedCopy(ok,{exists:true}),false);
const hash = 'd41d8cd98f00b204e9800998ecf8427e';
assert.equal(verifiedCopy({...ok,md5:hash},{...ok,md5:hash}),true);
assert.equal(verifiedCopy({...ok,md5:hash},{...ok,md5:hash.toUpperCase()}),true);
assert.equal(verifiedCopy({...ok,md5:hash},{...ok,md5:'different'}),false);
assert.equal(verifiedCopy({...ok,md5:hash},ok),false);
assert.equal(verifiedCopy(ok,{...ok,md5:hash}),true);
console.log('Vérification des copies : 14/14');

assert.equal(verifiedStoredAttachment(ok),true);
assert.equal(verifiedStoredAttachment({exists:false}),false);
assert.equal(verifiedStoredAttachment({...ok,md5:hash},{...ok,md5:hash}),true);
assert.equal(verifiedStoredAttachment({...ok,md5:"changed"},{...ok,md5:hash}),false);
assert.equal(verifiedStoredAttachment({...ok,size:99},ok),false);
assert.equal(verifiedStoredAttachment(ok,{...ok,md5:hash}),false);
console.log("Vérification à la réouverture : 6/6");

assert.equal(verifiedStoredAttachment({exists:true},ok),false);
assert.equal(verifiedStoredAttachment({exists:true,md5:hash},{...ok,md5:hash}),false);
assert.equal(verifiedStoredAttachment({exists:true},{exists:true}),true);
console.log("Taille enregistrée : 3/3");

assert.equal(verifiedCopy({...ok,md5:hash},{exists:true,md5:hash}),false);
assert.equal(verifiedCopy({exists:true},ok),true);
assert.equal(verifiedCopy({exists:true},{exists:true}),true);
assert.equal(verifiedCopy(ok,{exists:true,size:Infinity}),false);
console.log("Contrôle strict à l’importation : 4/4");
