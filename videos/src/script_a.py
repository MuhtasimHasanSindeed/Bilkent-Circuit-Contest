from common import *


class Current(V):
    title = "Current is charge per second"

    def construct(self):
        q_of = lambda t: 2 * t if t < 4 else (8 + (t - 4) if t < 7 else 11.0)
        T = ValueTracker(-10)
        q = lambda: q_of(T.get_value())
        # tube
        yt, hh = 2.25, .62
        tube = VGroup(Line(P(-6.4, yt + hh), P(6.4, yt + hh)), Line(P(-6.4, yt - hh), P(6.4, yt - hh))).set_stroke(WIRE, 5)
        fill = Rectangle(width=12.8, height=2 * hh, stroke_width=0, fill_color="#1D3446", fill_opacity=1).move_to(P(0, yt))
        gate = DashedVMobject(Ellipse(width=.5, height=2 * hh, color=YEL, stroke_width=5), num_dashes=16).move_to(P(0, yt)).set_z_index(4)
        d = 1.2
        ch = VGroup()
        for n in range(-26, 18):
            c = VGroup(Circle(.2, stroke_width=0, fill_opacity=1), Line(P(-.1, 0), P(.1, 0), stroke_width=4, color=BG), Line(P(0, -.1), P(0, .1), stroke_width=4, color=BG))
            c.n = n
            ch.add(c)

        def place(g):
            for c in g:
                x = (q() - (c.n - .5)) * d
                c.move_to(P(x, yt + (.24, -.22, .02)[c.n % 3]))
                o = float(np.clip((6.5 - abs(x)) / .5, 0, 1))
                c[0].set_fill(VIO if x > 0 and c.n > 0 else WARM, o)
                c[1].set_stroke(opacity=o), c[2].set_stroke(opacity=o)
        ch.add_updater(place)
        place(ch)
        self.add(fill, tube, ch)
        pre = lambda t0, t1: self.play(T.animate.set_value(t1), run_time=t1 - t0, rate_func=linear)
        self.cap("Look inside a wire. Each dot is 1 coulomb of {v|charge}.", T.animate(rate_func=linear).set_value(-9.3))
        pre(-9.3, -5.8)
        # plot
        pl = Plot(P(-5.5, -2.1), 6.3, 2.75, (0, 9), (0, 12), "$t$ (s)", "$d|q$ (C)", xt=range(0, 10, 1), yt=(0, 4, 8, 12))
        pl[-1].next_to(pl.o + P(0, 3.05), RIGHT, buff=.2)
        self.cap("Pick one cross-section and count what passes through it.", Create(gate), FadeIn(pl), T.animate(rate_func=linear).set_value(-4.9))
        pre(-4.9, -.9)
        line = always_redraw(lambda: VGroup(*[pl.seg((a, q_of(a)), (min(b, T.get_value()), q_of(min(b, T.get_value()))), VIO) for a, b in ((0, 4), (4, 7), (7, 9)) if T.get_value() > a + 1e-3]))
        tip = always_redraw(lambda: pl.dot(T.get_value(), q(), VIO))
        r1 = live(lambda: f"time  {num(T.get_value())} s", 3.0, .55, 30, DIM, "l")
        r2 = live(lambda: f"{{v|counted  {int(q() + .5)} C}}", 3.0, .02, 30, WHITE_, "l")
        self.cap("Every coulomb that crosses lifts the {v|charge graph} by 1.", T.animate(rate_func=linear).set_value(0), run_time=.7)
        self.add(line, tip, r1, r2)
        self.play(T.animate.set_value(4), run_time=4, rate_func=linear)

        def tri(a, b, col=YEL):
            return VGroup(pl.dash((a, q_of(a)), (b, q_of(a)), col), pl.dash((b, q_of(a)), (b, q_of(b)), col))
        t1 = VGroup(tri(0, 4), lab("8 C", pl.p(4, 4) + P(.45, 0), 26, YEL), lab("4 s", pl.p(2.6, 0) + P(0, .28), 26, YEL))
        e1 = rich("$w|i = \\frac{8\\ \\mathrm{C}}{4\\ \\mathrm{s}} = 2\\ \\mathrm{A}$", 32).move_to(P(4.7, -.85))
        self.cap("Pause. 8 coulombs in 4 seconds is 2 coulombs per second.", Create(t1), FadeIn(e1))
        t2 = VGroup(tri(4, 7), lab("3 C", pl.p(7, 9.5) + P(.45, 0), 26, YEL), lab("3 s", pl.p(5.7, 8) + P(0, -.28), 26, YEL))
        e2 = rich("$w|i = \\frac{3\\ \\mathrm{C}}{3\\ \\mathrm{s}} = 1\\ \\mathrm{A}$", 32).move_to(P(4.7, -.85))
        self.cap("Now let the charges drift at half the speed.", FadeOut(t1), FadeOut(e1))
        self.play(T.animate.set_value(7), run_time=3, rate_func=linear)
        self.cap("The line still climbs, but it is less steep: {w|1 A}.", Create(t2), FadeIn(e2))
        e3 = rich("$w|i = 0\\ \\mathrm{A}$", 32).move_to(P(4.7, -.85))
        self.cap("Stop the charges. 11 C has passed, yet the {w|current is zero}.", FadeOut(t2), FadeOut(e2), FadeIn(e3))
        self.play(T.animate.set_value(9), run_time=2, rate_func=linear)
        self.settle()
        e4 = rich("$w|i = \\frac{dq}{dt}$", 40).move_to(P(4.7, -.9))
        tags = VGroup(lab("2 A", pl.p(1.75, 5.3), 26, WARM), lab("1 A", pl.p(5.3, 11.0), 26, WARM), lab("0 A", pl.p(8.1, 9.6), 26, WARM))
        self.cap("The {w|current} is the slope of the {v|charge} graph.", FadeOut(e3), FadeIn(e4), FadeIn(tags))
        self.end()


class PowerSign(V):
    title = "Who absorbs, who delivers?"

    def construct(self):
        def box(x, up):
            lv = ValueTracker(.75 if up else .2)
            r = RoundedRectangle(width=1.7, height=2.0, corner_radius=.12, color=WHITE_, stroke_width=4).move_to(P(x, .6))
            fl = always_redraw(lambda: Rectangle(width=1.6, height=1.9 * lv.get_value(), stroke_width=0, fill_color=GRN, fill_opacity=.55).move_to(P(x, .6 - .95), aligned_edge=DOWN))
            w = VGroup(wire_([P(x - 2.0, 2.6), P(x, 2.6), P(x, 1.6)]), wire_([P(x, -.4), P(x, -1.3), P(x - 2.0, -1.3)]))
            s = VGroup(lab("+", P(x + .32, 1.88), 36, BLUE_), lab("−", P(x + .32, -.7), 36, BLUE_), lab("5 V", P(x + 1.3, .6), 30, BLUE_))
            pts = [P(x - 2, 2.6), P(x, 2.6), P(x, -1.3), P(x - 2, -1.3)]
            f = Flow(pts[::-1] if up else pts, 1.3, .45)
            f.set_z_index(0)
            r.set_fill(BG, 0)
            cover = r.copy().set_fill(BG, 1).set_stroke(width=0).set_z_index(1)
            fl.set_z_index(2)
            fl.add_updater(lambda m: m.set_z_index(2))
            r.set_z_index(3)
            ar = arrow(P(x - 1.5, 2.95), P(x - .5, 2.95)) if not up else arrow(P(x - .5, 2.95), P(x - 1.5, 2.95))
            al = lab("2 A", P(x - .05, 2.97), 28, WARM)
            return lv, [w, cover, f, fl, r, s, ar, al]
        l1, g1 = box(-3.0, False)
        self.add(*g1)
        self.cap("Follow the {w|current arrow}. Here it goes in at the {b|+} mark.")
        self.cap("Charge drops through 5 V inside, so the box {g|gains energy}.")
        e1 = VGroup(rich("{g|absorbs}", 28), rich("$g|p=+vi=+10\\ \\mathrm{W}$", 28)).arrange(DOWN, buff=.14).move_to(P(-3.0, -2.15))
        self.play(l1.animate.set_value(.95), FadeIn(e1), run_time=2.6, rate_func=linear)
        l2, g2 = box(4.2, True)
        self.settle()
        self.add(*g2)
        self.cap("Now the arrow comes out of the {b|+} mark.")
        self.cap("Charge is lifted through 5 V, so this box {g|gives energy away}.")
        e2 = VGroup(rich("{y|delivers}", 28), rich("$y|p=-vi=-10\\ \\mathrm{W}$", 28)).arrange(DOWN, buff=.14).move_to(P(4.2, -2.15))
        self.play(l2.animate.set_value(.12), FadeIn(e2), run_time=2.6, rate_func=linear)
        self.settle()
        for m in g1 + g2:
            m.clear_updaters()
        self.play(*[FadeOut(m) for m in g1 + g2 + [e1, e2]], run_time=.6)
        # loop
        L, R_, T, B = -4.0, 4.0, 2.0, -1.9
        v1, r, v2 = el("V", P(L, T), P(L, B)), el("R", P(L, T), P(R_, T)), el("V", P(R_, T), P(R_, B))
        bot = wire_([P(L, B), P(R_, B)])
        lb = VGroup(lab("12 V", v1.body, 30, BLUE_, LEFT, .2), lab("3 Ω", r.body, 30, WHITE_, UP, .16), lab("6 V", v2.body, 30, BLUE_, RIGHT, .2))
        self.play(FadeIn(VGroup(v1, r, v2, bot, lb)), run_time=.6)
        eq = rich("$w|i=\\frac{12-6}{3}=2\\ \\mathrm{A}$", 32).move_to(P(0, .75))
        fl = Flow([P(L, B), P(L, T), P(R_, T), P(R_, B)], 1.3, .5, closed=True)
        self.add(fl)
        self.cap("Try it on two batteries. The stronger one sets the direction.", FadeIn(eq))
        p1 = rich("$y|-24\\ \\mathrm{W}$", 32).next_to(v1.body, RIGHT, buff=.25)
        p2 = rich("$g|+12\\ \\mathrm{W}$", 32).next_to(v2.body, LEFT, buff=.25)
        p3 = rich("$g|+12\\ \\mathrm{W}$", 32).next_to(r.body, RIGHT, buff=.45).shift(UP * .38)
        a1 = arrow(P(L - .4, .85), P(L - .4, 1.7))
        a2 = arrow(P(R_ + .4, 1.7), P(R_ + .4, .85))
        self.cap("12 V battery: 2 A comes out of its {b|+}. It {y|delivers} 24 W.", FadeIn(p1), GrowArrow(a1))
        self.cap("6 V battery: 2 A goes into its {b|+}. It {g|absorbs} 12 W: charging.", FadeIn(p2), GrowArrow(a2))
        self.cap("The resistor has 6 V across it. It {g|absorbs} 12 W as heat.", FadeIn(p3))
        s = rich("$-24+12+12=0$", 36).move_to(P(0, -.95))
        self.cap("Add the absorbed powers of the whole circuit: always {y|zero}.", FadeIn(s))
        self.end()


class Kirchhoff(V):
    title = "Kirchhoff's two laws"

    def construct(self):
        N = P(0, .3)
        segs = [P(-5.6, .3), P(0, 2.75), P(5.6, .3)]
        wires = VGroup(*[wire_([N, s]) for s in segs])
        nd = node(N, WHITE_, .13)
        sp, vel, L1 = .42, 1.5, 5.6
        clock = ValueTracker(0)
        clock.add_updater(lambda m, dt: m.increment_value(dt))
        dots = VGroup(*[Dot(radius=.085, color=WARM) for _ in range(int((L1 + 5.6) / sp) + 1)]).set_z_index(3)

        def flow(g):
            u = clock.get_value() * vel / sp + 60
            k0, fr = int(np.floor(u)), u - np.floor(u)
            for j, d in enumerate(g):
                s, k = (j + fr) * sp, k0 - j
                up = k % 3 == 0
                end = L1 + (2.45 if up else 5.6)
                d.set_opacity(1 if s < end else 0)
                d.move_to(segs[0] + P(s, 0) if s < L1 else N + (P(0, s - L1) if up else P(s - L1, 0)) if s < end else N)
        dots.add_updater(flow)
        flow(dots)
        lb = VGroup(lab("3 A in", P(-3, .85), 32, WARM), lab("1 A out", P(1.15 if LANG == "tr" else 1.0, 1.95), 32, WARM), lab("2 A out", P(3, .85), 32, WARM))
        ar = VGroup(arrow(P(-3.6, -.15), P(-2.4, -.15)), arrow(P(-.4, 1.4), P(-.4, 2.4)), arrow(P(2.4, -.15), P(3.6, -.15)))
        self.add(clock, wires, nd, dots)
        self.cap("Three wires meet at a {y|node}.")
        self.cap("Follow the charges. Of every three that arrive, one goes up.", FadeIn(lb), FadeIn(ar))
        self.cap("The other two go right. None is lost, none piles up.")
        e = rich("$w|3 = 1 + 2$", 44).move_to(P(0, -1.2))
        self.cap("Current law (KCL): {w|current in = current out}.", FadeIn(e))
        self.settle()
        dots.clear_updaters()
        self.remove(clock)
        self.play(*[FadeOut(m) for m in (wires, nd, dots, lb, ar, e)], run_time=.6)
        # KVL
        L, R_, T, B = -5.2, -1.7, 2.0, -1.8
        a, b, c, d = P(L, B), P(L, T), P(R_, T), P(R_, B)
        s, r1, r2 = el("V", b, a), el("R", b, c), el("R", c, d)
        lb = VGroup(lab("12 V", s.body, 28, BLUE_, LEFT, .16), lab("2 Ω", r1.body, 28, WHITE_, UP, .14), lab("4 Ω", r2.body, 28, WHITE_, RIGHT, .16))
        cn = VGroup(*[node(p, WHITE_, .07) for p in (a, b, c, d)])
        nm = VGroup(lab("a", a + P(-.28, -.2), 26, DIM), lab("b", b + P(-.28, .2), 26, DIM), lab("c", c + P(.28, .2), 26, DIM), lab("d", d + P(.28, -.2), 26, DIM))
        pl = Plot(P(1.5, -1.95), 4.5, 4.1, (0, 4), (0, 13), "", "height = {b|voltage} (V)", xt=((0, "a"), (1, "b"), (2, "c"), (3, "d"), (4, "a")), yt=(0, 4, 8, 12), grid=True)
        pl[-1].move_to(P(3.7, 2.75))
        i = VGroup(arrow(P(-3.95, 1.45), P(-2.95, 1.45)), lab("2 A", P(-3.45, 1.1), 28, WARM))
        circ = VGroup(s, r1, r2, wire_([d, a]), lb, cn, nm, i)
        self.play(FadeIn(circ), FadeIn(pl), run_time=.7)
        U = ValueTracker(0)
        H = [0, 12, 8, 0, 0]
        cor = [a, b, c, d, a]

        def h(u):
            k = min(int(u), 3)
            return H[k] + (H[k + 1] - H[k]) * (u - k)

        def pos(u):
            k = min(int(u), 3)
            return cor[k] + (cor[k + 1] - cor[k]) * (u - k)
        w1 = always_redraw(lambda: Dot(pos(U.get_value()), radius=.15, color=YEL).set_z_index(8))
        tr = always_redraw(lambda: VGroup(*[pl.seg((k, H[k]), (min(k + 1, U.get_value()), h(min(k + 1, U.get_value()))), BLUE_, 6) for k in range(4) if U.get_value() > k + 1e-3]))
        w2 = always_redraw(lambda: pl.dot(U.get_value(), h(U.get_value()), YEL, .14))
        self.add(tr, w1, w2)
        self.cap("Now walk once round a loop. Treat {b|voltage} as height.")
        self.cap("The battery lifts you {b|12 V}.")
        g = [lab("+12", pl.p(.5, 6) + P(.42, -.3), 28, BLUE_), lab("−4", pl.p(1.5, 10) + P(.3, .3), 28, BLUE_), lab("−8", pl.p(2.5, 4) + P(.4, .3), 28, BLUE_)]
        self.play(U.animate.set_value(1), run_time=1.8)
        self.play(FadeIn(g[0]), run_time=.3)
        self.cap("The 2 Ω resistor takes you down 2 × 2 = {b|4 V}.")
        self.play(U.animate.set_value(2), run_time=1.6)
        self.play(FadeIn(g[1]), run_time=.3)
        self.cap("The 4 Ω resistor takes you down 2 × 4 = {b|8 V}.")
        self.play(U.animate.set_value(3), run_time=1.6)
        self.play(FadeIn(g[2]), run_time=.3)
        self.cap("The plain wire is level. You are back at the start.")
        self.play(U.animate.set_value(4), run_time=1.3)
        e = rich("$b|12-4-8=0$", 30).move_to(P(-3.45, -1.25))
        self.cap("Voltage law (KVL): {b|the rises and drops round a loop add to zero}.", FadeIn(e))
        self.end()


class Cube(V):
    title = "Resistor cube, corner to opposite corner"

    def construct(self):
        S, ox, oy = 3.1, 1.1, 1.02
        o = P(-5.7, -1.95)
        v = lambda x, y, z: o + P(x * S + z * ox, y * S + z * oy)
        E = []
        for x in (0, 1):
            for y in (0, 1):
                for z in (0, 1):
                    for ax in range(3):
                        p = [x, y, z]
                        if p[ax] == 0:
                            q_ = p.copy()
                            q_[ax] = 1
                            E.append((tuple(p), tuple(q_), sum(p)))

        def edge(p, q_, col=WHITE_, w=1.0, wc=WIRE):
            a, b = v(*p), v(*q_)
            g = el("R", a, b, col, wc)
            c = (a + b) / 2
            d = (b - a) / np.linalg.norm(b - a)
            g.body.scale(.62, about_point=c)
            g.body[1].set_stroke(width=4 * w)
            h = 21 * K * .62
            g.leads.become(VGroup(wire_([a, c - d * h], wc, 4 * w), wire_([c + d * h, b], wc, 4 * w)))
            g.body.set_z_index(3)
            return g
        base = {e: edge(e[0], e[1]) for e in E}
        cor = VGroup(*[node(v(x, y, z), WHITE_, .075) for x in (0, 1) for y in (0, 1) for z in (0, 1)])
        A, G = v(0, 0, 0), v(1, 1, 1)
        la, lg = lab("A", A + P(-.3, .32), 32, YEL), lab("B", G + P(-.12, .42), 32, YEL)
        self.play(*[Create(base[e].leads) for e in E], *[FadeIn(base[e].body) for e in E], FadeIn(cor), run_time=1.6)
        self.cap("Twelve 1 Ω resistors, one on each edge of a cube.")
        ina, outg = arrow(A + P(-.75, -.62), A + P(-.12, -.1)), arrow(G + P(.1, .1), G + P(.72, .62))
        il = VGroup(lab("$w|I$", A + P(-.25, -.62), 32), lab("$w|I$", G + P(.85, .35), 32))
        self.cap("Push a current {w|I} in at corner A and take it out at corner B.", FadeIn(la), FadeIn(lg), GrowArrow(ina), GrowArrow(outg), FadeIn(il))
        gs = {k: [e for e in E if e[2] == k] for k in (0, 1, 2)}

        def light(k, w):
            new = [edge(e[0], e[1], WARM, w, WARM) for e in gs[k]]
            return [FadeIn(m) for m in new]
        x0 = .1
        rows = [rich("From A: 3 equal edges,  $w|\\frac{I}{3}$ each", 30), rich("Then 2 ways on:  $w|\\frac{I}{6}$ each", 30), rich("Into B: 3 equal edges,  $w|\\frac{I}{3}$ each", 30)]
        for r_, y in zip(rows, (2.35, 1.35, .35)):
            r_.move_to(P(0, y)).align_to(P(x0, 0), LEFT)
        self.settle()
        self.cap("The three edges at A look exactly alike, so {w|I} splits in three.", *light(0, 1.6), FadeIn(rows[0]))
        self.cap("Each next corner offers two equal edges. Halve it again.", *light(1, .9), FadeIn(rows[1]))
        self.cap("Near B, currents meet in pairs: I/6 + I/6 = {w|I/3}.", *light(2, 1.6), FadeIn(rows[2]))
        path = [(0, 0, 0), (0, 1, 0), (1, 1, 0), (1, 1, 1)]
        pp = VGroup(*[Line(v(*a), v(*b), color=YEL, stroke_width=15, stroke_opacity=.5) for a, b in zip(path, path[1:])]).set_z_index(5)
        walker = Dot(A, radius=.15, color=YEL).set_z_index(9)
        self.settle()
        self.play(*[r_.animate.set_opacity(.45) for r_ in rows], run_time=.4)
        self.cap("Now walk any path from A to B and add the {b|voltage drops}.", FadeIn(walker))
        terms = rich("$b|V_{AB} = \\frac{I}{3}\\cdot 1 + \\frac{I}{6}\\cdot 1 + \\frac{I}{3}\\cdot 1$", 32).move_to(P(3.3, -.85))
        for ln, (a, b) in zip(pp, zip(path, path[1:])):
            self.play(Create(ln), walker.animate.move_to(v(*b)), run_time=.9)
        self.cap("Three edges, three drops: one third, one sixth, one third of {b|I}.", FadeIn(terms))
        r = rich("$y|R = \\frac{V_{AB}}{I} = \\frac{5}{6}\\ \\Omega \\approx 0.83\\ \\Omega$", 36).move_to(P(3.3, -2.05))
        self.cap("Divide by {w|I}. The whole cube acts as {y|5/6 of one resistor}.", FadeIn(r))
        self.end()
