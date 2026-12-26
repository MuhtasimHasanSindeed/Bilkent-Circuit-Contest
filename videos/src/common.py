"""Shared look, text and schematic symbols for the Round 1 course videos (Manim CE)."""
import re, functools
import numpy as np
from manim import *

BG, PANEL = "#12202E", "#0C1722"
WHITE_, BLUE_, WARM, YEL, GRN, VIO = "#E8F0F5", "#A9D3E4", "#FF9D80", "#F0C45A", "#7FD6A4", "#C9A6EE"
WIRE, DIM = "#8FA9BA", "#9DB3C1"          # schematic strokes, secondary text
C = dict(b=BLUE_, w=WARM, y=YEL, g=GRN, v=VIO, t=WHITE_, d=DIM)
FONT = "BCC Sans"
PX = 1 / 90                                # one 720p pixel in scene units
CAP, H_ADV, H_LSB, SPACE = 0.668, 0.6950, 0.0740, 0.2870          # text font metrics in em


def P(x, y):
    return np.array([x, y, 0.0])


# ---------------------------------------------------------------- text
@functools.lru_cache(maxsize=None)
def _word(w, px, bold):
    """One word on baseline y = 0, pen starting at x = 0; .adv is the advance width. Rendered huge between two H marks and
    scaled down: this avoids Pango's kerning trouble at small sizes and its wrapping of long strings."""
    m = Text("H" + w + "H", font=FONT, font_size=160, weight=BOLD if bold else NORMAL, disable_ligatures=True)
    em = px * PX
    m.scale(CAP * em / m[0].height)
    pen = m[0].get_left()[0] + (H_ADV - H_LSB) * em
    end = m[-1].get_left()[0] - H_LSB * em
    g = VGroup(*m[1:-1]).shift(np.array([-pen, -m[0].get_bottom()[1], 0]))
    return g, end - pen


@functools.lru_cache(maxsize=None)
def _math(s, px):
    m = MathTex("H", "{" + s + "}", font_size=96)
    m.scale(0.683 * 1.1 * px * PX / m[0].height)
    base, left = m[0].get_bottom()[1], m[0].get_right()[0]
    g = VGroup(*m[1:])
    g.shift(np.array([-g.get_left()[0], -base, 0]))
    return g


def rich(s, px=28, color=WHITE_, bold=False):
    """'plain {w|coloured} $math$ $y|coloured math$' on one baseline. Baseline y = 0 before moving; \\n makes centred lines."""
    if "\n" in s:
        return VGroup(*[rich(l, px, color, bold) for l in s.split("\n")]).arrange(DOWN, buff=0.13)
    out, x = VGroup(), 0.0
    parts = re.split(r"(\$[^$]+\$)", s)
    toks = []
    for p in parts:
        if p.startswith("$") and len(p) > 1:
            p = p[1:-1]
            m = re.match(r"([bwygvtd])\|", p)
            toks.append(("m", p[2:] if m else p, C[m.group(1)] if m else color))
        else:
            for q in re.split(r"(\{[bwygvtd]\|[^}]*\})", p):
                if not q:
                    continue
                if q[0] == "{":
                    toks.append(("t", q[3:-1], C[q[1]]))
                else:
                    toks.append(("t", q, color))
    sp = SPACE * px * PX
    for kind, body, col in toks:
        if kind == "t":
            for w in re.split(r"( )", body):
                if w == " ":
                    x += sp
                elif w:
                    g, adv = _word(w, px, bold)
                    out.add(g.copy().set_color(col).shift(RIGHT * x))
                    x += adv
        else:
            g = _math(body, px).copy().set_color(col).set_stroke(col, .7)
            g.shift(RIGHT * (x + 0.03))
            out.add(g)
            x = g.get_right()[0] + 0.05
    return out


def lab(s, at, px=28, color=WHITE_, side=None, buff=0.14, bold=False):
    """Text placed at a point, or next to a mobject/point on a side."""
    m = rich(s, px, color, bold)
    if side is None:
        m.move_to(at)
    else:
        m.next_to(at, side, buff=buff)
    return m


def live(fn, x, y, px=30, color=WHITE_, align="c"):
    """Live readout on a fixed baseline. fn returns a rich string."""
    def build():
        m = rich(fn(), px, color)
        dx = {"c": m.get_center()[0], "l": m.get_left()[0], "r": m.get_right()[0]}[align]
        return m.shift(P(x - dx, y))
    return always_redraw(build)


def num(v, d=1):
    s = f"{abs(v):.{d}f}"
    return ("−" if v < 0 and float(s) else "") + s


# ---------------------------------------------------------------- schematic symbols (same geometry as js/schem.js)
K = 0.03


def _path(pts, col, w=4.0):
    m = VMobject(stroke_color=col, stroke_width=w, fill_opacity=0)
    m.set_points_as_corners([P(x * K, -y * K) for x, y in pts])
    m.joint_type = LineJointType.ROUND
    m.cap_style = CapStyleType.ROUND
    return m


def _art(t, col):
    """(half length in site px, strokes, background shape)."""
    if t == "R":
        pts = [(-21, 0), (-17.5, -7), (-10.5, 7), (-3.5, -7), (3.5, 7), (10.5, -7), (17.5, 7), (21, 0)]
        return 21, [_path(pts, col)], Rectangle(width=42 * K, height=17 * K)
    if t == "C":
        return 4, [_path([(-4, -14), (-4, 14)], col, 6), _path([(4, -14), (4, 14)], col, 6)], Rectangle(width=8 * K, height=28 * K)
    if t == "V":
        c = Circle(16 * K, color=col, stroke_width=4)
        return 16, [c, _path([(-11, 0), (-4, 0)], col, 3.4), _path([(-7.5, -3.5), (-7.5, 3.5)], col, 3.4), _path([(5, -3.5), (5, 3.5)], col, 3.4)], Circle(16 * K)
    if t == "I":
        c = Circle(16 * K, color=col, stroke_width=4)
        return 16, [c, _path([(-9, 0), (9, 0)], col, 3.4), _path([(4, -4), (9, 0), (4, 4)], col, 3.4)], Circle(16 * K)
    if t == "LAMP":
        c = Circle(14 * K, color=col, stroke_width=4)
        return 14, [c, _path([(-9.9, -9.9), (9.9, 9.9)], col), _path([(-9.9, 9.9), (9.9, -9.9)], col)], Circle(14 * K)
    if t == "X":
        return 22, [Rectangle(width=44 * K, height=20 * K, color=col, stroke_width=4)], Rectangle(width=44 * K, height=20 * K)
    raise KeyError(t)


def el(t, a, b, color=WHITE_, wire=WIRE):
    """Two-terminal element from a to b with leads. .body is the symbol, .leads the wires. V: a is +. I: arrow a to b."""
    a, b = np.array(a, float), np.array(b, float)
    half, art, bg = _art(t, color)
    d = (b - a) / np.linalg.norm(b - a)
    c, ang = (a + b) / 2, np.arctan2(d[1], d[0])
    bg.set_stroke(width=0).set_fill(BG, 1)
    body = VGroup(bg, *art).rotate(ang, about_point=ORIGIN).shift(c)
    leads = VGroup(wire_([a, c - d * half * K], wire), wire_([c + d * half * K, b], wire))
    body.set_z_index(3)
    g = VGroup(leads, body)
    g.leads, g.body, g.a, g.b = leads, body, a, b
    return g


def wire_(pts, color=WIRE, w=4.0):
    m = VMobject(stroke_color=color, stroke_width=w, fill_opacity=0)
    m.set_points_as_corners([np.array(p, float) for p in pts])
    m.joint_type = LineJointType.ROUND
    m.cap_style = CapStyleType.ROUND
    return m


def node(p, color=WHITE_, r=0.08):
    return Dot(p, radius=r, color=color).set_z_index(4)


def term(p, color=WHITE_):
    return Circle(0.09, color=color, stroke_width=4, fill_color=BG, fill_opacity=1).move_to(p).set_z_index(4)


def ground(p, color=WIRE):
    p = np.array(p, float)
    return VGroup(*[Line(p + P(-w, -y), p + P(w, -y), color=color, stroke_width=4) for w, y in ((.27, .25), (.17, .36), (.07, .47))],
                  Line(p, p + P(0, -.25), color=color, stroke_width=4))


def arrow(a, b, color=WARM, w=6, tip=0.24):
    return Arrow(a, b, buff=0, color=color, stroke_width=w, tip_length=tip, max_tip_length_to_length_ratio=0.6, max_stroke_width_to_length_ratio=20).set_z_index(5)


class Flow(VGroup):
    """Charges moving along a polyline. speed() is in scene units per second; bodies (z 3) hide the dots behind them."""
    def __init__(self, pts, speed=1.0, spacing=0.5, color=WARM, r=0.065, closed=False, show=1.0):
        super().__init__()
        self.pts = [np.array(p, float) for p in pts] + ([np.array(pts[0], float)] if closed else [])
        self.seg = np.array([np.linalg.norm(q - p) for p, q in zip(self.pts, self.pts[1:])])
        self.cum = np.concatenate([[0], np.cumsum(self.seg)])
        self.L = self.cum[-1]
        self.n = max(1, round(self.L / spacing))
        self.sp = self.L / self.n
        self.s = 0.0
        self.speed = speed if callable(speed) else (lambda: speed)
        self.add(*[Dot(radius=r, color=color) for _ in range(self.n)])
        self.place()
        self.set_z_index(2)
        self.add_updater(lambda m, dt: m.step(dt))

    def at(self, s):
        s = s % self.L
        k = min(int(np.searchsorted(self.cum, s, side="right")) - 1, len(self.seg) - 1)
        return self.pts[k] + (self.pts[k + 1] - self.pts[k]) * (s - self.cum[k]) / self.seg[k]

    def place(self):
        for k, d in enumerate(self.submobjects):
            d.move_to(self.at(self.s + (k + .5) * self.sp))

    def step(self, dt):
        self.s += self.speed() * dt
        self.place()


# ---------------------------------------------------------------- axes
class Plot(VGroup):
    """Light axes: origin at o, size w x h, data ranges xr, yr. Ticks and labels in readable text."""
    def __init__(self, o, w, h, xr, yr, xl, yl, xt=(), yt=(), px=24, xside="end", grid=False):
        super().__init__()
        self.o, self.w, self.h, self.xr, self.yr = np.array(o, float), w, h, xr, yr
        ax = VGroup(arrow(self.o, self.o + P(w + .3, 0), DIM, 3, .16), arrow(self.o, self.o + P(0, h + .3), DIM, 3, .16)).set_z_index(1)
        self.add(ax)
        for t in xt:
            v, s = t if isinstance(t, tuple) else (t, num(t, 0))
            p = self.p(v, yr[0])
            self.add(Line(p, p + P(0, -.09), color=DIM, stroke_width=3), lab(s, p + P(0, -.3), px, DIM))
        for t in yt:
            v, s = t if isinstance(t, tuple) else (t, num(t, 0))
            p = self.p(xr[0], v)
            self.add(Line(p, p + P(-.09, 0), color=DIM, stroke_width=3), lab(s, p, px, DIM, LEFT, .18))
            if grid:
                self.add(Line(p, p + P(w, 0), color=DIM, stroke_width=1.5, stroke_opacity=.25))
        e = self.o + P(w + .3, 0)
        self.add(lab(xl, e, px, DIM, RIGHT, .12))
        self.add(lab(yl, self.o + P(0, h + .3), px, DIM, UP, .1))

    def p(self, x, y):
        return self.o + P((x - self.xr[0]) / (self.xr[1] - self.xr[0]) * self.w, (y - self.yr[0]) / (self.yr[1] - self.yr[0]) * self.h)

    def curve(self, f, a, b, color, w=5, n=90):
        m = VMobject(stroke_color=color, stroke_width=w, fill_opacity=0)
        if b - a < 1e-6:
            b = a + 1e-6
        m.set_points_as_corners([self.p(x, f(x)) for x in np.linspace(a, b, n)])
        m.joint_type = LineJointType.ROUND
        return m.set_z_index(3)

    def seg(self, a, b, color, w=5):
        return Line(self.p(*a), self.p(*b), color=color, stroke_width=w).set_z_index(3)

    def dash(self, a, b, color=DIM, w=3):
        return DashedLine(self.p(*a), self.p(*b), color=color, stroke_width=w, dash_length=.1)

    def dot(self, x, y, color=YEL, r=.11):
        return Dot(self.p(x, y), radius=r, color=color).set_z_index(6)


# ---------------------------------------------------------------- scene
class V(Scene):
    title = ""

    def setup(self):
        self.camera.background_color = BG
        self.strip = Rectangle(width=14.4, height=1.16, stroke_width=0, fill_color=PANEL, fill_opacity=1).move_to(P(0, -3.43)).set_z_index(20)
        self.add(self.strip)
        if self.title:
            t = rich(self.title, 26, DIM)
            self.add(t.shift(P(-6.7, 3.55)))
        self._cap, self._t0, self._need = None, 0, 0

    def now(self):
        return self.renderer.time

    def settle(self):
        left = self._need - (self.now() - self._t0)
        if left > 0.05:
            self.wait(left)

    def cap(self, s, *anims, run_time=0.7, extra=0.0):
        """Swap the caption once the old one has been readable long enough; anims run together with the new one."""
        self.settle()
        m = rich(s, 30)
        assert m.width < 13.5, (m.width, s)
        m.move_to(P(0, -3.43)).set_z_index(21)
        outs = [a for a in anims if isinstance(a, FadeOut)]     # old labels leave before new ones arrive
        anims = [a for a in anims if not isinstance(a, FadeOut)]
        if self._cap is not None:
            outs.append(FadeOut(self._cap))
        if outs:
            self.play(*outs, run_time=0.25)
        self.play(FadeIn(m), *anims, run_time=run_time)
        self._cap, self._t0 = m, self.now() - run_time * .5
        words = len(re.sub(r"[${}|]", " ", s).split())
        self._need = max(2.4, words * .3 + .8) + extra

    def end(self, hold=2.6):
        self.settle()
        self.wait(hold)
