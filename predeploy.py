import os, re, sys, glob

root = os.path.dirname(os.path.abspath(__file__))
# 20 = booklet page formatting, 100 = booklet cover, 75/100/150 = poster tiers,
# 600 = calculator example output (4 x 150). Everything else is a package price.
APPROVED = {20,75,100,150,350,400,525,550,600,650,750,850,900,1000,1050,1200,1600,1750,2650}
errors, notes = [], []

for p in os.listdir(root):
    if p.startswith('_') or p.startswith('.') and p not in ('.nojekyll',): pass
tmp = [p for p in os.listdir(root) if p.startswith('_')]
if tmp: errors.append('temp files present: %s' % tmp)

pages = sorted(glob.glob(os.path.join(root, '*.html')))
for p in pages:
    html = open(p, encoding='utf-8').read()
    name = os.path.basename(p)
    if 'charset' not in html: errors.append('%s: no charset' % name)
    if name != '404.html' and 'dir="rtl"' not in html: notes.append('%s: no dir=rtl' % name)
    for m in re.finditer(r'(?:href|src)="([^"]+)"', html):
        u = m.group(1).split('?')[0].split('#')[0]
        if not u or u.startswith(('http://','https://','//','mailto:','tel:','data:','javascript:')): continue
        if u.startswith('/kiro/'): u = u[len('/kiro/'):]
        elif u.startswith('/'): notes.append('%s: root-absolute %s' % (name, u)); continue
        if not os.path.exists(os.path.join(root, u)):
            errors.append('%s: missing local target %s' % (name, u))
    for bad in ('undefined</', 'NaN', 'lorem ipsum'):
        if bad in html: errors.append('%s: contains %r' % (name, bad))

# money gate: every price next to a currency word must be approved
seen = {}
for f in pages + glob.glob(os.path.join(root,'*.js')):
    txt = open(f, encoding='utf-8').read()
    txt = re.sub(r'<[^>]+>', ' ', txt)
    for m in re.finditer(r'(\d{1,3}(?:,\d{3})*)\s*(?:ج\.م|جنيه|EGP)', txt):
        v = int(m.group(1).replace(',',''))
        seen.setdefault(v, set()).add(os.path.basename(f))
bad = {v: sorted(f) for v, f in seen.items() if v not in APPROVED}
if bad: errors.append('unapproved prices: %s' % bad)

# savings arithmetic: struck price minus current price must equal stated saving
for p in pages:
    html = open(p, encoding='utf-8').read()
    for m in re.finditer(r'<b><span class="n">([\d,]+)</span><span class="c">جنيه</span></b><div class="sub"><s><span class="n">([\d,]+)</span></s><em>توفير ([\d,]+) جنيه', html):
        cur, was, sav = (int(x.replace(',','')) for x in m.groups())
        if was - cur != sav:
            errors.append('%s: saving %d wrong (%d - %d)' % (os.path.basename(p), sav, was, cur))


# price cards (V2 markup): price, struck price and stated saving must agree,
# and the struck price must be approved too
for p in pages:
    html = open(p, encoding='utf-8').read()
    for m in re.finditer(r'<div class="k-price"><b>([\d,]+)</b><span class="cur">جنيه</span><s>([\d,]+)</s><span class="save"[^>]*>توفير ([\d,]+)</span>', html):
        cur, was, sav = (int(x.replace(',','')) for x in m.groups())
        name = os.path.basename(p)
        if was - cur != sav:
            errors.append('%s: saving %d wrong (%d - %d)' % (name, sav, was, cur))
        for v in (cur, was):
            if v not in APPROVED: errors.append('%s: unapproved card price %d' % (name, v))

print('prices on site:', sorted(seen))
print('ERRORS', len(errors))
for e in errors: print('  !', e)
print('NOTES', len(notes))
for n in notes[:10]: print('  -', n)
sys.exit(1 if errors else 0)
