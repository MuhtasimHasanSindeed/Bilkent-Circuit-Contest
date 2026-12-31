from common import *
from scipy.optimize import brentq

L_, C_ = 10e-3, 1e-6                 # shared by the LC and RLC scenes: w0 = 10 000 rad/s, sqrt(L/C) = 100 ohm
W0 = 1 / np.sqrt(L_ * C_)


def natural(R, x):
    """v_C / V0 of a series RLC discharging from rest, x = w0 t."""
    z = R / 2 / np.sqrt(L_ / C_)
    if abs(z - 1) < 1e-4:
        return (1 + x) * np.exp(-x)
    if z < 1:
        d = np.sqrt(1 - z * z)
        return np.exp(-z * x) * (np.cos(d * x) + z / d * np.sin(d * x))
    d = np.sqrt(z * z - 1)
    a, b = -z + d, -z - d
    return (b * np.exp(a * x) - a * np.exp(b * x)) / (b - a)


def plates_(x, y, v, n=4, lv=2.2, dx=.2):
    """Charge marks on a capacitor standing in a vertical wire; the sign follows v."""
    up, dn = ("+", "−") if v >= 0 else ("−", "+")
    return VGroup(*[lab(ch, P(x + (k - (n - 1) / 2) * dx, y + s), 26, VIO) for k in range(n) if abs(v) > lv * k + .8 for ch, s in ((up, .31), (dn, -.31))]).set_z_index(6)


class LCEnergy(V):
    title = "A capacitor and a coil trade energy"

    def construct(self):
        TT = 2 * np.pi / W0 * 1e3                      # period in ms = 0.628
        x = ValueTracker(0)                            # angle w0 t
        X = x.get_value
        v, i = (lambda a: 10 * np.cos(a)), (lambda a: 100 * np.sin(a))       # V, mA
        A, R_, T, B = -5.7, -2.7, 2.2, -.55
        c, l = el("C", P(A, T), P(A, B)), el("L", P(R_, T), P(R_, B))
        cy = (T + B) / 2
        l.body[1].set_z_index(4)
        glow = always_redraw(lambda: VGroup(*[Ellipse(width=.3 + .09 * k, height=1.5 + .09 * k, stroke_width=0, fill_color=GRN, fill_opacity=.05 * (i(X()) / 100) ** 2) for k in range(12)]).move_to(P(R_ + .08, cy)).set_z_index(3.5))
        circ = VGroup(c, l, wire_([P(A, T), P(R_, T)]), wire_([P(A, B), P(R_, B)]), lab("1 µF", c.body, 28, WHITE_, RIGHT, .12), lab("10 mH", l.body, 28, WHITE_, LEFT, .14))
        pl_ = always_redraw(lambda: plates_(A, cy, v(X())))
        fl = Flow([P(A, B), P(A, T), P(R_, T), P(R_, B)], lambda: 1.7 * np.sin(X()) if mv[0] else 0, .42, closed=True)
        mv = [False]
        # energy bars, 50 uJ in total
        bx, bw, ys = -5.55, 3.6, (-1.25, -1.8, -2.35)
        E = [lambda: 50 * np.cos(X()) ** 2, lambda: 50 * np.sin(X()) ** 2, lambda: 50.0]
        cols = (GRN, "#4FA98A", YEL)
        fr = VGroup(*[Rectangle(width=bw, height=.36, color=WIRE, stroke_width=3).move_to(P(bx, y), aligned_edge=LEFT).set_z_index(5) for y in ys])
        br = always_redraw(lambda: VGroup(*[Rectangle(width=max(E[k]() / 50 * bw, .001), height=.36, stroke_width=0, fill_color=cols[k], fill_opacity=.8).move_to(P(bx, ys[k]), aligned_edge=LEFT) for k in range(3)]))
        bn = VGroup(*[lab(n, P(bx - .15, y), 26, q, LEFT, 0) for n, y, q in zip(("$C$", "$L$", "sum"), ys, (GRN, GRN, YEL))])
        br_ = [live(lambda k=k: f"{{{'ggy'[k]}|{num(E[k](), 0)} µJ}}", bx + bw + .15, ys[k] - .09, 26, WHITE_, "l") for k in range(3)]
        self.add(circ, pl_, glow, fl)
        self.cap("A capacitor charged to {b|10 V}, joined to a coil. No {w|current} yet.")
        q = np.pi / 2
        xt = [(0, "0"), (q, "¼"), (2 * q, "½"), (3 * q, "¾"), (4 * q, "1"), (6 * q, "1½")]
        p1 = Plot2(P(.75, .6), 4.8, 1.9, (0, 3 * np.pi), (-11, 11), "", "", yt=((-10, "−10"), 0, 10), xt=[(k, "") for k, _ in xt[1:]])
        p2 = Plot2(P(.75, -2.15), 4.8, 1.9, (0, 3 * np.pi), (-110, 110), "$t/T$", "", yt=((-100, "−100"), 0, 100), xt=xt)
        yl = VGroup(lab("$b|v$ (V)", p1.o + P(.2, 2.15), 24, side=RIGHT, buff=0), lab("$w|i$ (mA)", p2.o + P(.2, 2.15), 24, side=RIGHT, buff=0))
        cv = always_redraw(lambda: VGroup(p1.curve(v, 0, max(X(), .001), BLUE_, 6, 160), p1.dot(X(), v(X()), BLUE_), p2.curve(i, 0, max(X(), .001), WARM, 6, 160), p2.dot(X(), i(X()), WARM)))
        self.cap("All the {g|energy} sits in the capacitor: ½ · 1 µF · 10² = {g|50 µJ}.", FadeIn(fr), FadeIn(bn), FadeIn(p1), FadeIn(p2), FadeIn(yl))
        self.add(br, *br_)
        self.add(cv)

        def go(a, rt):
            mv[0] = True
            self.play(x.animate.set_value(a * q), run_time=rt, rate_func=linear)
            mv[0] = False
        self.cap("The {v|charge} starts to run through the coil. {w|Current} builds up slowly.")
        go(1, 3.2)
        m1 = VGroup(p1.dash((q, -10), (q, 10), YEL), p2.dash((q, -100), (q, 100), YEL))
        self.cap("Capacitor empty, {w|current} at its peak. The coil holds all the {g|energy}.", FadeIn(m1))
        self.cap("The coil keeps the {w|current} going and charges the capacitor in reverse.")
        go(2, 3.2)
        self.cap("Then everything runs backwards, and round again.", FadeOut(m1))
        go(6, 7.5)
        m2 = VGroup(arrow(p1.p(4 * q, 0) + P(0, .0), p1.p(5 * q, 0) + P(0, .0), YEL, 5, .18), lab("{y|¼ period}", p1.p(4.85 * q, 8), 24, side=RIGHT, buff=0), p1.dash((4 * q, -10), (4 * q, 10), YEL), p2.dash((5 * q, -100), (5 * q, 100), YEL), p1.dash((5 * q, -10), (5 * q, 0), YEL))
        self.cap("{w|Current} peaks a {y|quarter period} after {b|voltage}. The {y|sum} never changes.", FadeIn(m2))
        e = VGroup(rich("$y|\\omega_0 = \\frac{1}{\\sqrt{LC}} = 10\\,000\\ \\mathrm{rad/s}$", 28)).move_to(P(3.6, 3.22))
        self.cap("$L$ and $C$ alone set the pace: one period is $y|T$ = {y|0.63 ms}.", FadeIn(e))
        self.end()


class Damping(V):
    title = "Three ways to come to rest"

    def construct(self):
        r = ValueTracker(40)
        R = r.get_value
        # times in ms
        f = lambda R, t: 10 * natural(R, W0 * t * 1e-3)
        A, M, D_, T, B = -6.0, -4.55, -3.0, 1.75, -1.4
        cy = (T + B) / 2
        c, rs, l = el("C", P(A, T), P(A, B)), el("R", P(A, T), P(D_, T)), el("L", P(D_, T), P(D_, B))
        d = ValueTracker(0)
        circ = VGroup(c, rs, l, wire_([P(A, B), P(D_, B)]), lab("1 µF", c.body, 28, WHITE_, RIGHT, .12), lab("10 mH", l.body, 28, WHITE_, RIGHT, .2))
        rr = live(lambda: f"{{y|{num(R(), 0)} Ω}}", M, T + .38, 30)
        pc = always_redraw(lambda: plates_(A, cy, f(R(), d.get_value()) if d.get_value() < 2 else 0))
        cur = lambda: -C_ * (f(R(), d.get_value() + 1e-4) - f(R(), d.get_value())) / 1e-7 * 1e3 if 0 < d.get_value() < 2 else 0      # mA
        fl = Flow([P(A, B), P(A, T), P(D_, T), P(D_, B)], lambda: cur() / 32, .42, closed=True)
        self.add(circ, rr, pc, fl)
        pl = Plot2(P(-.95, -2.1), 6.4, 4.45, (0, 2), (-10, 10.5), "$t$ (ms)", "$b|v_C$ (V)", xt=[(0, "0"), (.5, "0.5"), (1, "1"), (1.5, "1.5"), (2, "2")], yt=((-10, "−10"), (-5, "−5"), 0, 5, 10))
        self.cap("A charged capacitor, a coil and a resistor in one loop.", FadeIn(pl))
        cv = always_redraw(lambda: pl.curve(lambda t: f(R(), t), 0, max(d.get_value(), .001), BLUE_, 6, 260))
        dt = always_redraw(lambda: pl.dot(d.get_value(), f(R(), d.get_value()), BLUE_))
        self.settle()
        self.add(cv, dt)
        self.cap("Little resistance: it swings back and forth. {t|Underdamped}.")
        self.play(d.animate.set_value(2), run_time=5, rate_func=linear)
        self.remove(dt)
        al = lambda: R() / 2 / L_ * 1e-3          # per ms
        k = lambda: 10 / np.sqrt(max(1 - (R() / 200) ** 2, 1e-3))
        ev = lambda: VGroup(*[DashedVMobject(pl.curve(lambda t: s * k() * np.exp(-al() * t), 0, 2, WARM, 4), num_dashes=46) for s in (1, -1)])
        env = ev()
        el_ = rich("$w|e^{-\\alpha t}$", 34).move_to(pl.p(.62, 5.3))
        ae = rich("$w|\\alpha = \\frac{R}{2L} = 2000\\ \\mathrm{s}^{-1}$", 30).move_to(pl.p(1.42, 9.3))
        self.cap("Each swing loses {g|energy} in $R$, so the peaks shrink inside $w|e^{-\\alpha t}$.", FadeIn(env), FadeIn(el_), FadeIn(ae))
        g1 = pl.curve(lambda t: f(40, t), 0, 2, BLUE_, 4, 260).set_stroke(opacity=.4)
        self.cap("Raise only $R$. The ringing dies sooner.", FadeOut(env), FadeOut(el_), FadeOut(ae))
        self.add(g1)
        self.play(r.animate.set_value(200), run_time=5, rate_func=rate_functions.ease_in_out_sine)
        cr = rich("$y|R = 2\\sqrt{L/C} = 200\\ \\Omega$", 30).move_to(pl.p(1.42, 9.3))
        g2 = pl.curve(lambda t: f(200, t), 0, 2, YEL, 6, 260)
        self.cap("At {y|200 Ω} the ringing is just gone. {y|Critically damped}.", FadeIn(cr), Create(g2))
        self.settle()
        self.cap("More $R$ still: no ringing, but the current is choked. {t|Overdamped}.")
        self.play(r.animate.set_value(500), run_time=3.5)
        # last time |v| leaves the 0.5 V band
        t = np.linspace(0, 6, 60001)
        ts = {q: t[np.nonzero(np.abs([f(q, u) for u in t]) > .5)[0][-1]] for q in (40, 200, 500)}
        print(ts)
        band = Rectangle(width=6.4, height=pl.p(0, .5)[1] - pl.p(0, -.5)[1], stroke_width=0, fill_color=WHITE_, fill_opacity=.13).move_to((pl.p(0, 0) + pl.p(2, 0)) / 2)
        self.play(g1.animate.set_stroke(opacity=.9), run_time=.4)
        tg = VGroup(lab("40 Ω", pl.p(.36, -6.6) + P(.3, 0), 26, BLUE_, RIGHT, 0), lab("500 Ω", pl.p(.42, 6.1), 26, BLUE_, RIGHT, 0))
        mk = VGroup(pl.dot(ts[200], f(200, ts[200]), YEL), pl.dot(ts[500], f(500, ts[500]), BLUE_), pl.dot(ts[40], f(40, ts[40]), BLUE_),
                    VGroup(*[lab(f"{q} Ω:  {num(ts[q], 2)} ms", pl.p(1.42, y), 28, col) for q, y, col in ((200, 7.2, YEL), (40, 5.6, BLUE_), (500, 4.0, BLUE_))]))
        self.cap("When is each one within 0.5 V of rest, for good?", FadeIn(band), FadeIn(tg), FadeIn(mk))
        self.cap("{y|Critical damping} is the fastest return without any ringing.")
        self.end()


class RLCStep(V):
    title = "Why the voltage overshoots"

    def construct(self):
        Rv, Vs = 60, 10
        al, wd = Rv / 2 / L_, np.sqrt(W0 ** 2 - (Rv / 2 / L_) ** 2)
        v = lambda t: Vs * (1 - natural(Rv, W0 * t * 1e-3))                                 # t in ms
        i = lambda t: Vs / (wd * L_) * np.exp(-al * t * 1e-3) * np.sin(wd * t * 1e-3) * 1e3    # mA
        tc = brentq(lambda t: v(t) - Vs, .05, .3)
        tp = np.pi / wd * 1e3
        tt = np.linspace(0, 3, 30001)
        ts = tt[np.nonzero(np.abs([v(u) - Vs for u in tt]) > .5)[0][-1]]
        print(tc, i(tc), tp, v(tp), ts)
        t = ValueTracker(0)
        t_ = t.get_value
        A, D_, T, B = -6.0, -2.35, 1.7, -1.5
        s, r, l, c = el("V", P(A, T), P(A, B)), el("R", P(A, T), P(-4.3, T)), el("L", P(-4.3, T), P(D_, T)), el("C", P(D_, T), P(D_, B))
        circ = VGroup(s, r, l, c, wire_([P(A, B), P(D_, B)]), lab("10 V", s.body, 28, BLUE_, RIGHT, .12), lab("60 Ω", r.body, 28, WHITE_, UP, .14), lab("10 mH", l.body, 28, WHITE_, UP, .14), lab("1 µF", c.body, 28, WHITE_, LEFT, .12))
        pc = always_redraw(lambda: plates_(D_, .1, v(t_()), lv=2.6))
        rv = live(lambda: f"{{b|{num(v(t_()))} V}}", D_ + .5, .01, 28, WHITE_, "l")
        ri = live(lambda: f"{{w|{num(i(t_()), 0)} mA}}", (A + D_) / 2, B - .42, 28)
        mv = [False]
        fl = Flow([P(A, B), P(A, T), P(D_, T), P(D_, B)], lambda: i(t_()) / 32 if mv[0] else 0, .42, closed=True)
        self.add(circ, pc, rv, ri, fl)
        self.cap("A 10 V step into $R$, $L$ and an empty capacitor.")
        xt = [(0, "0"), (.5, "0.5"), (1, "1"), (1.5, "1.5")]
        p1 = Plot(P(.6, .3), 5.0, 2.2, (0, 1.5), (0, 15), "", "$b|v_C$ (V)", xt=[(k, "") for k, _ in xt[1:]], yt=(0, 5, 10))
        p2 = Plot2(P(.6, -2.25), 5.0, 1.75, (0, 1.5), (-35, 75), "$t$ (ms)", "", xt=xt, yt=(0, 50))
        yl = lab("$w|i$ (mA)", p2.o + P(-.15, 2.0), 24, side=LEFT, buff=0)
        goal = p1.dash((0, 10), (1.5, 10), DIM)
        cv = always_redraw(lambda: VGroup(p1.curve(v, 0, max(t_(), 1e-4), BLUE_, 6, 200), p1.dot(t_(), v(t_()), BLUE_), p2.curve(i, 0, max(t_(), 1e-4), WARM, 6, 200), p2.dot(t_(), i(t_()), WARM)))

        def go(a, rt):
            self.settle()
            mv[0] = True
            self.play(t.animate.set_value(a), run_time=rt, rate_func=linear)
            mv[0] = False
        self.settle()
        self.play(FadeIn(p1), FadeIn(p2), FadeIn(yl), Create(goal), run_time=.6)
        self.add(cv)
        self.cap("The coil makes the {w|current} build up slowly, so {b|$b|v_C$} starts flat.".replace("{b|$b|v_C$}", "$b|v_C$"))
        go(tc, 4.2)
        d1 = VGroup(p1.dot(tc, 10, YEL, .13), DashedLine(p1.p(tc, 10), p2.p(tc, 0), color=YEL, stroke_width=3, dash_length=.1), p2.dot(tc, i(tc), YEL, .13))
        n1 = lab(f"still {num(i(tc), 0)} mA", p2.p(tc, i(tc)) + P(.25, .12), 26, YEL, RIGHT, 0)
        self.cap("The capacitor is at 10 V. But look at the {w|current}: still flowing.", FadeIn(d1), FadeIn(n1))
        self.cap("The coil will not let it stop at once, so {v|charge} keeps arriving.")
        go(tp, 3.2)
        d2 = VGroup(p1.dot(tp, v(tp), YEL, .13), DashedLine(p1.p(tp, v(tp)), p2.p(tp, 0), color=YEL, stroke_width=3, dash_length=.1), p2.dot(tp, 0, YEL, .13))
        n2 = lab(f"peak {num(v(tp))} V", p1.p(tp, v(tp)) + P(.22, .12), 26, YEL, RIGHT, 0)
        self.cap(f"The peak comes when the {{w|current}} reaches zero: {{y|{num(v(tp))} V}}.", FadeOut(d1), FadeOut(n1), FadeIn(d2), FadeIn(n2))
        self.cap("Above 10 V the capacitor pushes back, and the {w|current} reverses.", FadeOut(d2[1]))
        go(.75, 4)
        self.cap("Each swing is smaller, because $R$ burns {g|energy} every time.")
        go(1.5, 4)
        bd = Rectangle(width=5.0, height=p1.p(0, 10.5)[1] - p1.p(0, 9.5)[1], stroke_width=0, fill_color=YEL, fill_opacity=.22).move_to((p1.p(0, 10) + p1.p(1.5, 10)) / 2)
        n3 = VGroup(p1.dash((ts, 0), (ts, v(ts)), YEL), p1.dot(ts, v(ts), YEL), lab(f"{num(ts, 2)} ms", p1.p(ts, 2) + P(.15, 0), 26, YEL, RIGHT, 0))
        self.cap(f"It has settled once it stays within 5 % of 10 V: {{y|{num(ts, 2)} ms}}.", FadeIn(bd), FadeIn(n3))
        self.end()


class Phasor(V):
    title = "A spinning arrow draws a cosine"

    def construct(self):
        u = .62                                        # scene units per volt, the same for circle and plot
        O = P(-4.35, .45)
        th = ValueTracker(0)                           # total angle in degrees
        H = th.get_value
        N = 720
        pl = Plot2(P(-.55, O[1] - 3.2 * u - .0), 6.2, 6.4 * u, (0, N), (-3.2, 3.2), "$t$", "", yt=[(k, num(k, 0)) for k in (-3, 0, 3)])
        ax = VGroup(Line(O + P(-2.2, 0), O + P(2.35, 0)), Line(O + P(0, -2.1), O + P(0, 2.1))).set_stroke(DIM, 2, .5)
        circ = Circle(3 * u, color=DIM, stroke_width=2, stroke_opacity=.6).move_to(O)
        a1, a2 = 3.0, 2.0
        S = a1 + a2 * np.exp(1j * np.pi / 3)
        am, ap = abs(S), np.rad2deg(np.angle(S))
        print(am, ap)
        pj = lambda m, ph, h: m * np.cos(np.deg2rad(h + ph))
        ar1 = always_redraw(lambda: phasor(O, a1 * u, H(), BLUE_, 7))
        yb = O[1]

        def shadow(m, ph, col, dy=0.0, w=11):
            k = pj(m, ph, H())
            e = O + P(m * u * np.cos(np.deg2rad(H() + ph)), m * u * np.sin(np.deg2rad(H() + ph)))
            return VGroup(Line(O + P(0, dy), O + P(k * u, dy), color=col, stroke_width=w, stroke_opacity=.75), DashedLine(e, P(e[0], O[1] + dy), color=col, stroke_width=2.5, dash_length=.08) if abs(e[1] - O[1] - dy) > .12 else VGroup()).set_z_index(2)
        s1 = always_redraw(lambda: shadow(a1, 0, BLUE_))
        t0 = [0]

        def wave(m, ph, col, w=6, dot=True):
            x = H() - t0[0]
            g = VGroup(pl.curve(lambda q: pj(m, ph, q + t0[0]), 0, max(x, .5), col, w, 200))
            if dot:
                g.add(pl.dot(x, pj(m, ph, H()), col, .1))
            return g

        def stem(m, ph, col):
            x = H() - t0[0]
            return Line(pl.p(x, 0), pl.p(x, pj(m, ph, H())), color=col, stroke_width=11, stroke_opacity=.75).set_z_index(2)
        self.add(ax, circ, ar1)
        self.cap("Spin an arrow of length 3 at a steady speed.")
        self.play(th.animate.set_value(300), run_time=3, rate_func=linear)
        self.settle()
        self.add(s1)
        self.cap("Now watch its {b|shadow} on the horizontal line.", th.animate(rate_func=linear).set_value(360), run_time=.8)
        self.play(th.animate.set_value(720), run_time=4, rate_func=linear)
        self.settle()
        th.set_value(0)
        w1 = always_redraw(lambda: wave(a1, 0, BLUE_))
        st = always_redraw(lambda: stem(a1, 0, BLUE_))
        self.play(FadeIn(pl), run_time=.5)
        self.add(st, w1)
        self.cap("Stand the {b|shadow} up and move it along in time. It draws a {b|cosine}.")
        self.play(th.animate.set_value(720), run_time=6.5, rate_func=linear)
        self.settle()
        self.remove(st)
        th.set_value(0)
        ar2 = always_redraw(lambda: phasor(O, a2 * u, H() + 60, WHITE_, 7))
        w2 = always_redraw(lambda: wave(a2, 60, WHITE_))
        ang = always_redraw(lambda: VGroup(Arc(.55, np.deg2rad(H()), np.pi / 3, arc_center=O, color=YEL, stroke_width=4), lab("60°", O + P(.92 * np.cos(np.deg2rad(H() + 30)), .92 * np.sin(np.deg2rad(H() + 30))), 24, YEL)))
        self.remove(s1)
        self.add(ar2, w2, ang)
        self.cap("Add a second arrow, length 2, started {y|60° ahead}.")
        self.cap("Both spin equally fast, so the {y|angle between them} never changes.")
        self.play(th.animate.set_value(720), run_time=5.5, rate_func=linear)
        self.settle()
        self.remove(ang)
        th.set_value(0)
        k = ValueTracker(0)
        ar2.clear_updaters()
        self.remove(ar2)
        tip = lambda: O + k.get_value() * P(a1 * u * np.cos(np.deg2rad(H())), a1 * u * np.sin(np.deg2rad(H())))
        ar3 = always_redraw(lambda: phasor(tip(), a2 * u, H() + 60, WHITE_, 7))
        self.add(ar3)
        self.play(k.animate.set_value(1), FadeOut(circ), run_time=1.2)
        sm = always_redraw(lambda: phasor(O, am * u, H() + ap, YEL, 7))
        self.cap("Put the second arrow on the tip of the first. Draw the {y|sum}.", FadeIn(sm))
        ws = always_redraw(lambda: wave(am, ap, YEL, 7))
        self.settle()
        self.play(FadeOut(pl), run_time=.3)
        p2 = Plot2(P(-.35, O[1] - 4.6 * .55), 6.0, 9.2 * .55, (0, N), (-4.6, 4.6), "$t$", "", yt=[(q, num(q, 0)) for q in (-4, -2, 0, 2, 4)])
        pl = p2
        self.play(FadeIn(pl), run_time=.3)
        self.add(ws)
        self.cap("The {y|sum arrow} draws exactly the {y|sum of the two waves}.")
        self.play(th.animate.set_value(720), run_time=6.5, rate_func=linear)
        self.settle()
        nt = VGroup(rich("$b|3\\angle 0^\\circ$ $+\\;2\\angle 60^\\circ$ $=$ $y|" + f"{am:.2f}\\angle {ap:.1f}^\\circ$", 30)).move_to(P(O[0] + .35, -2.2))
        self.cap("So add still arrows instead of waves. These arrows are {y|phasors}.", FadeIn(nt))
        self.end()
