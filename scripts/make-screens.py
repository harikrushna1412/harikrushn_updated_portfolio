"""
Generates the illustrated app screens in src/assets/shots/.

These are drawn stand-ins, not real screenshots: they show the shape of each
app (maps, itineraries, quote cards, report forms) so the showcase has
something to stand on. To use real screenshots instead, drop
<app>_0.webp, <app>_1.webp, <app>_2.webp into src/assets/shots/ — any raster
file for an app takes priority over its .svg files.

Run:  python3 scripts/make-screens.py
"""

import math
import os
import random

OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets', 'shots')
W, H = 554, 1200
FONT = "font-family=\"-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif\""


def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def rect(x, y, w, h, fill, r=0, extra=''):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" {extra}/>'


def text(x, y, s, size=24, fill='#111', weight=400, anchor='start', extra=''):
    return (f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" font-weight="{weight}" '
            f'text-anchor="{anchor}" {extra}>{esc(s)}</text>')


def circle(cx, cy, r, fill, extra=''):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}" {extra}/>'


def bar(x, y, w, h=12, fill='#E7E7EA', r=6):
    return rect(x, y, w, h, fill, r)


def status(fg='#111'):
    return (text(40, 56, '9:41', 24, fg, 600)
            + rect(W - 108, 40, 40, 18, 'none', 5, f'stroke="{fg}" stroke-width="2" opacity=".8"')
            + rect(W - 104, 44, 28, 10, fg, 2)
            + rect(W - 66, 45, 3, 8, fg, 1, 'opacity=".8"')
            + ''.join(rect(W - 160 + i * 9, 54 - i * 4, 6, 4 + i * 4, fg, 1) for i in range(4)))


def homebar(fg='#111'):
    return rect(W / 2 - 70, H - 26, 140, 8, fg, 4, 'opacity=".85"')


def svg(body, bg='#fff', defs=''):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" {FONT}>'
            f'<defs>{defs}</defs>{rect(0, 0, W, H, bg)}{body}</svg>')


def tabbar(icons, active, accent, y=H - 120, bg='#fff', line='#ECECEF'):
    out = rect(0, y, W, H - y, bg) + f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="{line}" stroke-width="2"/>'
    step = W / len(icons)
    for i, label in enumerate(icons):
        cx = step * i + step / 2
        c = accent if i == active else '#A1A1AA'
        out += rect(cx - 16, y + 22, 32, 32, c, 10, 'opacity=".9"' if i == active else 'opacity=".55"')
        out += text(cx, y + 80, label, 17, c, 600 if i == active else 500, 'middle')
    return out


def map_bg(seed, land='#EEF1EA', water='#CFE3EE', road='#FFFFFF', y0=0, y1=H):
    rnd = random.Random(seed)
    out = rect(0, y0, W, y1 - y0, land)
    # water body
    pts = []
    for i in range(9):
        a = i / 9 * math.tau
        r = rnd.uniform(110, 190)
        pts.append(f'{420 + math.cos(a) * r:.0f},{y0 + 260 + math.sin(a) * r * 0.8:.0f}')
    out += f'<polygon points="{" ".join(pts)}" fill="{water}"/>'
    # parks
    for _ in range(5):
        x, y = rnd.uniform(0, W), rnd.uniform(y0 + 80, y1 - 80)
        out += rect(x, y, rnd.uniform(60, 140), rnd.uniform(50, 120), '#DCEBD3', 18)
    # roads
    for _ in range(7):
        x1, x2 = rnd.uniform(-50, W), rnd.uniform(0, W + 50)
        out += f'<path d="M{x1:.0f} {y0} C {x1 + 80:.0f} {(y0 + y1) / 3:.0f}, {x2 - 80:.0f} {(y0 + y1) / 1.6:.0f}, {x2:.0f} {y1}" stroke="{road}" stroke-width="{rnd.choice([10, 14, 22])}" fill="none"/>'
    for _ in range(5):
        y = rnd.uniform(y0 + 40, y1 - 40)
        out += f'<path d="M-20 {y:.0f} Q {W / 2:.0f} {y + rnd.uniform(-90, 90):.0f} {W + 20} {y + rnd.uniform(-60, 60):.0f}" stroke="{road}" stroke-width="{rnd.choice([8, 12, 18])}" fill="none"/>'
    return out


def pin(x, y, color, label=None):
    out = (f'<path d="M{x} {y} c -18 -22 -26 -32 -26 -46 a 26 26 0 1 1 52 0 c 0 14 -8 24 -26 46 z" '
           f'fill="{color}" stroke="#fff" stroke-width="4"/>' + circle(x, y - 46, 9, '#fff'))
    if label:
        out += text(x, y - 40, label, 18, color, 700, 'middle')
    return out


def cluster(x, y, n, color):
    return (circle(x, y, 34, color, 'opacity=".22"') + circle(x, y, 24, color, 'stroke="#fff" stroke-width="4"')
            + text(x, y + 7, str(n), 19, '#fff', 700, 'middle'))


def photo(x, y, w, h, r, seed, defs_out):
    """A landscape 'photo': sky gradient, sun, layered hills."""
    rnd = random.Random(seed)
    skies = [('#FDB97A', '#F06C8B'), ('#8EC5FC', '#E0C3FC'), ('#FAD961', '#F76B1C'), ('#A1C4FD', '#C2E9FB'),
             ('#5B6CF0', '#F7A38B')]
    a, b = skies[seed % len(skies)]
    gid, cid = f'sky{seed}', f'clip{seed}{x}{y}'
    defs_out.append(f'<linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/>'
                    f'<stop offset="1" stop-color="{b}"/></linearGradient>'
                    f'<clipPath id="{cid}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"/></clipPath>')
    out = f'<g clip-path="url(#{cid})">' + rect(x, y, w, h, f'url(#{gid})')
    out += circle(x + w * rnd.uniform(0.25, 0.75), y + h * 0.42, h * 0.11, '#FFF7E0', 'opacity=".9"')
    shades = ['#2E3A59', '#22304A', '#151E33']
    for i, sh in enumerate(shades):
        base = y + h * (0.55 + i * 0.13)
        d = f'M{x} {y + h} L{x} {base:.0f}'
        for k in range(1, 7):
            px = x + w * k / 6
            d += f' Q {px - w / 12:.0f} {base - rnd.uniform(10, 60) * (1.2 - i * 0.3):.0f} {px:.0f} {base + rnd.uniform(-10, 10):.0f}'
        d += f' L{x + w} {y + h} Z'
        out += f'<path d="{d}" fill="{sh}" opacity="{0.55 + i * 0.2:.2f}"/>'
    return out + '</g>'


def write(name, content):
    with open(os.path.join(OUT, name), 'w') as f:
        f.write(content)


# ── PhotoSpot ──────────────────────────────────────────────────────────────
PS = '#FF5A36'


def photospot_map():
    b = map_bg(3)
    b += rect(0, 0, W, 150, '#fff', 0, 'opacity=".0"')
    b += status()
    b += rect(28, 84, W - 56, 64, '#fff', 32, 'filter="url(#sh)"') + circle(64, 116, 11, 'none', 'stroke="#71717A" stroke-width="3"')
    b += text(90, 124, 'Search photo spots', 22, '#71717A')
    chips = [('All', True), ('Sunsets', False), ('Cities', False), ('Nature', False)]
    x = 28
    for c, on in chips:
        w = len(c) * 12 + 40
        b += rect(x, 166, w, 44, PS if on else '#fff', 22, '' if on else 'filter="url(#sh)"')
        b += text(x + w / 2, 195, c, 19, '#fff' if on else '#27272A', 600, 'middle')
        x += w + 10
    for cx, cy, n in [(150, 330, 24), (380, 470, 12), (210, 610, 8), (440, 300, 5)]:
        b += cluster(cx, cy, n, PS)
    b += pin(300, 420, '#18181B') + pin(110, 520, PS)
    b += circle(260, 700, 40, '#3B82F6', 'opacity=".18"') + circle(260, 700, 13, '#3B82F6', 'stroke="#fff" stroke-width="5"')
    # bottom card
    defs = []
    b += rect(24, 760, W - 48, 300, '#fff', 30, 'filter="url(#sh)"')
    b += photo(44, 780, 170, 170, 20, 1, defs)
    b += text(234, 816, 'Golden Gate Overlook', 24, '#18181B', 700)
    b += text(234, 848, 'Sunset · 2.4 km away', 19, '#71717A')
    b += ''.join(circle(244 + i * 26, 884, 9, '#FBBF24') for i in range(5))
    b += text(380, 891, '4.9', 19, '#18181B', 600)
    b += rect(234, 910, 150, 40, PS, 20) + text(309, 937, 'Directions', 18, '#fff', 600, 'middle')
    b += rect(394, 910, 116, 40, '#F4F4F5', 20) + text(452, 937, 'Save', 18, '#18181B', 600, 'middle')
    b += text(44, 1000, 'Best light: 6:42 PM · Tripod friendly', 19, '#52525B')
    b += tabbar(['Map', 'Plan', 'Events', 'Profile'], 0, PS, 1080)
    b += homebar()
    return svg(b, defs=''.join(defs) + SHADOW)


def photospot_planner():
    defs = []
    b = status()
    b += text(36, 132, 'AI Trip Planner', 40, '#18181B', 800)
    b += text(36, 170, 'Kyoto · 3 days · Spring', 22, '#71717A')
    b += rect(36, 196, W - 72, 120, '#FFF1EC', 24)
    b += circle(84, 256, 24, PS) + text(84, 264, '✦', 22, '#fff', 700, 'middle')
    b += text(124, 242, 'Pack a light jacket and', 21, '#7C2D12', 600)
    b += text(124, 272, 'rain shell — 14°C, showers', 21, '#7C2D12', 600)
    b += text(124, 300, 'on day 2.', 21, '#7C2D12', 600)
    days = [('Day 1', 'Fushimi Inari at sunrise', '☀ 18°', 'Train · 22 min'),
            ('Day 2', 'Arashiyama bamboo grove', '☂ 14°', 'Bus · 35 min'),
            ('Day 3', 'Gion lanes at blue hour', '⛅ 16°', 'Walk · 12 min')]
    y = 346
    for i, (d, t, w, tr) in enumerate(days):
        b += rect(36, y, W - 72, 200, '#fff', 24, 'filter="url(#sh)"')
        b += photo(54, y + 18, 130, 164, 18, i + 2, defs)
        b += text(204, y + 50, d.upper(), 16, PS, 700, extra='letter-spacing="2"')
        for k, line in enumerate(wrap(t, 19)[:2]):
            b += text(204, y + 84 + k * 28, line, 22, '#18181B', 700)
        b += rect(204, y + 132, 92, 34, '#F4F4F5', 17) + text(250, y + 155, w, 17, '#18181B', 600, 'middle')
        b += text(310, y + 155, tr, 17, '#71717A')
        y += 220
    b += rect(36, 1012, W - 72, 72, PS, 36) + text(W / 2, 1057, 'Regenerate itinerary', 22, '#fff', 700, 'middle')
    b += homebar()
    return svg(b, '#FAFAFA', ''.join(defs) + SHADOW)


def photospot_detail():
    defs = []
    b = photo(0, 0, W, 560, 0, 4, defs)
    b += status('#fff')
    b += circle(64, 120, 26, '#fff', 'opacity=".9"') + text(64, 129, '‹', 30, '#18181B', 700, 'middle')
    b += circle(W - 64, 120, 26, '#fff', 'opacity=".9"') + text(W - 64, 129, '♡', 24, PS, 700, 'middle')
    b += rect(0, 520, W, H - 520, '#fff', 36)
    b += text(36, 590, 'Lake Moraine Viewpoint', 32, '#18181B', 800)
    b += text(36, 628, 'Banff, Canada · Lakes & mountains', 20, '#71717A')
    stats = [('4.9', 'Rating'), ('1.2k', 'Photos'), ('6:10', 'Sunrise')]
    for i, (v, l) in enumerate(stats):
        x = 36 + i * 164
        b += rect(x, 656, 150, 96, '#F4F4F5', 20)
        b += text(x + 75, 700, v, 26, '#18181B', 800, 'middle') + text(x + 75, 730, l, 17, '#71717A', 500, 'middle')
    b += text(36, 800, 'From the community', 22, '#18181B', 700)
    for i in range(3):
        b += photo(36 + i * 164, 820, 150, 150, 18, 6 + i, defs)
    b += text(36, 1012, 'Nearby: 3 hotels · 2 tours', 19, '#71717A')
    b += rect(36, 1036, W - 72, 72, PS, 36) + text(W / 2, 1081, 'Add to trip', 22, '#fff', 700, 'middle')
    b += homebar()
    return svg(b, defs=''.join(defs) + SHADOW)


# ── MTV App ────────────────────────────────────────────────────────────────
MT = '#6D28D9'


def mtv_home():
    b = status()
    b += text(36, 132, 'Good evening', 22, '#71717A') + text(36, 176, 'Your day, offline.', 38, '#18181B', 800)
    b += rect(36, 210, W - 72, 210, MT, 30)
    b += text(64, 262, 'TODAY', 16, '#DDD6FE', 700, extra='letter-spacing="2"')
    b += text(64, 310, '7 of 9 habits', 34, '#fff', 800)
    b += rect(64, 340, W - 128, 14, '#8B5CF6', 7) + rect(64, 340, (W - 128) * 0.78, 14, '#fff', 7)
    b += text(64, 394, '● Saved on device · synced 2m ago', 18, '#DDD6FE', 500)
    items = [('Morning reflection', '10 min', True), ('Gratitude journal', '3 entries', True),
             ('Evening walk', '30 min', False), ('Read 20 pages', 'Chapter 4', True)]
    y = 452
    for t, s, done in items:
        b += rect(36, y, W - 72, 104, '#fff', 22, 'filter="url(#sh)"')
        b += circle(86, y + 52, 20, MT if done else 'none', f'stroke="{MT}" stroke-width="3"')
        if done:
            b += f'<path d="M77 {y + 52} l7 7 l12 -14" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>'
        b += text(128, y + 46, t, 22, '#18181B', 700) + text(128, y + 76, s, 18, '#71717A')
        y += 120
    b += tabbar(['Today', 'Journal', 'Insights', 'Me'], 0, MT, 1080)
    b += homebar()
    return svg(b, '#FAFAFA', SHADOW)


def mtv_insights():
    b = status()
    b += text(36, 132, 'Insights', 40, '#18181B', 800) + text(36, 170, 'Last 7 days', 22, '#71717A')
    b += rect(36, 200, W - 72, 360, '#fff', 28, 'filter="url(#sh)"')
    vals = [0.45, 0.7, 0.55, 0.9, 0.65, 0.8, 0.95]
    for i, v in enumerate(vals):
        x = 76 + i * 64
        h = 220 * v
        b += rect(x, 500 - h, 36, h, MT if i == 6 else '#DDD6FE', 10)
        b += text(x + 18, 534, 'MTWTFSS'[i], 17, '#71717A', 600, 'middle')
    b += text(64, 250, 'Consistency', 20, '#71717A') + text(64, 286, '86%', 34, '#18181B', 800)
    for i, (l, v, c) in enumerate([('Mood', 'Calm', '#10B981'), ('Focus', '2h 40m', '#F59E0B'),
                                   ('Streak', '12 days', MT), ('Entries', '18', '#3B82F6')]):
        x = 36 + (i % 2) * ((W - 88) / 2 + 16)
        y = 590 + (i // 2) * 170
        b += rect(x, y, (W - 88) / 2, 150, '#fff', 24, 'filter="url(#sh)"')
        b += circle(x + 40, y + 42, 14, c) + text(x + 28, y + 96, l, 19, '#71717A')
        b += text(x + 28, y + 130, v, 26, '#18181B', 800)
    b += rect(36, 950, W - 72, 92, '#F5F3FF', 24)
    b += text(64, 1004, 'Works without internet ✓', 21, MT, 700)
    b += tabbar(['Today', 'Journal', 'Insights', 'Me'], 2, MT, 1080)
    b += homebar()
    return svg(b, '#FAFAFA', SHADOW)


def mtv_premium():
    defs = ('<linearGradient id="mtvg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4C1D95"/>'
            '<stop offset="1" stop-color="#DB2777"/></linearGradient>')
    b = rect(0, 0, W, H, 'url(#mtvg)') + status('#fff')
    b += text(W / 2, 220, '✦', 64, '#FDE68A', 700, 'middle')
    b += text(W / 2, 300, 'Go Premium', 44, '#fff', 800, 'middle')
    b += text(W / 2, 342, 'Unlock every journey and insight', 21, '#F5D0FE', 500, 'middle')
    for i, f in enumerate(['Unlimited journals', 'Deep insights & trends', 'Custom themes', 'Priority sync']):
        y = 410 + i * 64
        b += circle(80, y, 14, '#FDE68A') + text(110, y + 8, f, 22, '#fff', 600)
    plans = [('Yearly', '$29.99', 'Save 50%', True), ('Monthly', '$4.99', '', False)]
    y = 690
    for p, price, tag, on in plans:
        b += rect(36, y, W - 72, 110, '#fff' if on else 'none', 24, '' if on else 'stroke="#F5D0FE" stroke-width="2"')
        c = '#18181B' if on else '#fff'
        b += text(68, y + 48, p, 24, c, 800) + text(68, y + 80, price, 20, '#71717A' if on else '#F5D0FE')
        if tag:
            b += rect(W - 200, y + 34, 132, 40, '#DB2777', 20) + text(W - 134, y + 61, tag, 17, '#fff', 700, 'middle')
        y += 130
    b += rect(36, 970, W - 72, 76, '#FDE68A', 38) + text(W / 2, 1017, 'Continue', 24, '#4C1D95', 800, 'middle')
    b += text(W / 2, 1080, 'Restore purchases', 18, '#F5D0FE', 500, 'middle')
    b += homebar('#fff')
    return svg(b, defs=defs)


# ── Dscvr ──────────────────────────────────────────────────────────────────
DS = '#0EA5E9'


def dscvr_map():
    b = map_bg(11, '#ECEFF3', '#D4E4F1')
    b += status()
    # route
    b += ('<path d="M120 900 C 160 760, 300 760, 300 620 S 420 460, 400 340" stroke="#0EA5E9" '
          'stroke-width="12" fill="none" stroke-linecap="round"/>')
    b += circle(400, 340, 58, DS, 'opacity=".14"') + circle(400, 340, 58, 'none', f'stroke="{DS}" stroke-width="3" stroke-dasharray="10 8"')
    b += pin(400, 340, '#0F172A')
    for x, y, i in [(220, 520, 'A'), (460, 640, 'M'), (110, 360, 'J')]:
        b += circle(x, y, 30, '#fff') + circle(x, y, 25, ['#F97316', '#22C55E', '#A855F7']['AMJ'.index(i)])
        b += text(x, y + 8, i, 22, '#fff', 800, 'middle')
    b += circle(120, 900, 44, DS, 'opacity=".2"') + circle(120, 900, 14, DS, 'stroke="#fff" stroke-width="5"')
    b += rect(28, 84, W - 56, 72, '#fff', 24, 'filter="url(#sh)"')
    b += circle(70, 120, 9, '#22C55E') + text(92, 128, 'Live · 3 friends nearby', 22, '#18181B', 600)
    b += rect(24, 950, W - 48, 150, '#fff', 30, 'filter="url(#sh)"')
    b += text(56, 1000, 'Head north on Market St', 24, '#18181B', 700)
    b += text(56, 1034, '1.8 km · 6 min · arriving 6:24 PM', 19, '#71717A')
    b += rect(56, 1054, W - 112, 10, '#E0F2FE', 5) + rect(56, 1054, (W - 112) * 0.35, 10, DS, 5)
    b += homebar()
    return svg(b, defs=SHADOW)


def dscvr_activity():
    b = status()
    b += text(36, 132, 'Activity', 40, '#18181B', 800)
    tabs = [('All', True), ('Arrivals', False), ('Departures', False)]
    x = 36
    for t, on in tabs:
        w = len(t) * 13 + 40
        b += rect(x, 160, w, 46, '#0F172A' if on else '#F1F5F9', 23)
        b += text(x + w / 2, 190, t, 19, '#fff' if on else '#334155', 600, 'middle')
        x += w + 10
    rows = [('A', '#F97316', 'Aarav arrived at Office', '2 min ago · Geofence'),
            ('M', '#22C55E', 'Maya left Home', '14 min ago · Geofence'),
            ('J', '#A855F7', 'Jay is moving', '22 min ago · 34 km/h'),
            ('A', '#F97316', 'Aarav left Gym', '1 h ago · Geofence'),
            ('M', '#22C55E', 'Maya arrived at Campus', '2 h ago · Geofence'),
            ('☀', DS, 'Daily check-in sent', '8:00 AM · Scheduled')]
    y = 236
    for ini, c, t, s in rows:
        b += rect(36, y, W - 72, 110, '#fff', 22, 'filter="url(#sh)"')
        b += circle(92, y + 55, 28, c) + text(92, y + 64, ini, 24, '#fff', 800, 'middle')
        b += text(140, y + 50, t, 22, '#0F172A', 700) + text(140, y + 80, s, 18, '#64748B')
        y += 126
    b += tabbar(['Map', 'Activity', 'Places', 'Me'], 1, DS, 1080)
    b += homebar()
    return svg(b, '#F8FAFC', SHADOW)


def dscvr_place():
    b = map_bg(19, '#ECEFF3', '#D4E4F1', y1=560)
    b += circle(W / 2, 300, 150, DS, 'opacity=".16"') + circle(W / 2, 300, 150, 'none', f'stroke="{DS}" stroke-width="4"')
    b += pin(W / 2, 320, '#0F172A')
    b += status()
    b += rect(0, 520, W, H - 520, '#fff', 36)
    b += text(36, 590, 'Home', 34, '#0F172A', 800) + text(36, 626, '221 Pine Street', 20, '#64748B')
    b += text(36, 690, 'Radius', 20, '#334155', 700) + text(W - 36, 690, '150 m', 20, DS, 700, 'end')
    b += rect(36, 712, W - 72, 10, '#E2E8F0', 5) + rect(36, 712, (W - 72) * 0.4, 10, DS, 5) + circle(36 + (W - 72) * 0.4, 717, 16, '#fff', f'stroke="{DS}" stroke-width="4"')
    toggles = [('Notify on arrival', True), ('Notify on departure', True), ('Quiet hours 11 PM–7 AM', False),
               ('Battery saver tracking', True)]
    y = 770
    for t, on in toggles:
        b += text(36, y + 34, t, 21, '#0F172A', 500)
        b += rect(W - 110, y + 8, 74, 40, DS if on else '#CBD5E1', 20) + circle(W - 56 if on else W - 90, y + 28, 16, '#fff')
        b += f'<line x1="36" y1="{y + 66}" x2="{W - 36}" y2="{y + 66}" stroke="#F1F5F9" stroke-width="2"/>'
        y += 76
    b += rect(36, 1090, W - 72, 68, '#0F172A', 34) + text(W / 2, 1132, 'Save place', 22, '#fff', 700, 'middle')
    return svg(b)


# ── Quote App ──────────────────────────────────────────────────────────────
QA = '#B45309'


def wrap(s, n):
    words, lines, cur = s.split(), [], ''
    for w in words:
        if len(cur) + len(w) + 1 > n:
            lines.append(cur)
            cur = w
        else:
            cur = (cur + ' ' + w).strip()
    return lines + [cur]


def quote_card(dark, q, author, font, active=0):
    bg, fg, sub = ('#111111', '#F5F5F4', '#A8A29E') if dark else ('#FAF7F2', '#1C1917', '#78716C')
    b = status(fg)
    b += text(36, 132, 'Today', 22, sub, 600) + text(W - 36, 132, '♡  ⤴', 26, fg, 500, 'end')
    b += text(56, 380, '“', 160, QA if not dark else '#F59E0B', 700, extra=f'font-family="{font}"')
    y = 470
    for line in wrap(q, 20):
        b += text(56, y, line, 40, fg, 600, extra=f'font-family="{font}"')
        y += 58
    b += rect(56, y + 10, 48, 4, QA if not dark else '#F59E0B', 2)
    b += text(56, y + 60, author, 22, sub, 600)
    b += ''.join(circle(W / 2 - 40 + i * 20, 1010, 6 if i == active else 4, fg if i == active else sub) for i in range(5))
    b += text(W / 2, 1070, 'Swipe for the next one', 18, sub, 500, 'middle')
    b += homebar(fg)
    return svg(b, bg)


def quote_saved():
    b = status()
    b += text(36, 132, 'Saved', 40, '#1C1917', 800)
    chips = [('All', True), ('Courage', False), ('Calm', False), ('Work', False)]
    x = 36
    for c, on in chips:
        w = len(c) * 12 + 40
        b += rect(x, 160, w, 46, QA if on else '#F5F0E8', 23) + text(x + w / 2, 190, c, 19, '#fff' if on else '#57534E', 600, 'middle')
        x += w + 10
    qs = [('Small steps every day add up to big results.', 'Unknown'),
          ('Stay close to anything that makes you glad you are alive.', 'Hafiz'),
          ('The best way out is always through.', 'Robert Frost'),
          ('Begin anywhere.', 'John Cage')]
    y = 236
    for q, a in qs:
        lines = wrap(q, 32)
        h = 70 + len(lines) * 32
        b += rect(36, y, W - 72, h, '#fff', 22, 'filter="url(#sh)"')
        for i, l in enumerate(lines):
            b += text(64, y + 46 + i * 32, l, 21, '#1C1917', 600, extra='font-family="Georgia,serif"')
        b += text(64, y + h - 20, '— ' + a, 17, '#78716C')
        y += h + 16
    b += rect(36, 880, W - 72, 160, '#FFFBEB', 24)
    b += text(64, 928, 'Daily reminder', 21, '#1C1917', 700) + text(64, 960, 'A new quote at 8:00 AM', 19, '#78716C')
    b += rect(W - 132, 912, 74, 40, QA, 20) + circle(W - 78, 932, 16, '#fff')
    b += text(64, 1010, 'Font: Serif · Theme: Auto', 19, '#78716C')
    b += tabbar(['Today', 'Explore', 'Saved', 'Settings'], 2, QA, 1080)
    b += homebar()
    return svg(b, '#FAF7F2', SHADOW)


# ── Visit College ──────────────────────────────────────────────────────────
VC = '#2563EB'


def vc_list():
    defs = []
    b = status()
    b += text(36, 132, 'My campus visits', 36, '#0F172A', 800)
    b += text(36, 170, '4 visits · 2 reports ready', 21, '#64748B')
    rows = [('Riverside University', 'Visited Mar 12', 86, 'Report ready'),
            ('Northfield College', 'Visited Mar 9', 72, 'Report ready'),
            ('Lakeshore Institute', 'In progress · 14/30', 0, ''),
            ('Westbrook State', 'Planned · Apr 2', 0, '')]
    y = 206
    for i, (n, s, score, tag) in enumerate(rows):
        b += rect(36, y, W - 72, 184, '#fff', 24, 'filter="url(#sh)"')
        b += photo(56, y + 20, 144, 144, 18, 10 + i, defs)
        b += text(220, y + 58, n if len(n) < 20 else n[:19] + '…', 22, '#0F172A', 700)
        b += text(220, y + 90, s, 18, '#64748B')
        if score:
            b += rect(220, y + 112, 96, 40, '#EFF6FF', 20) + text(268, y + 139, f'{score}/100', 18, VC, 700, 'middle')
            b += text(330, y + 139, tag, 17, '#16A34A', 600)
        else:
            b += rect(220, y + 124, 250, 10, '#E2E8F0', 5) + rect(220, y + 124, 250 * (0.47 if 'progress' in s else 0.05), 10, VC, 5)
        y += 200
    b += circle(W - 84, 1000, 44, VC, 'filter="url(#sh)"') + text(W - 84, 1014, '+', 42, '#fff', 600, 'middle')
    b += tabbar(['Visits', 'Compare', 'Reports', 'Me'], 0, VC, 1080)
    b += homebar()
    return svg(b, '#F8FAFC', ''.join(defs) + SHADOW)


def vc_question():
    defs = []
    b = status()
    b += text(36, 132, '‹  Riverside University', 22, '#64748B', 600)
    b += text(36, 186, 'Housing & dorms', 34, '#0F172A', 800)
    b += rect(36, 210, W - 72, 10, '#E2E8F0', 5) + rect(36, 210, (W - 72) * 0.6, 10, VC, 5)
    b += text(W - 36, 250, 'Question 18 of 30', 18, '#64748B', 500, 'end')
    b += text(36, 312, 'How clean and well-kept', 26, '#0F172A', 700) + text(36, 346, 'were the dorm rooms?', 26, '#0F172A', 700)
    for i in range(5):
        on = i == 3
        x = 36 + i * 98
        b += rect(x, 380, 86, 86, VC if on else '#fff', 20, '' if on else 'stroke="#E2E8F0" stroke-width="2"')
        b += text(x + 43, 434, str(i + 1), 28, '#fff' if on else '#334155', 700, 'middle')
    b += text(36, 520, 'Notes', 20, '#334155', 700)
    b += rect(36, 538, W - 72, 200, '#fff', 20, 'stroke="#E2E8F0" stroke-width="2"')
    b += text(60, 584, 'Rooms were bright and recently', 20, '#0F172A') + text(60, 614, 'renovated, shared kitchen on', 20, '#0F172A')
    b += text(60, 644, 'every floor|', 20, '#0F172A')
    for i in range(18):
        h = 10 + abs(math.sin(i * 1.3)) * 30
        b += rect(60 + i * 12, 696 - h / 2, 6, h, VC, 3)
    b += circle(W - 90, 696, 28, VC) + rect(W - 96, 682, 12, 22, '#fff', 6)
    b += text(36, 790, 'Photos', 20, '#334155', 700)
    for i in range(3):
        b += photo(36 + i * 132, 808, 120, 120, 16, 14 + i, defs)
    b += rect(36 + 3 * 132, 808, 86, 120, '#F1F5F9', 16) + text(36 + 3 * 132 + 43, 878, '+', 34, '#64748B', 500, 'middle')
    b += rect(36, 1000, (W - 88) / 2, 72, '#F1F5F9', 36) + text(36 + (W - 88) / 4, 1045, 'Back', 21, '#334155', 700, 'middle')
    b += rect(52 + (W - 88) / 2, 1000, (W - 88) / 2, 72, VC, 36) + text(52 + 3 * (W - 88) / 4, 1045, 'Next', 21, '#fff', 700, 'middle')
    b += homebar()
    return svg(b, '#F8FAFC', ''.join(defs))


def vc_report():
    b = status()
    b += text(36, 132, 'Campus report', 36, '#0F172A', 800)
    b += rect(56, 170, W - 112, 760, '#fff', 12, 'filter="url(#sh)"')
    b += rect(56, 170, W - 112, 110, VC, 12) + rect(56, 250, W - 112, 30, VC)
    b += text(86, 222, 'RIVERSIDE UNIVERSITY', 20, '#fff', 800, extra='letter-spacing="1"')
    b += text(86, 254, 'Campus visit · March 12', 17, '#BFDBFE')
    b += text(86, 340, 'Overall', 18, '#64748B') + text(86, 392, '86', 54, '#0F172A', 800) + text(160, 392, '/100', 22, '#64748B')
    cats = [('Academics', 0.9), ('Housing', 0.8), ('Food', 0.7), ('Safety', 0.95), ('Campus life', 0.85)]
    y = 440
    for c, v in cats:
        b += text(86, y, c, 18, '#334155', 600) + text(W - 86, y, f'{int(v * 100)}', 18, '#0F172A', 700, 'end')
        b += rect(86, y + 14, W - 172, 10, '#E2E8F0', 5) + rect(86, y + 14, (W - 172) * v, 10, VC, 5)
        y += 64
    for i in range(5):
        b += bar(86, 790 + i * 24, (W - 172) * (0.95 - (i % 3) * 0.15), 10, '#E2E8F0', 5)
    b += rect(36, 960, (W - 88) / 2, 72, '#F1F5F9', 36) + text(36 + (W - 88) / 4, 1005, 'Share', 21, '#334155', 700, 'middle')
    b += rect(52 + (W - 88) / 2, 960, (W - 88) / 2, 72, VC, 36) + text(52 + 3 * (W - 88) / 4, 1005, 'Export PDF', 21, '#fff', 700, 'middle')
    b += homebar()
    return svg(b, '#F8FAFC', SHADOW)


# ── COC Admin (web dashboard, 4:3) ────────────────────────────────────────
def coc_dashboard():
    w, h = 1200, 900
    gr = '#16A34A'
    b = rect(0, 0, w, h, '#F4F4F5')
    b += rect(0, 0, 230, h, '#18181B')
    b += rect(28, 32, 40, 40, '#F59E0B', 10) + text(82, 60, 'COC Admin', 22, '#fff', 800)
    for i, (n, on) in enumerate([('Layouts', True), ('Town Hall', False), ('Builder Hall', False), ('Reposts', False), ('Settings', False)]):
        y = 120 + i * 56
        if on:
            b += rect(16, y, 198, 44, '#27272A', 10)
        b += rect(32, y + 14, 16, 16, '#F59E0B' if on else '#52525B', 4) + text(62, y + 28, n, 18, '#fff' if on else '#A1A1AA', 600)
    b += text(270, 72, 'Layout moderation', 30, '#18181B', 800)
    b += rect(w - 330, 40, 290, 48, '#fff', 12, 'stroke="#E4E4E7" stroke-width="2"') + text(w - 310, 71, 'Search by player or tag', 17, '#A1A1AA')
    stats = [('Pending', '128', '#F59E0B'), ('Approved', '3,412', gr), ('Rejected', '276', '#EF4444'), ('Reposts', '41', '#6366F1')]
    for i, (l, v, c) in enumerate(stats):
        x = 270 + i * 225
        b += rect(x, 112, 210, 100, '#fff', 16)
        b += circle(x + 30, 146, 8, c) + text(x + 46, 152, l, 17, '#71717A', 600) + text(x + 22, 194, v, 30, '#18181B', 800)
    tabs = [('Pending', True), ('Approved', False), ('Rejected', False)]
    x = 270
    for t, on in tabs:
        b += rect(x, 238, 130, 42, '#18181B' if on else '#fff', 21) + text(x + 65, 265, t, 17, '#fff' if on else '#52525B', 600, 'middle')
        x += 142
    b += rect(w - 300, 238, 120, 42, '#fff', 21) + text(w - 240, 265, 'TH 15 ▾', 17, '#18181B', 600, 'middle')
    b += rect(w - 168, 238, 128, 42, '#fff', 21) + text(w - 104, 265, 'BH 10 ▾', 17, '#18181B', 600, 'middle')
    rnd = random.Random(5)
    for i in range(6):
        cx, cy = 270 + (i % 3) * 300, 304 + (i // 3) * 290
        b += rect(cx, cy, 284, 274, '#fff', 16)
        b += rect(cx + 14, cy + 14, 256, 160, '#86A35B', 12)
        # base grid
        for gx in range(8):
            for gy in range(5):
                if rnd.random() < 0.55:
                    col = rnd.choice(['#A16207', '#78716C', '#57534E', '#CA8A04', '#7C3AED'])
                    b += rect(cx + 34 + gx * 28, cy + 26 + gy * 28, 22, 22, col, 4)
        b += text(cx + 16, cy + 206, f'Town Hall {rnd.choice([12, 13, 14, 15, 16])} · War base', 17, '#18181B', 700)
        b += text(cx + 16, cy + 230, f'by player_{rnd.randint(100, 999)}', 15, '#71717A')
        b += rect(cx + 16, cy + 240, 120, 24, '#DCFCE7', 12) + text(cx + 76, cy + 257, 'Approve', 14, gr, 700, 'middle')
        b += rect(cx + 146, cy + 240, 120, 24, '#FEE2E2', 12) + text(cx + 206, cy + 257, 'Reject', 14, '#DC2626', 700, 'middle')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" {FONT}>'
            f'{b}</svg>')


SHADOW = ('<filter id="sh" x="-10%" y="-10%" width="120%" height="140%">'
          '<feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#0F172A" flood-opacity=".08"/></filter>')

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    screens = {
        'photospot': [photospot_map, photospot_planner, photospot_detail],
        'mtv': [mtv_home, mtv_insights, mtv_premium],
        'dscvr': [dscvr_map, dscvr_activity, dscvr_place],
        'quote': [lambda: quote_card(True, 'Small steps every day add up to big results.', 'Unknown', 'Georgia,serif', 1),
                  lambda: quote_card(False, 'The best way out is always through.', 'Robert Frost', 'Georgia,serif', 2),
                  quote_saved],
        'visitcollege': [vc_list, vc_question, vc_report],
    }
    for app, fns in screens.items():
        for i, fn in enumerate(fns):
            write(f'{app}_{i}.svg', fn())
    write('cocadmin_0.svg', coc_dashboard())
    print('written to', os.path.abspath(OUT))
