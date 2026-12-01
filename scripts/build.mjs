import { build } from 'esbuild';
import { cp, mkdir, writeFile } from 'node:fs/promises';
await mkdir('dist', {recursive:true});
await cp('public','dist',{recursive:true});
await build({entryPoints:['src/worker.js'],outfile:'dist/_worker.js',bundle:true,format:'esm',platform:'browser',target:'es2022'});
await writeFile('dist/_routes.json', JSON.stringify({version:1,include:['/api/*','/projects/*/project.txt','/projects/*/spec/*'],exclude:[]}));
