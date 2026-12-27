#!/usr/bin/env python3
"""data/localCompanies.ts に足した市のページに LocalCompanyBlock を差し込み、更新日と sitemap を直す。
使い方: python3 scripts/add_local_company.py 2026-12-27 niigata kanazawa ..."""
import re,sys
iso=sys.argv[1]; y,m,d=iso.split('-'); jp=f"{y}年{int(m)}月{int(d)}日"
sm=open('public/sitemap.xml').read()
for c in sys.argv[2:]:
    p=f'app/area/{c}/page.tsx'; s=open(p).read()
    if 'LocalCompanyBlock' in s: print(c,'済み'); continue
    a='import Breadcrumb from "@/components/Breadcrumb";\n'; assert s.count(a)==1
    s=s.replace(a,a+'import LocalCompanyBlock from "@/components/LocalCompanyBlock";\n')
    ms=list(re.finditer(r'\n      \{/\* 2｜[^\n]*\*/\}\n      <H2 id="[^"]+" num="2">',s)); assert len(ms)==1,(c,len(ms))
    s=s[:ms[0].start()]+f'\n      <LocalCompanyBlock slug="{c}" />\n'+s[ms[0].start():]
    s,n1=re.subn(r'(const UPDATED_ISO = ")[^"]+',r'\g<1>'+iso,s); s,n2=re.subn(r'(const UPDATED = ")[^"]+',r'\g<1>'+jp,s); assert n1==n2==1,(c,n1,n2)
    sm,n=re.subn(r'(<loc>https://katazuke-rescue\.com/area/'+c+r'/</loc>\s*<lastmod>)[^<]+',r'\g<1>'+iso,sm); assert n==1,(c,'sitemap',n)
    open(p,'w').write(s); print(c,'ok')
open('public/sitemap.xml','w').write(sm)
