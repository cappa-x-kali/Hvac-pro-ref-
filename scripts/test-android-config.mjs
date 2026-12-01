import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
const path = fileURLToPath(new URL('../packages/mobile/app.config.js',import.meta.url));
function run(profile,url){const env={...process.env,EAS_BUILD_PROFILE:profile,NODE_ENV:'development'};delete env.EXPO_PUBLIC_API_URL;if(url!==undefined)env.EXPO_PUBLIC_API_URL=url;return spawnSync(process.execPath,['-e',`console.log(JSON.stringify(require(${JSON.stringify(path)}).expo))`],{env,encoding:'utf8'});}
for(const url of [undefined,'invalid','http://api.example.com','https://app-preview.example.com','https://localhost','https://127.0.0.1','https://user:pass@api.example.com','https://192.168.1.2','https://10.0.0.1','https://[::1]','https://api.local','https://localhost.','https://api.example.com?x=1','https://api.example.com/#x','https://api.internal']) assert.notEqual(run('production',url).status,0,String(url));
const r=run('production','https://api.example.com');assert.equal(r.status,0,r.stderr);const config=JSON.parse(r.stdout);assert.equal(config.android.package,'com.jminnovationlab.hvacproref');assert.equal(config.extra.apiUrl,'https://api.example.com');assert.equal(run('preview').status,0);
console.log('Android configuration: 15 rejected URLs, production and preview PASS');
