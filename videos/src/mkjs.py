"""Writes videos.js with every video whose mp4 exists."""
import json, os, subprocess
O = '../../videos/'
M = {
 'current': ('Current is charge per second', [
  r'Charges, one coulomb each, drift to the right through a tube that stands for a wire. A dashed ring marks one cross-section, and we count what passes through it.',
  r'Below the wire a graph of charge $q$ against time $t$ rises by one for every coulomb that crosses. After 4 seconds, 8 coulombs have passed.',
  r'The motion pauses. The line rose 8 C over 4 s, so the current is $i = 8/4 = 2$ A.',
  r'The charges then drift at half the speed. Three more coulombs pass in 3 seconds, the line is less steep, and the current is 1 A.',
  r'The charges stop. The count stays at 11 C and the line goes flat, so the current is zero even though a lot of charge has passed.',
  r'The lesson: current is the slope of the charge graph, $i = dq/dt$.']),
 'kirchhoff': ('Kirchhoff’s two laws', [
  r'Three wires meet at a node. Charges stream in from the left at 3 A.',
  r'Of every three charges that arrive, one goes up (1 A) and two go right (2 A). None is lost and none piles up, so $3 = 1 + 2$. This is the current law: current in equals current out.',
  r'The picture changes to a loop with a 12 V battery, a 2 Ω resistor and a 4 Ω resistor, carrying 2 A. Beside it is a graph where voltage is drawn as height.',
  r'A marker walks once round the loop from corner a. The battery lifts it by 12 V.',
  r'The 2 Ω resistor takes it down $2\times 2 = 4$ V, and the 4 Ω resistor takes it down $2\times 4 = 8$ V. The plain wire back to the start is level.',
  r'The marker ends at the height where it began: $12 - 4 - 8 = 0$. This is the voltage law: the rises and drops round a loop add to zero.']),
 'thevenin': ('Any box of sources and resistors is one source and one resistor', [
  r'A box holds a 12 V source, a 3 Ω resistor and a 6 Ω resistor. Two terminals, a and b, stick out. The lid closes and we can only measure at the terminals.',
  r'With nothing connected we read 8 V and no current. This is the open-circuit voltage $V_{oc}$, plotted as the first point on a graph of voltage against current.',
  r'A 6 Ω load gives 1 A at 6 V. A 2 Ω load gives 2 A at 4 V. A plain wire gives 4 A at 0 V, the short-circuit current $I_{sc}$.',
  r'All the points lie on one straight line, $v = 8 - 2i$.',
  r'The size of its slope is a resistance: $R_{th} = V_{oc}/I_{sc} = 8/4 = 2$ Ω.',
  r'An 8 V source in series with 2 Ω produces exactly the same line. It can replace the contents of the box, and nothing outside can tell the difference.']),
 'rc-charging': ('Charging a capacitor through a resistor', [
  r'A 10 V source, a resistor and an empty capacitor form a loop. A graph shows the capacitor voltage $v_C$ against time, measured in time constants $\tau = RC$.',
  r'At the start the whole 10 V is across the resistor. This gap between $v_C$ and the final value drives the current, so charge flows fast and the curve is steep.',
  r'As the capacitor fills, the gap shrinks, the current shrinks with it and the curve flattens.',
  r'After one time constant the capacitor has covered 63 % of the way, 6.32 V. After $5\tau$ it is above 99 %.',
  r'The tangent drawn at the start reaches the 10 V line exactly at $t = \tau$.',
  r'The tangent then slides along the curve. From every point it reaches the final value one time constant later. That is a quick way to read $\tau$ from a graph.']),
 'charge-sharing': ('Sharing charge between two capacitors', [
  r'Two capacitors are drawn as tanks. The width of a tank is its capacitance, the height of the liquid is its voltage, and the area is its charge. One is 2 µF wide and filled to 12 V. The other is 1 µF wide and empty.',
  r'The charge is $2\times 12 = 24$ µC and the stored energy is 144 µJ.',
  r'A valve between the tanks opens, which stands for joining the capacitors with a wire. Charge flows from the high level to the low level until both voltages are equal.',
  r'The same 24 µC now covers a total width of 3 µF, so the common level is $24/3 = 8$ V. The tanks hold 16 µC and 8 µC.',
  r'The energy bar has shrunk from 144 µJ to $\tfrac12\cdot 3\cdot 8^2 = 96$ µJ. The missing 48 µJ became heat while the current flowed.',
  r'The lesson: charge is conserved here and stored energy is not. Always start from the charge.']),
 'load-line': ('Finding the operating point with a load line', [
  r'A source $V_s$ with a 4 Ω resistor in series feeds a lamp. The lamp has a curved current against voltage graph, so Ohm’s law with one fixed resistance does not work for it.',
  r'The source and resistor allow only points on a straight line, $i = (V_s - v)/4$. For $V_s = 8$ V it runs from 8 V on the voltage axis to 2 A on the current axis.',
  r'Lamp and source share the same $v$ and the same $i$, so the circuit must sit where the two graphs cross. For 8 V this is 4 V and 1 A.',
  r'Raising $V_s$ slides the line to the right without tilting it. At 15 V the crossing is at 9 V and 1.5 A, and the lamp is brighter.',
  r'Lowering $V_s$ to 3 V moves the crossing to 1 V and 0.5 A, and the lamp is dim.',
  r'The lesson: draw both graphs on the same axes and read off the crossing. It is called the operating point.']),
 'cube': ('Resistor cube, corner to opposite corner', [
  r'Twelve 1 Ω resistors form the edges of a cube. A current $I$ goes in at corner A and comes out at the opposite corner B.',
  r'The three edges at A look exactly alike, so each carries $I/3$. They light up as thick lines.',
  r'At each next corner the current meets two equal edges and halves. The six middle edges carry $I/6$ each and are drawn thinner.',
  r'Near B the currents meet in pairs, $I/6 + I/6 = I/3$, on the last three edges.',
  r'A marker walks one path of three edges from A to B. The voltage drops add up: $V_{AB} = \tfrac{I}{3} + \tfrac{I}{6} + \tfrac{I}{3} = \tfrac{5}{6}I$.',
  r'Dividing by $I$ gives the resistance of the whole cube, $R = \tfrac56$ Ω, about 0.83 Ω.']),
 'ladder': ('The endless ladder', [
  r'A ladder of equal resistors $R$ goes on for ever: one $R$ along the top, one $R$ down, then the same again. We want the resistance $x$ seen at its left end.',
  r'The first section is taken away. What is left slides over and fits exactly on the original picture. It is the same endless ladder, so its resistance is also $x$.',
  r'That lets us put the first section back and replace everything after it by one resistor $x$.',
  r'Now the circuit is small: $R$ in series with ($R$ in parallel with $x$), so $x = R + \dfrac{Rx}{R+x}$.',
  r'Multiplying out gives $x^2 - Rx - R^2 = 0$.',
  r'A resistance must be positive, so we keep one root: $x = R\,\dfrac{1+\sqrt5}{2} \approx 1.618\,R$.']),
 'power-sign': ('Who absorbs, who delivers?', [
  r'A box has a + mark on top and a − mark below, with 5 V between them. A 2 A current arrow goes in at the +. Charge drops through 5 V inside, a green energy level in the box rises, and the box absorbs $p = +vi = +10$ W.',
  r'In a second box the arrow comes out of the +. Charge is lifted through 5 V, the energy level falls, and the absorbed power is $p = -vi = -10$ W. This box delivers.',
  r'Next comes a loop with a 12 V battery, a 3 Ω resistor and a 6 V battery, both with the + on top. The current is $(12-6)/3 = 2$ A, out of the + of the 12 V battery.',
  r'The 12 V battery has current coming out of its +, so its absorbed power is $-24$ W. It delivers.',
  r'The 6 V battery has current going into its +, so it absorbs $+12$ W. It is being charged. The resistor has 6 V across it and absorbs $+12$ W as heat.',
  r'The absorbed powers of the whole circuit add to zero: $-24 + 12 + 12 = 0$. Use this to check your answers.']),
 'superposition': ('Superposition: one source at a time', [
  r'A 12 V source feeds a node through 4 Ω. A second 4 Ω resistor goes from the node to ground, and a 2 A source pushes current into the node. We want the node voltage $v$.',
  r'First the current source is switched off. A source of zero amps is a gap. The two 4 Ω resistors divide the 12 V, and $v = 6$ V.',
  r'Then the voltage source is switched off instead. A source of zero volts is a plain wire. The 2 A now sees 4 Ω in parallel with 4 Ω, which is 2 Ω, so $v = 2\times 2 = 4$ V.',
  r'A bar for each result is drawn, and the bars are stacked: $6 + 4 = 10$ V with both sources on.',
  r'The node confirms it. From the left comes $(12-10)/4 = 0.5$ A, the source adds 2 A, and $10/4 = 2.5$ A flows down to ground.']),
 'max-power': ('Maximum power transfer', [
  r'A 12 V source with 3 Ω of internal resistance feeds a load $R_L$. A graph shows the load power $P$ against $R_L$.',
  r'With a small load, such as 1 Ω, the current is large (3 A) but the load voltage is only 3 V. The power is 9 W.',
  r'With a large load, such as 9 Ω, the voltage is 9 V but the current is only 1 A. The power is again 9 W.',
  r'In between, the curve has a peak. It is at $R_L = R_{th} = 3$ Ω.',
  r'There the current is 2 A and the load takes exactly half of the source voltage, 6 V, so $P = 12$ W.',
  r'The lesson: a load gets the most power when it matches the source resistance, and $P_{max} = V_{th}^2/(4R_{th})$.']),
 'capacitor': ('A capacitor stores charge and energy', [
  r'Two metal plates face each other. Charge is moved from the bottom plate to the top one, leaving + on one side and − on the other.',
  r'A graph shows voltage $v$ against charge $q$. It is a straight line, $v = q/C$. For a 2 µF capacitor, 24 µC gives 12 V.',
  r'Moving a little charge costs energy $v\,\Delta q$, drawn as a thin strip under the line. The first strips are short, because the plates are nearly empty. The later strips are tall.',
  r'All strips together fill a triangle with base $Q$ and height $V$.',
  r'Its area is the stored energy: $W = \tfrac12 QV = \tfrac12\cdot 24\cdot 12 = 144$ µJ. This is the same as $\tfrac12 CV^2$.']),
}
out = {}
for k, (t, s) in M.items():
    f = O + k + '.mp4'
    if os.path.exists(f) and os.path.exists(O + k + '.jpg'):
        d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
        out[k] = dict(title=t, length=f'{round(d)} s', script=s)
        assert '—' not in ''.join(s) and 4 <= len(s) <= 8
body = ',\n'.join(json.dumps(k) + ': ' + json.dumps(v, ensure_ascii=False, indent=1) for k, v in out.items())
open(O + 'videos.js', 'w').write('window.BCC=window.BCC||{};\nBCC.videos={\n' + body + '\n};\n')
print('videos.js:', len(out), 'videos')
