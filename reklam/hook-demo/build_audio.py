"""Hook demo: hadisə vaxtları (sözlərdən) + səs qarışığı (VO + Epidemic SFX) → site/a/vNN.mp3, site/hooks.json
İstifadə: python3 -I build_audio.py  (qovluq: reklam/hook-demo)
Səs −14 LUFS (inteqral), pik ≤ −1 dBTP. OFF = səsin hookda başladığı an (0,3 s = 9-cu kadr)."""
import json, subprocess, os
H = os.path.dirname(os.path.abspath(__file__))
WORDS = json.load(open(f'{H}/dl/words.json', encoding='utf-8'))
OFF = 0.3
os.makedirs(f'{H}/site/a', exist_ok=True)

def spec(k):
    w = WORDS[k]
    W = lambda i: round(w[i][1] + OFF, 3)          # söz başlanğıcı (video zamanı)
    WE = lambda i: round(w[i][2] + OFF, 3)
    end = WE(len(w) - 1)
    if k == 'v01':
        E = dict(drop=.17, jig=W(1), q=W(4), pivot=W(5) - .07, card=W(5) + .12, check=W(8)); D = end + .55
        S = [(.17, 'card', .35), (W(4), 'pop', .2), (E['card'], 'pop', .28), (E['check'], 'chime', .22)]
    elif k == 'v02':
        E = dict(press=.17, back1=W(2), hl=W(3), pivot=W(4) - .07, press2=W(5), lift=W(6), back2=W(7)); D = end + .5
        S = [(.17, 'click', .4), (W(2), 'tick', .3), (W(5), 'click', .4), (W(6), 'card', .3), (W(7), 'tick', .3)]
    elif k == 'v03':
        E = dict(bubble=.13, typing=W(3), chips=W(5), pick=WE(7) - .2); D = end + .6
        S = [(.13, 'pop', .3), (W(3), 'type', .22)] + [(W(5) + i * .12, 'pop', .14) for i in range(5)] + [(E['pick'], 'chime', .2)]
    elif k == 'v04':
        E = dict(draw=.1, drop=.5, up=W(1), down=W(3), pivot=W(5) - .07, screen=W(5) + .1, settle=W(9)); D = end + .45
        S = [(.5, 'card', .35), (W(1), 'pop', .28), (W(3), 'click', .35), (E['screen'], 'card', .3), (W(9), 'chime', .2)]
    elif k == 'v05':
        E = dict(chips=.15, wrong=W(5), right=W(6) + .15, screen=W(6) + .45); D = end + .8
        S = [(.15 + i * .1, 'pop', .2) for i in range(3)] + [(.2, 'tickL', .22), (W(5), 'stamp', .35), (E['right'], 'chime', .24)]
    elif k == 'v06':
        E = dict(icons=.13, x1=W(3), x2=W(3) + .2, x3=W(3) + .4, pivot=WE(5) + .05, screen=WE(5) + .1); D = end + 1.2
        S = [(.13 + i * .13, 'pop', .2) for i in range(3)] + [(E[f'x{i}'], 'stamp', .4) for i in (1, 2, 3)] + [(E['screen'], 'card', .3)]
    elif k == 'v07':
        E = dict(notes=.13, fade=W(5), morph=W(7), toast=W(9)); D = end + .5
        S = [(.13 + i * .13, 'card', .28) for i in range(4)] + [(W(8), 'scribble', .2), (W(9), 'pop', .3)]
    elif k == 'v08':
        E = dict(tally=.13, blur=W(6), q=W(7) + .2); D = end + .6
        S = [(.13, 'scribble', .2), (1.3, 'scribble', .2), (2.45, 'scribble', .18), (E['q'], 'pop', .25)]
    elif k == 'v10':
        E = dict(ring=.1, full=WE(6) - .1, crack=W(11), pivot=W(11)); D = end + .6
        S = [(.15, 'tickL', .22), (E['full'], 'pop', .25), (W(11), 'card', .3), (W(11) + .35, 'chime', .2)]
    elif k == 'v12':
        flips = [round(W(2) + i * .3, 3) for i in range(5)]
        E = dict(type1=.15, flips=flips, type2=W(6), screen=WE(8) + .05); D = end + .65
        S = [(.15, 'type', .28)] + [(f, 'click', .3) for f in flips] + [(W(6), 'type', .22), (E['screen'], 'card', .3), (E['screen'] + .1, 'chime', .2)]
    return dict(id=k, words=[[x[0], round(x[1] + OFF, 3), round(x[2] + OFF, 3)] for x in w], E=E, D=round(D, 2), sfx=S)

# SFX parçaları: [fayl, başla, uzunluq, fade-out]
CUT = {'pop': ('pop', 0, .45, .1), 'card': ('card', 0, .32, .08), 'click': ('click', 0, .35, .1), 'stamp': ('stamp', 0, .22, .05),
       'chime': ('chime', 0, .8, .4), 'type': ('type', 0, .7, .2), 'tick': ('tick', 0, .3, .1), 'tickL': ('tick', 0, 2.1, .5),
       'scribble': ('scribble', 0, .75, .25)}

def mix(s):
    k, D = s['id'], s['D']
    inp = ['-i', f'{H}/dl/vo/{k}.mp3']
    fl = [f'[0:a]aresample=48000,aformat=channel_layouts=stereo,adelay={int(OFF*1000)}|{int(OFF*1000)},apad,atrim=0:{D}[v]']
    for i, (t, name, vol) in enumerate(s['sfx'], 1):
        f, a, ln, fo = CUT[name]
        inp += ['-i', f'{H}/dl/sfx/{f}.wav']; d = max(1, int(t * 1000))
        fl.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,atrim={a}:{a+ln},asetpts=PTS-STARTPTS,'
                  f'afade=t=out:st={ln-fo}:d={fo},volume={vol},adelay={d}|{d}[s{i}]')
    n = len(s['sfx'])
    fl.append('[v]' + ''.join(f'[s{i}]' for i in range(1, n + 1)) + f'amix=inputs={n+1}:normalize=0:duration=first,atrim=0:{D}[m]')
    raw = f'{H}/dl/{k}_mix.wav'
    subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error'] + inp + ['-filter_complex', ';'.join(fl), '-map', '[m]', raw], check=True)
    LN = 'loudnorm=I=-14:TP=-1:LRA=11'
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', raw, '-af', LN + ':print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
    out = f'{H}/site/a/{k}.mp3'
    subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', raw, '-af',
                    LN + f":measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample=48000",
                    '-c:a', 'libmp3lame', '-b:a', '128k', out], check=True)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', out, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return [l.strip() for l in r.splitlines() if l.strip().startswith(('I:', 'Peak:'))][-2:]

ALL = [spec(k) for k in ['v01', 'v02', 'v03', 'v04', 'v05', 'v06', 'v07', 'v08', 'v10', 'v12']]
for s in ALL: print(s['id'], s['D'], *mix(s))
for s in ALL: s.pop('sfx')
json.dump(ALL, open(f'{H}/site/hooks.json', 'w', encoding='utf-8'), ensure_ascii=False)
