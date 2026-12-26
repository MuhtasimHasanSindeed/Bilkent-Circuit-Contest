# How the content works

Every lesson is one file, `lessons/sN.js`. The textbook practice set is `lessons/sN.book.js`. Plain scripts, no build step.
Audience: 11th/12th graders and first-years who know algebra and simultaneous equations. Nothing else is assumed.

## Circuits: one text, drawn and solved

A circuit is a template string. One item per line. Coordinates are grid units, x right, **y down**. 1 unit = 24 px.

```
V1 V 0,0 0,4 12 flip            # NAME TYPE from to value options
W 0,0 1,0                       # wire, any number of points (use straight horizontal/vertical runs)
R1 R 1,0 5,0 2k i="i_1" v="v_1"
R2 R 5,0 5,4 3k
W 0,4 5,4
GND 0,4                         # node 0
N 5,0 A                         # named node with dot; optional side t b l r
```

- Two-terminal types: `R C L V BAT I E F G H D DZ LED AM VM GAL LAMP POT SW X OPEN FUSE`. Minimum length 2; use 3 or 4 so labels fit. `X` = unknown box, `OPEN` = pair of open terminals (use `v="V_{ab}"`).
- First point of V/BAT is **+**. The arrow of `I` runs first → second point. Anode of `D` is the first point.
- `i(name)` in the solver flows from first to second point through the element, so a source delivering power has negative `i`. `v` marks put + at the first point.
- Values: `2k 4.7u 10 1.5M`. A symbol (`R`, `V_s`) is drawn as written and has no number until you pass vals.
- Dependent sources: `E1 E a b 3 ctrl=n1,n2 show="3v_x"` (VCVS), `G` (VCCS, same form), `F1 F a b 2 sense=R1 show="2i_x"` (CCCS), `H` (CCVS). `sense` names an element.
- `S1 SW a b state=open at=0 show="t = 0"` toggles at that time. `S1 SPDT x,y state=a at=0 dir=r|l`: common at x,y, throw a at x±2,y−1, throw b at x±2,y+1.
- Options: `v="v_x"` (+ − marks), `vrev` puts + at the second point, `i="i_1"` arrow, `irev` reverses it, `iat=b` puts arrow on the second lead, `flip` puts labels on the other side, `name=""` hides the name, `nolabel`, `show="text"` overrides the value text, `val=` overrides the number, `vf=0.7` for diodes, `ic=5` capacitor initial volts.
- `P x,y label side` open terminal (also names the node). `T x,y "text"` free text.
- Vertical elements put labels right (left with `flip`); the `v` marks go on the opposite side. Left-most vertical sources usually want `flip`.
- Elements may be diagonal (bridges, Δ, cubes).

Solver (`BCC.sim(src, vals)`): `.dc()` → `.v('A')`, `.v('A','B')`, `.i('R1')`, `.p('R1')` (absorbed); `.thev('a','b')` → `{voc,r,isc}`; `.req('a','b')`; `.only('V1').dc()` superposition; `.with({R1:100})`; `.tran({T:5e-3,n:1000})` → `.vAt(t,'A')`, `.iAt(t,'R1')`, `.v('A')` arrays, `.end`. `.tran({..., ic:true})` uses `ic=`. In plain DC, capacitors are open and inductors short.

## Lesson file

```js
BCC.lesson({
  id: 's2',
  intro: 'One or two sentences: what you will be able to do.',
  goals: ['Do X', 'Do Y'],                       // verbs
  prereqs: [{ title: 'Fractions of a sum', body: [blocks] }],   // every bit of outside math or physics, derived from scratch
  sections: [{ title: 'Kirchhoff\'s current law', body: [blocks] }],   // 5–8 sections, each one idea
  recall: [['Question', 'Answer'], ...],         // 10–14 flash cards, $math$ allowed
  formulas: [['Name', 'latex', 'when it applies'], ...],
  problems: [ ... ],                             // see below
});
```

Blocks: a string (small markdown: `$math$`, `**bold**`, `*italic*`, blank line = paragraph, `- ` lists), or
`{h:'Subheading'}` `{eq:'latex'}` `{derive:[['latex','the reason this line holds'],...], title}` `{fig:src, alt, cap}` `{live:src, alt, cap}` (same but coloured by voltage with moving current; needs all values)
`{explore:{title,text,params:[{k,label,min,max,step,val,unit,log}|{k,label,options:[['text',value]],val}],circuit:p=>src,read:(p,sim)=>[['label',number,'unit']],plot:(p,sim)=>plotSpec,note:(p,sim)=>'text',alt}}`
`{plot:{x:[a,b],y:[a,b],xl,yl,series:[{f:x=>..}|{pts:[[x,y]]}, name, c:1-5, dash],marks:[{x,y,label,side}],h:[{y,label}],v:[{x,label}],alt}, cap}`
`{key:'result worth memorising'}` `{trap:'mistake people make'}` `{ask:{q,options,answer,why,wrong:[...]}}` or `{ask:{q,ans,unit,why}}`
`{example:'title', text, fig2:src, alt, steps:[['words','latex',optionalRedrawnCircuit,'alt'],...]}` `{table:[[head...],[row...]]}` `{video:'id'}` `{iso:'id',alt,cap,ratio}`

Remember JS escaping: use `String.raw` or double every backslash in LaTeX. The files use `const r = String.raw;` inside an IIFE and r`...`.

## Problems

```js
{ level: 1,            // 1 warm-up, 2 standard exam, 3 demanding exam, 4 the one hard problem
  title, text, fig: src, alt,
  ask: [{ q: 'Find $i_1$.', ans: 2.5, unit: 'mA' }],     // ans is in the shown unit; tol default 2%
  hints: ['nudge', 'bigger nudge'],
  steps: [['What we do and why.', 'latex'], ...],
  check_note: 'A second way to see the answer is right.',
  check: ({ sim, num }) => [sim().dc().i('R1') * 1e3] }  // one number per ask, computed independently of ans
```

`sim()` with no argument solves the problem's own `fig`; `sim(src, vals)` any other circuit. For options, return the index. If the solver can't do it, compute the number by a genuinely different method.
Book problems add `src: 'Adapted from Alexander & Sadiku, Problem 2.34'` and use `BCC.book('s2', [ ... ])`.

Run `node tests/check.mjs s2` (answers, schema, LaTeX), then open the page in a browser and look at every part.

## Voice

Like a good teacher at a whiteboard: plain, direct, second person, short sentences. Words before symbols. Every new symbol gets a unit and a picture. Say why each step is allowed. No filler, no hype, no "Let's dive in", no em dashes, no rhetorical "It's not X, it's Y".
Passive sign convention throughout. Ideal diodes: a closed switch when on, open when off.
