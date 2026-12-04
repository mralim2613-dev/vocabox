"""Musiqinin ölçülmüş beat grid-i (Beat-grid morph arxetipi üçün, HOOK_SISTEMI.md §4, §8).
İstifadə: python3 -I ../video-sablon/beats.py dl/music.mp3 dl/beats.json [OFFSET_s]
Çıxış: {"bpm": 112.3, "beats": [0.41, 0.95, ...]}  — saniyə, videonun zaman oxunda (musiqi 0-da başlayırsa OFFSET=0).
Üsul: spektral axın (onset zərfi) → 70–180 BPM avtokorrelyasiya → ən güclü fazanın şəbəkəsi. Yalnız numpy + ffmpeg.
Nəticəni gözlə yoxla: ilk 4 vuruşu kontakt vərəqində/səsdə tutuşdur (Claude səsi eşitmir)."""
import sys,json,subprocess
import numpy as np
src,out=sys.argv[1],sys.argv[2];off=float(sys.argv[3]) if len(sys.argv)>3 else 0.0
SR=22050;HOP=256;N=1024
raw=subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-i',src,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
x=np.frombuffer(raw,dtype=np.float32)
nf=1+(len(x)-N)//HOP;win=np.hanning(N)
fr=np.lib.stride_tricks.as_strided(x,shape=(nf,N),strides=(x.strides[0]*HOP,x.strides[0]))*win
mag=np.log1p(10*np.abs(np.fft.rfft(fr,axis=1)))
flux=np.maximum(0,np.diff(mag,axis=0)).sum(1);flux=np.concatenate([[0],flux])
flux-=np.convolve(flux,np.ones(16)/16,'same');flux=np.maximum(flux,0)
fps=SR/HOP
ac=np.correlate(flux,flux,'full')[len(flux)-1:]
lags=np.arange(len(ac));lo,hi=int(fps*60/180),int(fps*60/70)
w=np.exp(-0.5*(np.log2((60*fps/np.maximum(lags[lo:hi],1))/120)/1.0)**2)  # 120 BPM ətrafına yumşaq üstünlük
lag=lo+int(np.argmax(ac[lo:hi]*w));period=lag/fps;bpm=60/period
best=max(range(lag),key=lambda p:flux[p::lag].sum())
beats=[round(off+b/fps,3) for b in range(best,len(flux),lag)]
json.dump({'bpm':round(bpm,2),'beats':beats},open(out,'w'),indent=1)
print('bpm %.1f, %d vuruş, ilk: %s'%(bpm,len(beats),beats[:6]))
