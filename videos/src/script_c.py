from common import *


class Ladder(V):
    title = "The endless ladder"

    def construct(self):
        T, B, w, x0 = 1.9, -.6, 2.15, -5.5

        def sec(k, col=WHITE_, wc=WIRE):
            x = x0 + k * w
            op = float(np.clip(1.25 - .2 * max(k, 0), 0, 1))
            g = VGroup(el("R", P(x, T), P(x + w, T), col, wc), el("R", P(x + w, T), P(x + w, B), col, wc), wire_([P(x, B), P(x + w, B)], wc),
                       node(P(x + w, T), wc, .07), node(P(x + w, B), wc, .07))
            for m in g.family_members_with_points():
                if m.get_stroke_width() > 0:
                    m.set_stroke(opacity=op)
                elif not (m.get_fill_color().to_hex().upper() == BG):
                    m.set_fill(opacity=op)
            return g
        secs = [sec(k) for k in range(6)]
        lb = VGroup(lab("$R$", secs[0][0].body, 30, WHITE_, UP, .12), lab("$R$", secs[0][1].body, 30, WHITE_, LEFT, .12))
        terms = VGroup(term(P(x0, T)), term(P(x0, B)))
        xl = VGroup(arrow(P(-6.75, .65), P(-6.0, .65), YEL), lab("$y|x$", P(-6.4, 1.05), 38))
        self.add(*secs, terms, lb)
        self.cap("Every resistor is $R$. The ladder never ends.")
        self.cap("What resistance {y|x} do we see at the left end?", FadeIn(xl))
        # shift argument
        first = secs[0].copy()
        self.settle()
        self.cap("Take the first section away.", secs[0].animate.shift(P(-.0, 0)).set_opacity(0), FadeOut(lb), terms.animate.shift(RIGHT * w), FadeOut(xl), run_time=1.2)
        rest = VGroup(*secs[1:], terms)
        secs[0].set_opacity(0)
        self.remove(secs[0])
        full = [sec(k) for k in range(6)]
        self.settle()
        self.cap("Slide the rest over. It is the {y|same endless ladder}.")
        self.play(terms.animate.shift(LEFT * w), *[ReplacementTransform(secs[k + 1], full[k]) for k in range(5)], FadeIn(full[5]), run_time=2.2)
        xl2 = xl.copy()
        self.cap("So what is left also has resistance {y|x}.", FadeIn(xl2))
        # replace the tail
        hi = sec(0)
        frame = DashedVMobject(RoundedRectangle(width=10.6, height=3.6, corner_radius=.15, color=YEL, stroke_width=4), num_dashes=62).move_to(P(2.28, .65)).set_z_index(9)
        self.cap("So in the full ladder, all that follows the first section is {y|x}.", Create(frame))
        xr = x0 + w + 2.0
        bx = el("X", P(xr, T), P(xr, B), YEL)
        tail = VGroup(bx, wire_([P(x0 + w, T), P(xr, T)]), wire_([P(x0 + w, B), P(xr, B)]))
        xx = lab("$y|x$", bx.body, 36, YEL).set_z_index(6)
        lb2 = VGroup(lab("$R$", hi[0].body, 30, WHITE_, UP, .12), lab("$R$", hi[1].body, 30, WHITE_, LEFT, .12))
        self.settle()
        self.play(*[FadeOut(f) for f in full[1:]], FadeOut(frame), FadeIn(tail), FadeIn(xx), FadeIn(lb2), run_time=1.2)
        e1 = rich("$y|x = R + \\frac{R\\,x}{R+x}$", 40).move_to(P(3.4, 2.1))
        n1 = VGroup(lab("series", P(2.95, 1.3), 26, DIM), lab("parallel", P(4.75, 1.3), 26, DIM))
        self.cap("$R$ in series with ($R$ in parallel with {y|x}).", FadeIn(e1), FadeIn(n1))
        e2 = rich("$x^2 - R\\,x - R^2 = 0$", 36).move_to(P(3.4, .35))
        self.cap("Multiply out: a quadratic in {y|x}.", FadeIn(e2))
        e3 = rich("$y|x = \\frac{1+\\sqrt{5}}{2}\\,R \\approx 1.618\\,R$", 38).move_to(P(3.4, -.95))
        self.cap("Resistance is positive, so keep the {y|positive root}.", FadeIn(e3))
        self.cap("The endless ladder is worth {y|1.618 resistors}, the golden ratio.")
        self.end()


class Superposition(V):
    title = "Superposition: one source at a time"

    def construct(self):
        L, N, R_, T, B = -5.6, -2.9, -.5, 1.7, -1.6
        s, r1, r2 = el("V", P(L, T), P(L, B)), el("R", P(L, T), P(N, T)), el("R", P(N, T), P(N, B))
        cs = el("I", P(R_, B), P(R_, T))
        rails = VGroup(wire_([P(L, B), P(R_, B)]), wire_([P(N, T), P(R_, T)]), node(P(N, T)), node(P(N, B)), ground(P(N, B)))
        lv, lc = lab("12 V", s.body, 28, BLUE_, LEFT, .12), lab("2 A", cs.body, 28, WARM, RIGHT, .14)
        labs = VGroup(lab("4 Ω", r1.body, 28, WHITE_, UP, .14), lab("4 Ω", r2.body, 28, WHITE_, LEFT, .14))
        vq = lab("{b|v = ?}", P(N, T + .38), 30)
        vv = lambda t: lab(f"{{b|v = {t} V}}", P(N, T + .38), 30)
        self.add(s, r1, r2, cs, rails, lv, lc, labs, vq)
        self.cap("Two sources feed one node. What is the {b|voltage} there?")
        base, h, x1, x2, x3 = -2.05, .4, 2.3, 4.0, 5.9
        floor = Line(P(1.4, base), P(6.7, base), color=DIM, stroke_width=3)

        def bar(x, y, v, col):
            return VGroup(Rectangle(width=1.1, height=v * h, stroke_width=0, fill_color=col, fill_opacity=.8).move_to(P(x, base + y * h), aligned_edge=DOWN))
        # source 1 alone
        gap = VGroup(term(P(R_, .55)), term(P(R_, -.45)))
        gl = VGroup(wire_([P(R_, T), P(R_, .55)]), wire_([P(R_, B), P(R_, -.45)]))
        self.cap("Switch the current source off. 0 A means {t|a gap}.", FadeOut(cs), FadeOut(lc), FadeIn(gl), FadeIn(gap))
        f1 = Flow([P(L, B), P(L, T), P(N, T), P(N, B)], 1.1, .42, closed=True)
        self.settle()
        self.add(f1)
        v6, v4, v10 = vv(6), vv(4), vv(10)
        b1 = bar(x1, 0, 6, BLUE_)
        t1 = lab("6 V", P(x1, base + 6 * h + .28), 30, BLUE_)
        self.cap("The two 4 Ω resistors share the 12 V equally: {b|6 V}.", FadeOut(vq), FadeIn(v6), FadeIn(floor), GrowFromEdge(b1, DOWN), FadeIn(t1), FadeIn(lab("12 V only", P(x1 - .1, base - .33), 25, DIM)))
        # source 2 alone
        self.settle()
        f1.clear_updaters()
        self.remove(f1)
        sw = wire_([P(L, T), P(L, B)])
        self.cap("Now the other way round. 0 V means {t|a plain wire}.", FadeOut(s), FadeOut(lv), FadeIn(sw), FadeOut(gl), FadeOut(gap), FadeIn(cs), FadeIn(lc), FadeOut(v6), FadeIn(vq))
        fa = Flow([P(N, B), P(R_, B), P(R_, T), P(N, T), P(N, B)], .8, .42)
        fb = Flow([P(N, T), P(L, T), P(L, B), P(N, B)], .8, .42)
        self.settle()
        self.add(fa, fb)
        b2 = bar(x2, 0, 4, '#5F93B0')
        t2 = lab("4 V", P(x2, base + 4 * h + .28), 30, BLUE_)
        self.cap("2 A into 4 Ω beside 4 Ω, which is 2 Ω: 2 × 2 = {b|4 V}.", FadeOut(vq), FadeIn(v4), GrowFromEdge(b2, DOWN), FadeIn(t2), FadeIn(lab("2 A only", P(x2, base - .33), 25, DIM)))
        # both
        self.settle()
        for f in (fa, fb):
            f.clear_updaters()
            self.remove(f)
        c1, c2 = b1.copy(), b2.copy()
        t3 = lab("10 V", P(x3, base + 10 * h + .28), 32, YEL)
        self.cap("Both sources on: {y|add the two answers}.", FadeOut(sw), FadeIn(s), FadeIn(lv), FadeOut(v4), FadeIn(v10),
                 c1.animate.shift(RIGHT * (x3 - x1)), c2.animate.shift(P(x3 - x2, 6 * h)), run_time=1.6)
        fc = Flow([P(N, B), P(L, B), P(L, T), P(N, T)], .4, .42)
        fd = Flow([P(N, B), P(R_, B), P(R_, T), P(N, T)], 1.4, .42)
        fe = Flow([P(N, T), P(N, B)], 1.75, .42)
        self.add(fc, fd, fe)
        self.play(FadeIn(t3), FadeIn(lab("both", P(x3, base - .33), 25, DIM)), run_time=.4)
        ck = VGroup(lab("{w|0.5 A}", P(-3.65, T - .42), 26), lab("{w|2 A}", P(-1.7, T - .42), 26), lab("{w|2.5 A}", P(N + .3, -.35), 26, side=RIGHT, buff=0))
        ar = VGroup(arrow(P(-4.0, T - .78), P(-3.3, T - .78), w=5, tip=.2), arrow(P(-1.35, T - .78), P(-2.05, T - .78), w=5, tip=.2), arrow(P(N + .3, -.7), P(N + .3, -1.3), w=5, tip=.2))
        self.cap("Check the node: 0.5 A + 2 A in, 10 V / 4 Ω = 2.5 A out. {y|It agrees}.", FadeIn(ck), FadeIn(ar))
        self.end()


class MaxPower(V):
    title = "When does a load get the most power?"

    def construct(self):
        RL = ValueTracker(1)
        r = RL.get_value
        i = lambda x: 12 / (3 + x)
        p = lambda x: 144 * x / (3 + x) ** 2
        L, R_, T, B = -5.6, -2.5, 1.9, -1.1
        s, rt, rl = el("V", P(L, T), P(L, B)), el("R", P(L, T), P(R_, T)), el("R", P(R_, T), P(R_, B), GRN)
        a, b = P(R_ - .0, T), P(R_, B)
        circ = VGroup(s, rt, rl, wire_([P(L, B), P(R_, B)]), lab("12 V", s.body, 28, BLUE_, RIGHT, .12), lab("$R_{th}$ = 3 Ω", rt.body, 28, WHITE_, UP, .14), lab("$g|R_L$", rl.body, 30, GRN, LEFT, .14))
        box = DashedVMobject(RoundedRectangle(width=3.0, height=4.35, corner_radius=.15, color=DIM, stroke_width=3), num_dashes=44).move_to(P(-5.02, .62))
        fl = Flow([P(L, B), P(L, T), P(R_, T), P(R_, B)], lambda: .6 * i(r()), .42, closed=True)
        rr = live(lambda: f"{{g|{num(r())} Ω}}", R_ + .4, .3, 28, WHITE_, "l")
        self.add(circ, fl, rr)
        self.cap("A source with 3 Ω inside feeds a load $g|R_L$.")
        ro = [live(lambda: f"{{w|current {num(i(r()))} A}}", -5.9, -1.8, 28, WHITE_, "l"), live(lambda: f"{{b|load voltage {num(i(r()) * r())} V}}", -5.9, -2.35, 28, WHITE_, "l")]
        pl = Plot(P(.6, -2.0), 5.0, 4.2, (0, 12), (0, 14), "$g|R_L$ (Ω)", "$g|P$ (W)", xt=(0, 3, 6, 9, 12), yt=(0, 3, 6, 9, 12))
        pl[-2].move_to(pl.p(12, 0) + P(-.2, -.02) + P(0, .42))
        dot = always_redraw(lambda: pl.dot(r(), p(r()), GRN, .13))
        d1, d9 = pl.dot(1, 9, WHITE_, .09), pl.dot(9, 9, WHITE_, .09)
        self.settle()
        self.add(*ro, dot)
        self.cap("Small load: plenty of {w|current}, little {b|voltage}. {g|9 W}.", FadeIn(pl), FadeIn(lab("9 W", pl.p(1, 9) + P(.44, -.1), 25, GRN)))
        lo, hi = ValueTracker(1), ValueTracker(1)
        lo.add_updater(lambda m: m.set_value(min(m.get_value(), r())))
        hi.add_updater(lambda m: m.set_value(max(m.get_value(), r())))
        cv = always_redraw(lambda: pl.curve(p, lo.get_value(), hi.get_value(), GRN, 5))
        self.settle()
        self.add(lo, hi, d1, cv)
        self.cap("Turn the load up. The power climbs, then falls.")
        self.play(RL.animate.set_value(9), run_time=5)
        self.cap("Large load: plenty of {b|voltage}, little {w|current}. {g|9 W} again.", FadeIn(d9), FadeIn(lab("9 W", pl.p(9, 9) + P(.1, .38), 28, GRN)))
        rest = [pl.curve(p, 0, 1, GRN, 5), pl.curve(p, 9, 12, GRN, 5)]
        self.cap("The best point is in between.", *[Create(m) for m in rest])
        self.play(RL.animate.set_value(3), run_time=3)
        pk = VGroup(pl.dash((3, 0), (3, 12), YEL), pl.dash((0, 12), (3, 12), YEL))
        e = lab("{y|peak: 12 W}", pl.p(3, 12) + P(.1, .36), 30, side=RIGHT, buff=0)
        self.cap("The peak is at $y|R_L = R_{th}$, here {y|3 Ω}.", Create(pk), FadeIn(e))
        f = VGroup(rich("$b|V_L = \\frac{1}{2}\\cdot 12 = 6\\ \\mathrm{V}$", 30), rich("$y|P = 6\\cdot 2 = 12\\ \\mathrm{W}$", 30)).arrange(DOWN, buff=.2, aligned_edge=LEFT).move_to(pl.p(8.2, 5.0))
        self.cap("There the load takes exactly {b|half the voltage}.", FadeIn(f))
        self.end()


class Capacitor(V):
    title = "Charge and energy in a capacitor"

    def construct(self):
        q = ValueTracker(0)
        Q = q.get_value
        xl, wd, yt, yb = -5.75, 3.6, 1.35, -.05
        top = Rectangle(width=wd, height=.16, stroke_width=0, fill_color=WHITE_, fill_opacity=1).move_to(P(xl + wd / 2, yt))
        bot = top.copy().move_to(P(xl + wd / 2, yb))
        leads = VGroup(wire_([P(xl + wd / 2, yt), P(xl + wd / 2, yt + 1.05)]), wire_([P(xl + wd / 2, yb), P(xl + wd / 2, yb - 1.05)]))
        X = lambda k: xl + wd * (k + .5) / 12
        pls = [lab("+", P(X(k), yt + .27), 30, VIO, bold=True) for k in range(12)]
        mns = [lab("−", P(X(k), yb - .27), 30, VIO, bold=True) for k in range(12)]
        flds = [arrow(P(X(k), yt - .15), P(X(k), yb + .15), BLUE_, 3, .14).set_opacity(.55) for k in range(12)]
        order = [5, 6, 4, 7, 3, 8, 2, 9, 1, 10, 0, 11]
        ch = always_redraw(lambda: VGroup(*[m for j, k in enumerate(order) if Q() >= 2 * j + 1 for m in (pls[k], mns[k], flds[k])]))
        r1 = live(lambda: f"{{v|q = {num(Q(), 0)} µC}}", xl + .1, -1.75, 30, WHITE_, "l")
        r2 = live(lambda: f"{{b|v = {num(Q() / 2)} V}}", xl + 2.1, -1.75, 30, WHITE_, "l")
        c0 = lab("$C$ = 2 µF", P(xl + wd + .85, .65), 28)
        self.add(leads, top, bot, c0, r1, r2, ch)
        self.cap("Two plates. Move {v|charge} from the bottom one to the top one.")
        self.play(q.animate(rate_func=linear).set_value(4), run_time=1.5)
        pl = Plot(P(.7, -2.0), 4.9, 4.0, (0, 24), (0, 12), "", "$b|v$ (V)", xt=(0, 6, 12, 18, 24), yt=(0, 3, 6, 9, 12))
        xlab = lab("$v|q$ (µC)", pl.p(24, 0) + P(.45, .32), 24, DIM)
        ln = always_redraw(lambda: pl.seg((0, 0), (max(Q(), .01), max(Q(), .01) / 2), BLUE_, 6))
        dt = always_redraw(lambda: pl.dot(Q(), Q() / 2, BLUE_, .12))
        self.settle()
        self.play(FadeIn(pl), FadeIn(xlab), run_time=.5)
        self.add(ln, dt)
        self.cap("Twice the {v|charge}, twice the {b|voltage}: $b|v = q/C$, a straight line.")
        self.play(q.animate(rate_func=linear).set_value(24), run_time=4)

        def strip(k, op=.75):
            v = (k + .5)          # mean voltage of the k-th 2 uC portion, in volts
            a, b = pl.p(2 * k, 0), pl.p(2 * k + 2, v)
            return Rectangle(width=b[0] - a[0] - .03, height=b[1] - a[1], stroke_width=0, fill_color=GRN, fill_opacity=op).move_to((a + b) / 2).set_z_index(2)
        st = [strip(k) for k in range(12)]
        t1 = lab("cheap", pl.p(3, 1.5) + P(-.1, .55), 26, GRN)
        self.cap("Lifting a little charge costs {g|energy} $g|v\\,\\Delta q$: one thin strip.", FadeIn(st[1]), FadeIn(t1))
        t2 = lab("costly", pl.p(19, 10.5) + P(-.75, .12), 26, GRN)
        self.cap("The fuller the plates, the taller the strip.", FadeIn(st[10]), FadeIn(t2))
        self.settle()
        self.play(FadeOut(t1), FadeOut(t2), LaggedStart(*[FadeIn(st[k]) for k in range(12) if k not in (1, 10)], lag_ratio=.15), run_time=1.6)
        tri = Polygon(pl.p(0, 0), pl.p(24, 0), pl.p(24, 12), stroke_width=0, fill_color=GRN, fill_opacity=.6).set_z_index(2)
        side = VGroup(lab("{b|12 V}", pl.p(24, 6) + P(.15, 0), 26, side=RIGHT, buff=0).rotate(0))
        side.move_to(pl.p(24, 12) + P(.25, .38))
        self.cap("All the strips together fill a {g|triangle}.", *[FadeOut(m) for m in st], FadeIn(tri), Create(pl.dash((24, 0), (24, 12), DIM)), FadeIn(side))
        e = rich("$g|W=\\frac{1}{2}\\,Q\\,V$", 34).move_to(pl.p(6.6, 11.4))
        e2 = rich("$g|\\frac{1}{2}\\cdot 24\\cdot 12 = 144\\ \\mu\\mathrm{J}$", 28).move_to(pl.p(8.2, 8.7))
        self.cap("Its area is the stored energy: {g|half of base times height}.", FadeIn(e), FadeIn(e2))
        self.end()
