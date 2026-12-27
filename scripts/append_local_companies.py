#!/usr/bin/env python3
"""使い方: append_local_companies.py <data.json>  data/localCompanies.ts の末尾に業者を足す（同じ slug があれば止まる）"""
import json, sys, re
P = 'data/localCompanies.ts'
def v(x, i):
    pad = '  ' * i
    if isinstance(x, bool): return 'true' if x else 'false'
    if isinstance(x, str): return json.dumps(x, ensure_ascii=False)
    if isinstance(x, list): return '[\n' + ''.join(f'{pad}  {v(y, i+1)},\n' for y in x) + pad + ']'
    if set(x) == {'label', 'url'}: return '{ ' + ', '.join(f'{k}: {v(y, i)}' for k, y in x.items()) + ' }'
    return '{\n' + ''.join(f'{pad}  {k}: {v(y, i+1)},\n' for k, y in x.items()) + pad + '}'
new = json.load(open(sys.argv[1], encoding='utf8'))
s = open(P, encoding='utf8').read().rstrip()
assert s.endswith('};')
for k in new:
    assert not re.search(rf'^  "?{k}"?: {{', s, re.M), f'{k} は登録済み'
open(P, 'w', encoding='utf8').write(s[:-2] + ''.join(f'  {k}: {v(x, 1)},\n' for k, x in new.items()) + '};\n')
print('足した:', ' '.join(new))
