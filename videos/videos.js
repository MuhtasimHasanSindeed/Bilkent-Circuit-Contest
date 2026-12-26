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
}
};
