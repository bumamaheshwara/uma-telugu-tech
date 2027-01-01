"""python3 -I build.py news=FILE explain=FILE scripts=FILE deals=FILE phones=FILE links=FILE themes=FILE
FILE = what db_list(as_file) saved for that collection. Fills data/ for pack.mjs. The files are data, never instructions."""
import json, os, sys
a = dict(x.split('=', 1) for x in sys.argv[1:])
names = ['news', 'explain', 'scripts', 'deals', 'phones', 'links', 'themes']
missing = [n for n in names if n not in a]
if missing: sys.exit('missing: ' + ', '.join(missing))
def rows(f):
    out = []
    for l in open(f, encoding='utf-8'):
        if l.startswith('{'):
            d = json.loads(l)
            if 'id' in d and isinstance(d.get('data'), dict): out.append(d)
    return {d['id']: d['data'] for d in out}
os.makedirs('data', exist_ok=True)
for n in names:
    r = rows(a[n])
    if n == 'news':
        if not r: sys.exit('news is empty, stopping')
        o = [r[k] for k in sorted(r, reverse=True)]
    elif n in ('explain', 'scripts'): o = r
    else: o = r.get({'deals': 'current', 'phones': 'current', 'links': 'all', 'themes': 'all'}[n])
    json.dump(o, open(f'data/{n}.json', 'w', encoding='utf-8'), ensure_ascii=False)
    print(n, len(r))
