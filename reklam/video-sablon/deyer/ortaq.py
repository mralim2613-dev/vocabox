"""Dəyər seriyası (Gün 09-dan): ümumi reel hissələri + generator + build.
İstifadə:
  python3 -I ortaq.py gen  <gunNN_dir>   -> work/parts.html-dən work/reel.src.html yaradır
  python3 -I ortaq.py build <gunNN_dir>  -> work/reel.html (brend + söz vaxtları + loqo + img/*.png)
parts.html bölmələri:  <!--CSS-->...<!--HTML-->...<!--JS-->...  (JS: E={...}; function scenes(t){...}; SFX=()=>[[t,'dl/x.mp3',v],...])
Şəkil yer tutucusu: __IMG:ad__  -> img/ad.png (base64)."""
import sys,os,re,json,base64
HERE=os.path.dirname(os.path.abspath(__file__))
CSS='''html,body{width:1080px;height:1920px;margin:0;overflow:hidden;background:var(--bg);color:var(--ink);font-family:Inter,sans-serif}
.sc{position:absolute;inset:0;display:none}
.ht{position:absolute;left:50px;right:50px;text-align:center;font:800 66px/1.1 Inter;letter-spacing:-2px}
.shot{position:absolute;border-radius:28px;box-shadow:0 0 0 4px var(--p),0 22px 54px rgba(23,47,41,.22);display:none}
.hi{position:absolute;border:7px solid var(--yd);border-radius:22px;box-sizing:border-box;display:none}
#cta{display:none}
#logoBox{position:absolute;left:440px;top:330px;width:200px;height:200px}
#word{position:absolute;left:0;right:0;top:560px;text-align:center;font:800 120px/1 Inter;color:var(--p);letter-spacing:-3px}
#bubble{position:absolute;left:150px;top:760px;width:780px;height:220px;background:var(--paper);border-radius:40px;box-sizing:border-box;font:800 96px/220px Inter;color:var(--ink);text-align:center;letter-spacing:-2px;box-shadow:0 0 0 4px var(--p)}
#bubble:after{content:'';position:absolute;left:96px;bottom:-30px;width:56px;height:56px;background:var(--paper);transform:rotate(45deg);box-shadow:4px 4px 0 var(--p)}
#caret2{display:inline-block;width:7px;height:80px;background:var(--p);vertical-align:-10px;margin-left:6px}
#cap{position:absolute;left:40px;right:40px;top:1418px;text-align:center;font:800 64px/1.25 Inter;z-index:10;letter-spacing:-1px}
#cap b{display:inline-block;padding:2px 14px;margin:0 2px;border-radius:14px;text-shadow:0 0 12px var(--bg),0 2px 0 var(--bg)}
#cap b.on{background:var(--gr);color:var(--paper);text-shadow:none}
#prog{position:absolute;left:0;bottom:0;height:10px;background:var(--p);z-index:11}'''
HTML_END='''<div class="sc" id="cta"><div id="logoBox">__LOGO__</div><div id="word">Vocabox</div><div id="bubble"><span id="typed"></span><i id="caret2"></i></div></div>
<div id="cap"></div><div id="prog"></div>'''
JS_HEAD='''const WORDS=__WORDS__,OFF=0.4,LEAD=2/30;
const TT=Math.ceil((WORDS.at(-1).end+OFF+2)*30)/30;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),seg=(t,a,b)=>cl((t-a)/(b-a)),lerp=(a,b,x)=>a+(b-a)*x;
const eo=x=>1-(1-x)**3,eio=x=>x<.5?4*x**3:1-(-2*x+2)**3/2;
const norm=s=>s.toLowerCase().replace(/[.,?!:;“”"«»]/g,'');
function Wd(w,n=1){let c=0;for(const x of WORDS)if(norm(x.text)===w&&++c===n)return x;throw Error('söz yoxdur: '+w+' '+n)}
const W=(w,n)=>Wd(w,n).start+OFF-LEAD, WE=(w,n)=>Wd(w,n).end+OFF;
const $=id=>document.getElementById(id);
const vis=(id,on,op)=>{const e=$(id);e.style.display=on?'block':'none';if(on&&op!==undefined)e.style.opacity=op;return on};
const pop=(t,a)=>t<a?0:(t<a+.14?lerp(1.3,1,(t-a)/.14):1);
const fade=(t,a,b,fi=.3,fo=.3)=>eo(seg(t,a,a+fi))*(1-seg(t,b-fo,b));
const up=(id,t,a,d=60)=>{$(id).style.transform=`translateY(${(1-eo(seg(t,a,a+.35)))*d}px)`};
const pin=(id,t,a)=>{const on=t>=a;vis(id,on,eo(seg(t,a,a+.25)));if(on)$(id).style.transform=`scale(${pop(t,a)})`;return on};
const typed=(s,t,a,b)=>s.slice(0,Math.round(s.length*seg(t,a,b)));
// real ekran üzərində çərçivə: img sol/üst/en (px), şəklin eni (px), çərçivə şəkil pikselində
const box=(id,ix,iy,iw,nat,x,y,w,h,on,a)=>{const e=$(id),s=iw/nat;vis(id,on);e.style.left=(ix+x*s)+'px';e.style.top=(iy+y*s)+'px';e.style.width=(w*s)+'px';e.style.height=(h*s)+'px';e.style.transform=`scale(${pop(t0,a)})`};
let t0=0;
const CH=[];{let c=[];const L=a=>a.reduce((s,i)=>s+WORDS[i].text.length+1,0);
 WORDS.forEach((w,i)=>{if(c.length&&L(c)+w.text.length>24){CH.push(c);c=[]}c.push(i);if(c.length===3||/[.,?!:]$/.test(w.text)||i===WORDS.length-1){CH.push(c);c=[]}})}
function caption(t){const el=$('cap');let k=-1;CH.forEach((c,j)=>{if(t>=WORDS[c[0]].start+OFF-.02)k=j});
 if(k<0)return el.innerHTML='';const last=WORDS[CH[k].at(-1)],nx=CH[k+1];
 if(t>last.end+OFF+.6&&(!nx||t<WORDS[nx[0]].start+OFF-.02))return el.innerHTML='';
 const h=CH[k].map(i=>{const w=WORDS[i];return `<b${t>=w.start+OFF&&t<w.end+OFF?' class="on"':''}>${w.text}</b>`}).join('');if(el.innerHTML!==h)el.innerHTML=h}'''
JS_END='''const CTA0=W('ətraflı'),VX=W('vocabox',Math.max(1,WORDS.filter(w=>norm(w.text)==='vocabox').length)),VXE=VX+LEAD+(WORDS.filter(w=>norm(w.text)==='vocabox').at(-1).end-WORDS.filter(w=>norm(w.text)==='vocabox').at(-1).start);
function render(t){t0=t;caption(t);$('prog').style.width=(1080*(1-4**-cl(t/TT))/(1-1/4))+'px';scenes(t);
 const inC=t>=CTA0;vis('cta',inC,eo(seg(t,CTA0,CTA0+.45)));
 if(inC){$('typed').textContent='Vocabox'.slice(0,Math.round(7*seg(t,VX,VXE)));$('caret2').style.opacity=(Math.floor(t*2.4)%2)?1:.2;
  $('logoBox').style.transform=`scale(${lerp(.8,1,eo(seg(t,CTA0,CTA0+.5)))})`}}
window.render=render;window.E=E;window.TT=TT;window.SFXL=SFX().concat([[VX,'dl/type.mp3',.14]]);'''
def gen(d):
    p=open(d+'/work/parts.html',encoding='utf-8').read()
    css,rest=p.split('<!--CSS-->')[1].split('<!--HTML-->');html,js=rest.split('<!--JS-->')
    out=('<!doctype html><html><head><meta charset="utf-8">\n<style>\n/*__BREND__*/\n'+CSS+'\n'+css.strip()+'\n</style></head><body>\n'
         +html.strip()+'\n'+HTML_END+'\n<script>\n'+JS_HEAD+'\n'+js.strip()+'\n'+JS_END+'\n</script></body></html>\n')
    open(d+'/work/reel.src.html','w',encoding='utf-8').write(out);print('gen ok')
def build(d):
    sys.path.insert(0,os.path.join(HERE,'..'));from brend_check import brend
    src=brend(open(d+'/work/reel.src.html',encoding='utf-8').read())
    logo=open(d+'/img/logo.svg',encoding='utf-8').read();logo=re.sub(r'<svg ','<svg width="100%" height="100%" ',logo,count=1)
    for i in set(re.findall(r'id="([^"]+)"',logo)): logo=logo.replace('id="%s"'%i,'id="%s_a"'%i).replace('url(#%s)'%i,'url(#%s_a)'%i)
    out=src.replace('__WORDS__',json.dumps(json.load(open(d+'/soz-vaxtlari.json',encoding='utf-8')),ensure_ascii=False)).replace('__LOGO__',logo)
    for n in set(re.findall(r'__IMG:([\w-]+)__',out)):
        out=out.replace('__IMG:%s__'%n,'data:image/png;base64,'+base64.b64encode(open(d+'/img/%s.png'%n,'rb').read()).decode())
    open(d+'/work/reel.html','w',encoding='utf-8').write(out);print('build ok',len(out))
if __name__=='__main__':{'gen':gen,'build':build}[sys.argv[1]](os.path.abspath(sys.argv[2]))
