"""Səs qarışığı + kodlaşdırma (bütün videolarda eyni).
İstifadə (video qovluğunda): python3 -I ../video-sablon/mix.py N MUS sfx.json cixis.mp4
  N    = kadr sayı (work/frames içində), T = N/30
  MUS  = musiqi əmsalı (×1.5 BOOST avtomatik). Hədəf: musiqi danışıqdan ≥10 dB aşağı (~ -36 LUFS).
         Başlanğıc: MUS = 0.06 * 10**((-17 - musiqi_LUFS)/20) təxmini; sonra work/mus.wav ölçülür.
  sfx.json = [[saniyə, "dl/pop.wav", səviyyə], ...]  (səviyyə 0.22–0.45)
Fayllar: dl/vo.mp3 (və ya dl/vo.wav), dl/music.mp3, work/frames/f%04d.png
Yekun qarışıq iki keçidli loudnorm ilə −14 LUFS (inteqral), pik ≤ −1 dBTP-yə normallaşdırılır (HOOK_SISTEMI.md §8).
Musiqi/danışıq nisbəti dəyişmir (bütün qarışıq birlikdə qaldırılır).
"""
import subprocess,sys,json,os
N=int(sys.argv[1]);MUS=float(sys.argv[2]);S=json.load(open(sys.argv[3]));OUT=sys.argv[4]
T=N/30;OFF=0.4;BOOST=1.5;VO='dl/vo.wav' if os.path.exists('dl/vo.wav') else 'dl/vo.mp3'
fl=[f'[0:a]aresample=48000,aformat=channel_layouts=stereo,adelay={int(OFF*1000)}|{int(OFF*1000)},apad,atrim=0:{T}[v]',
    f'[1:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{T},asetpts=PTS-STARTPTS,volume={MUS*BOOST},afade=t=in:d=0.6,afade=t=out:st={T-2.2}:d=2.2[m]']
for i,(t,f,v) in enumerate(S,2):
    d=max(1,int(t*1000));fl.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={v*BOOST},adelay={d}|{d}[s{i}]')
fl+=['[m]'+''.join(f'[s{i}]' for i in range(2,len(S)+2))+f'amix=inputs={len(S)+1}:normalize=0:duration=first[bed]','[v][bed]amix=inputs=2:normalize=0:duration=first[a]']
cmd=['ffmpeg','-y','-hide_banner','-loglevel','error','-i',VO,'-t',str(T+1),'-i','dl/music.mp3']
for _,f,_ in S: cmd+=['-i',f]
subprocess.run(cmd+['-filter_complex',';'.join(fl),'-map','[a]','-c:a','pcm_s16le','work/mix.wav'],check=True)
subprocess.run(['ffmpeg','-y','-hide_banner','-loglevel','error','-t',str(T),'-i','dl/music.mp3','-af',f'volume={MUS*BOOST}','work/mus.wav'],check=True)
# −14 LUFS: 1-ci keçid ölçür, 2-ci keçid xətti normallaşdırır
LN='loudnorm=I=-14:TP=-1:LRA=11'
r=subprocess.run(['ffmpeg','-hide_banner','-i','work/mix.wav','-af',LN+':print_format=json','-f','null','-'],capture_output=True,text=True).stderr
m=json.loads(r[r.rindex('{'):r.rindex('}')+1])
subprocess.run(['ffmpeg','-y','-hide_banner','-loglevel','error','-i','work/mix.wav','-af',
 LN+f":measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample=48000",
 '-c:a','pcm_s16le','work/mix14.wav'],check=True)
subprocess.run(['ffmpeg','-y','-hide_banner','-loglevel','error','-framerate','30','-i','work/frames/f%04d.png','-i','work/mix14.wav','-map','0:v','-map','1:a','-c:v','libx264','-preset','slow','-crf','18','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','192k','-t','%.4f'%T,'-movflags','+faststart',OUT],check=True)
for f in ['work/mix.wav','work/mus.wav','work/mix14.wav']:
    r=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    print(f,'(hədəf: mix14 ≈ −14 LUFS, Peak ≤ −1)' if f.endswith('14.wav') else '',[l.strip() for l in r.splitlines() if l.strip().startswith(('I:','Peak:'))][-2:])
