#!/bin/bash
# posters: load-line uses 34.3 s; Round 2 posters are taken 2 to 3 s before the end
# final.sh file Scene id poster_seconds : 720p30 render, compress, poster, contact sheet, videos.js
cd "$(dirname "$0")"; O=..
manim -qm -v ERROR --progress_bar none $1 $2 >/dev/null || exit 1
f=media/videos/${1%.py}/720p30/$2.mp4
ffmpeg -v error -y -i $f -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -tune animation -movflags +faststart -an $O/$3.mp4
ffmpeg -v error -y -ss $4 -i $O/$3.mp4 -frames:v 1 -q:v 4 $O/$3.jpg
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/$3.mp4)
ffmpeg -v error -y -i $O/$3.mp4 -vf "fps=12/$D,scale=860:-1,tile=3x4:padding=6:color=white" -frames:v 1 final_$3.png
echo "$3 $D s $(stat -c%s $O/$3.mp4) B, poster $(stat -c%s $O/$3.jpg) B"
mkdir -p $O/src; cp common.py mkfont.py plan.md script_*.py final.sh $O/src/ ; [ -f mkjs.py ] && cp mkjs.py $O/src/ && python3 mkjs.py
