from common import *


class Inductor(V):
    title = "A coil resists change"

    def construct(self):
        # 10 mH; t in ms, i in A, v in V, energy in mJ
        i = lambda t: 1.5 * t if t < 2 else (3.0 if t < 4 else (3 - 3 * (t - 4) if t < 5 else 0.0))
        v = lambda t: 0.0 if t <= 0 else (15.0 if t < 2 else (0.0 if t < 4 else (-30.0 if t < 5 else 0.0)))
        W = lambda t: .5 * 10 * i(t) ** 2
        t = ValueTracker(0)
        T_ = t.get_value
        L, R_, T, B = -5.9, -3.7, 1.9, -1.5
        s, l = el("I", P(L, B), P(L, T)), el("L", P(R_, T), P(R_, B))
        glow = always_redraw(lambda: VGroup(*[Ellipse(width=.3 + .09 * k, height=1.5 + .09 * k, stroke_width=0, fill_color=GRN, fill_opacity=.045 * i(T_()) / 3) for k in range(12)]).move_to(P(R_ + .08, .2)).set_z_index(3.5))
        l.body[1].set_z_index(4)
        circ = VGroup(s, l, wire_([P(L, T), P(R_, T)]), wire_([P(L, B), P(R_, B)]), lab("10 mH", l.body, 28, WHITE_, LEFT, .2))
        fl = Flow([P(L, B), P(L, T), P(R_, T), P(R_, B)], lambda: .55 * i(T_()) if go[0] else 0, .42, closed=True)
        go = [False]
        pm = VGroup(lab("+", P(R_ + .35, 1.2), 34, BLUE_), lab("−", P(R_ + .35, -.85), 34, BLUE_))
        ri = live(lambda: f"{{w|{num(i(T_()))} A}}", (L + R_) / 2, T + .3, 28)
        rv = live(lambda: f"{{b|{num(v(T_()), 0)} V}}", R_ + .4, .16, 28, WHITE_, "l")
        # energy bar
        ex, eb, eh = -1.75, -1.5, 3.4
        fr = Rectangle(width=.55, height=eh, color=WIRE, stroke_width=3).move_to(P(ex, eb), aligned_edge=DOWN).set_z_index(5)
        br = always_redraw(lambda: Rectangle(width=.55, height=max(W(T_()) / 45 * eh, .001), stroke_width=0, fill_color=GRN, fill_opacity=.8).move_to(P(ex, eb), aligned_edge=DOWN))
        re_ = live(lambda: f"{{g|{num(W(T_()), 0)} mJ}}", ex, eb - .42, 28)
        el_ = lab("energy", P(ex, T + .3), 26, GRN)
        p1 = Plot(P(.75, .55), 4.9, 1.75, (0, 6), (0, 3.5), "", "$w|i$ (A)", xt=[(k, "") for k in range(1, 7)], yt=(0, 1, 2, 3))
        p2 = Plot2(P(.75, -2.3), 4.9, 2.0, (0, 6), (-30, 18), "$t$ (ms)", "", xt=range(0, 7), yt=((-30, "−30"), 0, 15))
        yl = lab("$b|v$ (V)", p2.o + P(.2, 2.3), 24, side=RIGHT, buff=0)
        ci = always_redraw(lambda: VGroup(*[p1.seg((a, i(a)), (min(b, T_()), i(min(b, T_()))), WARM, 6) for a, b in ((0, 2), (2, 4), (4, 5), (5, 6)) if T_() > a + 1e-3], p1.dot(T_(), i(T_()), WARM)))

        def vc():
            pts = [(0, 0)]
            for a, b, y in ((0, 2, 15), (2, 4, 0), (4, 5, -30), (5, 6, 0)):
                if T_() > a + 1e-3:
                    pts += [(a, y), (min(b, T_()), y)]
            return VGroup(wire_([p2.p(*q) for q in pts], BLUE_, 6).set_z_index(3), p2.dot(*pts[-1], BLUE_))
        cv = always_redraw(vc)
        self.add(circ, fl, glow, ri)
        self.cap("A coil, and a source that sets the {w|current} through it.")
        self.cap("Raise the {w|current} steadily: 3 A in 2 ms.", FadeIn(p1), FadeIn(p2), FadeIn(yl), FadeIn(pm), FadeIn(fr), FadeIn(el_))
        self.settle()
        self.add(ci, cv, rv, br, re_)
        go[0] = True
        self.play(t.animate.set_value(1.9999), run_time=4, rate_func=linear)
        go[0] = False
        eq = rich("$b|v = L\\,\\frac{di}{dt} = 10\\ \\mathrm{mH}\\cdot\\frac{3\\ \\mathrm{A}}{2\\ \\mathrm{ms}} = 15\\ \\mathrm{V}$", 27).move_to(p2.p(3.3, -16))
        self.cap("The coil pushes back with a steady {b|15 V}: $b|L$ times the slope.", FadeIn(eq))
        self.settle()
        go[0] = True
        self.cap("Hold the {w|current} at 3 A. No change, so {b|no voltage}.", FadeOut(eq), t.animate(rate_func=linear).set_value(2.3))
        self.play(t.animate.set_value(3.9999), run_time=3.2, rate_func=linear)
        ew = rich("$g|W = \\frac{1}{2}L\\,i^2 = 45\\ \\mathrm{mJ}$", 30).move_to(P(ex - .1, 2.85))
        self.cap("The {g|energy} in its magnetic field is still there: {g|45 mJ}.", FadeIn(ew))
        self.cap("Now bring the {w|current} down twice as fast, in 1 ms.", FadeOut(ew))
        self.play(t.animate.set_value(4.9999), run_time=3.2, rate_func=linear)
        go[0] = False
        eq2 = rich("$b|10\\ \\mathrm{mH}\\cdot\\frac{-3\\ \\mathrm{A}}{1\\ \\mathrm{ms}} = -30\\ \\mathrm{V}$", 22).move_to(p2.p(2.0, -16))
        self.cap("The {b|voltage} flips: the coil pushes to keep the {w|current} going.", FadeIn(eq2))
        self.cap("Its {g|energy} went back into the circuit.", t.animate(rate_func=linear).set_value(6), run_time=1.2)
        self.cap("A coil's {b|voltage} follows the slope of the {w|current}, not its size.")
        self.end()


class RLSwitch(V):
    title = "Switching a coil on and off"

    def construct(self):
        # 12 V, 4 ohm, 8 mH: tau 2 ms, final 3 A. x = t/tau, the switch goes over at x = 5
        on = [False]
        X = ValueTracker(0)
        x_ = X.get_value
        I5 = 3 * (1 - np.exp(-5))
        i = lambda x: 3 * (1 - np.exp(-x)) if x <= 5 else I5 * np.exp(-(x - 5))
        vl = lambda x: 12 * np.exp(-x) if x <= 5 else -4 * I5 * np.exp(-(x - 5))
        L, cx, R_, T, B = -6.1, -4.35, -1.75, 1.8, -1.7
        ca, cb, c = P(cx - .85, T), P(cx - .55, T - 1.0), P(cx, T)
        s, r, l = el("V", P(L, T), P(L, B)), el("R", c, P(R_, T)), el("L", P(R_, T), P(R_, B))
        ends = VGroup(term(ca), term(cb), node(c, WHITE_, .08))
        circ = VGroup(s, r, l, wire_([P(L, T), ca]), wire_([cb, P(cb[0], B)]), wire_([P(L, B), P(R_, B)]), node(P(cb[0], B), WHITE_, .07), ends,
                      lab("12 V", s.body, 28, BLUE_, RIGHT, .1), lab("4 Ω", r.body, 28, WHITE_, UP, .14), lab("8 mH", l.body, 28, WHITE_, LEFT, .14))
        circ[8].move_to(P(L + .47, .92))
        an = ValueTracker(135)
        th = lambda: np.deg2rad(an.get_value())
        bl = always_redraw(lambda: blade(c, c + P(.85 * np.cos(th()), .85 * np.sin(th())) if an.get_value() < 200 else cb))
        pm = VGroup(lab("+", P(R_ + .35, .95), 34, BLUE_), lab("−", P(R_ + .35, -.85), 34, BLUE_))
        rv = live(lambda: f"{{b|{num(vl(x_()) if on[0] else 0)} V}}", R_ + .32, .05, 28, WHITE_, "l")
        ri = live(lambda: f"{{w|{num(i(x_()))} A}}", -3.0, T - .75, 28)
        ar = arrow(P(-3.5, T - .4), P(-2.5, T - .4), w=5, tip=.2)
        self.add(circ, bl, rv, pm)
        self.cap("A 12 V source, 4 Ω and a coil. The switch is open.")
        xt = ((0, "0"), (1, "$\\tau$"), (5, "$5\\tau$"), (6, "$6\\tau$"), (10, "$10\\tau$"))
        p1 = Plot(P(1.0, .55), 4.8, 1.75, (0, 10), (0, 3.4), "", "$w|i$ (A)", xt=[(k, "") for k, _ in xt[1:]], yt=(0, 1, 2, 3))
        p2 = Plot2(P(1.0, -2.3), 4.8, 2.1, (0, 10), (-13, 13), "$t$", "", xt=xt, yt=((-12, "−12"), 0, 12))
        yl = lab("$b|v_L$ (V)", p2.o + P(.25, 2.25), 24, side=RIGHT, buff=0)
        ci = always_redraw(lambda: VGroup(p1.curve(i, 0, max(x_(), .001), WARM, 6), p1.dot(x_(), i(x_()), WARM)))

        def vcur():
            x = x_()
            g = VGroup(p2.curve(vl, 0, min(max(x, .001), 5), BLUE_, 6), p2.dot(x, vl(x), BLUE_))
            if x > 5:
                g.add(p2.seg((5, vl(5)), (5, -4 * I5), BLUE_, 4), p2.curve(vl, 5.0001, max(x, 5.001), BLUE_, 6))
            return g
        cv = always_redraw(vcur)
        lp1 = [P(L, B), P(L, T), P(R_, T), P(R_, B)]
        lp2 = [P(cb[0], B), cb, c, P(R_, T), P(R_, B)]
        f1 = Flow(lp1, lambda: .6 * i(x_()) * mv[0], .42, closed=True)
        mv = [1]
        self.cap("Close it. At first the coil takes all {b|12 V} and the {w|current} is still zero.", an.animate.set_value(180), FadeIn(p1), FadeIn(p2), FadeIn(yl))
        on[0] = True
        self.add(ci, cv, f1, ri, ar)
        self.settle()
        self.play(X.animate.set_value(1), run_time=2.2, rate_func=linear)
        mv[0] = 0
        g = VGroup(p1.dash((1, 0), (1, i(1)), YEL), p1.dash((0, i(1)), (1, i(1)), YEL), p1.dot(1, i(1), YEL), lab("63 %: 1.9 A", p1.p(1.35, 1.5), 26, YEL, RIGHT, 0))
        self.cap("After $y|\\tau = L/R$ = 2 ms the {w|current} is {y|63 %} of the way.", FadeIn(g))
        self.settle()
        mv[0] = 1
        self.play(FadeOut(g), run_time=.3)
        self.cap("As it grows, 4 Ω takes more volts and the coil is left with {b|fewer}.")
        self.play(X.animate.set_value(5), run_time=5, rate_func=linear)
        go = p1.dash((0, 3), (10, 3), WARM)
        self.cap("It levels off at 12 V / 4 Ω = {w|3 A}. The coil is now just wire.", FadeIn(go))
        self.settle()
        f2 = Flow(lp2, lambda: .6 * i(x_()) * mv[0], .42, closed=True)
        self.remove(f1)
        mv[0] = 0
        self.play(an.animate.set_value(199), run_time=.3)
        X.set_value(5.0002)
        an.set_value(230)
        self.add(f2)
        self.cap("Swap the source for a plain wire. The {w|current} cannot jump.")
        a2 = lab("same direction", P(-3.0, T - 1.2), 26, WARM)
        self.cap("It keeps flowing the {w|same way}, now pushed by the coil.", FadeIn(a2))
        jump = lab("sign flips", p2.p(5.7, 6), 26, BLUE_, RIGHT, 0)
        self.cap("So the coil's {b|voltage flips}: from about 0 to {b|−12 V}.", FadeIn(jump))
        self.settle()
        mv[0] = 1
        self.cap("The stored energy heats 4 Ω and the {w|current} fades, same $y|\\tau$.")
        self.play(X.animate.set_value(10), run_time=5.5, rate_func=linear)
        self.end()


class FirstOrder(V):
    title = "One formula for every first-order circuit"

    def construct(self):
        a, z, tau = ValueTracker(2), ValueTracker(10), ValueTracker(2)
        A, Z, U = a.get_value, z.get_value, tau.get_value
        x = lambda t: Z() + (A() - Z()) * np.exp(-t / U())
        D = ValueTracker(0)
        pl = Plot(P(-5.9, -2.1), 7.2, 4.1, (0, 10), (0, 14), "$t$ (ms)", "$x$", xt=range(0, 11, 2), yt=(0, 2, 4, 6, 8, 10, 12))
        cur = always_redraw(lambda: pl.curve(x, 0, max(D.get_value(), .001), WHITE_, 6))
        tip = always_redraw(lambda: pl.dot(D.get_value(), x(D.get_value()), WHITE_))
        self.add(pl, cur, tip)
        self.cap("One capacitor or one inductor, steady sources: {b|v} and {w|i} move like this.")
        self.play(D.animate.set_value(10), run_time=4, rate_func=linear)
        self.settle()
        self.remove(tip)
        st = always_redraw(lambda: pl.dot(0, A(), WARM, .14))
        en = always_redraw(lambda: pl.dash((0, Z()), (10, Z()), BLUE_, 4))
        tm = always_redraw(lambda: VGroup(Line(pl.p(0, 0) + P(0, .13), pl.p(U(), 0) + P(0, .13), color=YEL, stroke_width=6), pl.dash((U(), 0), (U(), x(U())), YEL), pl.dot(U(), x(U()), YEL)))
        X0, dx = 2.75, 1.65 if LANG == "tr" else 1.35            # room for the Turkish word
        r1 = VGroup(lab("start", P(X0, 1.35), 28, WARM, RIGHT, 0), live(lambda: f"$w|x(0^+)$ {{w|= {num(A())}}}", X0 + dx, 1.26, 28, WHITE_, "l"))
        r2 = VGroup(lab("end", P(X0, .7), 28, BLUE_, RIGHT, 0), live(lambda: f"$b|x(\\infty)$ {{b|= {num(Z())}}}", X0 + dx, .61, 28, WHITE_, "l"))
        r3 = VGroup(lab("pace", P(X0, .05), 28, YEL, RIGHT, 0), live(lambda: f"$y|\\tau$ {{y|= {num(U())} ms}}", X0 + dx, -.04, 28, WHITE_, "l"))
        self.add(st)
        self.cap("Three numbers fix the whole curve. Where it {w|starts}, just after $t = 0$.", FadeIn(r1[0]))
        self.add(r1[1])
        self.cap("Where it {b|ends}, after a long time.", FadeIn(r2[0]), FadeIn(en))
        self.add(r2[1])
        self.cap("And how slowly it moves: the {y|time constant}, $y|RC$ or $y|L/R$.", FadeIn(r3[0]), FadeIn(tm))
        self.add(r3[1])
        gaps = VGroup(*[Line(pl.p(2 * k, x(2 * k)), pl.p(2 * k, 10), color=VIO, stroke_width=8).set_z_index(4) for k in range(5)])
        gl = VGroup(*[lab(num(10 - x(2 * k), 2 if k else 0), pl.p(2 * k, 10) + P(.02 if k else .3, .27), 24, VIO) for k in range(5)])
        self.settle()
        self.play(LaggedStart(*[AnimationGroup(Create(m), FadeIn(n)) for m, n in zip(gaps, gl)], lag_ratio=.35), run_time=.1 + 2)
        self.cap("Watch the {v|gap} to the end. Every $y|\\tau$ divides it by $e$ = 2.72.")
        f = rich("$x(t) = $ $b|x(\\infty)$ $+\\;$ $v|[\\,x(0^+)-x(\\infty)\\,]$ $e^{-t/\\tau}$", 27).move_to(P(4.45, -1.35))
        fl = VGroup(lab("end", P(4.02, -1.9), 24, BLUE_), lab("first gap", P(5.35, -1.9), 24, VIO))
        f.move_to(P(4.02, 2.55))
        fl[0].next_to(f[1], DOWN, buff=.14)
        fl[1].next_to(f[3], DOWN, buff=.14)
        self.cap("So the value is the {b|end}, plus a {v|gap} that shrinks.", FadeIn(f), FadeIn(fl))
        self.settle()
        self.play(FadeOut(gaps), FadeOut(gl), run_time=.3)
        self.cap("Move the {w|start} above the {b|end}. Same formula, and now it falls.")
        self.play(a.animate.set_value(13), run_time=2.4)
        self.cap("Move the {b|end}. The curve goes there instead.")
        self.play(z.animate.set_value(5), run_time=2.2)
        self.cap("Make $y|\\tau$ longer. Same start, same end, only slower.")
        self.play(tau.animate.set_value(4), run_time=2.2)
        self.cap("Find {w|start}, {b|end} and $y|\\tau$, and the answer is written down.")
        self.end()


class Pulse(V):
    title = "A pulse into an RC circuit"

    def construct(self):
        # 10 V pulse, tau = 1 ms (1 kohm, 1 uF); widths 5 ms and 0.5 ms
        def vc(t, w):
            return 10 * (1 - np.exp(-t)) if t <= w else 10 * (1 - np.exp(-w)) * np.exp(-(t - w))
        L, R_, T, B = -5.9, -3.1, 1.7, -1.5
        s, r, c = el("V", P(L, T), P(L, B)), el("R", P(L, T), P(R_, T)), el("C", P(R_, T), P(R_, B))
        t, w = ValueTracker(0), [5.0]
        t_ = t.get_value
        vin = lambda: 10 if 0 < t_() < w[0] else 0
        cv = lambda: vc(t_(), w[0])
        circ = VGroup(s, r, c, wire_([P(L, B), P(R_, B)]), lab("1 kΩ", r.body, 28, WHITE_, UP, .14), lab("1 µF", c.body, 28, WHITE_, LEFT, .12))
        rs = live(lambda: f"{{t|{num(vin(), 0)} V}}", L + .62, .02, 28, WHITE_, "l")
        rc = live(lambda: f"{{b|{num(cv())} V}}", R_ + .55, .02, 28, WHITE_, "l")
        plates = always_redraw(lambda: VGroup(*[lab(ch, P(R_ - .3 + .2 * k, y), 26, VIO) for k in range(4) if cv() > 2.2 * k + .8 for ch, y in (("+", .46), ("−", -.16 - .1))]).set_z_index(6))
        fl = Flow([P(L, B), P(L, T), P(R_, T), P(R_, B)], lambda: .28 * (vin() - cv()) * mv[0], .42, closed=True)
        mv = [1]
        self.add(circ, rs, rc, plates, fl)
        xt = range(0, 11, 2)
        p1 = Plot(P(.1, .75), 5.6, 1.7, (0, 10), (0, 11), "", "volts", xt=[(k, "") for k in xt], yt=(0, 5, 10))
        p2 = Plot(P(.1, -2.05), 5.6, 1.7, (0, 10), (0, 11), "$t$ (ms)", "", xt=xt, yt=(0, 5, 10))

        def pulse(p, w):
            return VGroup(wire_([p.p(0, 0), p.p(0, 10), p.p(w, 10), p.p(w, 0), p.p(10, 0)], WHITE_, 4).set_stroke(opacity=.65)).set_z_index(2)
        q1, q2 = pulse(p1, 5), pulse(p2, .5)
        n1, n2 = lab("wide: 5 ms", p1.p(5.35, 9), 26, WHITE_, RIGHT, 0), lab("narrow: 0.5 ms", p2.p(.95, 9), 26, WHITE_, RIGHT, 0)
        tb = VGroup(Line(p1.p(0, 0) + P(0, .11), p1.p(1, 0) + P(0, .11), color=YEL, stroke_width=6).set_z_index(5), lab("$y|\\tau$", p1.p(1, 0) + P(.2, .2), 28))
        self.cap("The source jumps to 10 V, stays a while, then drops back to 0 V.", FadeIn(p1), FadeIn(q1), FadeIn(n1))
        self.cap("The circuit has its own pace: $y|\\tau = RC$ = {y|1 ms}.", FadeIn(tb))
        cu = lambda p, w: p.curve(lambda u: vc(u, w), 0, max(min(t_(), 10), .001), BLUE_, 6)
        c1 = always_redraw(lambda: VGroup(cu(p1, 5), p1.dot(t_(), vc(t_(), 5), BLUE_)))
        self.settle()
        self.add(c1)
        self.cap("A pulse of $5\\tau$: the {b|capacitor} has time to fill, to {b|9.9 V}.")
        self.play(t.animate.set_value(5), run_time=5, rate_func=linear)
        self.cap("Pulse over: 0 V is a plain wire, and the {v|charge} runs back.")
        self.play(t.animate.set_value(10), run_time=4.5, rate_func=linear)
        self.settle()
        c1.clear_updaters()
        w[0] = .5
        t.set_value(0)
        c2 = always_redraw(lambda: VGroup(cu(p2, .5), p2.dot(t_(), vc(t_(), .5), BLUE_)))
        self.cap("Now a pulse of only half a $y|\\tau$, just as tall.", FadeIn(p2), FadeIn(q2), FadeIn(n2))
        self.settle()
        self.add(c2)
        self.play(t.animate.set_value(.5), run_time=2.2, rate_func=linear)
        mv[0] = 0
        pk = lab("3.9 V", p2.p(.75, vc(.5, .5)) + P(.12, .12), 28, YEL, RIGHT, 0)
        dt = p2.dot(.5, vc(.5, .5), YEL)
        self.cap("It ends early. The {b|capacitor} only got to {y|3.9 V}.", FadeIn(pk), FadeIn(dt))
        eq = rich("$y|10\\,(1-e^{-0.5}) = 3.9\\ \\mathrm{V}$", 30).move_to(p2.p(6.6, 5.4))
        self.cap("The discharge starts from {y|where it got to}, not from 10 V.", FadeIn(eq))
        self.settle()
        mv[0] = 1
        self.play(t.animate.set_value(10), run_time=4, rate_func=linear)
        self.cap("Much wider than $y|\\tau$: nearly a copy. Much narrower: a low, smeared bump.")
        self.end()
