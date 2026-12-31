set -e
mkdir -p work/sync
python3 -I work/build.py "$PWD" H1
node work/frames.cjs work/reel.html work/sync 0 16.1 > work/r1.log &
first=$!
node work/frames.cjs work/reel.html work/sync 16.1 32.2 > work/r2.log &
second=$!
node work/frames.cjs work/reel.html work/sync 32.2 48.2 > work/r3.log &
third=$!
wait "$first"
wait "$second"
wait "$third"
ffmpeg -loglevel error -y -framerate 30 -i work/sync/f%04d.jpg -c:v libx264 -threads 5 -preset fast -crf 23 -pix_fmt yuv420p -movflags +faststart master.mp4
ffmpeg -loglevel error -y -i master.mp4 -vf scale=720:1280 -threads 5 -crf 24 -preset fast -c:v libx264 -pix_fmt yuv420p -movflags +faststart web-silent.mp4
python3 work/hookqa.py work/sync
