set -e
mkdir -p work/frames
python3 -I work/build.py "$PWD" H1
node work/frames.cjs work/reel.html work/frames 0 16.2 > work/r1.log &
first=$!
node work/frames.cjs work/reel.html work/frames 16.2 32.4 > work/r2.log &
second=$!
node work/frames.cjs work/reel.html work/frames 32.4 48.6 > work/r3.log &
third=$!
wait "$first"
wait "$second"
wait "$third"
ffmpeg -loglevel error -y -framerate 30 -i work/frames/f%04d.jpg -c:v libx264 -threads 5 -preset fast -crf 19 -pix_fmt yuv420p -movflags +faststart master.mp4
ffmpeg -loglevel error -y -i master.mp4 -vf scale=720:1280 -threads 5 -crf 24 -preset fast -c:v libx264 -pix_fmt yuv420p -movflags +faststart presentation.mp4
python3 work/hookqa.py work/frames
