"""One-time import of the old HTML pages into Markdown, data and code files.
Run from site/:  python3 tools/import_legacy.py
Nothing is rewritten: text is moved, and tools/verify-import.mjs checks that."""
import glob, json, os, re, shutil, sys, textwrap
from bs4 import BeautifulSoup as BS, NavigableString as NS, Comment
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')) + '/'
OUT = ROOT + 'site/src/content/'
TOPICS = {v: k for k, l in json.load(open(ROOT + 'site/tools/topics.json')).items() for v in l}
# Pages that never named a best approach. Chosen from each page's own comparison table.
BEST = {2918: 1, 869: 1, 1290: 1, 1432: 1, 1920: 2, 2138: 1, 3024: 1, 3392: 1, 3537: 1, 3545: 1, 3550: 1, 3566: 1, 3591: 1, 3618: 2, 3619: 1, 3622: 1, 3732: 2, 3765: 3, 3775: 1, 73: 3, 1: 3, 2094: 1, 3387: 2}
LANG = {'C++': 'cpp', 'Java': 'java', 'Python': 'py'}
# Short "what it asks" lines for pages whose own opening sentence stops at a list. Each restates that page's list.
ASK = {
 1432: 'You are given an integer `num`. Twice, separately, replace every copy of one digit with another digit. Return the largest possible difference between the two results.',
 1829: 'You are given a sorted array and a number `maximumBit`. For each query, find the `k` below 2<sup>maximumBit</sup> that makes the XOR of all remaining numbers and `k` as large as possible, then remove the last number.',
 2138: 'Split a string into groups of size `k`. If the last group is too short, complete it with the `fill` character.',
 3335: 'In one transformation, `z` becomes `ab` and every other letter becomes the next letter. Find the length of the string after `t` transformations.',
 3392: 'Count the subarrays of length 3 where the sum of the first and third numbers is exactly half of the second.',
 3442: 'Find the largest difference between the counts of two letters, where the first letter appears an odd number of times and the second an even number.',
 3487: 'You are given an integer array. Delete any elements, but not all. Then return the largest sum of a subarray in which all elements are unique.',
 3618: 'Put the numbers at prime indices into array A and all others into array B. Return the absolute difference between the two sums.',
 3619: 'Given an m x n `grid` and a positive integer `k`, count the islands whose total value is divisible by `k`.',
 3637: 'Determine if an array strictly increases, then strictly decreases, then strictly increases again.',
 3638: 'A shipment is a run of neighbouring parcels. It is balanced if its last parcel is lighter than its heaviest one. Return the largest number of balanced shipments that do not overlap.',
 3774: 'Find the absolute difference between the sum of the `k` largest and the sum of the `k` smallest numbers.',
 3775: 'Count the vowels in the first word. Then reverse every later word that has the same number of vowels.',
 3965: 'Tasks form a tree. A leaf finishes after its own time. Any other task waits for its last child, then works for its base time plus the gap between its latest and earliest child. Return when task 0 finishes.',
 4007: 'Build a fence from planks of one height. Use a plank as it is, or join two planks into one. Return the largest number of planks of equal height.'}
warn = []
norm = lambda s: re.sub(r'\s+', ' ', s).strip()

def esc(t):
    t = re.sub(r'([\\`*_\[\]<>~|])', r'\\\1', t)
    return t.replace('&', '&amp;')
def url(u): return re.sub(r'^https?://(www\.)?algopush\.com(?=/|$)', '', u) or '/'
def inline(e):
    o = ''
    for c in e.children:
        if isinstance(c, Comment): continue
        if isinstance(c, NS): o += esc(re.sub(r'\s+', ' ', str(c))); continue
        n = c.name; x = inline(c)
        if n in ('strong', 'b', 'em', 'i', 'code'):
            if n == 'code' and all(isinstance(k, NS) for k in c.children):
                t = re.sub(r'\s+', ' ', c.get_text()); f = '``' if '`' in t else '`'
                o += f + t + f if t.strip() else ''; continue
            tag = {'b': 'strong', 'i': 'em'}.get(n, n); m = {'strong': '**', 'em': '*'}.get(tag)
            s = x.strip(); a = ' ' if x[:1] == ' ' else ''; z = ' ' if x[-1:] == ' ' and s else ''
            if not s: o += x; continue
            # Markdown emphasis fails next to some punctuation, so fall back to plain tags there
            safe = m and re.match(r'[A-Za-z0-9]', s) and re.search(r'[A-Za-z0-9:.!?)]$', s)
            o += a + (f'{m}{s}{m}' if safe else f'<{tag}>{s}</{tag}>') + z
        elif n == 'a': o += f'[{x.strip()}]({url(c.get("href", "#"))})' + (' ' if x.endswith(' ') else '')
        elif n == 'br': o += '<br>'
        elif n in ('sup', 'sub', 'small', 'kbd'): o += f'<{n}>{x}</{n}>'
        elif n in ('span', 'time'): o += x
        elif n in ('div', 'p'): o += ' ' + x + ' '
        else: o += ' ' + raw(c) + ' '
    return o
def line(e): return re.sub(r' *<br> *', '<br>', re.sub(r' +', ' ', inline(e))).strip()
def start(s): return re.sub(r'^(\d+)([.)])(\s)', r'\1\\\2\3', re.sub(r'^([#+\-=])(\s|$)', r'\\\1\2', s))
def raw(e):
    e = BS(str(e), 'html.parser')
    for c in e.find_all(string=lambda s: isinstance(s, Comment)): c.extract()
    for a in e.find_all('a'): a['href'] = url(a.get('href', '#'))
    for i in e.find_all('img'): i['src'] = url(i.get('src', ''))
    for x in e.find_all(style=True):
        if 'display' not in x['style']: del x['style']
    return re.sub(r'\n\s*\n+', '\n', str(e)).strip()
BLOCK = {'p', 'ul', 'ol', 'pre', 'table', 'div', 'h2', 'h3', 'h4', 'section', 'article', 'details', 'hr', 'form', 'img', 'center'}
def blocks(e): return any(getattr(c, 'name', None) in BLOCK for c in e.children)
def lst(e, d=0):
    o = []; i = int(e.get('start', 1))
    for li in e.find_all('li', recursive=False):
        m = f'{i}. ' if e.name == 'ol' else '- '; i += 1
        subs = [c for c in li.children if getattr(c, 'name', None) in ('ul', 'ol')]
        for s in subs: s.extract()
        extra = [c for c in li.children if getattr(c, 'name', None) in ('pre', 'table')]
        for s in extra: s.extract()
        o.append(m + start(line(li)))
        for s in subs: o += [' ' * len(m) + l for l in lst(s)]
        for s in extra: o += [''] + [' ' * len(m) + l for l in md(s).split('\n')] + ['']
    return o
def table(t):
    rows = t.find_all('tr')
    if any(c.get('colspan') or c.get('rowspan') or c.find(['ul', 'ol', 'p', 'pre', 'div']) for r in rows for c in r.find_all(['td', 'th'])) or not rows or not rows[0].find('th') : return raw(t)
    cells = [[line(c) for c in r.find_all(['td', 'th'])] for r in rows]; w = len(cells[0])
    if any(len(c) != w for c in cells): return raw(t)
    f = lambda r: '| ' + ' | '.join(r) + ' |'
    return '\n'.join([f(cells[0]), '|' + ' --- |' * w] + [f(r) for r in cells[1:]])

class Ctx:
    code = {}; player = None; n = 0; plain = False
def codeblock(e, label=''):
    tabs = {}; plain = []
    for i, b in enumerate(e.select('.tab-button')):
        i_ = b.get('data-tab') or ''
        p = (i_ and (e.find(id=i_ + '-tab') or e.find(id=i_))) or e.select('.tab-content')[i]
        name = b.get_text(strip=True); k = LANG.get(name)
        src = p.find('pre').get_text().replace('\t', '    ').replace('\xa0', ' ')
        src = textwrap.dedent(src.strip('\n')).rstrip() + '\n'
        if Ctx.plain: plain.append(f'**{name}**\n\n```{"py" if "Python" in name else "cpp" if "C++" in name else "text"}\n{src}```'); continue
        if src.strip() and k not in tabs: tabs[k] = '\n'.join(l.rstrip() for l in src.split('\n'))
        else: warn.append(f'{Ctx.id}: empty or double {k} tab')
    if Ctx.plain: return '\n\n'.join(plain)
    Ctx.n += 1; key = f'{Ctx.n}-' + (re.sub(r'[^a-z0-9]+', '-', (label or 'solution').lower()).strip('-')[:40].strip('-'))
    Ctx.code[key] = {'label': label, 'files': tabs}
    return f'<!-- code: {key} -->'
def anim(e):
    rows = [{'label': r.select_one('.anim-label').get_text(strip=True), 'cells': [dict(v=c.get_text(strip=True), show=int(c['data-show']), mark=int(c['data-mark']), focus=[int(x) for x in c['data-focus'].split()], **({'tone': 'good' if 'good' in c['class'] else 'bad'} if {'good', 'bad'} & set(c['class']) else {})) for c in r.select('.anim-cell')]} for r in e.select('.anim-row')]
    Ctx.player = dict(engine='table', label=e.select_one('.anim-grid')['aria-label'], rows=rows, steps=[line(l) for l in e.select('.anim-steps > li')])
    return ''
def md(e):
    if isinstance(e, Comment): return ''
    if isinstance(e, NS): return start(esc(norm(str(e))))
    n = e.name; c = e.get('class') or []
    if n in ('h2', 'h3', 'h4'): return '#' * int(n[1]) + ' ' + line(e)
    if n == 'p' and 'callout' not in c: return start(line(e))
    if n in ('ul', 'ol'): return '\n'.join(lst(e))
    if n == 'hr': return ''
    if n == 'pre':
        code = e.find('code') or e
        if code.find(True): return raw(e)
        t = textwrap.dedent(code.get_text().strip('\n')).rstrip(); f = '````' if '```' in t else '```'
        return f'{f}text\n' + t + f'\n{f}'
    if n == 'table': return table(e)
    if n == 'img': return f'<img src="{url(e["src"])}" alt="{e.get("alt", "")}">'
    if n in ('script', 'style'): return ''
    if n == 'details':
        s = e.find('summary'); s.extract()
        return f'<details>\n<summary>{norm("".join(str(x) for x in s.contents))}</summary>\n\n{kids(e)}\n\n</details>'
    if n == 'form' or 'grid-container' in c or 'neuron-animation' in c or 'array-container' in c or 'skill-ladder' in c: return raw(e)
    if 'step-anim' in c: return anim(e)
    if 'code-tabs' in c: return codeblock(e)
    if 'code-container' in c:
        o = []; lab = e.select_one('.code-filename')
        for k in e.children:
            kc = getattr(k, 'get', lambda *_: [])('class') or []
            if 'code-header' in kc: continue
            o.append(codeblock(k, lab.get_text(strip=True) if lab else '') if 'code-tabs' in kc else md(k))
        return '\n\n'.join(x for x in o if x)
    if 'callout' in c or 'highlight' in c:
        kind = next((k for k in ('tip', 'warning', 'danger', 'note') if k in c), 'note')
        return f'<aside class="{kind}">\n\n{kids(e)}\n\n</aside>'
    if 'visual-container' in c or 'example-grid' in c or 'features-grid' in c: return f'<div class="cards">\n\n{kids(e)}\n\n</div>'
    if set(c) & {'visual-item', 'example-card', 'feature-card', 'position-card', 'contact-card'}: return f'<div class="card">\n\n{kids(e)}\n\n</div>'
    return kids(e)
def kids(e):
    o = []; run = BS('<p></p>', 'html.parser').p
    def flush():
        nonlocal run
        if norm(run.get_text()): o.append(start(line(run)))
        run = BS('<p></p>', 'html.parser').p
    for k in list(e.children):
        if getattr(k, 'name', None) in BLOCK | {'script', 'style', 'br'}: flush(); o.append(md(k) if k.name != 'br' else '')
        elif not isinstance(k, Comment): run.append(k)
    flush()
    return '\n\n'.join(x for x in o if x)

def head(s):
    g = lambda a, v: (s.find('meta', attrs={a: v}) or {}).get('content', '')
    ld = {}
    for x in s.find_all('script', type='application/ld+json'):
        try: d = json.loads(x.string)
        except Exception: warn.append(f'{Ctx.id}: broken structured data'); continue
        for d in (d.get('@graph') or [d]) if isinstance(d, dict) else d:
            for k in ('datePublished', 'dateModified'): ld.setdefault(k, d.get(k))
    return dict(title=norm(s.title.get_text()), description=norm(g('name', 'description')), image=url(g('property', 'og:image')), published=(ld.get('datePublished') or '')[:10], updated=(ld.get('dateModified') or '')[:10])
def dump(path, front, body):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w').write('---\n' + ''.join(f'{k}: {json.dumps(v, ensure_ascii=False)}\n' for k, v in front.items() if v not in ('', None)) + '---\n\n' + re.sub(r'\n{3,}', '\n\n', body).strip() + '\n')
first = lambda t: re.split(r'(?<=[a-z0-9)”"`>][.!?])\s+(?=[A-Z])', t)[0]

def cx(tag):
    """Time and space from a complexity table or a "Time: … Space: …" sentence."""
    for t in tag.find_all('table'):
        h = [norm(x.get_text()) for x in t.find_all('th')]; r = t.find_all('tr')
        ti = next((i for i, x in enumerate(h) if x.lower().startswith('time')), None); si = next((i for i, x in enumerate(h) if x.lower().startswith('space') or 'space' in x.lower()), None)
        if ti is not None and si is not None and len(r) > 1:
            d = r[1].find_all('td'); return line(d[ti]), line(d[si])
    t = tag.get_text(' ')
    m = re.search(r'Time(?: Complexity)?:?\s*(O\(.*?\))\.?\s*[,;.]?\s*Space(?: Complexity)?:?\s*(O\(.*?\))(?=[\s.,]|$)', norm(t))
    return (esc(m[1]), esc(m[2])) if m else None

def asking(b):
    """What the page itself says the task is: its opening sentence plus the sentence that states the goal."""
    ps = [line(p) for p in b.find_all('p') if not p.find_parent('details') and not p.find_parent(class_=['card', 'visual-container', 'callout'])]
    ps = [re.sub(r':?\s*<ul>.*', '.', p, flags=re.S) for p in ps if p and not re.match(r'\*\*(Limits|Constraints|Input|Output|Note)', p)]
    s = [x for p in ps for x in re.split(r'(?<=[a-z0-9)”"`>*][.!?])\s+(?=[A-Z`])', p)]
    if not s: return ''
    goal = next((x for x in s if re.search(r'\b([Rr]eturn|[Ff]ind|[Dd]etermine|[Cc]ount|[Cc]alculate|[Cc]ompute|must|task)\b', x)), None)
    o = [x for x in dict.fromkeys([s[0], goal] if goal else s[:2]) if x]
    if len(o) > 1 and o[0].endswith(':'): o = o[1:]
    return ' '.join(re.sub(r':$', '.', x) for x in o)
def problem(f):
    s = BS(open(f), 'html.parser'); m = s.main; slug = os.path.basename(f)[:-5]; num = int(slug.split('-')[0])
    Ctx.id = slug; Ctx.code = {}; Ctx.player = None; Ctx.n = 0
    h = head(s); name = re.sub(r'^\d+\s*[:.]\s*', '', norm(m.h1.get_text())); meta = {norm(x.select_one('.label').get_text()).rstrip(':'): norm(x.select_one('.value').get_text()) for x in m.select('.meta-item')}
    raw_topics = [t.strip() for t in meta['Topics'].split(',')]; topics = []
    for t in raw_topics:
        k = TOPICS.get(t)
        if not k: warn.append(f'{slug}: unmapped topic {t}')
        elif k not in topics: topics.append(k)
    pic = m.select_one('.problem-visual img'); image_alt = pic.get('alt', '') if pic else ''
    link = next((a['href'] for a in m.find_all('a') if 'leetcode.com/problems' in a.get('href', '')), '')
    short = ''
    for x in m.select('.callout.tip'):
        st = x.find('strong')
        if st and norm(st.get_text()) == 'Short answer': st.extract(); short = line(x); x.extract(); break
    info = 'infolinks' in open(f).read()
    for sel in ('.breadcrumb', 'h1', '.problem-meta', 'p.published'):
        for x in m.select(sel): x.extract()
    for x in m.select('.problem-visual'):
        if 'step-anim' not in x.get('class'): x.extract()
    for x in m.find_all('script'): x.extract()
    # sections
    secs = [[None, BS('<div></div>', 'html.parser').div]]
    for k in list(m.children):
        if getattr(k, 'name', None) == 'h2': secs.append([k, BS('<div></div>', 'html.parser').div])
        else: secs[-1][1].append(k)
    apps = []; cmp_rows = None; statement = insight = None
    for i, (hd, b) in enumerate(secs):
        t = norm(hd.get_text()) if hd else ''
        if hd is None: continue
        if re.search('Problem Statement|Problem in Brief', t): statement = b
        elif re.match('Key Insight', t): insight = b
        elif re.search('ompari', t) and b.find('table'): cmp_rows = [[line(c) for c in r.find_all('td')] for r in b.find('table').find_all('tr')[1:]]
        if b.select('.code-tabs') or re.match(r'Approach \d', t):
            nm = re.sub(r'^Approach \d+:\s*', '', t); tag = re.search(r'\s*\(([^()]*(?:\([^()]*\))?[^()]*)\)$', nm)
            nm = nm[:tag.start()] if tag else nm; pre_ = re.match(r'(Optimal|Optimized|Alternative)(?: Approach)?:\s*', nm)
            apps.append(dict(heading=t, name=nm[pre_.end():] if pre_ else nm, note=tag[1] if tag else pre_[1] if pre_ else '', b=b, cx=cx(b)))
    for i, a in enumerate(apps):
        if not a['cx'] and cmp_rows and i < len(cmp_rows) and 'O(' in cmp_rows[i][1]: a['cx'] = (cmp_rows[i][1], cmp_rows[i][2])
        if not a['cx']: warn.append(f'{slug}: no complexity for "{a["heading"]}"')
    best = BEST.get(num) or next((i + 1 for w in (r'\bOptimal\b', r'Optimized') for i, a in enumerate(apps) if re.search(w, a['heading']) ), None) or (1 if apps and apps[0]['heading'] == 'Solution' else None)
    if not best: warn.append(f'{slug}: no recommended approach: ' + str([a['heading'] for a in apps])); best = 1
    rec = apps[best - 1]
    if rec['name'] == 'Solution': rec['name'] = 'Recommended solution'
    para = lambda b, sel='p': next((line(p) for p in (b.find_all(sel) if b else []) if len(norm(p.get_text())) > 20 and not p.find_parent('details')), '')
    answer = short or para(rec['b'], 'p')
    ask = ASK.get(num) or (asking(statement) if statement else '')
    ins = first(para(insight)) if insight else ''
    if ins.endswith(':') or 'crucial observation' in ins: ins = next((line(l) for l in insight.find_all('li')), '')
    if not ask or not answer: warn.append(f'{slug}: quick answer incomplete')
    body = []
    for hd, b in secs:
        if hd is not None: body.append(md(hd))
        body.append(kids(b))
    d = OUT + f'problems/{slug}/'; shutil.rmtree(d, ignore_errors=True); os.makedirs(d + 'code')
    for k, v in Ctx.code.items():
        for l, src in v['files'].items(): open(d + f'code/{k}.{l}', 'w').write(src)
    if Ctx.player: json.dump(Ctx.player, open(d + 'player.json', 'w'), ensure_ascii=False, indent=1)
    dump(d + 'index.md', dict(number=num, name=name, title=h['title'], description=h['description'], level=meta['Difficulty'].lower(), topics=topics, sourceTopics=raw_topics, companies=[c.strip() for c in meta.get('Companies', '').split(',') if c.strip()] or None, contest=meta.get('Contest'), acceptance=meta.get('Acceptance Rate'), leetcode=link, published=h['published'], updated=h['updated'], image=h['image'] if h['image'] else None, imageAlt=image_alt, quick=dict(ask=ask, answer=answer, insight=ins) if ins else dict(ask=ask, answer=answer), recommended=best, approaches=[dict(heading=a['heading'], name=a['name'], **({'note': a['note']} if a['note'] else {}), time=(a['cx'] or ('', ''))[0], space=(a['cx'] or ('', ''))[1]) for a in apps], player=Ctx.player and 'table', infolinks=True if info else None), '\n\n'.join(x for x in body if x))
    return [num, name, slug]

def page(f, col):
    Ctx.plain = True
    s = BS(open(f), 'html.parser'); Ctx.id = os.path.basename(f)[:-5]; Ctx.code = {}; Ctx.player = None; Ctx.n = 0
    m = s.main or s.body; h = head(s); title = norm(m.h1.get_text()); cat = [norm(x.get_text(' ')) for x in m.select('.meta-info .meta-item')]
    for sel in ('.breadcrumb', 'h1', '.meta-info', 'script', 'style'):
        for x in m.select(sel): x.extract()
    body = kids(m); d = OUT + f'{col}/{Ctx.id}/'; shutil.rmtree(d, ignore_errors=True)
    for k, v in Ctx.code.items():
        for l, src in v['files'].items(): os.makedirs(d + 'code', exist_ok=True); open(d + f'code/{k}.{l}', 'w').write(src)
    dump(d + 'index.md', dict(heading=title, meta=cat or None, **{k: h[k] for k in ('title', 'description', 'image', 'published', 'updated')}, robots=(s.find('meta', attrs={'name': 'robots'}) or {}).get('content')), body)

if os.path.exists(OUT + 'problems') and '--again' not in sys.argv: sys.exit('Already imported. Edit the Markdown files instead. Running again would overwrite them (--again).')
os.makedirs(OUT, exist_ok=True)
P = [problem(f) for f in sorted(glob.glob(ROOT + 'Leetcode/[0-9]*.html'))]
for f in glob.glob(ROOT + 'Blog/*.html'):
    if not f.endswith('/blog.html'): page(f, 'guides')
for n in ('about', 'career', 'contacts', 'disclaimer', 'privacy-policy', 'terms-conditions', 'thank-you'): page(ROOT + f'components/{n}.html', 'info')
print(len(P), 'problems imported'); print('\n'.join(warn) or 'no warnings')
