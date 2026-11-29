#!/bin/bash
# Tam render + qarışıq: bash render.sh <gunNN_dir>   (reel.html artıq build olunub)
set -e
cd "$1";N=$(basename "$PWD");D=../video-sablon/deyer
mkdir -p work/frames work/final
node $D/sfx_dump.cjs work/reel.html work/sfx.json
TT=$(node -e "const w=require('./soz-vaxtlari.json');console.log(Math.ceil((w.at(-1).end+0.4+2)*30))")
A=$(python3 -c "print(round($TT/3/30,3))");B=$(python3 -c "print(round(2*$TT/3/30,3))");C=$(python3 -c "print($TT/30)")
node work/frames.cjs work/reel.html work/frames 0 $A >/dev/null & node work/frames.cjs work/reel.html work/frames $A $B >/dev/null & node work/frames.cjs work/reel.html work/frames $B $C >/dev/null & wait
NF=$(ls work/frames | wc -l)
L=$(ffmpeg -i dl/music.mp3 -t 60 -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print $2}')
MUS=$(python3 -c "print(round(0.06*10**((-17-($L))/20),4))")
echo "N=$TT frames=$NF LUFS=$L MUS=$MUS"
python3 -I work/mix.py $TT $MUS work/sfx.json vocabox_$N.mp4
ffmpeg -i dl/vo.mp3 -af ebur128 -f null - 2>&1 | grep "I:" | tail -1
ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames,r_frame_rate -of compact vocabox_$N.mp4
rm -f work/final/*.png
for s in $(python3 -c "print(' '.join(str(round(i*($C-0.2)/11+0.1,2)) for i in range(12)))"); do f=$(python3 -c "print('%04d'%round($s*30))"); ffmpeg -v error -y -ss $s -i vocabox_$N.mp4 -frames:v 1 work/final/f$f.png; done
python3 -I work/sheet.py work/final work/sheet_final.png 6
echo DONE
