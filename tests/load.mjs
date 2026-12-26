import fs from 'fs';import vm from 'vm';import path from 'path';import {fileURLToPath} from 'url';
export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export function boot(){
  const c=vm.createContext({console,setTimeout});vm.runInContext('globalThis.self=globalThis;',c);
  c.document={createElement:()=>({}),documentElement:{dataset:{}},compatMode:'CSS1Compat'};
  const run=f=>vm.runInContext(fs.readFileSync(path.join(ROOT,f),'utf8'),c,{filename:f});
  ['vendor/katex/katex.min.js','js/sim.js','js/schem.js','js/ui.js','js/syllabus.js'].forEach(run);c.run=run;return c;
}
