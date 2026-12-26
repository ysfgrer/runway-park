#!/bin/sh
# gzip the exported data and write a manifest with the sizes (used for the loading bar)
cd "$(dirname "$0")/.." && python3 - <<'P'
import gzip,json,os,glob
d='public/data/'; m={}
os.makedirs('build-data',exist_ok=True)
for n in ['world.json','ground.bin','props.bin','buildings.bin','solids.bin','trees.bin','plants.bin','map.bin','height.bin','light.bin','nav.bin']:
    src=d+n if os.path.exists(d+n) else 'build-data/'+n
    b=open(src,'rb').read(); open(d+n+'.gz','wb').write(gzip.compress(b,9,mtime=0)); m[n]=os.path.getsize(d+n+'.gz')
    if src!='build-data/'+n: os.replace(src,'build-data/'+n)
json.dump(m,open(d+'manifest.json','w')); print({k:round(v/1e6,2) for k,v in m.items()},'total MB',round(sum(m.values())/1e6,2))
P
