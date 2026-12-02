import {fileURLToPath} from 'node:url';
import {readdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
for(const file of readdirSync(new URL('.',import.meta.url)).filter(f=>/^test-.*\.mjs$/.test(f)&&f!=='test-all.mjs').sort()) {
 const r=spawnSync(process.execPath,['--experimental-strip-types',fileURLToPath(new URL(file,import.meta.url))],{stdio:'inherit'});
 if(r.status!==0) process.exit(r.status??1);
}
