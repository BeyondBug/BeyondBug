// Dependency-free syntax and asset checks; these supplement, never replace, tsc/build.
import fs from 'node:fs';
import path from 'node:path';
import {stripTypeScriptTypes} from 'node:module';
const root=path.resolve(import.meta.dirname,'..');let count=0;
function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){if(['.git','node_modules','.next','artifacts'].includes(entry.name))continue;const file=path.join(dir,entry.name);if(entry.isDirectory())walk(file);else if(file.endsWith('.ts')&&!file.endsWith('.d.ts')){stripTypeScriptTypes(fs.readFileSync(file,'utf8'));count++}else if(file.endsWith('.json'))JSON.parse(fs.readFileSync(file,'utf8'));}}
walk(root);console.log(`Syntax checked ${count} non-TSX TypeScript modules and project JSON. Type checking/build still required.`);
