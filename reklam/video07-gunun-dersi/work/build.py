"""Kompozisiyanı yığır: work/reel.src.html → work/reel.html (və ya work/reel_H2.html).
İstifadə: python3 -I work/build.py "$PWD" [H1|H2|H3]
Yer tutucular: __WORDS__ (soz-vaxtlari.json), __HOOK__ (hook variantı), __LOGO__ (img/logo.svg, unikal id-lərlə),
__IMG_ad__ → img/ad.png|jpg|jpeg|webp|svg faylının data URI-si (məs. __IMG_fb_wrong__).
Köhnə videolar (video01–06) öz work/build.py-lərini saxlayır."""
import json,base64,re,sys,os
d=sys.argv[1];hook=(sys.argv[2] if len(sys.argv)>2 else 'H1').upper()
assert hook in ('H1','H2','H3'),'hook H1/H2/H3 olmalıdır'
src=open(d+'/work/reel.src.html',encoding='utf-8').read()
MIME={'png':'image/png','jpg':'image/jpeg','jpeg':'image/jpeg','webp':'image/webp','svg':'image/svg+xml'}
def b64(p):return 'data:%s;base64,%s'%(MIME[p.rsplit('.',1)[1].lower()],base64.b64encode(open(p,'rb').read()).decode())
def uniq(s,suf):
    for i in set(re.findall(r'id="([^"]+)"',s)): s=s.replace('id="%s"'%i,'id="%s%s"'%(i,suf)).replace('url(#%s)'%i,'url(#%s%s)'%(i,suf))
    return s
words=json.load(open(d+'/soz-vaxtlari.json',encoding='utf-8'))
out=src.replace('__WORDS__',json.dumps(words,ensure_ascii=False)).replace('__HOOK__',hook)
if '__LOGO__' in out:
    logo=re.sub(r'<svg ','<svg width="100%" height="100%" ',open(d+'/img/logo.svg',encoding='utf-8').read(),count=1)
    out=out.replace('__LOGO__',uniq(logo,'_a'))
for name in sorted(set(re.findall(r'__IMG_([A-Za-z0-9_\-]+)__',out))):
    p=next((f'{d}/img/{name}.{e}' for e in MIME if os.path.exists(f'{d}/img/{name}.{e}')),None)
    assert p,'şəkil yoxdur: img/%s.*'%name
    out=out.replace('__IMG_%s__'%name,b64(p))
left=re.findall(r'__[A-Z][A-Z0-9_]*__',out);assert not left,'doldurulmamış yer tutucu: %s'%left
fn=d+'/work/'+('reel.html' if hook=='H1' else 'reel_%s.html'%hook)
open(fn,'w',encoding='utf-8').write(out);print('ok',fn,len(out))
