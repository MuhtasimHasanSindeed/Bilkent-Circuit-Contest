import fs from 'fs';import vm from 'vm';import path from 'path';import {fileURLToPath} from 'url';
export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
/* --lang tr runs the same tests on the generated Turkish files */
export const LANG=process.argv.includes('--lang')?process.argv[process.argv.indexOf('--lang')+1]:'en';
export const ARGS=process.argv.slice(2).filter((x,i,a)=>x!=='--lang'&&a[i-1]!=='--lang');
export function boot(){
  const c=vm.createContext({console,setTimeout});vm.runInContext('globalThis.self=globalThis;',c);
  c.document={createElement:()=>({}),documentElement:{dataset:{}},compatMode:'CSS1Compat'};
  const at=f=>{const t=f.replace(/^(\w+)\//,'$1/tr/');return LANG==='tr'&&fs.existsSync(path.join(ROOT,t))?t:f};c.L=LANG;
  const run=f=>vm.runInContext(fs.readFileSync(path.join(ROOT,at(f)),'utf8'),c,{filename:at(f)});
  ['vendor/katex/katex.min.js','js/sim.js','js/schem.js','js/ui.js','js/syllabus.js'].forEach(run);c.run=run;return c;
}
