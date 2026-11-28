import json,base64,re,sys,os
d=sys.argv[1]
src=open(d+'/work/reel.src.html',encoding='utf-8').read()
sys.path.insert(0,os.path.join(d,'..','video-sablon'));from brend_check import brend;src=brend(src)  # brend rəngləri: yalnız brend.css
b64=lambda p,m:'data:%s;base64,%s'%(m,base64.b64encode(open(p,'rb').read()).decode())
logo=open(d+'/img/logo.svg',encoding='utf-8').read()
logo=re.sub(r'<svg ','<svg width="100%" height="100%" ',logo,count=1)
def uniq(s,suf):
    for i in set(re.findall(r'id="([^"]+)"',s)): s=s.replace('id="%s"'%i,'id="%s%s"'%(i,suf)).replace('url(#%s)'%i,'url(#%s%s)'%(i,suf))
    return s
words=json.load(open(d+'/soz-vaxtlari.json',encoding='utf-8'))
out=src.replace('__WORDS__',json.dumps(words,ensure_ascii=False)).replace('__LOGO__',uniq(logo,'_a'))
for k,f in [('__SETUP__','setup_crop'),('__TF__','t_front'),('__TT__','t_typed'),('__TB__','t_back')]: out=out.replace(k,b64(d+'/img/%s.png'%f,'image/png'))
open(d+'/work/reel.html','w',encoding='utf-8').write(out);print('ok',len(out))
