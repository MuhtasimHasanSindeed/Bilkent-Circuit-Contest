(function () {
const r = String.raw;
const E = Math.exp;
/* hand-drawn figure of a coil and its field, same classes as the schematics */
const pic = (w, h, alt, cap, body) => ({ html: `<figure class="fig"><div class="figbox"><svg class="schem" viewBox="0 0 ${w} ${h}" style="max-width:${Math.round(w * 1.15)}px" role="img" aria-label="${alt}">${body}</svg></div><figcaption>${BCC.inline(cap)}</figcaption></figure>` });
const tx = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const coilPic = () => {
  let s = '';
  /* field lines: three straight ones inside, closing outside */
  [[-14, 58], [14, 58]].forEach(([d, o]) => { const y = 100 + d, k = d < 0 ? -1 : 1; s += `<path d="M96 ${y}H264C330 ${y} 330 ${y + k * o} 180 ${y + k * o}C30 ${y + k * o} 30 ${y} 96 ${y}" style="stroke:var(--c1,#2a6fbb);stroke-width:1.6;fill:none;stroke-dasharray:6 4"/><path class="iarr" transform="translate(186 ${y})" d="M6 0L-5-5V5z" style="fill:var(--c1,#2a6fbb)"/>`; });
  for (let k = 0; k < 7; k++) { const x = 108 + k * 24; s += `<path class="s b" d="M${x} 72C${x + 12} 72 ${x + 12} 128 ${x + (k < 6 ? 24 : 12)} 128"/>`; if (k < 6) s += `<path class="s" d="M${x + 24} 128C${x + 14} 128 ${x + 14} 72 ${x + 24} 72" style="opacity:.35"/>`; }
  s += '<path class="s" d="M108 72H60V186H130M264 128V186H230"/><path class="iarr" transform="translate(60 130) rotate(-90)" d="M6 0L-5-5V5z"/>' + tx(46, 135, 'i', 'ilab') + tx(180, 191, 'to the circuit', 'note') + tx(180, 14, 'field lines, flux Φ through every turn', 'note');
  return s;
};
const wave = (p) => { const a = p.up, b = a + 4, c = b + p.dn; return { a, b, c }; };
/* explore: opening a switch, a true transient run */
const openNet = p => `V1 V 0,0 0,6 ${p.V}\nS1 SW 0,0 3,0 state=closed at=0\nR1 R 5,0 5,3 ${p.R}\nL1 L 5,3 5,6 0.1\nW 3,0 9,0\nR2 R 9,0 9,6 ${p.Rp}\nW 0,6 9,6\nGND 0,6\nN 3,0 A`;
/* explore: driven network */
const net = (p, sw) => `V1 V 0,0 0,4 ${p.V} flip name=""\nS1 SW 0,0 3,0 ${sw} name="S"\nR1 R 3,0 7,0 ${p.R1}\nR2 R 7,0 7,4 ${p.R2}\nR3 R 7,0 12,0 ${p.R3}\nL1 L 12,0 12,4 80m\nW 0,4 12,4\nGND 0,4\nN 7,0 A`;
const netRun = p => { const Rt = p.R3 + p.R1 * p.R2 / (p.R1 + p.R2); return { Rt, s: BCC.sim(net(p, 'state=open at=0')).tran({ T: 0.06, n: 600 }) }; };
/* time at which a sampled waveform crosses a level */
const cross = (t, v, y) => { const k = v.findIndex((x, j) => j && (v[j - 1] - y) * (x - y) <= 0); return t[k - 1] + (t[k] - t[k - 1]) * (y - v[k - 1]) / (v[k] - v[k - 1]); };
const tauOf = (t, v) => cross(t, v, v[v.length - 1] + (v[0] - v[v.length - 1]) / Math.E);

BCC.lesson({
  id: 't1',
  intro: 'An inductor is a coil of wire. It treats current the way a capacitor treats voltage: it lets current change only gradually, and it stores energy while the current flows. In this session you derive its law, learn what it does when a switch moves, and solve every circuit with resistors, DC sources and one coil.',
  goals: [
    'Explain in plain words why a changing current makes a voltage on a coil',
    'Use $v = L\\,\\frac{di}{dt}$ in both directions: slope and area',
    'Derive and use the energy $\\tfrac12Li^2$',
    'Combine inductors in series and in parallel, and split voltage and current between them',
    'Say what can jump and what cannot, and prove it',
    'Predict the voltage when a coil is switched off, with a resistor or a diode as the escape path',
    'Solve RL transients with start, end and $\\tau = L/R$',
    'Translate any RC result into an RL result and back',
  ],
  prereqs: [
    { title: 'Slope and area undo each other', body: [
      r`The **slope** of a graph of $i$ against $t$ tells how fast $i$ changes: the rise divided by the time it takes. For a curved graph we take the slope at one moment and write it $\frac{di}{dt}$, in amperes per second.`,
      { derive: [
        [r`\frac{di}{dt} = \frac{\Delta i}{\Delta t}`, 'For a straight piece of graph. A rise from 1 A to 4 A in 2 ms has the slope 3 A / 2 ms = 1500 A/s.'],
        [r`\Delta i = \text{slope}\times\Delta t`, 'Turned around: if you know the slope during a short time, you know the change.'],
        [r`\text{change} = \text{area under slope}`, 'Cut the time into thin strips. Each strip has the area slope × width, which is the change during that strip. Add them all.'],
      ], title: 'From a graph to its slope and back' },
      'You need only three areas in this session:',
      { table: [['Shape', 'Area'], ['Rectangle', 'height × width'], ['Triangle', '½ × height × width'], ['Below the time axis', 'counts as negative']] },
      { ask: { q: 'A quantity has the slope 6 per second for 2 s, and then −4 per second for 3 s. It started at 1. Where does it end?', ans: 1, unit: '', why: '$1+6\\times2-4\\times3 = 1$. The two areas cancel.' } },
    ] },
    { title: 'The slope of a square', body: [
      r`For the energy of a coil we need the slope of $i^2$ when $i$ itself changes. Picture a square with side $i$. Its area is $i^2$. Let the side grow by a tiny $\Delta i$.`,
      { derive: [
        [r`(i+\Delta i)^2 = i^2+2i\,\Delta i+(\Delta i)^2`, 'The larger square: the old square, two strips $i$ long and $\\Delta i$ wide, and a tiny corner.'],
        [r`\Delta(i^2) \approx 2i\,\Delta i`, 'The corner is a tiny number times a tiny number. If $\\Delta i$ is 0.001 of the side, the corner is 0.000 001. Next to the strips it vanishes.'],
        [r`\frac{d(i^2)}{dt} = 2i\,\frac{di}{dt}`, 'Divide by the time $\\Delta t$ in which this happened.'],
      ] },
      { ask: { q: r`$i = 3$ A and it rises at 5 A/s. How fast does $i^2$ rise, in A² per second?`, ans: 30, unit: '', why: r`$2\times3\times5 = 30$.` } },
    ] },
    { title: 'Exponential decay, a short reminder', body: [
      r`Session 6 of Round 1 [derives all of this](#/lesson/s6/0). You need three facts here.`,
      r`- The curve $e^{-t/\tau}$ starts at 1 and falls to 0. It loses equal fractions in equal times.
- Its slope is $-\frac1\tau e^{-t/\tau}$, that is $-\frac1\tau$ times its own value.
- $e^{-t/\tau} = x$ means $t = \tau\ln\frac1x$.`,
      { table: [['$t/\\tau$', '0', '0.5', '1', '2', '3', '5'], ['$e^{-t/\\tau}$', '1', '0.607', '0.368', '0.135', '0.050', '0.0067']] },
      r`If a quantity $x$ obeys $\frac{dx}{dt} = -\frac{x}{\tau}$, then $x = x(0)\,e^{-t/\tau}$. That is the whole theory of discharge in one line.`,
    ] },
    { title: 'The capacitor, a short reminder', body: [
      r`[Session 5](#/lesson/s5) showed that a capacitor obeys $i = C\,\frac{dv}{dt}$ and stores $\frac12Cv^2$. Its voltage cannot jump. After a long time with DC sources it is an open circuit. Keep this list in view. Every line of it has a partner in this session.`,
    ] },
  ],
  sections: [
    { title: 'What a coil does', body: [
      'A wire that carries a current has a magnetic field around it. One straight wire makes a weak field. Wind the wire into a coil, and the fields of all turns add up inside. The coil is now a magnet, and it is a magnet only as long as the current flows.',
      pic(360, 200, 'A coil of seven turns. Current i enters on the left. Dashed field lines run through the inside of the coil and close outside.', 'The field lines are closed loops. They pass through every turn of the coil.', coilPic()),
      { h: 'Flux: how much field goes through a turn' },
      r`Draw the field as lines, denser where the field is stronger. The number of lines that pass through one turn is a measure of the **magnetic flux** $\Phi$ (phi). Its unit is the weber (Wb). You do not need to compute it in this course. You need two facts, and both come from experiments.`,
      r`**Fact 1. The flux is proportional to the current.** Double the current and every field in the coil doubles. (This holds for coils in air, and for iron cores as long as the current is not too large.)`,
      r`**Fact 2, Faraday's law. A changing flux makes a voltage.** While the flux through a turn changes, a voltage appears between the ends of that turn, equal to the rate of change of the flux: one volt for one weber per second. A steady flux, however large, makes no voltage.`,
      { derive: [
        [r`v_{\text{one turn}} = \frac{d\Phi}{dt}`, 'Faraday’s law. So 1 Wb = 1 V·s.'],
        [r`v = N\,\frac{d\Phi}{dt}`, 'The $N$ turns are connected one after the other, like $N$ small sources in series. Their voltages add.'],
        [r`N\Phi = L\,i`, 'By fact 1 the total $N\\Phi$ is proportional to $i$. We give the constant a name: $L$, the **inductance**.'],
        [r`v = \frac{d(Li)}{dt} = L\,\frac{di}{dt}`, '$L$ is fixed by the shape of the coil, so it comes out of the slope. This is the law of the inductor.'],
      ], title: 'From flux to the circuit law' },
      { key: r`$v = L\,\dfrac{di}{dt}$

$v$ and $i$ follow the passive sign convention: the arrow of $i$ enters at the + mark of $v$. The unit of $L$ is the **henry**: 1 H = 1 V·s/A. One henry means one volt for a change of one ampere per second.` },
      { fig: 'L1 L 0,0 0,4 L name="" i="i" v="v\u00a0"', alt: 'Symbol of an inductor with the current arrow entering at the plus mark of the voltage' },
      { h: 'Which way round is the voltage?' },
      r`Let $i$ grow. Then $\frac{di}{dt}$ is positive, so $v$ is positive: + at the end where the current enters. The coil pushes against the growing current, like a resistor would. Now let $i$ shrink. Then $v$ is negative: + at the end where the current **leaves**. The coil pushes the current onward, like a battery. In short: **the coil always acts against the change.** This rule has a name, Lenz’s law.`,
      { iso: 'coil', alt: 'A coil on a bench with a movable iron core, a switch and a meter: the current rises slowly after switching on, and more slowly with the core inside', cap: 'Slide the iron core in and switch on. With more inductance the current needs longer to rise.' },
      { h: 'What makes L large' },
      r`Twice as many turns make twice the field, and this field passes through twice as many turns. So $L$ grows with $N^2$. A wider coil and an iron core raise it too. A small coil in air has microhenrys, a coil with a core millihenrys, and the winding of a large magnet several henrys.`,
      { trap: r`The voltage depends on how fast the current **changes**, not on how large it is. A coil can carry 100 A with 0 V across it. And it can have 100 V across it at a moment when its current is zero.` },
      { ask: { q: 'The current through a 50 mH coil rises steadily by 4 A in 10 ms. What is the voltage across the coil?', ans: 20, unit: 'V', why: r`$0.05\times\frac{4}{0.01} = 0.05\times400 = 20$ V.` } },
    ] },
    { title: 'Reading v = L di/dt both ways', body: [
      { video: 'inductor' },
      { h: 'From current to voltage: slope' },
      'Look at the current graph piece by piece. On each straight piece the voltage is constant and equal to $L$ × slope. A flat piece gives zero. A steep piece gives a large voltage.',
      { explore: { title: 'A current with a rise, a rest and a fall', text: 'The current goes from 0 up to the peak, stays there for 4 ms, and returns to 0.', params: [{ k: 'I', label: 'Peak current', min: 1, max: 6, step: 0.5, val: 3, unit: 'A' }, { k: 'up', label: 'Rise time', min: 1, max: 8, step: 0.5, val: 6, unit: 'ms' }, { k: 'dn', label: 'Fall time', min: 1, max: 8, step: 0.5, val: 2, unit: 'ms' }, { k: 'L', label: 'Inductance', min: 2, max: 20, step: 1, val: 12, unit: 'mH' }],
        read: p => [['Voltage during the rise', p.L * p.I / p.up, 'V'], ['Voltage during the rest', 0, 'V'], ['Voltage during the fall', -p.L * p.I / p.dn, 'V'], ['Area of + part', p.L * p.I * 1e-3, 'V·s']],
        plot: p => { const w = wave(p), u = p.L * p.I / p.up, d = -p.L * p.I / p.dn, m = Math.max(p.I, u) * 1.15; return { x: [0, 20], y: [Math.min(-1, d * 1.15), m], xl: 't (ms)', yl: 'i (A) and v (V)', alt: 'Trapezoid current and the voltage: a positive block, zero, a negative block', series: [{ name: 'current $i$ (A)', pts: [[0, 0], [w.a, p.I], [w.b, p.I], [w.c, 0], [20, 0]], c: 1 }, { name: 'voltage $v$ (V)', pts: [[0, 0], [0, u], [w.a, u], [w.a, 0], [w.b, 0], [w.b, d], [w.c, d], [w.c, 0], [20, 0]], c: 2 }] }; },
        note: p => `The two voltage blocks always have the same area, ${BCC.eng(p.L * p.I * 1e-3, 'V·s')}, one above and one below the axis. The current comes back to zero, so the total area must be zero.` } },
      { h: 'From voltage to current: area' },
      { derive: [
        [r`\frac{di}{dt} = \frac vL`, 'The law, solved for the slope. The voltage sets how fast the current changes.'],
        [r`\Delta i = \frac1L\times(\text{area under } v)`, 'The slope graph is $v/L$, and the area under a slope graph is the change.'],
        [r`i(t) = i(0)+\frac1L\times(\text{area, 0 to } t)`, 'The coil remembers. Its current now depends on the start value and on everything that has happened to the voltage since.'],
      ], title: 'The coil adds up voltage' },
      r`The area under $v$ is measured in volt-seconds. In books this area is written with an integral sign, $\int v\,dt$. It means the same thing. Handy: mV·s = V × ms, and V × ms ÷ mH = A.`,
      { example: 'from a voltage graph to a current', text: 'A 10 mH coil starts without current. The voltage across it is 20 V for 3 ms, then −10 V for 4 ms, then 0.', steps: [
        ['**First 3 ms.** Constant voltage means constant slope. The area is a rectangle.', r`\Delta i = \frac{20\times3}{10} = 6\ \text{A},\qquad i(3\,\text{ms}) = 6\ \text{A}`],
        ['**Next 4 ms.** The voltage is negative, so the current falls. It falls half as steeply.', r`\Delta i = \frac{-10\times4}{10} = -4\ \text{A},\qquad i(7\,\text{ms}) = 6-4 = 2\ \text{A}`],
        ['**After that** the voltage is zero. The slope is zero, but the current is not. It stays at 2 A.', r`i = 2\ \text{A for } t>7\ \text{ms}`],
      ] },
      { plot: { x: [0, 10], y: [-12, 22], xl: 't (ms)', yl: 'v (V) and i (A)', alt: 'Voltage of 20 volts, then minus 10 volts, then zero. The current rises to 6 amps, falls to 2 amps and stays there.', series: [{ name: '$v$ (V)', pts: [[0, 20], [3, 20], [3, -10], [7, -10], [7, 0], [10, 0]], c: 2 }, { name: '$i$ (A)', pts: [[0, 0], [3, 6], [7, 2], [10, 2]], c: 1 }], marks: [{ x: 3, y: 6 }, { x: 7, y: 2, label: '2 A', side: 't' }] }, cap: 'The current peaks at 6 A. The voltage jumps twice. The current has corners there, but no jumps.' },
      { trap: r`“The voltage is zero, so the current is zero.” That holds for a resistor. For a coil, $v = 0$ means only that the current is not changing.` },
      { ask: { q: 'A 5 mH coil carries 2 A. Then −4 V are applied for 5 ms. What is the current afterwards?', ans: -2, unit: 'A', why: r`$2+\frac{-4\times5}{5} = -2$ A. The current passes through zero and reverses.` } },
    ] },
    { title: 'Energy in a coil', body: [
      r`While the current grows, $v$ and $i$ are both positive. The coil absorbs power, although an ideal coil gets no warmer. Where does the energy go? Into the magnetic field. Let us count it.`,
      { derive: [
        [r`p = v\,i = L\,i\,\frac{di}{dt}`, 'Power absorbed, with the law of the coil put in.'],
        [r`\frac{d(i^2)}{dt} = 2i\,\frac{di}{dt}`, 'From the preparation: the slope of a square.'],
        [r`p = \frac{d}{dt}\left(\tfrac12L\,i^2\right)`, 'Compare the two lines. The power is the slope of the quantity $\\frac12Li^2$.'],
        [r`w = \tfrac12L\,i^2`, 'Power is the slope of energy. So this is the stored energy, counted from zero at $i=0$.'],
      ], title: 'The stored energy' },
      { key: r`$w = \tfrac12\,L\,i^2$ in joules, with $L$ in henrys and $i$ in amperes.

It depends only on the current **now**, not on how the current got there. It is never negative.` },
      { plot: { x: [0, 4], y: [0, 9], xl: 'i (A)', yl: 'w (J)', height: 260, alt: 'Stored energy against current, a parabola for one henry', series: [{ f: i => .5 * i * i }], marks: [{ x: 2, y: 2, label: '2 A: 2 J' }, { x: 4, y: 8, label: '4 A: 8 J', side: 'l' }] }, cap: 'A coil of 1 H. Twice the current means four times the energy.' },
      r`A second way to see it: raise the current steadily from 0 to $I$ in the time $T$. The voltage is the constant $LI/T$. The average current is $I/2$. So the energy is $\frac{LI}{T}\cdot\frac I2\cdot T = \frac12LI^2$. The time $T$ drops out.`,
      r`When the current falls again, $p = vi$ is negative. The coil gives the energy back. An ideal coil returns all of it. A real coil is made of wire with some resistance $R$. We draw it as an ideal $L$ in series with this $R$, and the $R$ does get warm.`,
      { trap: r`Do not write $\frac12LI$ or use milliamperes without converting. With mH and A the result is in mJ: $\frac12\times20\ \text{mH}\times(3\ \text{A})^2 = 90$ mJ.` },
      { ask: { q: 'A magnet winding of 2 H carries 10 A. How much energy is stored?', ans: 100, unit: 'J', why: r`$\frac12\times2\times10^2 = 100$ J.` } },
    ] },
    { title: 'Inductors in series and in parallel', body: [
      'We assume that the coils are far enough apart that no field line of one passes through another. Then each coil obeys its own law, and Kirchhoff does the rest.',
      { h: 'Series: one current' },
      { fig: 'P 0,0 a l\nL1 L 0,0 5,0 L_1 name="" v="v_1"\nL2 L 5,0 10,0 L_2 name="" v="v_2"\nW 10,0 11,0 11,3 0,3\nP 0,3 b l\nT 0,1.5 "v"', alt: 'Two inductors in series between terminals a and b with the voltages v1 and v2' },
      { derive: [
        [r`v = v_1+v_2`, 'KVL.'],
        [r`v = L_1\,\frac{di}{dt}+L_2\,\frac{di}{dt}`, 'The same current flows through both, so both have the same slope.'],
        [r`v = (L_1+L_2)\,\frac{di}{dt}`, 'One coil with $L = L_1+L_2$ would behave the same.'],
        [r`\frac{v_1}{v} = \frac{L_1}{L_1+L_2}`, 'Divide $v_1 = L_1\\frac{di}{dt}$ by the line above. The larger coil takes the larger share, as with resistors.'],
      ] },
      { h: 'Parallel: one voltage' },
      { fig: 'P 0,0 a l\nW 0,0 9,0\nL1 L 4,0 4,4 L_1 name="" i="i_1"\nL2 L 9,0 9,4 L_2 name="" i="i_2"\nW 0,4 9,4\nP 0,4 b l\nT 0,2 "v"', alt: 'Two inductors in parallel between terminals a and b with the currents i1 and i2' },
      { derive: [
        [r`\frac{di}{dt} = \frac{di_1}{dt}+\frac{di_2}{dt}`, 'KCL: $i = i_1+i_2$. If two graphs add, their slopes add.'],
        [r`\frac{di}{dt} = \frac{v}{L_1}+\frac{v}{L_2}`, 'Each coil has the same voltage $v$, and its slope is $v/L$.'],
        [r`\frac{1}{L_{eq}} = \frac{1}{L_1}+\frac{1}{L_2}`, 'So reciprocals add, as with parallel resistors.'],
        [r`L_{eq} = \frac{L_1L_2}{L_1+L_2}`, 'Product over sum, for two coils.'],
      ] },
      { h: 'How the current splits' },
      { derive: [
        [r`L_1\,\Delta i_1 = \text{area under } v = L_2\,\Delta i_2`, 'Both coils see the same voltage for the same time, so the same area.'],
        [r`L_1\,i_1 = L_2\,i_2`, 'Only if **both start at zero current**. The smaller coil gets the larger current.'],
        [r`i_1 = i\,\frac{L_2}{L_1+L_2}`, 'Combine with $i = i_1+i_2$. This looks like the current divider for resistors.'],
      ] },
      { trap: r`If the coils already carry currents, the split rule holds only for the **changes** $\Delta i_1$ and $\Delta i_2$. The starting currents stay on top of that. Two ideal coils in parallel can even carry a current round their own loop, $i_1 = -i_2$, with nothing going out to the rest of the circuit.` },
      { ask: { q: '6 mH is in series with the parallel pair 20 mH and 30 mH. What is the total inductance?', ans: 18, unit: 'mH', why: r`$\frac{20\times30}{50} = 12$ mH, plus 6 mH.` } },
    ] },
    { title: 'DC steady state: the coil is a wire', body: [
      'Connect a circuit to DC sources and wait. After a while nothing changes any more.',
      { derive: [
        [r`\frac{di}{dt} = 0`, 'All currents are constant. That is what steady state means.'],
        [r`v = L\cdot0 = 0`, 'No voltage across the coil, for any current through it.'],
        [r`\text{inductor} = \text{short circuit}`, 'An element with zero volts and any current is a piece of wire.'],
      ] },
      'A capacitor in the same situation has zero current and any voltage: an open circuit. So for DC steady state, **draw each coil as a wire and each capacitor as a gap**, and solve the resistor circuit that is left.',
      { example: 'a circuit with a coil and a capacitor', text: 'The circuit has been connected for a long time. Find the energy in the coil and in the capacitor.', fig2: 'V1 V 0,0 0,4 30 flip name=""\nR1 R 0,0 4,0 4\nL1 L 4,0 8,0 40m i="i_L" flip\nR2 R 8,0 8,4 6\nR3 R 8,0 12,0 10\nC1 C 12,0 12,4 100u v="v_C\u00a0"\nW 0,4 12,4', alt: '30 volt source, 4 ohm and 40 millihenry in series, then 6 ohm to the bottom wire and a branch with 10 ohm and 100 microfarad', steps: [
        ['Replace the coil by a wire and the capacitor by a gap.', '', 'V1 V 0,0 0,4 30 flip name=""\nR1 R 0,0 4,0 4\nW 4,0 8,0\nR2 R 8,0 8,4 6 i="i_L"\nR3 R 8,0 12,0 10\nCo OPEN 12,0 12,4 v="v_C"\nW 0,4 12,4', 'Steady state: coil replaced by a wire, capacitor by open terminals'],
        ['No current can flow in the 10 Ω resistor, because it leads to a gap. One loop is left.', r`i_L = \frac{30}{4+6} = 3\ \text{A}`],
        ['The 10 Ω resistor has no current and no voltage. So the capacitor has the voltage of the 6 Ω resistor.', r`v_C = 3\times6 = 18\ \text{V}`],
        ['The energies.', r`w_L = \tfrac12\times0.04\times3^2 = 0.18\ \text{J},\qquad w_C = \tfrac12\times10^{-4}\times18^2 = 16.2\ \text{mJ}`],
      ] },
      { explore: { title: 'The same circuit, live', text: 'The solver draws the steady state. The colour shows the voltage, and the dots show the current.', params: [{ k: 'V', label: 'Source', min: 5, max: 50, step: 5, val: 30, unit: 'V' }, { k: 'R1', label: '$R_1$', min: 1, max: 12, step: 1, val: 4, unit: 'Ω' }, { k: 'R2', label: '$R_2$', min: 1, max: 12, step: 1, val: 6, unit: 'Ω' }, { k: 'R3', label: '$R_3$', min: 1, max: 20, step: 1, val: 10, unit: 'Ω' }], alt: 'Live circuit in DC steady state with a coil and a capacitor',
        circuit: p => `V1 V 0,0 0,4 ${p.V} flip name=""\nR1 R 0,0 4,0 ${p.R1}\nL1 L 4,0 8,0 40m\nR2 R 8,0 8,4 ${p.R2}\nR3 R 8,0 12,0 ${p.R3}\nC1 C 12,0 12,4 100u\nW 0,4 12,4\nGND 0,4`,
        read: (p, s) => { const d = s.dc(), i = d.i('L1'), v = d.vd('C1'); return [['Coil current', i, 'A'], ['Coil voltage', Math.abs(d.vd('L1')) < 1e-6 ? 0 : d.vd('L1'), 'V'], ['Capacitor voltage', v, 'V'], ['Energy in the coil', .02 * i * i, 'J'], ['Energy in the capacitor', 5e-5 * v * v, 'J']]; },
        note: () => 'The coil has the same colour at both ends. $R_3$ changes nothing at all here. It will matter only while things change.' } },
      { trap: 'Never connect an ideal voltage source directly across an ideal coil and ask for the steady state. There is none. A constant voltage means a constant slope, so the current grows without end.' },
      { ask: { q: '12 V are connected to 3 Ω in series with a coil. A 6 Ω resistor is in parallel with the coil. What is the coil current after a long time?', ans: 4, unit: 'A', why: 'The coil is a wire. It shorts the 6 Ω resistor. All of 12 V / 3 Ω = 4 A flows through the coil.' } },
    ] },
    { title: 'What cannot jump, and what a switch does to a coil', body: [
      'A jump means: a different value at once, with no time in between. Can the current in a coil do that? Here are two independent arguments. Each of them also works for the capacitor.',
      { h: 'Argument 1: the slope' },
      { derive: [
        [r`v = L\,\frac{\Delta i}{\Delta t}`, 'Let the current change by $\\Delta i$ within a time $\\Delta t$.'],
        [r`\Delta t\to0 \qquad\Rightarrow\; v\to\infty`, 'For a jump, $\\Delta t$ shrinks to nothing while $\\Delta i$ stays. The voltage grows beyond every limit.'],
        [r`v \text{ finite} \qquad\Rightarrow\; i_L(0^+) = i_L(0^-)`, 'Sources and resistors give finite voltages. So the current just after the switch moves equals the current just before.'],
      ] },
      r`For the capacitor read $i = C\frac{\Delta v}{\Delta t}$ in the same way. A jump in the voltage would need an infinite current.`,
      { h: 'Argument 2: the energy' },
      { derive: [
        [r`w_L = \tfrac12L\,i_L^2,\qquad w_C = \tfrac12C\,v_C^2`, 'The stored energy is tied to $i_L$ and to $v_C$.'],
        [r`p = \frac{\Delta w}{\Delta t}\to\infty`, 'If $i_L$ or $v_C$ jumped to a different size, a finite amount of energy would have to move in no time. That takes infinite power.'],
      ] },
      { key: r`**The state of a circuit**

$i_L(0^+) = i_L(0^-)$ and $v_C(0^+) = v_C(0^-)$.

Everything else may jump: the voltage of a coil, the current of a capacitor, and every resistor voltage and current.` },
      r`For the instant $0^+$ we can therefore replace a coil by a **current source** of value $i_L(0^-)$. A coil without current is a current source of 0 A: an open circuit.`,
      { h: 'Opening a switch' },
      'Now the dangerous case. A coil carries a current, and we open the switch.',
      { fig: 'V1 V 0,0 0,6 24 flip name=""\nS1 SW 0,0 4,0 state=closed name="S" show="opens at t = 0"\nW 4,0 5,0 9,0\nRw R 5,0 5,3 6 name="R" i="i_L"\nL1 L 5,3 5,6 100m name="L"\nR2 R 9,0 9,6 30 name="R_p"\nW 0,6 9,6\nN 5,0 A t', alt: '24 volt source and a switch feeding node A. From A a coil branch with 6 ohm and 100 millihenry goes to the bottom wire, in parallel with a resistor R_p of 30 ohm.' },
      { derive: [
        [r`i_L(0^-) = \frac{24}{6} = 4\ \text{A}`, 'Before: the coil is a wire. The resistor $R_p$ has its own current, 24/30 = 0.8 A, downwards.'],
        [r`i_L(0^+) = 4\ \text{A}`, 'After: the source is cut off, but the coil current goes on. Its only way back is up through $R_p$.'],
        [r`v_A(0^+) = -4\times30 = -120\ \text{V}`, 'The 4 A flow **upwards** in $R_p$, so its lower end is the positive one. Node A is at −120 V.'],
        [r`v_S(0^+) = 24-(-120) = 144\ \text{V}`, 'The left contact of the switch is at +24 V and the right one at −120 V. The open switch has 144 V across it, from a 24 V source.'],
      ], title: 'A large voltage from a small source' },
      r`The size is always $I_0R_p$. The larger $R_p$, the higher the voltage. Without $R_p$ there would be no path at all. In a real circuit the voltage then rises until the air between the contacts breaks down, and the current jumps the gap as a spark. That is how a petrol engine lights its fuel, and how unprotected switches die.`,
      { explore: { title: 'Switching off a coil', text: 'The coil has 100 mH. The switch opens at $t=0$. The graph is a run of the circuit solver.', params: [{ k: 'V', label: 'Source', min: 6, max: 48, step: 6, val: 24, unit: 'V' }, { k: 'R', label: 'Coil resistance', min: 2, max: 12, step: 1, val: 6, unit: 'Ω' }, { k: 'Rp', label: 'Parallel resistor $R_p$', min: 2, max: 100, step: 2, val: 30, unit: 'Ω' }],
        read: p => { const I = p.V / p.R; return [['Current before', I, 'A'], ['$v_A$ at $0^+$', -I * p.Rp, 'V'], ['Voltage across the switch', p.V + I * p.Rp, 'V'], ['$\\tau$', .1 / (p.R + p.Rp), 's']]; },
        plot: p => { const s = BCC.sim(openNet(p)).tran({ T: .03, n: 300 }), v = s.v('A'), lo = Math.min(...v); return { x: [-3, 30], y: [lo * 1.1, p.V * 1.2 - lo * .05], xl: 't (ms)', yl: 'v_A (V)', alt: 'Voltage of node A: equal to the source before zero, then a negative spike that decays', series: [{ pts: [[-3, p.V]].concat([[0, p.V]], s.t.map((t, k) => [t * 1e3, v[k]])), c: 2 }] }; },
        note: p => `A larger $R_p$ makes the spike higher and shorter. The area under the coil voltage is fixed, because the same current has to be brought down to zero.` } },
      { h: 'The freewheeling diode' },
      'The gentlest escape path is a diode across the coil. In normal operation it is reverse biased and does nothing. When the switch opens, the coil current turns it on.',
      { fig: 'V1 V 0,0 0,6 24 flip name=""\nS1 SW 0,0 4,0 state=open name="S"\nW 4,0 9,0\nRw R 5,0 5,3 6 name="R" i="i_L"\nL1 L 5,3 5,6 100m name="L"\nD1 D 9,6 9,0 name="D"\nW 0,6 9,6\nN 5,0 A t', alt: 'Source and open switch. Coil with its resistance from node A to the bottom wire, and a diode from the bottom wire up to node A.' },
      { derive: [
        [r`v_A = +24\ \text{V}: \text{ diode off}`, 'Switch closed. The anode is at 0 V, the cathode at 24 V.'],
        [r`v_A = 0: \text{ diode on}`, 'Switch open. The coil current needs a path up to A. An ideal diode offers it at 0 V.'],
        [r`v_S = 24-0 = 24\ \text{V}`, 'The switch now sees only the source voltage. No spark.'],
        [r`\text{after a long time } i_L = 0`, 'The current circles through coil and diode and is worn down by the coil’s own $R$. How fast? That is the next part.'],
      ] },
      'The price: the current dies slowly, because only the small coil resistance slows it down.',
      { video: 'rl-switch' },
      { trap: r`When the switch opens, the coil **current** keeps its direction. The coil **voltage** changes its sign. Many people have it the other way round.` },
      { ask: { q: 'A coil carries 2 A. It is switched off, and its current continues through a 150 Ω resistor. How large is the voltage across this resistor at the first instant?', ans: 300, unit: 'V', why: 'The current is still 2 A at $0^+$. 2 A × 150 Ω = 300 V, whatever the source was.' } },
    ] },
    { title: 'The current dies away: source-free RL', body: [
      r`After the switch has opened we have a coil and a resistor in one loop, with a starting current $I_0$. How does the current fall?`,
      { fig: 'L1 L 0,0 0,4 L name="" flip v="v_L"\nW 0,0 5,0\nR1 R 5,0 5,4 R name="" v="v_R" i="i"\nW 0,4 5,4', alt: 'Inductor L and resistor R in one loop. The current i flows from the top of the coil to the right and down through the resistor. The plus marks of both voltages are at the top.' },
      { derive: [
        [r`v_R = R\,i`, 'Ohm’s law. The current enters the resistor at the top, its + end.'],
        [r`v_L = -L\,\frac{di}{dt}`, 'The current **leaves** the coil at the + end. So the law gets a minus sign.'],
        [r`v_L = v_R`, 'Both elements lie between the same two wires.'],
        [r`\frac{di}{dt} = -\frac{R}{L}\,i`, 'Put together and solve for the slope. The rate of fall is proportional to the current that is left.'],
        [r`i(t) = I_0\,e^{-t/\tau},\qquad \tau = \frac LR`, 'The same rule as for the discharging capacitor, with $R/L$ in the place of $1/RC$. So the solution is the same curve.'],
      ], title: 'The law from KVL' },
      { h: 'Check by substitution' },
      { derive: [
        [r`\frac{di}{dt} = -\frac1\tau\,I_0\,e^{-t/\tau} = -\frac RL\,i`, 'Slope of the exponential. It matches the rule.'],
        [r`i(0) = I_0\,e^0 = I_0`, 'The start is right too. Start and slope fix the curve.'],
        [r`\frac{\text{H}}{\Omega} = \frac{\text{V·s/A}}{\text{V/A}} = \text{s}`, 'The unit is right. Handy: mH ÷ Ω = ms, and mH ÷ kΩ = µs.'],
      ] },
      { h: 'Why is R below the line?' },
      r`In an RC circuit a large $R$ makes things slow, because it lets the charge out only in a trickle. In an RL circuit a large $R$ makes things **fast**. The current is forced through $R$ and makes a large voltage $Ri$, and a large voltage brings the coil current down quickly. In the extreme case $R=0$ the current would circle for ever. That happens in superconducting magnets.`,
      { h: 'Where does the energy go?' },
      { derive: [
        [r`p_R = R\,i^2 = R\,I_0^2\,e^{-2t/\tau}`, 'The square doubles the exponent. The power falls twice as fast as the current.'],
        [r`w_R = R\,I_0^2\cdot\frac\tau2`, 'The total area under $e^{-t/T}$ is $T$ (Session 6). Here $T = \\tau/2$.'],
        [r`w_R = R\,I_0^2\cdot\frac{L}{2R} = \tfrac12L\,I_0^2`, 'Exactly the energy that was in the coil. All of it becomes heat.'],
      ] },
      'If two resistors are in series in the loop, both carry the same current, so they share the heat in the ratio of their resistances.',
      { ask: { q: 'A coil of 40 mH with 2 Ω of its own is closed through an 8 Ω resistor. What is the time constant?', ans: 4, unit: 'ms', why: r`One loop, so the resistances add: $\tau = 40/10 = 4$ ms.` } },
      { ask: { q: 'In that loop the starting current is 5 A. How long until it has fallen to 1 A?', ans: 6.438, unit: 'ms', why: r`$t = 4\ln5 = 6.44$ ms.` } },
    ] },
    { title: 'Driven RL circuits and the R that the coil sees', body: [
      'Now a source is in the circuit after the switch has moved. Start with the simplest loop.',
      { fig: 'V1 V 0,0 0,4 V_s flip name=""\nS1 SW 0,0 3,0 state=closed name="S"\nR1 R 3,0 7,0 R name="" i="i"\nL1 L 7,0 7,4 L name="" v="v_L"\nW 0,4 7,4', alt: 'Source V_s, closed switch, resistor R and inductor L in one loop' },
      { derive: [
        [r`V_s = R\,i+L\,\frac{di}{dt}`, 'KVL around the loop. The current enters the coil at its + end.'],
        [r`\frac{di}{dt} = \frac{V_s-Ri}{L} = \frac{V_s/R-i}{L/R}`, 'Solve for the slope, then divide top and bottom by $R$.'],
        [r`\frac{di}{dt} = \frac{I_\infty-i}{\tau}`, 'With $I_\\infty = V_s/R$ and $\\tau = L/R$. The current moves towards $I_\\infty$, at a speed proportional to the gap that is left.'],
        [r`g = I_\infty-i,\qquad \frac{dg}{dt} = -\frac g\tau`, 'The gap obeys the decay rule, because $I_\\infty$ is constant.'],
        [r`i(t) = I_\infty+\left[i(0)-I_\infty\right]e^{-t/\tau}`, 'Gap at the start × decay. Final value + (start − final) × decay.'],
      ], title: 'The gap closes' },
      { plot: { x: [0, 5.5], y: [0, 1.1], xl: 't / τ', yl: 'share', height: 280, alt: 'Current rises towards its final value while the coil voltage decays from the source voltage to zero', series: [{ name: 'current $i/I_\\infty$', f: t => 1 - E(-t), c: 1 }, { name: 'coil voltage $v_L/V_s$', f: t => E(-t), c: 2 }], marks: [{ x: 1, y: 1 - E(-1), label: '63 %' }, { x: 1, y: E(-1), label: '37 %' }] }, cap: 'Starting without current. At first the coil takes the whole voltage. At the end the resistor does.' },
      { h: 'Any network around the coil' },
      r`Everything except the coil is a linear network with two terminals. Its [Thévenin equivalent](#/lesson/s4) is a source $V_{th}$ in series with $R_{th}$, and this is the loop we have just solved.`,
      { fig: 'X1 X 0,0 0,4 name="network" flip\nW 0,0 4,0\nL1 L 4,0 4,4 L name=""\nW 0,4 4,4\nT 7.2,2 "="\nV1 V 10.5,0 10.5,4 V_{th} flip name=""\nR1 R 10.5,0 14.5,0 R_{th} name=""\nL2 L 14.5,0 14.5,4 L name=""\nW 10.5,4 14.5,4', alt: 'A box with a network connected to an inductor equals a Thévenin source and resistor connected to the inductor' },
      { key: r`$i_L(\infty) = \dfrac{V_{th}}{R_{th}} = I_N\qquad \tau = \dfrac{L}{R_{th}}$

$I_N$ is the Norton (short-circuit) current: the coil becomes a wire. $R_{th}$ is the resistance seen by the coil, with the independent sources off (look-back resistance). Dependent sources stay on.` },
      { key: r`**The method for one coil**

1. **Before** ($t=0^-$): coil = wire. Find $i_L(0^-)$. This is the only number you carry across.
2. **Start** ($t=0^+$): switch in its new position, coil = **current source** $i_L(0^-)$. Find $x(0^+)$.
3. **End** ($t=\infty$): coil = wire. Find $x(\infty)$.
4. **τ**: sources off, look in from the coil's terminals. $\tau = L/R_{th}$.
5. $x(t) = x(\infty)+[x(0^+)-x(\infty)]\,e^{-t/\tau}$ for every voltage and current $x$.` },
      r`Step 5 holds for every quantity for the same reason as in [RC circuits](#/lesson/s6/3): with the coil drawn as a current source $i_L(t)$, any $x$ is a constant part plus a part proportional to $i_L$.`,
      { example: 'switching on', text: 'The switch has been open for a long time and closes at $t=0$. Find $i_L$, the source current $i_1$ and the coil voltage $v_L$.', fig2: 'V1 V 0,0 0,4 36 flip name=""\nS1 SW 0,0 3,0 state=open name="S" show="t = 0"\nR1 R 3,0 7,0 6 i="i_1" flip\nR2 R 7,0 7,4 12\nR3 R 7,0 12,0 4 i="i_L" flip\nL1 L 12,0 12,4 80m v="v_L"\nW 0,4 12,4\nN 7,0 A t', alt: '36 volts, switch and 6 ohm to node A. 12 ohm from A to the bottom wire. 4 ohm from A in series with an 80 millihenry coil.', steps: [
        ['**Before.** No source is connected, and any old current has died away.', r`i_L(0^-) = 0`],
        ['**Start.** The coil is a current source of 0 A, a gap. The source sees $R_1$ and $R_2$ only.', r`i_1(0^+) = \frac{36}{6+12} = 2\ \text{A},\qquad v_A(0^+) = 24\ \text{V}`, 'V1 V 0,0 0,4 36 flip name=""\nR1 R 0,0 4,0 6 i="i_1" flip\nR2 R 4,0 4,4 12\nR3 R 4,0 9,0 4\nLo OPEN 9,0 9,4 v="v_L"\nW 0,4 9,4\nN 4,0 A t', 'At zero plus the coil is an open circuit'],
        ['No current in $R_3$, so no voltage across it. The coil has the full voltage of node A.', r`v_L(0^+) = 24\ \text{V}`],
        ['**End.** The coil is a wire. $R_2$ and $R_3$ are in parallel: $\\frac{12\\times4}{16} = 3$ Ω.', r`v_A(\infty) = 36\times\frac{3}{6+3} = 12\ \text{V},\qquad i_1(\infty) = \frac{36}{9} = 4\ \text{A}`, 'V1 V 0,0 0,4 36 flip name=""\nR1 R 0,0 4,0 6 i="i_1" flip\nR2 R 4,0 4,4 12\nR3 R 4,0 9,0 4 i="i_L" flip\nW 9,0 9,4\nW 0,4 9,4\nN 4,0 A t', 'After a long time the coil is a wire'],
        ['The coil current is the current in $R_3$.', r`i_L(\infty) = \frac{12}{4} = 3\ \text{A},\qquad v_L(\infty) = 0`],
        ['**τ.** Source replaced by a wire. From the coil you first pass $R_3$, then $R_1$ and $R_2$ lead on side by side.', r`R_{th} = 4+\frac{6\times12}{18} = 8\ \Omega,\qquad \tau = \frac{80}{8} = 10\ \text{ms}`, 'R1 R 0,0 0,4 6 flip\nW 0,0 4,0\nR2 R 4,0 4,4 12\nR3 R 4,0 9,0 4\nP 9,0 a t\nP 9,4 b b\nW 0,4 9,4\nN 4,0 A t', 'Dead network seen from the terminals of the coil'],
        ['Assemble, with the same decay for all three.', r`i_L = 3-3\,e^{-t/10\,\text{ms}}\ \text{A}`],
        ['', r`i_1 = 4-2\,e^{-t/10\,\text{ms}}\ \text{A},\qquad v_L = 24\,e^{-t/10\,\text{ms}}\ \text{V}`],
        ['Check with the law of the coil: slope of $i_L$ at the start is $3/0.01 = 300$ A/s, and $0.08\\times300 = 24$ V. It fits.'],
      ] },
      { explore: { title: 'The same circuit with your values', text: 'The drawing shows the circuit after a long time. The graph shows the way there, computed step by step by a circuit solver.', params: [{ k: 'V', label: 'Source', min: 6, max: 60, step: 6, val: 36, unit: 'V' }, { k: 'R1', label: '$R_1$', min: 1, max: 12, step: 1, val: 6, unit: 'Ω' }, { k: 'R2', label: '$R_2$', min: 2, max: 30, step: 1, val: 12, unit: 'Ω' }, { k: 'R3', label: '$R_3$', min: 1, max: 12, step: 1, val: 4, unit: 'Ω' }], alt: 'Source, R1, R2 to ground, R3 and an 80 millihenry coil in steady state', circuit: p => net(p, 'state=closed'),
        read: p => { const { Rt, s } = netRun(p), f = s.frames[0]; return [['$R_{th}$', Rt, 'Ω'], ['$\\tau$', .08 / Rt, 's'], ['$v_L(0^+)$', f.vd('L1'), 'V'], ['$i_L(\\infty)$', p.V / (p.R1 + p.R2 * p.R3 / (p.R2 + p.R3)) * p.R2 / (p.R2 + p.R3), 'A']]; },
        plot: p => { const { s } = netRun(p), i1 = s.i('R1'), iL = s.i('L1'); return { x: [0, 60], y: [0, Math.max(1, ...i1, ...iL) * 1.12], xl: 't (ms)', yl: 'current (A)', alt: 'Coil current and source current against time', series: [{ name: '$i_L$', pts: iL.map((y, k) => [s.t[k] * 1e3, y]), c: 1 }, { name: '$i_1$', pts: i1.map((y, k) => [s.t[k] * 1e3, y]), c: 2 }] }; },
        note: () => 'The source current jumps at $t=0$, the coil current does not. Make $R_3$ larger: the final current drops, and it is reached sooner.' } },
      { h: 'And when the switch opens again' },
      { example: 'switching off the same circuit', text: 'After a long time the switch opens. Take this moment as the new $t=0$. Find $i_L$ and $v_A$.', steps: [
        ['The coil keeps its 3 A.', r`i_L(0^+) = 3\ \text{A}`],
        ['$R_1$ now leads nowhere. The current returns to the coil through $R_2$, **upwards**.', r`v_A(0^+) = -3\times12 = -36\ \text{V}`, 'R2 R 0,0 0,4 12 flip\nR3 R 0,0 5,0 4 i="i_L" flip\nLs I 5,0 5,4 3 name=""\nW 0,4 5,4\nN 0,0 A t', 'At zero plus after opening: the coil acts as a 3 ampere source and drives its current through 12 ohm and 4 ohm'],
        ['The coil now sees $R_3$ and $R_2$ in series.', r`\tau = \frac{80}{4+12} = 5\ \text{ms}`],
        ['No source is left, so both end at zero.', r`i_L = 3\,e^{-t/5\,\text{ms}}\ \text{A},\qquad v_A = -36\,e^{-t/5\,\text{ms}}\ \text{V}`],
      ] },
      { trap: r`The time constant for switching on (10 ms) and off (5 ms) are different here. Look back from the coil **again** after every switch event.` },
      { ask: { q: 'A 60 mH coil is connected to a node. From this node, 6 Ω leads to a 12 V source, and 3 Ω leads to ground. What is τ?', ans: 30, unit: 'ms', why: 'Source off: 6 Ω and 3 Ω in parallel give 2 Ω. 60 mH / 2 Ω = 30 ms.' } },
    ] },
    { title: 'RL and RC side by side', body: [
      'You have now met both storage elements. Lay the results next to each other. Each line on the left turns into the line on the right if you swap certain words. This is called **duality**.',
      { table: [['', 'Capacitor', 'Inductor'], ['Law', r`$i = C\,\frac{dv}{dt}$`, r`$v = L\,\frac{di}{dt}$`], ['Energy', r`$\frac12Cv^2$`, r`$\frac12Li^2$`], ['Cannot jump', 'voltage', 'current'], ['Can jump', 'current', 'voltage'], ['At $0^+$, draw a', 'voltage source $v_C(0^-)$', 'current source $i_L(0^-)$'], ['At $0^+$ if empty', 'short circuit', 'open circuit'], ['DC steady state', 'open circuit', 'short circuit'], ['Series', 'reciprocals add', '$L_1+L_2$'], ['Parallel', '$C_1+C_2$', 'reciprocals add'], [r`Time constant`, r`$R_{th}C$`, r`$L/R_{th} = G_{th}L$`], ['Final value', '$V_{th}$', '$I_N$'], ['Kept in storage by', 'opening the circuit', 'shorting the coil']] },
      r`Here $G = 1/R$ is the conductance. In the dual world it plays the part of $R$. That is why $R$ appears once above and once below the line.`,
      { h: 'The swap list' },
      { eq: r`v\Leftrightarrow i,\qquad C\Leftrightarrow L,\qquad R\Leftrightarrow G,\qquad \text{series}\Leftrightarrow\text{parallel}` },
      { fig: 'V1 V 0,0 0,4 V_{th} flip name=""\nR1 R 0,0 7,0 R name="" v="v_R"\nC1 C 7,0 7,4 C name="" v="v_C"\nW 0,4 7,4', alt: 'Voltage source, resistor R and capacitor C in series', cap: 'Voltage source, R and C in series.' },
      { fig: 'I1 I 0,4 0,0 I_N flip name=""\nW 0,0 9,0\nR2 R 4.5,0 4.5,4 G name="" i="i_R"\nL1 L 9,0 9,4 L name="" i="i_L"\nW 0,4 9,4', alt: 'Current source, conductance G and inductor L in parallel', cap: 'Its dual: current source, G and L in parallel.' },
      { derive: [
        [r`V_{th} = v_R+v_C \qquad\Leftrightarrow\;\; I_N = i_R+i_L`, 'KVL in the loop of the first circuit, KCL at the top node of the second.'],
        [r`v_R = R\,C\,\frac{dv_C}{dt} \qquad\Leftrightarrow\;\; i_R = G\,L\,\frac{di_L}{dt}`, 'Ohm’s law with the element law put in. In the second circuit $R$ and $L$ share the voltage $v = L\\frac{di_L}{dt}$, and $i_R = Gv$.'],
        [r`RC\,\frac{dv_C}{dt}+v_C = V_{th} \qquad\Leftrightarrow\;\; GL\,\frac{di_L}{dt}+i_L = I_N`, 'The same equation with other letters. So the same solution.'],
      ], title: 'Why it works' },
      r`Use duality to check yourself. You know that shorting a charged capacitor gives a huge current. The dual sentence: opening a circuit with a current-carrying coil gives a huge voltage. You know that two capacitors joined by a resistor can keep trapped charge. The dual: two coils in parallel can keep a trapped circulating current.`,
      { trap: r`Duality swaps series and parallel as well. The dual of “C in series with R on a voltage source” is “L in parallel with R on a current source”, not “L in series with R”.` },
      { ask: { q: 'A capacitor discharges into a resistor that is then doubled. The discharge takes twice as long. What happens to a coil current when the resistor in its loop is doubled?', options: ['It dies twice as slowly', 'It dies twice as fast', 'The time stays the same'], answer: 1, why: r`$\tau = L/R$. A larger resistor means a larger opposing voltage, so the current falls faster.`, wrong: ['That is the RC case. Here $R$ is below the line.', '', r`$\tau = L/R$ does depend on $R$.`] } },
      r`What if a circuit has a coil **and** a capacitor? Then energy can swing between them, and one exponential is no longer enough. That is [session 3](#/lesson/t3). First, [session 2](#/lesson/t2) takes the first-order circuits further: controlled sources, pulses, and sequences of switches.`,
    ] },
  ],
  recall: [
    ['Law of the inductor', r`$v = L\,\frac{di}{dt}$, with the current arrow entering at the + mark.`],
    ['What does Faraday’s law say?', r`A changing flux makes a voltage: $v = \frac{d\Phi}{dt}$ per turn. A steady flux makes none.`],
    ['One henry in other units', '1 H = 1 V·s/A. One volt when the current changes by one ampere per second.'],
    ['How do you get the current of a coil from its voltage?', r`$i(t) = i(0)+\frac1L\times$ area under $v$.`],
    ['Energy stored in a coil', r`$\tfrac12Li^2$. It depends only on the present current.`],
    ['Inductors in series and in parallel', 'Like resistors: series adds, parallel adds the reciprocals.'],
    ['A coil in DC steady state', 'A short circuit: 0 V, any current.'],
    ['Why can the current in a coil not jump?', r`A jump would need an infinite voltage ($v = L\,\Delta i/\Delta t$) or infinite power, because $\frac12Li^2$ would change in no time.`],
    ['What replaces a coil at $0^+$?', r`A current source of value $i_L(0^-)$. If it was empty: an open circuit.`],
    ['A coil with current $I_0$ is switched off into a resistor $R_p$. Voltage at $0^+$?', r`$I_0R_p$, with the sign opposite to the voltage before. The source voltage does not matter.`],
    ['What does a freewheeling diode do?', 'It gives the coil current a path after the switch opens, at 0 V. The switch then sees only the source voltage.'],
    ['Time constant of an RL circuit', r`$\tau = L/R_{th}$, with the resistance seen by the coil, sources off.`],
    ['Does a larger resistance make an RL transient faster or slower?', 'Faster. More resistance means more opposing voltage.'],
    ['Final coil current with DC sources', r`The short-circuit current $I_N = V_{th}/R_{th}$ of the network around it.`],
    ['The dual of “a capacitor voltage cannot jump”', 'An inductor current cannot jump.'],
  ],
  formulas: [
    ['Inductor law', r`v = L\,\frac{di}{dt}`, 'Passive sign convention.'],
    ['Current from voltage', r`i(t) = i(0)+\frac1L\int_0^t v\,dt`, 'The integral is the area under v.'],
    ['Stored energy', r`w = \tfrac12L\,i^2`, 'At any moment.'],
    ['Series', r`L = L_1+L_2+\dots`, 'No magnetic coupling between the coils.'],
    ['Parallel', r`\frac1L = \frac1{L_1}+\frac1{L_2}+\dots`, 'No magnetic coupling.'],
    ['Current split', r`i_1 = i\,\frac{L_2}{L_1+L_2}`, 'Two parallel coils that both started at zero.'],
    ['Continuity', r`i_L(0^+) = i_L(0^-)`, 'Whenever all voltages are finite.'],
    ['Time constant', r`\tau = \frac{L}{R_{th}}`, 'R seen by the coil, independent sources off.'],
    ['Decay', r`i = I_0\,e^{-Rt/L}`, 'No source after switching.'],
    ['Driven', r`i_L = I_N+[i_L(0)-I_N]\,e^{-t/\tau}`, 'DC sources, one coil.'],
    ['Voltage at switch-off', r`|v| = I_0\,R_p`, 'R_p is the path left for the coil current.'],
    ['Heat after switch-off', r`w_R = \tfrac12L\,I_0^2`, 'Shared by series resistors in the ratio of R.'],
  ],
  problems: [
    { level: 1, title: 'Reading a current graph', text: 'The graph shows the current through a 20 mH coil. The voltage $v$ has its + mark where the current enters.',
      plot: { x: [0, 14], y: [-2, 4], xl: 't (ms)', yl: 'i (A)', alt: 'Current rises from 0 to 3 amps in 6 milliseconds, stays at 3 amps until 10 milliseconds, then falls to minus 1 amp at 12 milliseconds and stays there', series: [{ pts: [[0, 0], [6, 3], [10, 3], [12, -1], [14, -1]] }], marks: [{ x: 6, y: 3, label: '(6 ms, 3 A)', side: 't' }, { x: 12, y: -1, label: '(12 ms, −1 A)', side: 'b' }] },
      ask: [{ q: 'What is $v$ at $t = 3$ ms?', ans: 10, unit: 'V' }, { q: 'What is $v$ at $t = 11$ ms?', ans: -40, unit: 'V' }, { q: 'How much energy is stored at $t = 8$ ms?', ans: 90, unit: 'mJ' }],
      hints: ['On a straight piece, voltage = $L$ × rise ÷ time.', 'mH × A ÷ ms = V.'],
      steps: [['From 0 to 6 ms the current rises by 3 A.', r`v = 20\ \text{mH}\times\frac{3\ \text{A}}{6\ \text{ms}} = 10\ \text{V}`], ['From 10 to 12 ms it goes from 3 A to −1 A. That is a change of −4 A.', r`v = 20\times\frac{-4}{2} = -40\ \text{V}`], ['At 8 ms the current is flat, so the voltage is zero. The energy is not.', r`w = \tfrac12\times20\ \text{mH}\times3^2 = 90\ \text{mJ}`]],
      check_note: 'Areas: +10 V for 6 ms is 60 mV·s, and −40 V for 2 ms is −80 mV·s. Together −20 mV·s. Divided by 20 mH this is −1 A, the final current.',
      check: ({ sim }) => { const f = t => t < 0 ? 0 : t < 6e-3 ? 500 * t : t < 10e-3 ? 3 : t < 12e-3 ? 3 - 2000 * (t - 10e-3) : -1; const s = sim('I1 I 0,4 0,0 1\nW 0,0 4,0\nL1 L 4,0 4,4 20m\nW 0,4 4,4\nGND 0,4\nN 0,0 A', { I1: { val: f } }).tran({ T: 14e-3, n: 7000, events: [6e-3, 10e-3, 12e-3] }); return [s.vAt(3e-3, 'A'), s.vAt(11e-3, 'A'), .01 * s.iAt(8e-3, 'L1') ** 2 * 1e3]; } },
    { level: 1, title: 'After a long time', text: 'The circuit has been connected for a long time.',
      fig: 'V1 V 0,0 0,4 24 flip name=""\nR1 R 0,0 4,0 4\nL1 L 4,0 8,0 30m i="i_L" flip\nR2 R 8,0 8,4 8\nR3 R 8,0 12,0 5\nC1 C 12,0 12,4 100u v="v_C\u00a0"\nW 0,4 12,4\nGND 0,4', alt: '24 volt source, 4 ohm, 30 millihenry coil, then 8 ohm to ground and a branch with 5 ohm and 100 microfarad to ground',
      ask: [{ q: 'What is the coil current $i_L$?', ans: 2, unit: 'A' }, { q: 'What is $v_C$?', ans: 16, unit: 'V' }, { q: 'How much energy is stored in the coil and the capacitor together?', ans: 72.8, unit: 'mJ' }],
      hints: ['Coil: wire. Capacitor: gap.', 'Which resistor carries no current?'],
      steps: [['Draw the coil as a wire and the capacitor as a gap. The 5 Ω resistor leads to the gap and carries nothing.', r`i_L = \frac{24}{4+8} = 2\ \text{A}`, 'V1 V 0,0 0,4 24 flip name=""\nR1 R 0,0 4,0 4\nW 4,0 8,0\nR2 R 8,0 8,4 8 i="i_L"\nR3 R 8,0 12,0 5\nCo OPEN 12,0 12,4 v="v_C"\nW 0,4 12,4', 'Steady-state circuit with a wire for the coil and a gap for the capacitor'], ['The capacitor has the voltage of the 8 Ω resistor.', r`v_C = 2\times8 = 16\ \text{V}`], ['Energies.', r`w_L = \tfrac12\times30\times2^2 = 60\ \text{mJ},\qquad w_C = \tfrac12\times0.1\times16^2 = 12.8\ \text{mJ}`], ['Together:', r`60+12.8 = 72.8\ \text{mJ}`]],
      check: ({ sim }) => { const d = sim().dc(), i = d.i('L1'), v = d.vd('C1'); return [i, v, (.015 * i * i + 5e-5 * v * v) * 1e3]; } },
    { level: 1, title: 'One decay', text: 'A 0.3 H coil carries 2 A when it is connected across a 60 Ω resistor at $t=0$. No source is left in the circuit.',
      fig: 'L1 L 0,0 0,4 300m flip ic=-2\nW 0,0 5,0\nR1 R 5,0 5,4 60 i="i"\nW 0,4 5,4', alt: '300 millihenry coil and 60 ohm resistor in one loop, with current i down through the resistor',
      ask: [{ q: 'What is the time constant?', ans: 5, unit: 'ms' }, { q: 'What is the voltage across the resistor at the first instant?', ans: 120, unit: 'V' }, { q: 'What is $i$ at $t = 10$ ms?', ans: 0.2707, unit: 'A' }, { q: 'When is half of the energy gone?', ans: 1.733, unit: 'ms' }],
      hints: ['The current cannot jump, so it is still 2 A at $0^+$.', 'Half of the energy is not half of the current. Energy goes with $i^2$.'],
      steps: [['Time constant.', r`\tau = \frac{300\ \text{mH}}{60\ \Omega} = 5\ \text{ms}`], ['At the first instant the current is still 2 A.', r`v = 2\times60 = 120\ \text{V}`], ['10 ms is two time constants.', r`i = 2\,e^{-2} = 0.271\ \text{A}`], ['The energy falls as the square of the current.', r`\frac{w}{w_0} = e^{-2t/\tau} = \tfrac12`], ['Take the logarithm.', r`t = \frac{\tau\ln2}{2} = \frac{5\times0.693}{2} = 1.73\ \text{ms}`]],
      check: ({ sim }) => { const s = sim(null || 'L1 L 0,0 0,4 300m ic=-2\nW 0,0 5,0\nR1 R 5,0 5,4 60\nW 0,4 5,4\nGND 0,4').tran({ T: 40e-3, n: 16000, ic: true }), i = s.i('R1'); return [cross(s.t, i, 2 / Math.E) * 1e3, i[0] * 60, i[4000], cross(s.t, i.map(x => x * x), 2) * 1e3]; } },
    { level: 2, title: 'A relay that must let go', text: 'A relay is a switch moved by a magnet coil. This coil has 90 mH and 30 Ω. It has been on for a long time. At $t=0$ the switch S opens. The diode is ideal. The relay lets go when the coil current has fallen to 0.1 A.',
      fig: 'V1 V 0,0 0,6 12 flip name=""\nS1 SW 0,0 4,0 state=closed at=0 name="S" show="t = 0"\nW 4,0 9,0\nR1 R 5,0 5,3 30 i="i_L"\nL1 L 5,3 5,6 90m\nR2 R 9,0 9,3 60\nD1 D 9,6 9,3 name="D"\nW 0,6 9,6\nGND 0,6\nN 5,0 A', alt: '12 volt source and switch to node A. From A a coil with 30 ohm and 90 millihenry to ground. Also from A a 60 ohm resistor in series with a diode whose anode is at ground.',
      ask: [{ q: 'What is the coil current before the opening?', ans: 0.4, unit: 'A' }, { q: 'What voltage does the open switch have to withstand at $t=0^+$?', ans: 36, unit: 'V' }, { q: 'How long after opening does the relay let go?', ans: 1.386, unit: 'ms' }, { q: 'How long would it take if the 60 Ω resistor were replaced by a wire?', ans: 4.159, unit: 'ms' }, { q: 'How much heat does the 60 Ω resistor receive after the opening?', ans: 4.8, unit: 'mJ' }],
      hints: ['Before opening, the diode is off. Which voltage does it have across it?', 'After opening, the 0.4 A flow up through the diode and the 60 Ω resistor. What is then the potential of A?', 'Both resistors carry the same current, so they share the heat in the ratio 30 : 60.'],
      steps: [
        ['**Before.** A is at +12 V, so the diode blocks. The coil is a wire.', r`i_L = \frac{12}{30} = 0.4\ \text{A}`],
        ['**At $0^+$.** The coil still carries 0.4 A. It returns up through the diode (0 V) and the 60 Ω resistor. The upper end of that resistor is the negative one.', r`v_A = -0.4\times60 = -24\ \text{V}`, 'W 0,0 9,0\nR1 R 0,0 0,3 30 flip\nL1 L 0,3 0,6 90m flip\nR2 R 9,0 9,3 60\nD1 D 9,6 9,3 name="D"\nW 0,6 9,6\nN 0,0 A t\nT 4.5,3 "0.4 A in this loop"', 'Loop after opening: coil, diode and 60 ohm'],
        ['The left contact is at 12 V, the right one at −24 V.', r`v_S = 12-(-24) = 36\ \text{V}`],
        ['**Decay.** One loop with 90 Ω in total.', r`\tau = \frac{90}{30+60} = 1\ \text{ms}`],
        ['From 0.4 A to 0.1 A.', r`t = 1\times\ln\frac{0.4}{0.1} = 1.386\ \text{ms}`],
        ['With the diode alone only the 30 Ω of the coil are left.', r`\tau = \frac{90}{30} = 3\ \text{ms},\qquad t = 3\,\ln4 = 4.159\ \text{ms}`],
        ['**Heat.** The coil starts with', r`w = \tfrac12\times90\times0.4^2 = 7.2\ \text{mJ}`],
        ['The 60 Ω resistor gets its share.', r`7.2\times\frac{60}{90} = 4.8\ \text{mJ}`],
      ],
      check_note: 'The resistor makes the relay three times as fast, because the loop has three times the resistance. The switch pays for it with 36 V instead of 12 V.',
      check: ({ sim }) => { const s = sim().tran({ T: 12e-3, n: 24000 }), i = s.i('L1'), f = s.frames[0], q = sim({ R2: 1e-3 }).tran({ T: 12e-3, n: 6000 }); let w = 0; const g = s.i('R2'); for (let k = 1; k < g.length; k++) w += 30 * (g[k] ** 2 + g[k - 1] ** 2) * (s.t[k] - s.t[k - 1]); return [sim().dc().i('L1'), f.vd('S1'), cross(s.t, i, .1) * 1e3, cross(q.t, q.i('L1'), .1) * 1e3, w * 1e3]; } },
    { level: 2, title: 'Loading a node that feeds a coil', text: 'The switch has been open for a long time. At $t=0$ it closes and connects $R_2$.',
      fig: 'V1 V 0,0 0,6 30 flip name=""\nR1 R 0,0 5,0 10\nR2 R 5,0 5,3 10 i="i_2"\nS1 SW 5,3 5,6 state=open at=0 name="S" show="t = 0"\nR3 R 5,0 10,0 5\nL1 L 10,0 10,6 50m i="i_L"\nW 0,6 10,6\nGND 0,6\nN 5,0 A', alt: '30 volts, 10 ohm to node A. From A a 10 ohm resistor in series with a switch to ground. Also from A 5 ohm in series with a 50 millihenry coil to ground.',
      ask: [{ q: 'What is $i_L$ just before the switch closes?', ans: 2, unit: 'A' }, { q: 'What is the voltage of node A just after it closes?', ans: 5, unit: 'V' }, { q: 'What is the time constant after closing?', ans: 5, unit: 'ms' }, { q: 'What is $i_2$ at $t = 5$ ms?', ans: 0.658, unit: 'A' }, { q: 'How much energy does the coil give up in the end?', ans: 43.75, unit: 'mJ' }],
      hints: ['At $0^+$ draw the coil as a 2 A current source and write KCL at A.', 'For the end, draw the coil as a wire: 5 Ω and 10 Ω are then in parallel.'],
      steps: [
        ['**Before.** One loop, coil = wire.', r`i_L = \frac{30}{10+5} = 2\ \text{A}`],
        ['**Start.** The coil is a 2 A source. KCL at A: current in through $R_1$ equals current out.', r`\frac{30-v_A}{10} = \frac{v_A}{10}+2`, 'V1 V 0,0 0,4 30 flip name=""\nR1 R 0,0 5,0 10\nR2 R 5,0 5,4 10 i="i_2"\nR3 R 5,0 10,0 5\nLs I 10,0 10,4 2 name=""\nW 0,4 10,4\nN 5,0 A t', 'At zero plus: the coil drawn as a 2 ampere source'],
        ['Multiply by 10 and solve.', r`30-v_A = v_A+20 \qquad\Rightarrow\; v_A = 5\ \text{V},\qquad i_2(0^+) = 0.5\ \text{A}`],
        ['**τ.** Source off. From the coil: 5 Ω, then two 10 Ω resistors in parallel.', r`R_{th} = 5+5 = 10\ \Omega,\qquad \tau = \frac{50}{10} = 5\ \text{ms}`],
        ['**End.** Coil = wire. Thévenin at A: 15 V behind 5 Ω, into 5 Ω.', r`i_L(\infty) = \frac{15}{5+5} = 1.5\ \text{A},\qquad v_A = 1.5\times5 = 7.5\ \text{V}`],
        ['So $i_2$ goes from 0.5 A to 0.75 A.', r`i_2(5\,\text{ms}) = 0.75-0.25\,e^{-1} = 0.658\ \text{A}`],
        ['**Energy** before and after.', r`\tfrac12\times50\times(2^2-1.5^2) = 43.75\ \text{mJ}`],
      ],
      check_note: r`Coil voltage at $0^+$: $v_A-5\times2 = -5$ V, so the current falls at $5/0.05 = 100$ A/s. The formula gives the same: gap 0.5 A over 5 ms.`,
      check: ({ sim }) => { const s = sim().tran({ T: .08, n: 32000 }), i = s.i('L1'), a = i[0], b = i[i.length - 1]; return [sim().dc().i('L1'), s.frames[0].v('A'), tauOf(s.t, i) * 1e3, s.iAt(5e-3, 'R2'), 25 * (a * a - b * b)]; } },
    { level: 2, title: 'Three coils and a square pulse', text: 'All coils start without current. The source gives +12 V from $t=0$ to 5 ms. Then it switches to −8 V and stays there.',
      fig: 'V1 V 0,0 0,4 v_s flip name=""\nL1 L 0,0 5,0 10m i="i"\nL2 L 5,0 5,4 30m i="i_2"\nW 5,0 10,0\nL3 L 10,0 10,4 60m i="i_3"\nW 0,4 10,4\nGND 0,4\nN 5,0 A', alt: 'Voltage source v_s feeding a 10 millihenry coil in series with 30 and 60 millihenry coils in parallel',
      ask: [{ q: 'What single inductance does the source see?', ans: 30, unit: 'mH' }, { q: 'What is the highest value of $i$?', ans: 2, unit: 'A' }, { q: 'What is $i_2$ at that moment?', ans: 1.333, unit: 'A' }, { q: 'What is the voltage of node A during the first 5 ms?', ans: 8, unit: 'V' }, { q: 'At what time $t$ is $i$ back at zero?', ans: 12.5, unit: 'ms' }],
      hints: ['Reduce the coils like resistors.', 'Constant voltage on a coil gives a current that is a straight line.', 'For the way back, the negative area must equal the positive one.'],
      steps: [
        ['Parallel pair, then series.', r`\frac{30\times60}{90} = 20\ \text{mH},\qquad L = 10+20 = 30\ \text{mH}`, 'V1 V 0,0 0,4 v_s flip name=""\nL1 L 0,0 5,0 10m\nL2 L 5,0 5,4 20m name=""\nW 0,4 5,4\nN 5,0 A t', 'Reduced circuit: 10 millihenry in series with 20 millihenry'],
        ['The current rises in a straight line for 5 ms.', r`i(5\,\text{ms}) = \frac{12\times5}{30} = 2\ \text{A}`],
        ['After that the voltage is negative, so the current falls. The peak is 2 A. It splits between the two coils, the smaller one taking more.', r`i_2 = 2\times\frac{60}{30+60} = 1.333\ \text{A}`],
        ['The voltage divides like the inductances.', r`v_A = 12\times\frac{20}{30} = 8\ \text{V}`],
        ['The way back to zero needs −60 V·ms, at −8 V.', r`\frac{60}{8} = 7.5\ \text{ms} \qquad\Rightarrow\; t = 5+7.5 = 12.5\ \text{ms}`],
      ],
      check_note: r`$i_2$ on its own: 8 V on 30 mH for 5 ms gives $\frac{8\times5}{30} = 1.333$ A. The other coil gets $\frac{8\times5}{60} = 0.667$ A, and together they carry 2 A.`,
      check: ({ sim }) => { const s = sim('V1 V 0,0 0,4 1\nL1 L 0,0 5,0 10m\nL2 L 5,0 5,4 30m\nW 5,0 10,0\nL3 L 10,0 10,4 60m\nW 0,4 10,4\nGND 0,4\nN 5,0 A', { V1: { val: t => t < 0 ? 0 : t < 5e-3 ? 12 : -8 } }).tran({ T: 14e-3, n: 14000, events: [5e-3], ic: true }), i = s.i('L1'), m = Math.max(...i), k = i.indexOf(m); return [12 / ((i[2000] - i[1000]) / 1e-3) * 1e3, m, s.i('L2')[k], s.vAt(2e-3, 'A'), cross(s.t.slice(k), i.slice(k), 0) * 1e3]; } },
    { level: 3, title: 'One switch, two storage elements', text: 'The switch has been open for a long time. At $t=0$ it closes and connects node A directly to ground. The current $i_S$ is counted downwards through the switch.',
      fig: 'V1 V 0,0 0,6 24 flip name=""\nR1 R 0,0 4,0 4\nW 4,0 12,0\nR2 R 4,0 4,3 20\nC1 C 4,3 4,6 500u v="v_C\u00a0"\nS1 SW 8,0 8,6 state=open at=0 name="S" show="t = 0"\nR3 R 12,0 12,3 8\nL1 L 12,3 12,6 400m i="i_L"\nW 0,6 12,6\nGND 0,6\nN 4,0 A', alt: '24 volt source and 4 ohm to node A. Three branches from A to ground: 20 ohm with 500 microfarad, a switch, and 8 ohm with 400 millihenry.',
      ask: [{ q: 'What is $i_L$ just before closing?', ans: 2, unit: 'A' }, { q: 'What is $v_C$ just before closing?', ans: 16, unit: 'V' }, { q: 'What is $i_S$ just after closing?', ans: 4.8, unit: 'A' }, { q: 'What is $i_S$ at $t = 20$ ms?', ans: 4.768, unit: 'A' }, { q: '$i_S$ first falls a little and then rises. At what time is it smallest?', ans: 8.664, unit: 'ms' }],
      hints: ['The closed switch holds A at 0 V. So the three branches no longer influence each other.', 'The coil current comes back to A **up** through the switch. The capacitor current goes **down** through it.', 'At the smallest value, the slope is zero. The two exponentials have slopes that must cancel.'],
      steps: [
        ['**Before.** Coil = wire, capacitor = gap.', r`i_L = \frac{24}{4+8} = 2\ \text{A},\qquad v_C = v_A = 2\times8 = 16\ \text{V}`],
        ['**After.** A is held at 0 V. The circuit falls apart into three independent loops, and each uses the switch.', r`i_1 = \frac{24-0}{4} = 6\ \text{A}\ \text{(constant)}`, 'V1 V 0,0 0,6 24 flip name=""\nR1 R 0,0 4,0 4 i="i_1" flip\nW 4,0 12,0\nR2 R 4,0 4,3 20\nC1 C 4,3 4,6 500u\nW 8,0 8,6\nR3 R 12,0 12,3 8\nL1 L 12,3 12,6 400m i="i_L"\nW 0,6 12,6\nN 4,0 A t\nT 9.2,3 "i_S ↓"', 'After closing, the switch is a wire from A to ground'],
        ['The capacitor discharges through 20 Ω. This current leaves its + plate, runs to A and down through the switch.', r`\tau_C = 20\times0.5 = 10\ \text{ms},\qquad i_C = \frac{16}{20}\,e^{-t/10} = 0.8\,e^{-t/10}`],
        ['The coil current runs down its branch and returns **up** through the switch.', r`\tau_L = \frac{400}{8} = 50\ \text{ms},\qquad i_L = 2\,e^{-t/50}`],
        ['KCL at A, with $t$ in ms.', r`i_S = 6+0.8\,e^{-t/10}-2\,e^{-t/50}`],
        ['At the start:', r`i_S(0^+) = 6+0.8-2 = 4.8\ \text{A}`],
        ['At 20 ms:', r`i_S = 6+0.8\,e^{-2}-2\,e^{-0.4},\qquad i_S = 6+0.108-1.341 = 4.768\ \text{A}`],
        ['**Smallest value.** The slope of each term is its value divided by its $\\tau$, with the sign turned.', r`-0.08\,e^{-t/10}+0.04\,e^{-t/50} = 0`],
        ['Divide by $0.08\\,e^{-t/50}$.', r`e^{-t/10+t/50} = \tfrac12 \qquad\Rightarrow\; e^{-0.08\,t} = \tfrac12`],
        ['Logarithm.', r`t = \frac{0.693}{0.08} = 8.66\ \text{ms}`],
      ],
      check_note: 'At that moment $i_S = 6+0.336-1.682 = 4.65$ A, below both 4.8 A and 4.77 A. In the end all stored energy is gone and $i_S = 6$ A.',
      check: ({ sim }) => { const d = sim().dc(), s = sim().tran({ T: .04, n: 40000 }), i = s.i('S1'); let k = 0; i.forEach((x, j) => { if (x < i[k]) k = j; }); return [d.i('L1'), d.vd('C1'), i[0], i[20000], s.t[k] * 1e3]; } },
    { level: 3, title: 'Designing a discharge path', text: r`A lifting magnet has 5 H and 20 Ω and runs on 100 V. A discharge resistor $R_d$ is connected across it all the time. The switch S opens after a long time. Two rules must be kept. The voltage across the magnet must never exceed 400 V in size. And 0.2 s after the opening the current must be at most 5 % of its first value.`,
      fig: 'V1 V 0,0 0,6 100 flip name=""\nS1 SW 0,0 4,0 state=closed at=0 name="S" show="t = 0"\nW 4,0 9,0\nR1 R 5,0 5,3 20 i="i_L"\nL1 L 5,3 5,6 5\nRd R 9,0 9,6 R_d name=""\nW 0,6 9,6\nGND 0,6\nN 5,0 A', alt: '100 volt source and switch to node A, the magnet with 20 ohm and 5 henry from A to ground, and a discharge resistor R_d in parallel',
      ask: [{ q: 'What is the largest $R_d$ that keeps the first rule?', ans: 80, unit: 'Ω' }, { q: 'What is the smallest $R_d$ that keeps the second rule?', ans: 54.89, unit: 'Ω' }, { q: '$R_d = 80$ Ω is chosen. How much heat does it receive after the opening?', ans: 50, unit: 'J' }, { q: 'How much power does this $R_d$ waste while the magnet is on?', ans: 125, unit: 'W' }, { q: 'An ideal diode in series with $R_d$ removes that waste. With $R_d = 80$ Ω and this diode, what voltage appears across the open switch at $0^+$?', ans: 500, unit: 'V' }],
      hints: ['The voltage right after opening is (current) × $R_d$.', 'The time constant is $5/(20+R_d)$. Write the second rule as a condition on $\\tau$.', 'The diode conducts after the opening, so it does not change $v_A$.'],
      steps: [
        ['Current before the opening.', r`I_0 = \frac{100}{20} = 5\ \text{A}`],
        ['**First rule.** At $0^+$ all of it flows through $R_d$. This is the largest value of the whole decay.', r`5\,R_d\le400 \qquad\Rightarrow\; R_d\le80\ \Omega`],
        ['**Second rule.** Decay with the loop resistance $20+R_d$.', r`e^{-0.2/\tau}\le0.05 \qquad\Rightarrow\; \tau\le\frac{0.2}{\ln20} = 0.06676\ \text{s}`],
        ['Insert $\\tau = 5/(20+R_d)$.', r`20+R_d\ge\frac{5}{0.06676} = 74.89 \qquad\Rightarrow\; R_d\ge54.9\ \Omega`],
        ['So any value between 54.9 Ω and 80 Ω will do.'],
        ['**Heat** for 80 Ω. Stored energy, then the share of $R_d$ in the loop of 100 Ω.', r`w = \tfrac12\times5\times5^2 = 62.5\ \text{J},\qquad 62.5\times\frac{80}{100} = 50\ \text{J}`],
        ['**Waste.** With the switch closed, $R_d$ sits across 100 V.', r`p = \frac{100^2}{80} = 125\ \text{W}`],
        ['**With the diode** (anode at ground side) no current flows in $R_d$ while the magnet is on. After the opening it conducts, and A goes to −400 V.', r`v_S = 100-(-400) = 500\ \text{V}`, 'V1 V 0,0 0,6 100 flip name=""\nS1 SW 0,0 4,0 state=open name="S"\nW 4,0 9,0\nR1 R 5,0 5,3 20 i="i_L"\nL1 L 5,3 5,6 5\nRd R 9,0 9,3 80 name="R_d"\nD1 D 9,6 9,3 name="D"\nW 0,6 9,6\nN 5,0 A t', 'Discharge resistor in series with a diode'],
      ],
      check_note: 'The two rules pull in opposite directions: fast means high voltage. The area under the magnet’s inductor voltage is always $L I_0 = 25$ V·s.',
      check: ({ sim }) => { const run = R => sim({ Rd: R }).tran({ T: .2, n: 2000 }); const bis = (f, a, b) => { for (let k = 0; k < 30; k++) { const m = (a + b) / 2; f(m) ? a = m : b = m; } return a; }; const a = bis(R => -run(R).frames[0].v('A') <= 400, 10, 300), b = bis(R => run(R).end.i('L1') > .25, 1, 300); const s = sim({ Rd: 80 }).tran({ T: .6, n: 12000 }), g = s.i('Rd'); let w = 0; for (let k = 1; k < g.length; k++) w += 40 * (g[k] ** 2 + g[k - 1] ** 2) * (s.t[k] - s.t[k - 1]); const q = sim('V1 V 0,0 0,6 100\nS1 SW 0,0 4,0 state=closed at=0\nW 4,0 9,0\nR1 R 5,0 5,3 20\nL1 L 5,3 5,6 5\nRd R 9,0 9,3 80\nD1 D 9,6 9,3\nW 0,6 9,6\nGND 0,6').tran({ T: .01, n: 100 }); return [a, b, w, sim({ Rd: 80 }).dc().p('Rd'), q.frames[0].vd('S1')]; } },
    { level: 4, title: 'The current that will not leave', text: r`Both coils are ideal and start without current. $S_1$ and $S_2$ are open.

**Step 1.** At $t=0$, $S_1$ closes. As soon as $i_1$ reaches 4 A, $S_1$ opens and $S_2$ closes at the same instant.

**Step 2.** The circuit is left alone for a long time.

**Step 3.** Then $S_1$ closes again, while $S_2$ stays closed.`,
      fig: 'V1 V 0,0 0,6 12 flip name=""\nR1 R 0,0 4,0 2\nS1 SW 4,0 7,0 state=open name="S_1"\nW 7,0 15,0\nR2 R 7,0 7,6 6\nL1 L 11,0 11,6 60m i="i_1"\nS2 SW 15,0 15,3 state=open name="S_2"\nL2 L 15,3 15,6 30m i="i_2"\nW 0,6 15,6\nGND 0,6\nN 7,0 A', alt: '12 volt source, 2 ohm and switch S1 to node A. From A to ground: 6 ohm, a 60 millihenry coil, and switch S2 in series with a 30 millihenry coil.',
      ask: [{ q: 'At what time does $i_1$ reach 4 A?', ans: 43.94, unit: 'ms' }, { q: 'What is $i_1$ at the end of step 2?', ans: 2.667, unit: 'A' }, { q: 'How much heat does the 6 Ω resistor receive in step 2?', ans: 0.16, unit: 'J' }, { q: 'What is $i_2$ a long time after step 3 began?', ans: 1.333, unit: 'A' }, { q: 'How long after the start of step 3 does $i_2$ pass through zero?', ans: 14.65, unit: 'ms' }],
      hints: ['Step 1 is an ordinary driven RL circuit. Find $I_N$ and $R_{th}$ seen by $L_1$.', 'In step 2 both coils have the same voltage at every moment. So $L_1\\,\\Delta i_1 = L_2\\,\\Delta i_2$. And at the end no current flows in the resistor.', 'The relation between $\\Delta i_1$ and $\\Delta i_2$ holds in step 3 as well. Together with the total current it fixes the split.', 'The sum $i_1+i_2$ sees one coil $L_1\\parallel L_2$. Its $\\tau$ is the $\\tau$ of everything.'],
      steps: [
        ['**Step 1.** Seen from $L_1$: a coil as a wire takes all of the source current. With the source off, 2 Ω and 6 Ω are in parallel.', r`I_N = \frac{12}{2} = 6\ \text{A},\qquad R_{th} = \frac{2\times6}{8} = 1.5\ \Omega,\qquad \tau = \frac{60}{1.5} = 40\ \text{ms}`],
        ['From 0 A towards 6 A. The gap shrinks from 6 A to 2 A.', r`t = 40\,\ln\frac{6}{6-4} = 40\,\ln3 = 43.94\ \text{ms}`],
        ['**Step 2.** $L_1$ starts with 4 A, $L_2$ with 0 A. Three elements share one voltage $v$.', '', 'R2 R 0,0 0,4 6 flip\nW 0,0 9,0\nL1 L 5,0 5,4 60m i="i_1"\nL2 L 9,0 9,4 30m i="i_2"\nW 0,4 9,4\nN 0,0 A t', 'Step 2: 6 ohm, 60 millihenry and 30 millihenry in parallel'],
        ['Same voltage, same area, so the changes are linked at every moment.', r`60\,(i_1-4) = 30\,(i_2-0) \qquad\Rightarrow\; i_2 = 2\,(i_1-4)`],
        ['At the end nothing changes, so $v=0$, and the 6 Ω resistor has no current. KCL at A leaves a current that only circles through the two coils.', r`i_1+i_2 = 0`],
        ['Combine.', r`i_1+2i_1-8 = 0 \qquad\Rightarrow\; i_1 = \tfrac83 = 2.667\ \text{A},\qquad i_2 = -2.667\ \text{A}`],
        ['**Heat** = energy before − energy after. The final state is not empty.', r`w_0 = \tfrac12\times0.06\times4^2 = 0.48\ \text{J}`],
        ['', r`w_1 = \tfrac12\times0.09\times2.667^2 = 0.32\ \text{J},\qquad w_R = 0.16\ \text{J}`],
        ['**Step 3.** The coils share the voltage again, so the same link still holds. At the end both are wires, and together they take the full 6 A.', r`i_1+i_2 = 6,\qquad i_2 = 2\,(i_1-4)`],
        ['Solve. The usual split rule (2 A and 4 A) does **not** hold, because the coils did not start at zero.', r`3i_1 = 14 \qquad\Rightarrow\; i_1 = 4.667\ \text{A},\qquad i_2 = 1.333\ \text{A}`],
        ['**Time constant.** The pair acts as one coil of $\\frac{60\\times30}{90} = 20$ mH, and it sees 1.5 Ω.', r`\tau = \frac{20}{1.5} = 13.33\ \text{ms}`],
        ['$i_2$ goes from −2.667 A to 1.333 A.', r`i_2 = 1.333-4\,e^{-t/13.33\,\text{ms}}`],
        ['Zero crossing.', r`t = 13.33\,\ln\frac{4}{1.333} = 14.65\ \text{ms}`],
      ],
      check_note: r`The heat in step 2 can also be found directly. The voltage decays from $-4\times6 = -24$ V with $\tau = 20/6 = 3.33$ ms. $\frac{24^2}{6}\times\frac{3.33\ \text{ms}}{2} = 0.16$ J. This circuit is the dual of [two capacitors joined by a resistor](#/lesson/s6/9): there charge is trapped, here current.`,
      check: ({ sim }) => { const base = 'V1 V 0,0 0,6 12\nR1 R 0,0 4,0 2\nS1 SW 4,0 7,0 state=open at=A1\nW 7,0 15,0\nR2 R 7,0 7,6 6\nL1 L 11,0 11,6 60m\nS2 SW 15,0 15,3 state=open at=A2\nL2 L 15,3 15,6 30m\nW 0,6 15,6\nGND 0,6'; const a = sim(base.replace('A1', '0').replace('A2', '9')).tran({ T: .06, n: 12000 }), t1 = cross(a.t, a.i('L1'), 4), t3 = .1; const s = sim(base.replace('A1', `0,${t1},${t3}`).replace('A2', `${t1}`)).tran({ T: .28, n: 56000 }), g = s.i('R2'), j = s.t.findIndex(t => t >= t3), k1 = s.t.findIndex(t => t > t1); let w = 0; const e = (x, y) => .03 * x * x + .015 * y * y; const i1 = s.i('L1'), i2 = s.i('L2'); w = .03 * 16 - e(i1[j - 1], i2[j - 1]); return [t1 * 1e3, i1[j - 1], w, i2[i2.length - 1], (cross(s.t.slice(j), i2.slice(j), 0) - t3) * 1e3]; } },
  ],
});
})();
