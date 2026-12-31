"""Usage: python3 work/soundmix.py path/to/narration.wav"""
from pathlib import Path
import sys, json,subprocess as sp
import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly, butter,sosfilt
R=48000
def wav(path):
    rate,x=wavfile.read(path)
    a=x.astype(float)/32768
    if a.ndim==1: a=np.repeat(a[:,None],2,axis=1)
    return resample_poly(a,R,rate,axis=0)
narr=wav(sys.argv[1])
fx=wav("dl/foley.wav")
amb=wav("dl/station.wav")
t=json.load(open("soz-vaxtlari.json"))
def cue(i):return t[i]["start"]+.4
mix=np.zeros((int(R*48.2),2))
def insert(y,pos):
    o=round(pos*R); y=y[:len(mix)-o];mix[o:o+len(y)]+=y
def add(song,a,b,when,db,fade=.04,rate=1,pan=0):
    s=song[int(a*R):int(b*R)].copy()
    if rate!=1:s=resample_poly(s,100,round(rate*100),axis=0)
    s/=max(.00001,np.max(np.abs(s)))
    x=np.arange(len(s))/R
    env=np.minimum(np.minimum(x/(.012 if song is fx else .18),1),(x[-1]-x)/fade)
    s*=env[:,None]*np.array([1-max(pan,0),1+min(pan,0)])
    insert(s*(1.5*10**(db/20)),when)
def swoosh(end,db=-24,rate=1):
    add(fx,.1,1.14,end-.38/rate,db-2.5,.13,rate)
def bell(start,db=-27,rate=1):
    add(fx,4.98,6.58,start-.15/rate,db+6,.32,rate)
def pop(start,rate=1):
    add(fx,3.32,4.03,start-.10/rate,-24,.07,rate)
def flip(start,rate,pan):
    add(fx,1.58,2.29,start-.10/rate,-21,.13,rate,pan)
def stars(start,db,rate=1):
    add(fx,9.04,10.98,start-.15/rate,db,.4,rate)
narr=sosfilt(butter(2,65,fs=R,btype="highpass",output="sos"),narr,axis=0)
narr[-144:]*=np.linspace(1,0,144)[:,None]
insert(narr,.4)
add(amb,0,12,0,-20,1.05)
swoosh(.39,-22,1.22)
flip(cue(8),.81,-.13)
swoosh(cue(18),-28,.83)
swoosh(cue(25),-24,1.18)
swoosh(cue(33),-24,1.03)
stars(cue(39),-24)
bell(cue(41),-28,.94)
pop(cue(48),1.1)
for i,rate,pan in [(53,.87,-.2),(58,1.1,.18),(62,1.01,-.05)]:flip(cue(i)+.03,rate,pan)
swoosh(cue(66),-25,1.3)
bell(cue(71)+.42,-25,1.16)
pop(cue(75),.96)
pop(cue(80),1.16)
add(fx,6.83,8.93,cue(84)-.1,-20,.19,1.15)
bell(cue(87)+.02,-24)
swoosh(cue(89),-25,.94)
stars(46.14,-23,1.05)
wavfile.write("work/premix.wav",R,mix.astype(np.float32))
def norm(opt,target):
    args=['ffmpeg','-y','-hide_banner','-i','work/premix.wav','-af','loudnorm=I=-14:LRA=9:TP=-1.7:print_format=json'+opt,'-ar','48000']+target
    r=sp.run(args,stderr=sp.PIPE,text=True,check=True)
    return json.JSONDecoder().raw_decode(r.stderr[r.stderr.rfind('{'):])[0]
m=norm('', ['-f','null','-'])
pars=':linear=true'+''.join(':measured_'+key+'='+m['input_'+key] for key in ['i','lra','tp','thresh'])+':offset='+m['target_offset']
print(norm(pars,['-c:a','pcm_s24le','work/mix.wav']))
