"""Brend rəng nəzarəti — bütün videoların build.py-si bunu çağırır.
brend(src) -> src: /*__BREND__*/ yerinə brend.css-i qoyur; reel.src.html-də brend.css-də olmayan
#hex rəng varsa, build-i dayandırır (rəngi var(--...) ilə əvəz et). rgba(...) yalnız şəffaflıq üçündür
və onun da rəng hissəsi brend rənglərindən olmalıdır (qara/ağ kölgə istisnadır)."""
import os,re,sys
HERE=os.path.dirname(os.path.abspath(__file__))
CSS=open(os.path.join(HERE,'brend.css'),encoding='utf-8').read()
def _norm(h):
    h=h.lower().lstrip('#')
    if len(h)==3:h=''.join(c*2 for c in h)
    return h[:6]
ALLOWED={_norm(h) for h in re.findall(r'#[0-9a-fA-F]{6}\b',CSS)}|{'ffffff','000000'}
RGB_OK={tuple(int(a[i:i+2],16) for i in (0,2,4)) for a in ALLOWED}
def brend(src):
    if '/*__BREND__*/' not in src: sys.exit('brend_check: reel.src.html-də /*__BREND__*/ yer tutucusu yoxdur')
    body=re.sub(r'/\*.*?\*/','',src,flags=re.S)
    bad=sorted({h for h in re.findall(r'#[0-9a-fA-F]{3,8}\b',body) if _norm(h) not in ALLOWED})
    badr=sorted({m for m in re.findall(r'rgba?\((\d+)\s*,\s*(\d+)\s*,\s*(\d+)',body) if tuple(map(int,m)) not in RGB_OK})
    if bad or badr: sys.exit('brend_check: brenddən kənar rəng(lər): %s %s — brend.css dəyişənlərini işlət'%(', '.join(bad),', '.join('rgb(%s)'%','.join(m) for m in badr)))
    if CSS.count('/*')!=CSS.count('*/'): sys.exit('brend_check: brend.css-də şərh balansı pozulub')
    return src.replace('/*__BREND__*/',CSS)
