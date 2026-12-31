set -eu
python3 work/soundmix.py "$1"
for v in master web-silent;do
 if [ "$v" = master ];then dest=Vocabox_2027_Sesli.mp4;else dest=presentation.mp4;fi
 ffmpeg -loglevel error -y -i "$v.mp4" -i work/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart -metadata:s:a:0 language=aze "$dest"
 ffprobe -loglevel error -show_entries stream=codec_name,duration,nb_frames,width,height,r_frame_rate "$dest"
 ffmpeg -hide_banner -i "$dest" -vn -af ebur128=peak=true -f null - 2>&1|tail -12
done
