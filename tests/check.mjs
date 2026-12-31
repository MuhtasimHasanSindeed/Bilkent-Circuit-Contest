/* node tests/check.mjs [s1 s2 ...]  Verifies answers against the solver, the schema and the LaTeX. */
import fs from 'fs';import path from 'path';import {boot,ROOT,LANG,ARGS} from './load.mjs';
const c=boot(),B=c.BCC;let bad=0,n=0;const err=(w,m)=>{bad++;console.log('  ✗ '+w+': '+m)};
const ids=ARGS.length?ARGS:B.SESSIONS.map(s=>s.id).concat('mock');
function tex(s,w){for(const m of String(s).matchAll(/\$([^$]+)\$/g))eq(m[1],w);if((String(s).match(/\$/g)||[]).length%2)err(w,'odd number of $: '+String(s).slice(0,80));if(/—/.test(s))err(w,'em dash')}
function eq(s,w){try{c.katex.renderToString(s,{throwOnError:true,strict:false})}catch(e){err(w,'LaTeX '+e.message.slice(0,140))}}
function deep(b,w){if(b==null)return;if(typeof b==='string')return tex(b,w);if(Array.isArray(b))return b.forEach((x,i)=>deep(x,w));
  if(typeof b==='object'){for(const k in b){const v=b[k];
    if(k==='eq')eq(v,w);else if(k==='derive')v.forEach(d=>{eq(d[0],w);tex(d[1],w)});else if(k==='steps')steps(v,w);
    else if(['fig','live','fig2'].includes(k)){if(v)figOk(v,w);if(!b.alt)err(w,'figure without alt')}
    else if(k==='explore'){const P={};v.params.forEach(q=>P[q.k]=q.val);for(const pick of ['val','min','max']){v.params.forEach(q=>{P[q.k]=q.options?q.val:q[pick]});try{const s=v.circuit&&v.circuit(P);let sm=null;if(s){B.schem(s,{live:true});sm=B.sim(s)}if(v.read)v.read(P,sm);if(v.plot){const h=B.plot(v.plot(P,sm));if(/NaN/.test(h))throw new Error('NaN in plot')}if(v.phasor&&/NaN/.test(B.phasor(v.phasor(P,sm))))throw new Error('NaN in phasor');if(v.note)tex(v.note(P,sm),w)}catch(e){err(w,'explore '+v.title+' ('+pick+'): '+e.message)}}tex(v.text||'',w)}
    else if(k==='phasor'){try{const h=B.phasor(v);if(/NaN/.test(h))err(w,'NaN in phasor')}catch(e){err(w,'phasor '+e.message)}}
    else if(k==='plot'){try{B.plot(v)}catch(e){err(w,'plot '+e.message)}}
    else if(k==='ask'&&!Array.isArray(v)){if(v.options?!(v.answer>=0&&v.answer<v.options.length):typeof v.ans!=='number')err(w,'bad ask '+v.q);deep(v.q,w);deep(v.why,w);deep(v.options,w)}
    else if(typeof v!=='function'&&!['html','video','iso','alt','title'].includes(k))deep(v,w)}
    try{if(!b.params&&!b.q&&!b.k)B.block(b)}catch(e){if(!/unknown block/.test(e.message))err(w,e.message)}}}
function steps(v,w){v.forEach(s=>{tex(s[0],w);if(s[1])eq(s[1],w);if(s[2])figOk(s[2],w)})}
function figOk(s,w){try{B.schem(s);const p=B.parse(s);if(/NaN/.test(B.schem(s)))err(w,'NaN in drawing')}catch(e){err(w,'figure: '+e.message)}}
function prob(p,w){n++;w+=' «'+p.title+'»';['title','text','ask','steps','check'].forEach(k=>{if(!p[k])err(w,'missing '+k)});tex(p.title,w);tex(p.text,w);if(p.fig){figOk(p.fig,w);if(!p.alt)err(w,'no alt')}if(p.plot)B.plot(p.plot);(p.hints||[]).forEach(h=>tex(h,w));steps(p.steps||[],w);tex(p.check_note||'',w);
  (p.ask||[]).forEach(a=>{tex(a.q,w);(a.options||[]).forEach(o=>tex(o,w));tex(a.why||'',w)});
  try{const g=p.check({sim:(s,v)=>typeof s==='string'?B.sim(s,v):B.sim(p.fig,s),num:B.num,C:B.C,B});if(!g||g.length!==p.ask.length)return err(w,'check returned '+(g&&g.length)+' values for '+p.ask.length+' questions');
    p.ask.forEach((a,i)=>{const want=a.options?a.answer:a.ans,ok=a.options?g[i]===want:Math.abs(g[i]-want)<=Math.max(Math.abs(want)*Math.min(a.tol||.02,.02)*.5,1e-9);if(!ok)err(w,`part ${i+1}: key says ${want}, check gives ${g[i]}`)})}catch(e){err(w,'check threw: '+e.message)}}
const index={};
for(const id of ids){
  if(id==='mock'){for(const r of ['r1','r2'])if(fs.existsSync(path.join(ROOT,`mocks/${r}.js`))){c.run(`mocks/${r}.js`);const m=B.mocks[r];console.log('mock',r,m.questions.length,'questions');m.questions.forEach((q,i)=>{prob(q,`mock ${r} q${i+1}`);if(m.written){const t=q.rubric.reduce((a,x)=>a+x[1],0);if(t!==q.points)err(r+' q'+(i+1),`rubric adds to ${t}, not ${q.points}`);q.rubric.forEach(x=>tex(x[0],r))}});const tot=m.written?m.questions.reduce((a,q)=>a+q.points,0):m.points*m.questions.length;if(tot!==100)err(r,'total is '+tot)}continue}
  const f=`lessons/${id}.js`;if(!fs.existsSync(path.join(ROOT,f))){console.log(id,'(missing)');if(!ARGS[0])bad++;continue}
  if(LANG==='tr'&&!fs.existsSync(path.join(ROOT,`lessons/tr/${id}.js`)))err(id,'no Turkish file');
  try{c.run(f)}catch(e){err(id,e.stack.split('\n').slice(0,3).join(' '));continue}
  const L=B.lessons[id],k0=n;['intro','goals','prereqs','sections','recall','formulas','problems'].forEach(k=>{if(!L[k])err(id,'missing '+k)});
  deep(L.intro,id);deep(L.goals,id);L.prereqs.forEach(p=>deep(p.body,id+' prereq '+p.title));L.sections.forEach(s=>deep(s.body,id+' '+s.title));
  L.recall.forEach(q=>q.forEach(x=>tex(x,id+' recall')));L.formulas.forEach(q=>{tex(q[0],id);eq(q[1],id+' formula '+q[0]);tex(q[2]||'',id)});
  [1,2,3,4].forEach(l=>{if(!L.problems.some(p=>p.level===l))err(id,'no level '+l+' problem')});L.problems.forEach(p=>prob(p,id+' L'+p.level));
  index[id]={};L.problems.forEach((p,i)=>(index[id][p.level]=index[id][p.level]||[]).push(i));
  const bk=`lessons/${id}.book.js`;let nb=0;if(fs.existsSync(path.join(ROOT,bk))){c.run(bk);nb=B.books[id].length;B.books[id].forEach(p=>{prob(p,id+' book');if(!/Problem \d/.test(p.src||''))err(id,'book problem without src: '+p.title)})}
  console.log(id,L.sections.length,'sections',L.problems.length,'problems',nb,'book problems',L.recall.length,'cards');
}
if(!ARGS[0]&&LANG==='en')fs.writeFileSync(path.join(ROOT,'js/index-data.js'),`/* made by tests/check.mjs */\n(function(r){r.BCC.INDEX=${JSON.stringify(index)};})(typeof window!=='undefined'?window:globalThis);\n`);
console.log(bad?`${bad} problem(s) found`:`all good, ${n} problems verified`);process.exit(bad?1:0);
