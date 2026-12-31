# Twenty-four silent videos: twelve for Round 1, twelve for Round 2
Shared look: small title top left, drawing in the middle, one caption in the reserved strip at the bottom.
Meaning of colour: voltage blue, current warm, charge violet, power and energy green, result yellow, schematic strokes pale grey-blue.
Captions hold at least (words x 0.33 + 0.8) s, never under 2.2 s (enforced by `V.cap`).

1 current: tube, charges cross a dashed gate, q(t) grows. 2 A for 4 s = 8 C, 1 A for 3 s -> 11 C, stop 2 s -> flat. Slope = i.
2 power-sign: arrow into + absorbs, out of + delivers. 12 V, 3 ohm, 6 V: i = 2 A; -24 + 12 + 12 = 0.
3 kirchhoff: 3 in = 1 + 2 out (dots conserved). Loop 12 V, 2 ohm, 4 ohm: i = 2 A, +12 -4 -8 = 0.
4 cube: I/3, I/6, I/3; path sum 1/3+1/6+1/3 = 5/6.
5 ladder: x = R + Rx/(R+x); x^2 - Rx - R^2 = 0; 1.618 R.
6 superposition: 12 V, 4, 4 ohm, 2 A: 6 V + 4 V = 10 V; node: 0.5 + 2 = 2.5 = 10/4.
7 thevenin: 12 V, 3, 6 ohm: Voc 8, Isc 4, Rth 2. Points (0,8)(1,6)(2,4)(3,2)(4,0).
8 max-power: 12 V, 3 ohm: P(1)=9, P(3)=12, P(9)=9 W; V_L = 6 V.
9 capacitor: 2 uF to 12 V: 24 uC, area 144 uJ.
10 charge-sharing: 24 uC over 3 uF = 8 V, 16 + 8 uC, 144 -> 96 uJ.
11 rc-charging: tau axis, 63.2 % at tau, tangent reaches V_s one tau later from any point.
12 load-line: lamp i = 0.5 sqrt(v), source R = 4 ohm. Vs 8 -> (4 V, 1 A), 15 -> (9 V, 1.5 A), 3 -> (1 V, 0.5 A).

## Round 2 (script_d.py: 13 to 16, script_e.py: 17 to 20, script_f.py: 21 to 24)
Helpers added to common.py: symbols `L` and `VAC` in `el`, `Plot2` (time axis at zero), `area`, `phasor`, `blade` (switch arm).
Shared parts: L = 10 mH, C = 1 uF, so w0 = 10 000 rad/s and sqrt(L/C) = 100 ohm (17, 18, 19, 23).

13 inductor: 10 mH, 0 to 3 A in 2 ms -> +15 V, flat -> 0 V, 3 A to 0 in 1 ms -> -30 V; 45 mJ.
14 rl-switch: 12 V, 4 ohm, 8 mH: tau 2 ms, 3 A. Two-way switch at 5 tau: same direction, v_L jumps to -11.9 V.
15 first-order: start 2, end 10, tau 2 ms; gaps 8, 2.94, 1.08, 0.40, 0.15; then start 13, end 5, tau 4 ms.
16 pulse: 1 kohm, 1 uF, 10 V: 5 ms -> 9.93 V, 0.5 ms -> 3.93 V, discharge from there.
17 lc-energy: 10 V, 100 mA peak, 50 uJ, T = 0.628 ms; i peaks a quarter period after v.
18 damping: R = 40, 200, 500 ohm; alpha = 2000 /s at 40 ohm; within 0.5 V after 1.37, 0.47, 1.46 ms.
19 rlc-step: 60 ohm, 10 V: 10 V reached with 55 mA still flowing, peak 13.72 V at 0.33 ms, 5 % settling 1.01 ms.
20 phasor: 3 at 0 deg + 2 at 60 deg = 4.36 at 23.4 deg; the shadow and the upright stem have the same scale.
21 impedance: 1 A; 3, j6, -j2 ohm -> 3 + j4 = 5 ohm at 53.1 deg.
22 ac-power: 10 V, 2 A peaks; 10, 5, 0 W at 0, 60, 90 deg.
23 resonance: 10 V, 20 ohm -> 0.5 A, 50 ohm -> 0.2 A; widths R/L = 2 and 5 krad/s.
24 filter: 1 kohm, 1 uF, wc = 1000 rad/s; tones 200 and 4000 rad/s, gains 0.981 and 0.243.
