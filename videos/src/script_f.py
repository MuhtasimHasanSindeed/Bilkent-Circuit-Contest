from common import *

rad = np.deg2rad


class Impedance(V):
    title = "Impedance: resistance with a direction"

    def construct(self):
        # current phasor 1 A at 0 degrees; 3 ohm, j6 ohm, -j2 ohm
        th = ValueTracker(0)
        H = th.get_value
        xs, u = (-4.6, 0, 4.6), .23
        data = [("R", "3 Ω", 3, 0, "in phase"), ("L", "$j\\omega L$ = $j6$ Ω", 6, 90, "90° ahead"), ("C", "$1/j\\omega C$ = $-j2$ Ω", 2, -90, "90° behind")]
        cy, wy = .6, -1.8
        els = VGroup(*[VGroup(el(k, P(x - 1.25, 2.4), P(x + 1.25, 2.4)), lab(n, P(x, 3.03), 26)) for x, (k, n, *_) in zip(xs, data)])
        els[2][1].shift(RIGHT * .1)
        cr = VGroup(*[arrow(P(x - 1.25, 2.1), P(x - .8, 2.1), WARM, 4, .16) for x in xs])
        pi = [always_redraw(lambda x=x: phasor(P(x, cy), .95, H(), WARM, 6, .2)) for x in xs]
        pv = [always_redraw(lambda x=x, m=m, a=a: phasor(P(x, cy), m * u, H() + a, BLUE_, 7, .2)) for x, (_, _, m, a, _) in zip(xs, data)]
        # small waves under each part: current amplitude fixed, voltage to its own scale (labels say so)
        W = 3.2
        ax = VGroup(*[Line(P(x - W / 2, wy), P(x + W / 2, wy), color=DIM, stroke_width=2, stroke_opacity=.7) for x in xs])

        def wv(x, amp, a, col):
            h = max(H(), 1)
            q = np.linspace(0, h, 100)
            m = VMobject(stroke_color=col, stroke_width=5, fill_opacity=0)
            m.set_points_as_corners([P(x - W / 2 + W * k / 540, wy + amp * np.cos(rad(k + a))) for k in q])
            return m
        ws = [always_redraw(lambda x=x, m=m, a=a: VGroup(wv(x, .24, 0, WARM), wv(x, .12 * m, a, BLUE_)) if H() > 2 else VGroup()) for x, (_, _, m, a, _) in zip(xs, data)]
        self.add(els, cr)
        self.cap("Send the same {w|current}, 1 A, through three parts.", FadeIn(ax))
        self.add(*pi, *pv, *ws)
        self.cap("{w|Current} and {b|voltage} are spinning arrows. Their waves run below.")
        self.play(th.animate.set_value(360), run_time=5, rate_func=linear)
        nt = [lab("{b|" + n + "}", P(x + dx, cy + dy), 28) for x, (_, _, _, _, n), dx, dy in zip(xs, data, (0, 1.6, 1.4), (-.45, .8, -.6))]
        self.cap("Resistor: {b|voltage} in step with {w|current}. 1 A gives {b|3 V}.", FadeIn(nt[0]))
        self.cap("Coil: {b|voltage} follows the slope, so it runs {b|90° ahead}: {b|6 V}.", FadeIn(nt[1]))
        self.cap("Capacitor: charge must pile up first, so {b|90° behind}: {b|2 V}.", FadeIn(nt[2]))
        self.play(th.animate.set_value(540), run_time=2.5, rate_func=linear)
        self.settle()
        for m in pi + pv + ws:
            m.clear_updaters()
        self.play(*[FadeOut(m) for m in (els, cr, ax, *pi, *pv, *ws, *nt)], run_time=.6)
        # series circuit
        A, D_, T, B = -6.1, -2.1, 1.7, -1.6
        s, r, l, c = el("VAC", P(A, T), P(A, B)), el("R", P(A, T), P(-4.1, T)), el("L", P(-4.1, T), P(D_, T)), el("C", P(D_, T), P(D_, B))
        circ = VGroup(s, r, l, c, wire_([P(A, B), P(D_, B)]), lab("3 Ω", r.body, 28, WHITE_, UP, .14), lab("$j6$ Ω", l.body, 28, WHITE_, UP, .14), lab("$-j2$ Ω", c.body, 28, WHITE_, LEFT, .12), lab("$b|V$", s.body, 32, BLUE_, RIGHT, .14),
                      lab("+", P(A + .28, .85), 30, BLUE_), arrow(P(-4.5, B + .35), P(-3.6, B + .35).copy(), WARM)[0:0])
        ia = VGroup(arrow(P(A - .35, .75), P(A - .35, 1.5), WARM, 5, .2), lab("{w|1 A}", P(A + .02, 2.08), 28))
        self.cap("In series they share one {w|current}, so their {b|voltages} simply add.", FadeIn(circ), FadeIn(ia))
        k, O = .66, P(-.4, -2.25)
        q = lambda x, y: O + P(x * k, y * k)
        f = 1.0
        ir = VGroup(arrow(O + P(0, 0), O + P(4.4, 0), DIM, 2.5, .15).set_opacity(.5))
        v1, v2 = arrow(q(0, 0), q(3, 0), BLUE_, 7), arrow(q(3, 0), q(3, 6), BLUE_, 7)
        v3 = arrow(q(3, 6) + P(.2, 0), q(3, 4) + P(.2, 0), BLUE_, 7)
        t1, t2, t3 = lab("{b|3 V}", q(1.6, 0) + P(0, -.28), 26), lab("{b|6 V}", q(3, 1.8) + P(.2, 0), 26, side=RIGHT, buff=0), lab("{b|2 V}", q(3, 5) + P(.4, 0), 26, side=RIGHT, buff=0)
        self.settle()
        self.play(GrowArrow(v1), FadeIn(t1), run_time=.8)
        self.play(GrowArrow(v2), FadeIn(t2), run_time=.9)
        self.play(GrowArrow(v3), FadeIn(t3), run_time=.8)
        self.cap("Tip to tail: 3 across, 6 up, then 2 back down. Coil and capacitor {y|oppose}.")
        v4 = arrow(q(0, 0), q(3, 4), YEL, 8)
        an = Arc(.75, 0, np.arctan2(4, 3), arc_center=O, color=YEL, stroke_width=4)
        t4 = VGroup(lab("{y|5 V}", q(1.5, 2) + P(-.42, .22), 30), lab("{y|53.1°}", O + P(1.12, .4), 24))
        self.cap("The total is {y|5 V}, not 3 + 6 + 2 = 11 V.", GrowArrow(v4), FadeIn(t4), Create(an))
        z = VGroup(rich("$y|Z = 3 + j6 - j2$", 32), rich("$y|Z = 3 + j4\\ \\Omega$", 32), rich("$y||Z| = \\sqrt{3^2+4^2} = 5\\ \\Omega$", 30)).arrange(DOWN, buff=.32, aligned_edge=LEFT)
        self.settle()
        z.move_to(P(5, .1)).align_to(P(3.2, 0), LEFT)
        self.cap("Divide by 1 A: the same triangle in ohms. That is the {y|impedance} $y|Z$.", FadeIn(z), extra=.6)
        self.end()


class ACPower(V):
    title = "Average power depends on the angle"

    def construct(self):
        Vm, Im = 10, 2
        th = ValueTracker(0)
        T_ = th.get_value
        d = ValueTracker(0)
        v = lambda x: Vm * np.cos(x)
        i = lambda x, a=None: Im * np.cos(x - rad(T_() if a is None else a))
        p = lambda x: v(x) * i(x)
        N = 4 * np.pi
        p1 = Plot2(P(-5.7, .75), 7.4, 2.0, (0, N), (-11, 11), "", "", yt=((-10, "−10"), 0, 10))
        p2 = Plot2(P(-5.7, -2.45), 7.4, 2.55, (0, N), (-11, 21), "$t$", "", yt=((-10, "−10"), 0, 10, 20))
        yl = VGroup(lab("$b|v$ (V),  $w|i$ × 5 (A)", p1.o + P(.2, 2.3), 24, side=RIGHT, buff=0), lab("$g|p = v\\,i$ (W)", p2.o + P(.2, 2.85), 24, side=RIGHT, buff=0))
        c1 = always_redraw(lambda: VGroup(p1.curve(v, 0, max(d.get_value(), .01), BLUE_, 6 + 8 * max(0, 1 - T_() / 15), 200), p1.curve(lambda x: 5 * i(x), 0, max(d.get_value(), .01), WARM, 6, 200)))
        c2 = always_redraw(lambda: VGroup(area(p2, p, 0, d.get_value(), GRN, .45, 240, True), area(p2, p, 0, d.get_value(), WARM, .55, 240, False), p2.curve(p, 0, max(d.get_value(), .01), GRN, 5, 240)))
        av = always_redraw(lambda: p2.dash((0, 10 * np.cos(rad(T_()))), (N, 10 * np.cos(rad(T_()))), YEL, 5))
        O = P(3.75, 1.45)
        ph = always_redraw(lambda: VGroup(phasor(O, 2.0, 0, BLUE_, 7), phasor(O, 1.35, -T_(), WARM, 7), lab("$w|I$", O + P(1.62 * np.cos(rad(T_())), -1.62 * np.sin(rad(T_()))) if T_() > 12 else O + P(1.25, -.32), 30), *([Arc(.6, 0, -rad(T_()), arc_center=O, color=YEL, stroke_width=4)] if T_() > 3 else [])))
        pn = VGroup(lab("$b|V$", O + P(2.25, 0), 30))
        r1 = live(lambda: f"$y|\\theta$ {{y|= {num(T_(), 0)}°}}", 3.75, 2.2, 32, WHITE_, "l")
        r2 = live(lambda: f"{{y|average = {num(10 * np.cos(rad(T_())))} W}}", 3.75, -1.6, 32, WHITE_, "l")
        self.add(p1, yl[0], c1)
        self.cap("{b|Voltage} and {w|current} in step, as in a resistor: 10 V and 2 A peaks.", d.animate(rate_func=linear).set_value(.5))
        self.play(d.animate.set_value(N), run_time=4, rate_func=linear)
        self.settle()
        d.set_value(0)
        self.play(FadeIn(p2), FadeIn(yl[1]), run_time=.5)
        self.add(c2)
        self.cap("Multiply them at every moment. That is the {g|power}, never below zero here.")
        self.play(d.animate.set_value(N), run_time=5, rate_func=linear)
        self.settle()
        self.add(av)
        self.cap("It swings between 0 and 20 W, so the {y|average} is halfway: {y|10 W}.")
        self.add(r2)
        self.settle()
        self.add(ph, r1)
        self.cap("Now let the {w|current} lag, as a coil makes it do.", FadeIn(pn))
        self.play(th.animate.set_value(60), run_time=4)
        n1 = lab("{w|given back}", p2.p(5 * np.pi / 6 + 2.8, -7), 24)
        self.cap("When their signs differ, {g|power} is negative: {w|energy flows back}.", FadeIn(n1))
        self.cap("At 60° the {y|average} has dropped to half, {y|5 W}.")
        self.cap("Push it to 90°, a pure coil.", FadeOut(n1))
        self.play(th.animate.set_value(90), run_time=3)
        self.cap("As much comes back as went in. The {y|average is zero}.")
        e = rich("$y|P = \\frac{1}{2}V_m I_m\\cos\\theta$", 34).move_to(P(5.1, -.55))
        self.cap("Same volts, same amps. Only $y|\\cos\\theta$ decides the {y|average power}.", FadeIn(e))
        self.play(th.animate.set_value(0), run_time=4)
        self.end()


class Resonance(V):
    title = "Resonance: coil and capacitor cancel"

    def construct(self):
        # L 10 mH, C 1 uF, V = 10 V peak; w in krad/s
        XL, XC = (lambda w: 10 * w), (lambda w: 1000 / w)
        I = lambda w, R: 10 / np.sqrt(R ** 2 + (XL(w) - XC(w)) ** 2) * 1e3
        w = ValueTracker(4)
        w_ = w.get_value
        A, D_, T, B = -3.0, 3.0, 2.0, -1.4
        s, r, l, c = el("VAC", P(A, T), P(A, B)), el("R", P(A, T), P(0, T)), el("L", P(0, T), P(D_, T)), el("C", P(D_, T), P(D_, B))
        circ = VGroup(s, r, l, c, wire_([P(A, B), P(D_, B)]), lab("20 Ω", r.body, 28, WHITE_, UP, .14), lab("10 mH", l.body, 28, WHITE_, UP, .14), lab("1 µF", c.body, 28, WHITE_, RIGHT, .14), lab("10 V peak", s.body, 28, BLUE_, LEFT, .14), lab("+", P(A + .28, 1.05), 30, BLUE_))
        self.add(circ)
        self.cap("One loop, a 10 V sine source. We turn only its {y|frequency}.")
        self.settle()
        self.play(FadeOut(circ), run_time=.5)
        xt = (0, 5, (10, "10"), 15, 20)
        p1 = Plot(P(-5.75, -1.85), 4.6, 4.0, (0, 20), (0, 250), "", "ohms", xt=xt, yt=(0, 100, 200))
        p2 = Plot(P(1.25, -1.85), 4.6, 4.0, (0, 20), (0, 560), "", "$w|I$ (mA peak)", xt=xt, yt=(0, 250, 500))
        xn = VGroup(*[lab("$\\omega$ (krad/s)", p.p(20, 0) + P(-.15, .3), 24, DIM) for p in (p1, p2)])
        xn[0].move_to(p1.p(10, 0) + P(0, -.68))
        xn[1].move_to(p2.p(10, 0) + P(0, -.68))
        cL = p1.curve(XL, 0, 20, BLUE_, 6)
        cC = p1.curve(XC, 4, 20, VIO, 6, 160)
        nL, nC = lab("coil  $b|\\omega L$", p1.p(17.0, 215), 26, BLUE_), lab("capacitor  $v|\\frac{1}{\\omega C}$", p1.p(*((10.7, 262) if LANG == "tr" else (9.7, 228))), 26, VIO)
        self.cap("Turn it up. The {b|coil} resists more: $b|\\omega L$ grows.", FadeIn(p1), FadeIn(xn[0]), Create(cL), FadeIn(nL), run_time=1.3)
        self.cap("The {v|capacitor} resists less: $v|1/\\omega C$ shrinks.", Create(cC), FadeIn(nC), run_time=1.3)
        gap = always_redraw(lambda: VGroup(Line(p1.p(w_(), XL(w_())), p1.p(w_(), XC(w_())), color=WARM, stroke_width=9).set_z_index(4), p1.dot(w_(), XL(w_()), BLUE_, .1), p1.dot(w_(), XC(w_()), VIO, .1)))
        cu = always_redraw(lambda: VGroup(p2.curve(lambda q: I(q, 20), 4, max(w_(), 4.001), WARM, 6, 200), p2.dot(w_(), I(w_(), 20), WARM)))
        self.settle()
        self.add(gap)
        self.cap("Their voltages are opposite, so only the {w|difference} counts.", FadeIn(p2), FadeIn(xn[1]))
        self.add(cu)
        self.settle()
        self.play(w.animate.set_value(10), run_time=5, rate_func=linear)
        m = VGroup(p1.dash((10, 0), (10, 100), YEL), p1.dot(10, 100, YEL, .13), p2.dash((10, 0), (10, 500), YEL), p2.dot(10, 500, YEL, .13))
        e = rich("$y|\\omega_0 = 1/\\sqrt{LC}$", 28).move_to(p1.p(15.1, 24))
        n = lab("{y|500 mA}", p2.p(10, 500) + P(.25, .22), 26, side=RIGHT, buff=0)
        self.cap("Here they {y|cancel}. Only 20 Ω remains: 10 V / 20 Ω = {w|500 mA}.", FadeIn(m), FadeIn(e), FadeIn(n))
        self.cap("Past it the {b|coil} wins, and the {w|current} falls again.")
        self.play(w.animate.set_value(20), run_time=4.5, rate_func=linear)
        # half-power widths: B = R/L
        self.settle()

        def bw(R, col):
            B, k = R / 10e-3 / 1e3, 10 / R * 1e3 / np.sqrt(2)
            lo, hi = -B / 2 + np.sqrt((B / 2) ** 2 + 100), B / 2 + np.sqrt((B / 2) ** 2 + 100)
            assert abs(I(lo, R) - k) < .01 and abs(I(hi, R) - k) < .01
            return VGroup(Line(p2.p(lo, k), p2.p(hi, k), color=col, stroke_width=5), p2.dot(lo, k, col, .08), p2.dot(hi, k, col, .08)).set_z_index(5), hi, k
        c50 = p2.curve(lambda q: I(q, 50), 4, 20, WHITE_, 6, 200)
        n50 = VGroup(lab("50 Ω", p2.p(14.6, 160), 26, WHITE_, RIGHT, 0), lab("20 Ω", p2.p(12.1, 300), 26, WARM, RIGHT, 0))
        self.remove(gap)
        self.cap("Same coil and capacitor, but 50 Ω: a {t|lower} and {t|wider} peak.", Create(c50), FadeIn(n50), run_time=1.6)
        b1, b2 = bw(20, YEL), bw(50, YEL)
        self.cap("Width at 71 % of the peak: {y|2} against {y|5 krad/s}. It equals $y|R/L$.", FadeIn(b1[0]), FadeIn(b2[0]))
        self.cap("Small $R$: a tall, narrow peak. That is how a radio picks one station.")
        self.end()


class Filter(V):
    title = "A low-pass filter"

    def construct(self):
        # 1 kohm, 1 uF: wc = 1000 rad/s. Tones 200 and 4000 rad/s, amplitudes 1 and 0.4
        wc, wa, wb, aa, ab = 1000, 200, 4000, 1.0, .4
        G = lambda w: 1 / np.sqrt(1 + (w / wc) ** 2)
        F = lambda w: -np.arctan(w / wc)
        ti = 2 * np.pi / wa * 1.1
        vin = lambda t: aa * np.sin(wa * t) + ab * np.sin(wb * t)
        vout = lambda t: aa * G(wa) * np.sin(wa * t + F(wa)) + ab * G(wb) * np.sin(wb * t + F(wb))
        print(G(wa), G(wb), ab * G(wb))
        dy = 1.3                                       # the top row starts lower and moves up for the gain curve
        yb = .75 - dy
        p1 = Plot2(P(-6.45, yb), 3.7, 2.0, (0, ti), (-1.5, 1.5), "$t$", "", yt=((-1, "−1"), 0, 1))
        p2 = Plot2(P(2.5, yb), 3.7, 2.0, (0, ti), (-1.5, 1.5), "$t$", "", yt=((-1, "−1"), 0, 1))
        VGroup(p1, p2).shift(P(.15, 0))
        for p in (p1, p2):
            p.o = p.o + P(.15, 0)
        nm = VGroup(lab("$b|v_{in}$ (V)", p1.o + P(.2, 2.3), 26, side=RIGHT, buff=0), lab("$b|v_{out}$ (V)", p2.o + P(.2, 2.3), 26, side=RIGHT, buff=0))
        T, B, xa, xn, xo = 2.35 - dy, .55 - dy, -1.55, .75, 1.5
        r, c = el("R", P(xa, T), P(xn, T)), el("C", P(xn, T), P(xn, B))
        circ = VGroup(r, c, wire_([P(xn, T), P(xo, T)]), wire_([P(xa, B), P(xo, B)]), node(P(xn, T), WHITE_, .07), node(P(xn, B), WHITE_, .07), *[term(P(x, y)) for x in (xa, xo) for y in (T, B)],
                      lab("1 kΩ", r.body, 26, WHITE_, UP, .14), lab("1 µF", c.body, 26, WHITE_, LEFT, .1), lab("$b|v_{in}$", P(xa, (T + B) / 2), 28), lab("$b|v_{out}$", P(xo + .1, (T + B) / 2), 28))
        d = ValueTracker(0)
        D = lambda: max(d.get_value() * ti, ti * 1e-3)
        c1 = always_redraw(lambda: p1.curve(vin, 0, D(), BLUE_, 3.5, 900))
        c2 = always_redraw(lambda: p2.curve(vout, 0, D(), BLUE_, 3.5, 900))
        self.add(p1, nm[0], c1)
        self.cap("A slow wave with a fast ripple on top.")
        self.play(d.animate.set_value(1), run_time=3.5, rate_func=linear)
        self.cap("Send it through a resistor, and take the output across a capacitor.", FadeIn(circ), FadeIn(p2), FadeIn(nm[1]))
        self.settle()
        d.set_value(0)
        self.add(c2)
        self.cap("The {t|slow wave} comes through. Most of the {t|ripple} is gone.")
        self.play(d.animate.set_value(1), run_time=5.5, rate_func=linear)
        XC = lambda w: 1 / (w * 1e-6)
        self.cap("To the fast ripple the capacitor is an easy path: only {t|250 Ω}.")
        self.cap("To the slow wave it is {t|5 kΩ}, so nearly all the {b|voltage} stays on it.")
        # gain curve, log axis in decades of w/(rad/s)
        p3 = Plot(P(-4.6, -2.25), 8.6, 1.95, (1, 5), (0, 1.1), "$\\omega$ (rad/s)", "", xt=[(k, s) for k, s in ((1, "10"), (2, "100"), (3, "1000"), (4, "10 000"), (5, "100 000"))], yt=((0, "0"), (.5, "0.5"), (1, "1")))
        gn = lab("gain = out / in", p3.o + P(.2, 2.38), 24, DIM, RIGHT, 0)
        g = lambda k: G(10 ** k)
        self.settle()
        for m in (c1, c2):
            m.clear_updaters()
        self.play(VGroup(p1, p2, nm, circ, c1, c2).animate.shift(UP * dy), run_time=1)
        cg = p3.curve(g, 1, 5, GRN, 6, 200)
        la, lb = np.log10(wa), np.log10(wb)
        self.cap("Plot the {g|gain}, out divided by in, for every frequency.", FadeIn(p3), FadeIn(gn), Create(cg), run_time=1.4)
        ma = VGroup(p3.dash((la, 0), (la, g(la)), WHITE_), p3.dot(la, g(la), WHITE_), lab(f"slow: × {num(G(wa), 2)}", p3.p(la, .62) + P(-.15, 0), 26, WHITE_, LEFT, 0))
        mb = VGroup(p3.dash((lb, 0), (lb, g(lb)), WHITE_), p3.dot(lb, g(lb), WHITE_), lab(f"ripple: × {num(G(wb), 2)}", p3.p(lb, g(lb)) + P(.2, .24), 26, WHITE_, RIGHT, 0))
        self.cap("The slow wave keeps {t|98 %} of its height, the ripple only {t|24 %}.", FadeIn(ma), FadeIn(mb))
        k = 1 / np.sqrt(2)
        mc = VGroup(p3.dash((1, k), (3, k), YEL), p3.dash((3, 0), (3, k), YEL), p3.dot(3, k, YEL, .13), lab("0.707", p3.p(3, k) + P(.22, .1), 28, YEL, RIGHT, 0))
        e = rich("$y|\\omega_c = \\frac{1}{RC} = 1000\\ \\mathrm{rad/s}$", 28).move_to(p3.p(4.6, .98))
        self.cap("The border is the {y|cutoff}, where the {g|gain} is {y|0.707}.", FadeOut(ma[2]), FadeIn(mc), FadeIn(e))
        self.cap("Slower than the {y|cutoff}: passes. Much faster: fades away.")
        self.end()
