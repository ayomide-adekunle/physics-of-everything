#!/usr/bin/env python3
"""Check the site for broken local links and missing files.
Run from the repo root:  python3 tools/check_site.py"""
import os,re,sys
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
bad=[];n=0
for d,_,fs in os.walk(root):
    if '.git' in d: continue
    for f in fs:
        if not f.endswith('.html'): continue
        p=os.path.join(d,f);h=open(p,encoding='utf8').read()
        for m in re.finditer(r'(?:href|src)="([^"#]+)(#[^"]*)?"',h):
            u=m.group(1)
            if re.match(r'(https?:|mailto:|data:|javascript:)',u): continue
            n+=1
            t=os.path.normpath(os.path.join(d,u.split('?')[0]))
            if not os.path.exists(t): bad.append((os.path.relpath(p,root),u))
print('checked %d local links'%n)
for p,u in bad: print('BROKEN',p,'->',u)
sys.exit(1 if bad else 0)
