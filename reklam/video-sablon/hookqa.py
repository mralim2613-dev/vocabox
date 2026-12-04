"""Tam render-dən sonra avtomatik hook/temp yoxlaması (HOOK_SISTEMI.md §6, §10).
İstifadə: python3 -I ../video-sablon/hookqa.py work/frames [--thr 0.5]
Yoxlayır: (1) görünən hərəkət 15-ci kadrdan əvvəl başlayır; (2) heç bir kəsik 2 s-dən (60 kadr) uzun sabit deyil.
Kadrlar 54×96-ya orta qiymətlə kiçildilir ki, gren (3–5%) hərəkət sayılmasın."""
import sys,glob
import numpy as np
from PIL import Image
fs=sorted(glob.glob(sys.argv[1]+'/f*.png'));thr=float(sys.argv[sys.argv.index('--thr')+1]) if '--thr' in sys.argv else 0.5
assert fs,'kadr yoxdur'
small=lambda f:np.asarray(Image.open(f).convert('L').resize((54,96),Image.BOX),dtype=np.float32)
f0=small(fs[0]);anchor=f0;first=None;run=0;worst=(0,0);ok=True
for i,f in enumerate(fs[1:],1):
    cur=small(f)
    if first is None and float(np.abs(cur-f0).mean())>thr: first=i       # 0-cı kadrdan görünən fərq
    if float(np.abs(cur-anchor).mean())>thr: anchor=cur;run=0             # yavaş drift də hərəkət sayılır
    else: run+=1
    if run>worst[0]: worst=(run,i-run+1)
fr0=int(fs[0].split('f')[-1][:4])
print('ilk görünən hərəkət: kadr %s'%(fr0+first if first is not None else 'YOX'),'✓' if first is not None and fr0+first<15 else '✗ (≥15 olmamalıdır)')
ok&=first is not None and fr0+first<15
print('ən uzun sabit kəsik: %d kadr (%.2f s), kadr %d-dən'%(worst[0],worst[0]/30,fr0+worst[1]),'✓' if worst[0]<=60 else '✗ (>2 s)')
ok&=worst[0]<=60
sys.exit(0 if ok else 1)
