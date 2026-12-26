from common import *


class Thevenin(V):
    title = "One box, one source, one resistor"

    def construct(self):
        T, B = 1.45, -1.25
        lid = RoundedRectangle(width=4.0, height=4.1, corner_radius=.15, color=WIRE, stroke_width=4).move_to(P(-4.6, .2))
        cover = lid.copy().set_fill("#1D3446", 1).set_z_index(10)
        q = lab("?", lid, 80, DIM).set_z_index(11)
        a, b = P(-1.95, T), P(-1.95, B)
        s, r1, r2 = el("V", P(-5.75, T), P(-5.75, B)), el("R", P(-5.75, T), P(-3.95, T)), el("R", P(-3.95, T), P(-3.95, B))
        inner = VGroup(s, r1, r2, wire_([P(-5.75, B), P(-2.6, B)]), wire_([P(-3.95, T), P(-2.6, T)]), node(P(-3.95, T), WHITE_, .07), node(P(-3.95, B), WHITE_, .07),
                       lab("12 V", P(-4.88, -.35), 28, BLUE_), lab("3 Ω", r1.body, 28, WHITE_, UP, .12), lab("6 Ω", r2.body, 28, WHITE_, RIGHT, .12))
        out = VGroup(wire_([P(-2.6, T), a]), wire_([P(-2.6, B), b]), term(a), term(b), lab("a", a + P(0, .34), 28, DIM), lab("b", b + P(0, -.36), 28, DIM))
        self.add(lid, inner, out)
        self.cap("A box with sources and resistors inside, and two terminals.")
        self.cap("Close the lid. We may only measure at a and b.", FadeIn(cover), FadeIn(q))
        pl = Plot(P(1.75, -2.0), 4.0, 4.3, (0, 4.4), (0, 9), "$w|i$ (A)", "$b|v$ (V)", xt=range(0, 5), yt=(0, 2, 4, 6, 8))
        xL = -.75

        def load(kind):
            if kind == "open":
                return VGroup()
            if kind == "short":
                return VGroup(wire_([a + P(.09, 0), P(xL, T), P(xL, B), b + P(.09, 0)], WHITE_))
            e = el("R", P(xL, T), P(xL, B))
            return VGroup(e, wire_([a + P(.09, 0), P(xL, T)]), wire_([b + P(.09, 0), P(xL, B)]))

        def rd(n, i, v):
            return VGroup(lab(n, P(-1.35, 2.75), 28), lab(f"{{b|{v} V}}", P(-1.55, .3), 28), lab(f"{{w|{i} A}}", P(-1.35, 2.25), 28))
        cur, dts, fl = VGroup(), VGroup(), None
        meas = [("open", "nothing", 0, 8, "Nothing connected: {b|8 V}, no current. Call it $b|V_{oc}$."), ("R", "6 Ω", 1, 6, "A 6 Ω load: {w|1 A} and {b|6 V}."),
                ("R", "2 Ω", 2, 4, "A 2 Ω load: {w|2 A} and {b|4 V}."), ("short", "a wire", 4, 0, "A plain wire: {b|0 V} and {w|4 A}. Call it $w|I_{sc}$.")]
        for k, (kd, n, i, v, c) in enumerate(meas):
            new = VGroup(load(kd), rd(n, i, v))
            d = pl.dot(i, v, YEL, .12)
            self.settle()
            if fl:
                fl.clear_updaters()
                self.remove(fl)
            self.cap(c, FadeOut(cur), FadeIn(new), *([FadeIn(pl)] if k == 0 else []), GrowFromCenter(d))
            cur = new
            dts.add(d)
            if i:
                fl = Flow([P(-2.6, T), P(xL, T), P(xL, B), P(-2.6, B)], .55 * i, .4)
                self.add(fl)
            if k == 0:
                voc = lab("$b|V_{oc}$", pl.p(0, 8) + P(.45, .22), 30)
                self.play(FadeIn(voc), run_time=.3)
        isc = lab("$w|I_{sc}$", pl.p(4, 0) + P(.2, .45), 30)
        self.play(FadeIn(isc), run_time=.3)
        ln = pl.seg((0, 8), (4, 0), YEL, 5)
        eq = rich("$y|v = 8 - 2\\,i$", 32).move_to(pl.p(2.95, 6.2))
        self.cap("Every measurement falls on {y|one straight line}.", Create(ln), FadeIn(eq), run_time=1.4)
        rt = rich("$y|R_{th}=\\frac{V_{oc}}{I_{sc}}=\\frac{8}{4}=2\\ \\Omega$", 32).move_to(pl.p(3.25, 7.9))
        self.cap("Volts per amp along the line is a {y|resistance}.", FadeIn(rt), extra=.5)
        s2, r = el("V", P(-5.6, T), P(-5.6, B)), el("R", P(-5.6, T), P(-2.6, T))
        inn2 = VGroup(s2, r, wire_([P(-5.6, B), P(-2.6, B)]), lab("$b|V_{th}$ {b|= 8 V}", P(-4.1, .1), 28), lab("$R_{th}$ = 2 Ω", r.body, 28, WHITE_, DOWN, .14))
        self.settle()
        self.remove(inner)
        self.add(inn2)
        self.cap("8 V in series with 2 Ω gives exactly this line.", FadeOut(cover), FadeOut(q))
        self.cap("From outside, nobody can tell the {y|two boxes} apart.")
        self.end()


class RCCharging(V):
    title = "Charging a capacitor"

    def construct(self):
        L, R_, T, B = -5.6, -2.3, 1.7, -1.6
        s, r, c = el("V", P(L, T), P(L, B)), el("R", P(L, T), P(R_, T)), el("C", P(R_, T), P(R_, B))
        circ = VGroup(s, r, c, wire_([P(L, B), P(R_, B)]), lab("10 V", s.body, 28, BLUE_, RIGHT, .14), lab("$R$", r.body, 30, WHITE_, UP, .14), lab("$C$", c.body, 30, WHITE_, LEFT, .14))
        t = ValueTracker(0)
        v = lambda x: 10 * (1 - np.exp(-x))
        vt = lambda: v(t.get_value())
        pl = Plot(P(.55, -2.0), 5.0, 4.0, (0, 5), (0, 11), "$t$", "$b|v_C$ (V)", xt=((0, "0"), (1, "$\\tau$"), (2, "$2\\tau$"), (3, "$3\\tau$"), (4, "$4\\tau$"), (5, "$5\\tau$")), yt=(0, 5, 10))
        goal = pl.dash((0, 10), (5, 10), BLUE_)
        fl = Flow([P(L, B), P(L, T), P(R_, T), P(R_, B)], lambda: 2.4 * np.exp(-t.get_value()) if go[0] else 0, .42, closed=True)
        go = [True]
        plates = always_redraw(lambda: VGroup(*[lab("+", P(R_ - .3 + .2 * k, .36), 26, VIO) for k in range(4) if vt() > 2.2 * k + .8], *[lab("−", P(R_ - .3 + .2 * k, -.26), 26, VIO) for k in range(4) if vt() > 2.2 * k + .8]).set_z_index(6))
        rd = live(lambda: f"$b|v_C$ {{b|= {num(vt())} V}}", R_ + .58, -.08, 28, WHITE_, "l")
        curve = always_redraw(lambda: pl.curve(v, 0, max(t.get_value(), .001), BLUE_, 6))
        dot = always_redraw(lambda: pl.dot(t.get_value(), vt(), BLUE_))
        gap = always_redraw(lambda: Line(pl.p(t.get_value(), vt()), pl.p(t.get_value(), 10), color=WARM, stroke_width=7).set_z_index(4))
        self.add(circ, plates, rd)
        self.cap("An empty capacitor, a resistor and a 10 V source.")
        gl = lab("gap = voltage left for $R$", pl.p(.25, 10) + P(0, .32), 26, WARM).align_to(pl.p(.2, 0), LEFT)
        self.cap("At first the whole 10 V is across $R$. That {w|gap} drives the {w|current}.", FadeIn(pl), Create(goal), FadeIn(gl))
        self.add(gap, dot, curve, fl)
        self.settle()
        self.play(t.animate.set_value(1), run_time=3.5, rate_func=linear)
        self.cap("Less {w|gap}, less {w|current}, so the curve gets flatter.", t.animate(rate_func=linear).set_value(1.25))
        self.play(t.animate.set_value(5), run_time=6.5, rate_func=linear)
        go[0] = False
        self.settle()
        self.play(FadeOut(gl), run_time=.3)
        self.remove(gap)
        d1 = pl.dot(1, v(1), YEL, .12)
        g = VGroup(pl.dash((1, 0), (1, v(1)), YEL), pl.dash((0, v(1)), (1, v(1)), YEL), lab("63 %: 6.32 V", pl.p(1, v(1)) + P(.25, -.18), 28, YEL, RIGHT, 0))
        self.cap("After one time constant $\\tau = RC$ it is {y|63 %} of the way.", FadeIn(d1), Create(g))
        a = ValueTracker(0)

        def tan():
            x = a.get_value()
            hit = pl.p(x + 1, 10)
            return VGroup(Line(pl.p(x, v(x)), hit, color=GRN, stroke_width=5).set_z_index(5), pl.dot(x, v(x), GRN, .1), Dot(hit, radius=.1, color=GRN).set_z_index(6))
        tg = always_redraw(tan)
        self.settle()
        self.add(tg)
        self.cap("The starting {g|tangent} reaches 10 V exactly at $\\tau$.")
        br = always_redraw(lambda: VGroup(Line(pl.p(a.get_value(), 10) + P(0, .22), pl.p(a.get_value() + 1, 10) + P(0, .22), color=GRN, stroke_width=4), *[Line(pl.p(a.get_value() + k, 10) + P(0, .12), pl.p(a.get_value() + k, 10) + P(0, .32), color=GRN, stroke_width=4) for k in (0, 1)], lab("$g|\\tau$", pl.p(a.get_value() + .5, 10) + P(0, .48), 28)))
        self.play(FadeOut(g[2]), run_time=.3)
        self.add(br)
        self.cap("Slide the {g|tangent}. It always arrives one $\\tau$ later.")
        self.play(a.animate.set_value(2), run_time=4)
        self.end()


class ChargeSharing(V):
    title = "Sharing charge between two capacitors"

    def construct(self):
        base, H = -1.95, .3
        s = ValueTracker(0)
        v1 = lambda: 8 + 4 * np.exp(-s.get_value())
        v2 = lambda: 8 - 8 * np.exp(-s.get_value())
        W = 1.45
        x1, x2 = -5.6, -1.6
        w1, w2 = 2 * W, W
        top = base + 12.6 * H

        def tank(x, w):
            return VGroup(wire_([P(x, top), P(x, base), P(x + w, base), P(x + w, top)], WHITE_, 5)).set_z_index(5)
        liq = always_redraw(lambda: VGroup(*[Rectangle(width=w, height=max(v(), .001) * H, stroke_width=0, fill_color=VIO, fill_opacity=.6).move_to(P(x + w / 2, base), aligned_edge=DOWN) for x, w, v in ((x1, w1, v1), (x2, w2, v2))]))
        pipe = Rectangle(width=x2 - x1 - w1, height=.22, stroke_width=0, fill_color=VIO, fill_opacity=.6).move_to(P((x1 + w1 + x2) / 2, base + .16))
        po = VGroup(*[Line(P(x1 + w1, base + .16 + d), P(x2, base + .16 + d), color=WHITE_, stroke_width=4) for d in (-.14, .14)])
        valve = Line(P((x1 + w1 + x2) / 2, base - .12), P((x1 + w1 + x2) / 2, base + .44), color=WARM, stroke_width=9).set_z_index(6)
        openg = [Line(P(x, base + .05), P(x, base + .27), color="#8070A1", stroke_width=9).set_z_index(6) for x in (x1 + w1, x2)]
        tk = VGroup(tank(x1, w1), tank(x2, w2))
        ax = VGroup(*[VGroup(Line(P(x1 - .12, base + k * H), P(x1, base + k * H), color=DIM, stroke_width=3), lab(f"{k} V", P(x1 - .18, base + k * H), 26, BLUE_, LEFT, 0)) for k in (0, 4, 8, 12)])
        names = VGroup(lab("2 µF", P(x1 + w1 / 2, base - .33), 28), lab("1 µF", P(x2 + w2 / 2, base - .33), 28))
        n1 = live(lambda: f"{num(v1())} V", x1 + w1 / 2, 2.05, 30, BLUE_)
        n2 = live(lambda: f"{num(v2())} V", x2 + w2 / 2, 2.05, 30, BLUE_)
        self.add(liq, tk, ax, names, po, valve)
        self.cap("Draw a capacitor as a tank: width is {t|capacitance}, height is {b|voltage}.")
        q1 = live(lambda: f"{num(2 * v1())} µC", x1 + w1 / 2, base + 1.15, 30, WHITE_)
        q2 = live(lambda: f"{num(v2())} µC", x2 + w2 / 2, base + 1.15, 30, WHITE_)
        q1.add_updater(lambda m: m.set_z_index(7)), q2.add_updater(lambda m: m.set_z_index(7))
        self.settle()
        self.add(n1, n2, q1, q2)
        self.cap("Then the filled area is the {v|charge}: 2 × 12 = {v|24 µC}.")
        # energy bar
        E = lambda: v1() ** 2 + .5 * v2() ** 2
        ex, ey, sc = 1.35, .5, 4.7 / 144
        frame = Rectangle(width=4.7, height=.6, color=WIRE, stroke_width=3).move_to(P(ex + 2.35, ey)).set_z_index(5)
        bar = always_redraw(lambda: Rectangle(width=E() * sc, height=.6, stroke_width=0, fill_color=GRN, fill_opacity=.8).move_to(P(ex, ey), aligned_edge=LEFT))
        el_ = live(lambda: f"stored energy  {{g|{num(E(), 0)} µJ}}", ex, ey + .55, 30, WHITE_, "l")
        self.settle()
        self.add(bar, frame, el_)
        f1 = rich("$g|\\frac{1}{2}\\cdot 2\\cdot 12^2 = 144\\ \\mu\\mathrm{J}$", 30).move_to(P(ex, ey - .95)).align_to(P(ex, 0), LEFT)
        self.cap("The stored {g|energy} is 144 µJ.", FadeIn(f1))
        self.settle()
        self.play(FadeOut(f1), run_time=.3)
        self.cap("Open the valve. {v|Charge} moves until both levels match.", valve.animate.shift(UP * .55), FadeIn(pipe), *[FadeIn(g) for g in openg])
        self.play(s.animate(rate_func=linear).set_value(3.6), run_time=4.5)
        self.play(s.animate(rate_func=linear).set_value(9), run_time=1.2)
        lev = DashedLine(P(x1, base + 8 * H), P(x2 + w2, base + 8 * H), color=YEL, stroke_width=4, dash_length=.12).set_z_index(6)
        f2 = rich("$y|V = \\frac{24\\ \\mu\\mathrm{C}}{3\\ \\mu\\mathrm{F}} = 8\\ \\mathrm{V}$", 32).move_to(P(ex, 2.4)).align_to(P(ex, 0), LEFT)
        self.cap("The same {v|24 µC} now covers 3 µF of width: {y|8 V}.", Create(lev), FadeIn(f2))
        lost = Rectangle(width=48 * sc, height=.6, stroke_width=0, fill_color=WARM, fill_opacity=.55).move_to(P(ex + 96 * sc, ey), aligned_edge=LEFT)
        lt = lab("48 µJ heat", P(ex + 120 * sc, ey - .55), 28, WARM)
        f3 = rich("$g|\\frac{1}{2}\\cdot 3\\cdot 8^2 = 96\\ \\mu\\mathrm{J}$", 30).move_to(P(ex, ey - 1.3)).align_to(P(ex, 0), LEFT)
        self.cap("But {g|energy} fell to 96 µJ. The rest became {w|heat} on the way.", FadeIn(lost), FadeIn(lt), FadeIn(f3))
        self.cap("{v|Charge} is conserved, stored {g|energy} is not. Start from the charge.")
        self.end()


class LoadLine(V):
    title = "Where the circuit settles"

    def construct(self):
        Vs = ValueTracker(8)
        L, R_, T, B = -5.5, -2.3, 1.6, -1.6
        s, r, l = el("V", P(L, T), P(L, B)), el("R", P(L, T), P(R_, T)), el("LAMP", P(R_, T), P(R_, B))
        vq = lambda: (-1 + np.sqrt(1 + Vs.get_value())) ** 2     # v + 4*0.5*sqrt(v) = Vs
        iq = lambda: .5 * np.sqrt(vq())
        glow = always_redraw(lambda: VGroup(*[Circle(k, stroke_width=0, fill_color=YEL, fill_opacity=min(.9, .05 * vq() * iq() / 4 + .01)) for k in np.linspace(.42, 1.0, 7)]).move_to(P(R_, 0)).set_z_index(3.5))
        vs = live(lambda: f"{num(Vs.get_value())} V", L + .62, -.1, 28, BLUE_, "l")
        circ = VGroup(s, r, l, wire_([P(L, B), P(R_, B)]), lab("4 Ω", r.body, 28, WHITE_, UP, .14))
        for m in l.body[1:]:
            m.set_z_index(4)
        pl = Plot(P(.5, -2.0), 5.2, 4.2, (0, 16), (0, 4.2), "$b|v$ (V)", "$w|i$ (A)", xt=(0, 4, 8, 12, 16), yt=(0, 1, 2, 3, 4))
        self.add(circ, vs)
        fl = Flow([P(L, B), P(L, T), P(R_, T), P(R_, B)], lambda: 1.0 * iq(), .42, closed=True)
        self.cap("A lamp, fed through 4 Ω. How much {w|current} will flow?")
        lamp = pl.curve(lambda x: .5 * np.sqrt(x), 0, 16, YEL, 6, 200)
        ln = lab("lamp", pl.p(14.6, 2.2), 28, YEL)
        self.cap("The lamp heats up, so its own graph is a {y|curve}.", FadeIn(pl), Create(lamp), FadeIn(ln), run_time=1.2)
        src = always_redraw(lambda: pl.seg((Vs.get_value(), 0), (0, Vs.get_value() / 4), GRN, 6))
        s0 = pl.seg((8, 0), (0, 2), GRN, 6)
        sl = lab("source + 4 Ω", pl.p(1.8, 2.6), 28, GRN).align_to(pl.p(.7, 0), LEFT)
        eq = rich("$g|i=\\frac{V_s-v}{4}$", 32).move_to(pl.p(12, 3.75))
        self.cap("The source and 4 Ω allow only points on a {g|straight line}.", Create(s0), FadeIn(sl), FadeIn(eq), run_time=1.2)
        ends = VGroup(pl.dot(8, 0, GRN, .1), pl.dot(0, 2, GRN, .1))
        self.cap("No current: all 8 V left. No voltage: 8 V / 4 Ω = 2 A.", FadeIn(ends))
        op = always_redraw(lambda: VGroup(pl.dash((vq(), 0), (vq(), iq()), WHITE_), pl.dash((0, iq()), (vq(), iq()), WHITE_), pl.dot(vq(), iq(), WHITE_, .14)))
        rd = live(lambda: f"{{b|{num(vq())} V}},  {{w|{num(iq())} A}}", (L + R_) / 2, -2.25, 30)
        self.settle()
        self.remove(s0)
        self.add(src, op, rd, glow, fl)
        self.cap("Both share one {b|v} and one {w|i}, so they meet at the {t|crossing}.")
        self.settle()
        self.play(FadeOut(ends), FadeOut(sl), run_time=.3)
        self.cap("Raise the source to 15 V. The {g|line} slides, the crossing climbs.")
        self.play(Vs.animate.set_value(15), run_time=3.2)
        self.wait(.8)
        self.cap("Lower it to 3 V. The lamp goes dim.")
        self.play(Vs.animate.set_value(3), run_time=3.8)
        self.wait(1)
        self.cap("Wherever the two graphs cross is the {y|operating point}.")
        self.play(Vs.animate.set_value(8), run_time=2)
        self.end()
