"""Söz vaxtları: dl/words.json (ElevenLabs scribe) + dl/sil.txt (ffmpeg silencedetect) -> soz-vaxtlari.json
İstifadə (video qovluğunda):
  ffmpeg -i dl/vo.mp3 -af silencedetect=noise=-38dB:d=0.18 -f null - 2>&1 | grep -o "silence_\\(start\\|end\\): [0-9.]*" > dl/sil.txt
  python3 -I ../video-sablon/deyer/soz_vaxtlari.py
Teqlər ([curious] və s.) atılır, sözlər skript.txt ilə söz-söz yoxlanır, sərhədlər fasilələrə görə dəqiqləşdirilir."""
import json
ws=json.load(open('dl/words.json'));ws=ws['words'] if isinstance(ws,dict) else ws
r=[];inb=False
for w in ws:
    if w.get('type','word')!='word': continue
    t=w['text']
    if t.startswith('['): inb=True
    if not inb: r.append(w)
    if t.endswith(']'): inb=False
out=[{'i':i,'text':w['text'],'start':round(w['start'],3),'end':round(w['end'],3)} for i,w in enumerate(r)]
sk=open('skript.txt',encoding='utf-8').read().split()
assert [w['text'] for w in out]==sk,'səs skriptdən fərqlənir'
v=[float(x.split()[-1]) for x in open('dl/sil.txt')]
sil=[(v[i],v[i+1]) for i in range(0,len(v)-1,2)];last=out[-1]['start']
n=0
for s,e in sil:
    if e>last: continue
    best=min(range(len(out)-1),key=lambda i:abs((out[i]['end']+out[i+1]['start'])/2-(s+e)/2))
    a,b=out[best],out[best+1]
    if abs((a['end']+b['start'])/2-(s+e)/2)<0.7 and a['start']<s and s<a['end']+0.1:
        a['end']=round(s,3); b['start']=round(min(e,b['end']-0.05),3);n+=1
json.dump(out,open('soz-vaxtlari.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('ok',len(out),'söz, sərhəd',n)
