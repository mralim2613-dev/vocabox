"""Kontakt vərəqi: python3 -I sheet.py <kadr_qovluğu> <cixis.png> [sütun]
Qırmızı: təhlükəsiz zona x 96–888, y 288–1248 (HOOK_SISTEMI.md §9). Narıncı: mərkəzlənmiş mətnin sol həddi x=192."""
import sys,glob
from PIL import Image,ImageDraw
fs=sorted(glob.glob(sys.argv[1]+'/f*.png'));cols=int(sys.argv[3]) if len(sys.argv)>3 else 7
w,h=270,480;rows=(len(fs)+cols-1)//cols
S=Image.new('RGB',(cols*w,rows*(h+24)),'white');d=ImageDraw.Draw(S)
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGB');dd=ImageDraw.Draw(im)
    dd.rectangle([96,288,888,1248],outline='red',width=5)
    dd.line([(192,288),(192,1248)],fill='orange',width=3)
    im=im.resize((w,h));x,y=(i%cols)*w,(i//cols)*(h+24);S.paste(im,(x,y+24))
    fr=int(f.split('f')[-1][:4]);d.text((x+6,y+4),'%.2fs  #%d'%(fr/30,fr),fill='black')
S.save(sys.argv[2])
