import fs from 'fs';import vm from 'vm';
const ctx=vm.createContext({console,Math});vm.runInContext(fs.readFileSync(new URL('../js/sim.js',import.meta.url),'utf8'),ctx);
const {Sim,C,num}=ctx.BCC;let bad=0;
const ok=(n,a,b,t=1e-3)=>{const e=Math.abs(a-b)/(Math.abs(b)||1);if(!(e<t)){bad++;console.log('FAIL',n,a,'want',b)}else console.log('ok',n,a)};
let s=Sim([{name:'V',t:'V',n:['a','0'],val:10},{name:'R1',t:'R',n:['a','b'],val:1e3},{name:'R2',t:'R',n:['b','0'],val:1e3}]);
ok('divider',s.dc().v('b'),5);ok('thev r',s.thev('b').r,500);ok('req',s.req('b'),500);
let rc=Sim([{name:'V',t:'V',n:['a','0'],val:t=>t>=0?10:0},{name:'R1',t:'R',n:['a','b'],val:1e3},{name:'C',t:'C',n:['b','0'],val:1e-6}]);
ok('rc',rc.tran({T:5e-3,n:500}).vAt(1e-3,'b'),10*(1-Math.exp(-1)));
let sw=Sim([{name:'V',t:'V',n:['a','0'],val:10},{name:'S',t:'SW',n:['a','c'],on:true,at:0},{name:'R1',t:'R',n:['c','b'],val:1e3},{name:'R2',t:'R',n:['b','0'],val:1e3},{name:'C',t:'C',n:['b','0'],val:1e-6}]);
ok('sw',sw.tran({T:5e-3,n:500}).vAt(1e-3,'b'),5*Math.exp(-1));
let rlc=Sim([{name:'V',t:'V',n:['a','0'],val:t=>t>=0?1:0},{name:'R',t:'R',n:['a','b'],val:2},{name:'L',t:'L',n:['b','c'],val:1},{name:'C',t:'C',n:['c','0'],val:1/26}]);
{const t=.4;ok('rlc',rlc.tran({T:2,n:2000}).vAt(t,'c'),1-Math.exp(-t)*(Math.cos(5*t)+Math.sin(5*t)/5));}
let a=Sim([{name:'V',t:'V',n:['a','0'],val:0,ac:1},{name:'R',t:'R',n:['a','b'],val:1e3},{name:'C',t:'C',n:['b','0'],val:1e-6}]).ac(1000);
ok('ac',C.abs(a.v('b')),Math.SQRT1_2);ok('ph',C.deg(a.v('b')),-45);
ok('diode',Sim([{name:'V',t:'V',n:['a','0'],val:5},{name:'R',t:'R',n:['a','b'],val:1e3},{name:'D',t:'D',n:['b','0'],vf:.7}]).dc().i('D'),4.3e-3);
ok('zener',Sim([{name:'V',t:'V',n:['a','0'],val:12},{name:'R',t:'R',n:['a','b'],val:1e3},{name:'D',t:'DZ',n:['0','b'],vf:.7,vz:5}]).dc().v('b'),5);
{const d=Sim([{name:'V',t:'V',n:['a','0'],val:5},{name:'R',t:'R',n:['a','b'],val:1e3},{name:'D',t:'D',n:['b','0'],model:'exp',Is:1e-14}]).dc();ok('expd',d.i('D'),1e-14*(Math.exp(d.v('b')/.025)-1));ok('expdk',d.i('D'),(5-d.v('b'))/1e3)}
let q=Sim([{name:'V',t:'V',n:['vcc','0'],val:12},{name:'RC',t:'R',n:['vcc','c'],val:2e3},{name:'RB',t:'R',n:['vcc','b'],val:565e3},{name:'Q',t:'NPN',n:['c','b','0'],val:100}]);
ok('bjt',q.dc().i('Q'),2e-3);
let m=Sim([{name:'V',t:'V',n:['dd','0'],val:10},{name:'RD',t:'R',n:['dd','d'],val:2e3},{name:'VG',t:'V',n:['g','0'],val:3,ac:1},{name:'M',t:'NMOS',n:['d','g','0'],val:1e-3,vt:1,lambda:0}]);
ok('mos',m.dc().i('M'),2e-3);ok('gain',m.ac(1).v('d')[0],-4);
let m2=Sim([{name:'V',t:'V',n:['dd','0'],val:10},{name:'RD',t:'R',n:['dd','d'],val:2e3},{name:'R1',t:'R',n:['dd','g'],val:1e6},{name:'R2',t:'R',n:['g','0'],val:1e6},{name:'RS',t:'R',n:['s','0'],val:1e3},{name:'M',t:'NMOS',n:['d','g','s'],val:2e-3,vt:1}]);
{const i=m2.dc().i('M');ok('mosS',i,1e-3*(5-1-1e3*i)**2)}
let pm=Sim([{name:'V',t:'V',n:['dd','0'],val:10},{name:'VG',t:'V',n:['g','0'],val:7},{name:'M',t:'PMOS',n:['d','g','dd'],val:1e-3,vt:1},{name:'RD',t:'R',n:['d','0'],val:1e3}]);
ok('pmos',pm.dc().v('d'),2);
let oa=Sim([{name:'V',t:'V',n:['a','0'],val:1},{name:'R1',t:'R',n:['a','m'],val:1e3},{name:'R2',t:'R',n:['m','o'],val:1e4},{name:'U',t:'OA',n:['o','0','m']}]);ok('oa',oa.dc().v('o'),-10);
let os=Sim([{name:'V',t:'V',n:['a','0'],val:2},{name:'R1',t:'R',n:['a','m'],val:1e3},{name:'R2',t:'R',n:['m','o'],val:1e4},{name:'U',t:'OA',n:['o','0','m'],vmax:12,vmin:-12}]);ok('oasat',os.dc().v('o'),-12);
let xf=Sim([{name:'V',t:'V',n:['a','0'],val:0,ac:10},{name:'X',t:'XF',n:['a','0','b','0'],ideal:true,ratio:2},{name:'R',t:'R',n:['b','0'],val:8}]).ac(1);ok('xf',xf.v('b')[0],20);ok('xfi',xf.i('X')[0],5);
let xl=Sim([{name:'V',t:'V',n:['a','0'],val:0,ac:10},{name:'X',t:'XF',n:['a','0','b','0'],L1:1,L2:4,M:1},{name:'R',t:'R',n:['b','0'],val:4}]).ac(1);
{const zin=C.div([10,0],xl.i('X'));const w=C.add([0,1],C.div([1,0],[4,4]));ok('xl',zin[1],w[1]);ok('xlr',zin[0],w[0])}
ok('F',Sim([{name:'I',t:'I',n:['0','a'],val:1},{name:'R1',t:'R',n:['a','0'],val:2},{name:'F',t:'F',n:['a','0'],val:1,sense:'R1'}]).dc().v('a'),1);
let rl=Sim([{name:'V',t:'V',n:['a','0'],val:10},{name:'S',t:'SW',n:['a','b'],on:false,at:0},{name:'R',t:'R',n:['b','c'],val:5},{name:'L',t:'L',n:['c','0'],val:1}]);ok('rl',rl.tran({T:1,n:500}).iAt(.2,'L'),2*(1-Math.exp(-1)));
let rect=Sim([{name:'V',t:'V',n:['a','0'],val:t=>10*Math.sin(2*Math.PI*50*t)},{name:'D',t:'D',n:['a','b'],vf:.7},{name:'R',t:'R',n:['b','0'],val:1e3}]).tran({T:.02,n:400});ok('rect',Math.max(...rect.v('b')),9.3);ok('rectm',Math.min(...rect.v('b'))+1,1);
[['4.7k',4700],['2,5 mA',.0025],['10',10],['1/3',1/3],['5 V',5],['3 Ω',3],['1M',1e6],['-3m',-.003],['2 A',2]].forEach(([a,b])=>ok('num '+a,num(a),b));
process.exit(bad?1:0);
