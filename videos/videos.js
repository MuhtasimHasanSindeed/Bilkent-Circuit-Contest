window.BCC=window.BCC||{};
BCC.videos={
"current": {
 "title": "Current is charge per second",
 "length": "42 s",
 "script": [
  "Charges, one coulomb each, drift to the right through a tube that stands for a wire. A dashed ring marks one cross-section, and we count what passes through it.",
  "Below the wire a graph of charge $q$ against time $t$ rises by one for every coulomb that crosses. After 4 seconds, 8 coulombs have passed.",
  "The motion pauses. The line rose 8 C over 4 s, so the current is $i = 8/4 = 2$ A.",
  "The charges then drift at half the speed. Three more coulombs pass in 3 seconds, the line is less steep, and the current is 1 A.",
  "The charges stop. The count stays at 11 C and the line goes flat, so the current is zero even though a lot of charge has passed.",
  "The lesson: current is the slope of the charge graph, $i = dq/dt$."
 ]
},
"kirchhoff": {
 "title": "Kirchhoff’s two laws",
 "length": "52 s",
 "script": [
  "Three wires meet at a node. Charges stream in from the left at 3 A.",
  "Of every three charges that arrive, one goes up (1 A) and two go right (2 A). None is lost and none piles up, so $3 = 1 + 2$. This is the current law: current in equals current out.",
  "The picture changes to a loop with a 12 V battery, a 2 Ω resistor and a 4 Ω resistor, carrying 2 A. Beside it is a graph where voltage is drawn as height.",
  "A marker walks once round the loop from corner a. The battery lifts it by 12 V.",
  "The 2 Ω resistor takes it down $2\\times 2 = 4$ V, and the 4 Ω resistor takes it down $2\\times 4 = 8$ V. The plain wire back to the start is level.",
  "The marker ends at the height where it began: $12 - 4 - 8 = 0$. This is the voltage law: the rises and drops round a loop add to zero."
 ]
},
"thevenin": {
 "title": "Any box of sources and resistors is one source and one resistor",
 "length": "52 s",
 "script": [
  "A box holds a 12 V source, a 3 Ω resistor and a 6 Ω resistor. Two terminals, a and b, stick out. The lid closes and we can only measure at the terminals.",
  "With nothing connected we read 8 V and no current. This is the open-circuit voltage $V_{oc}$, plotted as the first point on a graph of voltage against current.",
  "A 6 Ω load gives 1 A at 6 V. A 2 Ω load gives 2 A at 4 V. A plain wire gives 4 A at 0 V, the short-circuit current $I_{sc}$.",
  "All the points lie on one straight line, $v = 8 - 2i$.",
  "The size of its slope is a resistance: $R_{th} = V_{oc}/I_{sc} = 8/4 = 2$ Ω.",
  "An 8 V source in series with 2 Ω produces exactly the same line. It can replace the contents of the box, and nothing outside can tell the difference."
 ]
},
"rc-charging": {
 "title": "Charging a capacitor through a resistor",
 "length": "40 s",
 "script": [
  "A 10 V source, a resistor and an empty capacitor form a loop. A graph shows the capacitor voltage $v_C$ against time, measured in time constants $\\tau = RC$.",
  "At the start the whole 10 V is across the resistor. This gap between $v_C$ and the final value drives the current, so charge flows fast and the curve is steep.",
  "As the capacitor fills, the gap shrinks, the current shrinks with it and the curve flattens.",
  "After one time constant the capacitor has covered 63 % of the way, 6.32 V. After $5\\tau$ it is above 99 %.",
  "The tangent drawn at the start reaches the 10 V line exactly at $t = \\tau$.",
  "The tangent then slides along the curve. From every point it reaches the final value one time constant later. That is a quick way to read $\\tau$ from a graph."
 ]
},
"charge-sharing": {
 "title": "Sharing charge between two capacitors",
 "length": "43 s",
 "script": [
  "Two capacitors are drawn as tanks. The width of a tank is its capacitance, the height of the liquid is its voltage, and the area is its charge. One is 2 µF wide and filled to 12 V. The other is 1 µF wide and empty.",
  "The charge is $2\\times 12 = 24$ µC and the stored energy is 144 µJ.",
  "A valve between the tanks opens, which stands for joining the capacitors with a wire. Charge flows from the high level to the low level until both voltages are equal.",
  "The same 24 µC now covers a total width of 3 µF, so the common level is $24/3 = 8$ V. The tanks hold 16 µC and 8 µC.",
  "The energy bar has shrunk from 144 µJ to $\\tfrac12\\cdot 3\\cdot 8^2 = 96$ µJ. The missing 48 µJ became heat while the current flowed.",
  "The lesson: charge is conserved here and stored energy is not. Always start from the charge."
 ]
},
"load-line": {
 "title": "Finding the operating point with a load line",
 "length": "48 s",
 "script": [
  "A source $V_s$ with a 4 Ω resistor in series feeds a lamp. The lamp has a curved current against voltage graph, so Ohm’s law with one fixed resistance does not work for it.",
  "The source and resistor allow only points on a straight line, $i = (V_s - v)/4$. For $V_s = 8$ V it runs from 8 V on the voltage axis to 2 A on the current axis.",
  "Lamp and source share the same $v$ and the same $i$, so the circuit must sit where the two graphs cross. For 8 V this is 4 V and 1 A.",
  "Raising $V_s$ slides the line to the right without tilting it. At 15 V the crossing is at 9 V and 1.5 A, and the lamp is brighter.",
  "Lowering $V_s$ to 3 V moves the crossing to 1 V and 0.5 A, and the lamp is dim.",
  "The lesson: draw both graphs on the same axes and read off the crossing. It is called the operating point."
 ]
},
"cube": {
 "title": "Resistor cube, corner to opposite corner",
 "length": "48 s",
 "script": [
  "Twelve 1 Ω resistors form the edges of a cube. A current $I$ goes in at corner A and comes out at the opposite corner B.",
  "The three edges at A look exactly alike, so each carries $I/3$. They light up as thick lines.",
  "At each next corner the current meets two equal edges and halves. The six middle edges carry $I/6$ each and are drawn thinner.",
  "Near B the currents meet in pairs, $I/6 + I/6 = I/3$, on the last three edges.",
  "A marker walks one path of three edges from A to B. The voltage drops add up: $V_{AB} = \\tfrac{I}{3} + \\tfrac{I}{6} + \\tfrac{I}{3} = \\tfrac{5}{6}I$.",
  "Dividing by $I$ gives the resistance of the whole cube, $R = \\tfrac56$ Ω, about 0.83 Ω."
 ]
},
"ladder": {
 "title": "The endless ladder",
 "length": "49 s",
 "script": [
  "A ladder of equal resistors $R$ goes on for ever: one $R$ along the top, one $R$ down, then the same again. We want the resistance $x$ seen at its left end.",
  "The first section is taken away. What is left slides over and fits exactly on the original picture. It is the same endless ladder, so its resistance is also $x$.",
  "That lets us put the first section back and replace everything after it by one resistor $x$.",
  "Now the circuit is small: $R$ in series with ($R$ in parallel with $x$), so $x = R + \\dfrac{Rx}{R+x}$.",
  "Multiplying out gives $x^2 - Rx - R^2 = 0$.",
  "A resistance must be positive, so we keep one root: $x = R\\,\\dfrac{1+\\sqrt5}{2} \\approx 1.618\\,R$."
 ]
},
"power-sign": {
 "title": "Who absorbs, who delivers?",
 "length": "53 s",
 "script": [
  "A box has a + mark on top and a − mark below, with 5 V between them. A 2 A current arrow goes in at the +. Charge drops through 5 V inside, a green energy level in the box rises, and the box absorbs $p = +vi = +10$ W.",
  "In a second box the arrow comes out of the +. Charge is lifted through 5 V, the energy level falls, and the absorbed power is $p = -vi = -10$ W. This box delivers.",
  "Next comes a loop with a 12 V battery, a 3 Ω resistor and a 6 V battery, both with the + on top. The current is $(12-6)/3 = 2$ A, out of the + of the 12 V battery.",
  "The 12 V battery has current coming out of its +, so its absorbed power is $-24$ W. It delivers.",
  "The 6 V battery has current going into its +, so it absorbs $+12$ W. It is being charged. The resistor has 6 V across it and absorbs $+12$ W as heat.",
  "The absorbed powers of the whole circuit add to zero: $-24 + 12 + 12 = 0$. Use this to check your answers."
 ]
},
"superposition": {
 "title": "Superposition: one source at a time",
 "length": "43 s",
 "script": [
  "A 12 V source feeds a node through 4 Ω. A second 4 Ω resistor goes from the node to ground, and a 2 A source pushes current into the node. We want the node voltage $v$.",
  "First the current source is switched off. A source of zero amps is a gap. The two 4 Ω resistors divide the 12 V, and $v = 6$ V.",
  "Then the voltage source is switched off instead. A source of zero volts is a plain wire. The 2 A now sees 4 Ω in parallel with 4 Ω, which is 2 Ω, so $v = 2\\times 2 = 4$ V.",
  "A bar for each result is drawn, and the bars are stacked: $6 + 4 = 10$ V with both sources on.",
  "The node confirms it. From the left comes $(12-10)/4 = 0.5$ A, the source adds 2 A, and $10/4 = 2.5$ A flows down to ground."
 ]
},
"max-power": {
 "title": "Maximum power transfer",
 "length": "40 s",
 "script": [
  "A 12 V source with 3 Ω of internal resistance feeds a load $R_L$. A graph shows the load power $P$ against $R_L$.",
  "With a small load, such as 1 Ω, the current is large (3 A) but the load voltage is only 3 V. The power is 9 W.",
  "With a large load, such as 9 Ω, the voltage is 9 V but the current is only 1 A. The power is again 9 W.",
  "In between, the curve has a peak. It is at $R_L = R_{th} = 3$ Ω.",
  "There the current is 2 A and the load takes exactly half of the source voltage, 6 V, so $P = 12$ W.",
  "The lesson: a load gets the most power when it matches the source resistance, and $P_{max} = V_{th}^2/(4R_{th})$."
 ]
},
"capacitor": {
 "title": "A capacitor stores charge and energy",
 "length": "35 s",
 "script": [
  "Two metal plates face each other. Charge is moved from the bottom plate to the top one, leaving + on one side and − on the other.",
  "A graph shows voltage $v$ against charge $q$. It is a straight line, $v = q/C$. For a 2 µF capacitor, 24 µC gives 12 V.",
  "Moving a little charge costs energy $v\\,\\Delta q$, drawn as a thin strip under the line. The first strips are short, because the plates are nearly empty. The later strips are tall.",
  "All strips together fill a triangle with base $Q$ and height $V$.",
  "Its area is the stored energy: $W = \\tfrac12 QV = \\tfrac12\\cdot 24\\cdot 12 = 144$ µJ. This is the same as $\\tfrac12 CV^2$."
 ]
},
"inductor": {
 "title": "A coil resists change",
 "length": "54 s",
 "script": [
  "A current source feeds a 10 mH coil. Beside it are two graphs over the same 6 ms, the current $i$ on top and the coil voltage $v$ below, and a green bar for the stored energy.",
  "The current climbs steadily from 0 to 3 A in 2 ms. The slope is constant, so the voltage is constant too: $v = L\\,\\dfrac{di}{dt} = 10\\text{ mH}\\cdot\\dfrac{3\\text{ A}}{2\\text{ ms}} = 15$ V.",
  "The current is then held at 3 A. The slope is zero, so the voltage is zero, although a large current is flowing.",
  "The energy bar stays full during this time. The magnetic field holds $W = \\tfrac12 Li^2 = 45$ mJ.",
  "The current is brought back to zero in 1 ms, twice as fast. The slope is negative, so the voltage flips to $-30$ V. The coil pushes to keep the current going, and its energy returns to the circuit.",
  "The lesson: the voltage of a coil follows the slope of the current, not its size."
 ]
},
"rl-switch": {
 "title": "Switching a coil on and off",
 "length": "61 s",
 "script": [
  "A 12 V source, a switch, a 4 Ω resistor and an 8 mH coil form a loop. Two graphs show the current $i$ and the coil voltage $v_L$ against time.",
  "The switch closes. The current of a coil cannot jump, so it starts at zero and the coil takes all 12 V.",
  "As the current grows, the resistor takes more of the voltage and less is left for the coil, so the climb slows down: $i = \\tfrac{V}{R}\\left(1 - e^{-t/\\tau}\\right)$. After $\\tau = L/R = 2$ ms it is at 63 %, 1.9 A. It levels off at $12/4 = 3$ A.",
  "After $5\\tau$ the switch moves over and a plain wire takes the place of the source. The charges keep flowing in the same direction, still at 3 A.",
  "Now the coil drives the current, so its voltage flips from about 0 to $-12$ V.",
  "The stored energy turns into heat in the resistor, and both current and voltage fade with the same time constant $\\tau$."
 ]
},
"first-order": {
 "title": "One formula for every first-order circuit",
 "length": "60 s",
 "script": [
  "A curve $x(t)$ climbs from 2 towards 10. It stands for any voltage or current in a circuit with one capacitor or one inductor and steady sources.",
  "Three numbers fix it. The start $x(0^+)$ is marked with a dot, the end $x(\\infty)$ with a dashed line, and the time constant $\\tau$ with a bar on the time axis.",
  "The gap between the curve and its end is drawn at $0, \\tau, 2\\tau, 3\\tau, 4\\tau$. It is 8, 2.94, 1.08, 0.40, 0.15. Every $\\tau$ divides it by $e \\approx 2.72$.",
  "So the value is the end plus a shrinking gap: $x(t) = x(\\infty) + \\left[x(0^+) - x(\\infty)\\right]e^{-t/\\tau}$.",
  "The start then moves up to 13 and the curve falls instead of rising. The end moves down to 5 and the curve goes there. Last, $\\tau$ doubles from 2 to 4 ms and the same trip takes twice as long.",
  "The lesson: find the start, the end and $\\tau$, and you can write down the answer."
 ]
},
"pulse": {
 "title": "A pulse into an RC circuit",
 "length": "55 s",
 "script": [
  "A source feeds a 1 kΩ resistor and a 1 µF capacitor. It jumps from 0 to 10 V, stays there for a while and drops back to 0 V. The time constant is $\\tau = RC = 1$ ms.",
  "The first pulse lasts 5 ms, which is $5\\tau$. The capacitor has time to fill and reaches 9.9 V.",
  "When the pulse ends, the source is at 0 V and acts as a plain wire. The charge flows back through the resistor and the voltage falls to zero.",
  "The second pulse is as tall but lasts only 0.5 ms. The capacitor gets no further than $10\\,(1 - e^{-0.5}) = 3.9$ V.",
  "The discharge starts from that 3.9 V, because the voltage of a capacitor cannot jump.",
  "The lesson: compare the pulse width with $\\tau$. A pulse much wider than $\\tau$ comes through almost unchanged, and a much narrower one leaves only a low, smeared bump."
 ]
},
"lc-energy": {
 "title": "A capacitor and a coil trade energy",
 "length": "54 s",
 "script": [
  "A 1 µF capacitor charged to 10 V is joined to a 10 mH coil. Three bars show the energy in the capacitor, the energy in the coil and their sum. At the start the capacitor holds all of it, 50 µJ.",
  "Charge begins to flow through the coil. The current builds up slowly while the voltage falls, and energy moves from the first bar to the second.",
  "When the capacitor is empty, the current is at its peak of 100 mA and the coil holds all 50 µJ.",
  "The coil keeps the current going, which charges the capacitor the other way round to $-10$ V. Then everything runs backwards, again and again.",
  "On the graphs, the peak of the current comes a quarter of a period after the peak of the voltage. The sum bar never changes, because nothing in this circuit turns energy into heat.",
  "The pace depends only on $L$ and $C$: $\\omega_0 = 1/\\sqrt{LC} = 10\\,000$ rad/s, which gives a period of 0.63 ms."
 ]
},
"damping": {
 "title": "Three ways to come to rest",
 "length": "46 s",
 "script": [
  "A capacitor charged to 10 V discharges through a 10 mH coil and a resistor $R$. A graph shows $v_C$ against time. The capacitor and the coil never change in this video, only $R$ does.",
  "With 40 Ω the voltage swings back and forth. This is underdamped. The resistor takes energy from every swing, so the peaks shrink inside a dashed envelope that follows $e^{-\\alpha t}$ with $\\alpha = R/2L = 2000\\ \\mathrm{s}^{-1}$.",
  "As $R$ rises, the ringing dies sooner. At $R = 2\\sqrt{L/C} = 200$ Ω it has just disappeared. This is critically damped.",
  "At 500 Ω there is no ringing either, but the large resistance holds the current back and the voltage creeps down slowly. This is overdamped.",
  "The three curves are compared by the time after which they stay within 0.5 V of zero: 0.47 ms for 200 Ω, 1.37 ms for 40 Ω and 1.46 ms for 500 Ω.",
  "The lesson: critical damping is the fastest return to rest without any ringing."
 ]
},
"rlc-step": {
 "title": "Why the voltage overshoots",
 "length": "62 s",
 "script": [
  "A 10 V step is applied to 60 Ω, 10 mH and an empty 1 µF capacitor in series. Two graphs show the capacitor voltage $v_C$ and the current $i$ over the same time.",
  "The coil makes the current build up from zero, so $v_C$ starts out flat and then climbs.",
  "When $v_C$ reaches 10 V, the current is still 55 mA. The coil does not let it stop at once, so charge keeps arriving and the voltage goes past 10 V.",
  "The peak comes at the moment when the current reaches zero. It is 13.7 V, an overshoot of 37 %.",
  "Now the capacitor is above the source, so it pushes current back and the voltage falls. Each swing is smaller than the last one, because the resistor turns energy into heat.",
  "A narrow band marks 5 % around 10 V. The voltage stays inside it from 1.01 ms on. This is the settling time."
 ]
},
"phasor": {
 "title": "A spinning arrow draws a cosine",
 "length": "51 s",
 "script": [
  "An arrow of length 3 turns at a steady speed. Its shadow on the horizontal line grows, shrinks and changes sides.",
  "The shadow is stood upright and moved along a time axis. Its end draws the cosine $3\\cos\\omega t$.",
  "A second arrow of length 2 starts 60° ahead and draws its own cosine. Both turn equally fast, so the angle between them never changes.",
  "The second arrow is moved to the tip of the first. The arrow from the start to the new tip is their sum. While all three turn, the sum arrow draws exactly the sum of the two waves.",
  "So waves of the same frequency can be added by adding still arrows: $3\\angle 0^\\circ + 2\\angle 60^\\circ = 4.36\\angle 23.4^\\circ$. These arrows are called phasors."
 ]
},
"impedance": {
 "title": "Impedance: resistance with a direction",
 "length": "60 s",
 "script": [
  "The same current, 1 A, goes through a 3 Ω resistor, a coil with $j\\omega L = j6$ Ω and a capacitor with $1/j\\omega C = -j2$ Ω. Under each part, a current arrow and a voltage arrow turn together and draw their waves.",
  "In the resistor the voltage is in phase with the current. In the coil it is 90° ahead, because it follows the slope of the current. In the capacitor it is 90° behind, because charge has to pile up first.",
  "Then the three parts are connected in series. They share one current, so their voltages add as arrows: 3 V across, 6 V up and 2 V back down.",
  "The total is an arrow of length 5 V at 53.1°, not $3 + 6 + 2 = 11$ V. The coil and the capacitor work against each other.",
  "Dividing by the 1 A gives the same triangle in ohms. This is the impedance, $Z = 3 + j6 - j2 = 3 + j4$ Ω, with size $|Z| = \\sqrt{3^2 + 4^2} = 5$ Ω."
 ]
},
"ac-power": {
 "title": "Average power depends on the angle",
 "length": "52 s",
 "script": [
  "A voltage with a 10 V peak and a current with a 2 A peak are drawn in step, as in a resistor. Below them is their product, the power $p = vi$, with the area under it shaded.",
  "The power swings between 0 and 20 W and never goes below zero. Its average, a dashed line, is 10 W.",
  "The current is then made to lag, as it does in a circuit with a coil. Whenever $v$ and $i$ have opposite signs the power is negative, which means that energy flows back to the source. At $\\theta = 60^\\circ$ the average has fallen to 5 W.",
  "At $\\theta = 90^\\circ$, a pure coil, the areas above and below zero are equal. As much energy comes back as went in, and the average is zero.",
  "The peaks never changed. Only the angle did: $P = \\tfrac12 V_m I_m\\cos\\theta$."
 ]
},
"resonance": {
 "title": "Resonance: coil and capacitor cancel",
 "length": "59 s",
 "script": [
  "A sine source with a 10 V peak feeds 20 Ω, 10 mH and 1 µF in series. Only its frequency is changed.",
  "One graph shows how much the coil and the capacitor oppose the current. The line $\\omega L$ grows with frequency and the curve $1/\\omega C$ shrinks.",
  "The voltages of the two are opposite, so only the difference between the curves counts. As the frequency rises the difference shrinks, and a second graph shows the current growing.",
  "At $\\omega_0 = 1/\\sqrt{LC} = 10\\,000$ rad/s the curves cross and the two cancel. Only the 20 Ω is left, so the current peaks at $10/20 = 0.5$ A. Above $\\omega_0$ the coil wins and the current falls again.",
  "With 50 Ω instead, the peak is lower (0.2 A) and wider. The width at 71 % of the peak is $R/L$: 2000 rad/s for 20 Ω and 5000 rad/s for 50 Ω.",
  "The lesson: a small resistance gives a tall, narrow peak. A radio uses such a peak to pick one station."
 ]
},
"filter": {
 "title": "A low-pass filter",
 "length": "55 s",
 "script": [
  "The input is a slow wave (200 rad/s) with a fast ripple (4000 rad/s) on top. It goes through a 1 kΩ resistor, and the output is taken across a 1 µF capacitor.",
  "In the output the slow wave is almost unchanged, while most of the ripple is gone.",
  "The reason is $1/\\omega C$. For the ripple the capacitor is only 250 Ω, an easy path, so little voltage stays across it. For the slow wave it is 5 kΩ, and nearly all the voltage does.",
  "A graph shows the gain, output divided by input, against frequency on a logarithmic axis. The slow wave sits at 0.98 and the ripple at 0.24.",
  "The border between passing and fading is the cutoff $\\omega_c = 1/RC = 1000$ rad/s, where the gain is $1/\\sqrt2 = 0.707$. Slower waves pass, and much faster ones fade away."
 ]
}
};
