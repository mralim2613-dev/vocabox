"""Gün 18-dən: vurgu-yoxlama.md + lisenziyalar.txt + uz-qabigi.png generatoru.
İstifadə (gunNN qovluğunda): python3 -I ../video-sablon/deyer/sened.py <json>
json: {"gun":"18","gen":"generation_id","kredit":995,"flow":"...","musiqi":"\"Ad\", Artist","effektlər":[...],"şəkillər":"img/a.png, ...","qapaq":2.6}"""
import sys,json,re,subprocess
c=json.load(open(sys.argv[1],encoding='utf-8'))
s=open('skript.txt',encoding='utf-8').read().strip()
sents=re.findall(r'[^.!?]+[.!?]',s)
ws=json.load(open('soz-vaxtlari.json',encoding='utf-8'))
v=[float(x.split()[-1]) for x in open('dl/sil.txt')];d=[v[i+1]-v[i] for i in range(0,len(v)-1,2)][1:-1]
def risk(x):
    w=[re.sub(r'[^\wəğıöüçşİƏĞÖÜÇŞ-]','',t) for t in x.split()];w=[t for t in w if t and t.lower()!='vocabox']
    return max(w,key=len)
rows='\n'.join('| %s | **%s** |'%(x.strip(),risk(x)) for x in sents)
open('vurgu-yoxlama.md','w',encoding='utf-8').write(f'''# Vurğu qeydi — Gün {c["gun"]}

Mənbə qeydi: orfoepiya mətni bu mühitdə əlçatan deyildi. **Tələffüz və vurğu qulaqla yoxlanmayıb** — dinləyib təsdiqləmək lazımdır. Səsdə ingiliscə söz yoxdur (ingiliscə yalnız ekranda).
Diqqət ediləcək sözlər: uzun şəkilçili sözlər və "Vocabox-da" (VO-ka-boks-da).{c.get("qeyd","")}

| Cümlə | Uzun/riskli söz |
|---|---|
{rows}

Söz vaxtları: eleven_scribe_v1 + silencedetect; {len(ws)}/{len(s.split())} söz skriptlə üst-üstə düşür. Fasilələr {min(d):.2f}–{max(d):.2f} s.
''')
open('lisenziyalar.txt','w',encoding='utf-8').write(f'''Səsləndirmə: ElevenLabs, model eleven_v4, səs "Abbas - Engaging Storyteller" (voice_id IVMbfLv3KqUc4qDj6Yif), tək take (generation {c["gen"]}, {c["kredit"]} kredit). Flow: {c["flow"]}
Söz vaxtları: ElevenLabs eleven_scribe_v1
Fon musiqisi: Epidemic Sound — {c["musiqi"]}
Effektlər (Epidemic Sound): {"; ".join('"%s"'%e for e in c["effektlər"])}
Şrift: Inter (SIL OFL, sistem)
Şəkillər: Vocabox loqosu; tətbiqin real ekranları (lokal veb, 2026-11-29): {c["şəkillər"]}
Araşdırma mənbələri: AUDITORIYA_PROBLEMLERI.md (videoda statistika işlədilməyib)
Epidemic Sound materialları hesabın lisenziyası ilə işlənir; paylaşmadan əvvəl kanalın hesaba bağlı olduğunu yoxlayın. dl/ repoya əlavə edilmir.
''')
subprocess.run(['ffmpeg','-v','error','-y','-ss',str(c["qapaq"]),'-i','vocabox_gun%s.mp4'%c["gun"],'-frames:v','1','uz-qabigi.png'],check=True)
print('sənədlər ok; fasilələr %.2f–%.2f'%(min(d),max(d)))
