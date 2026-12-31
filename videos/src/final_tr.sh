#!/bin/bash
# Turkish finals, same settings as final.sh: final_tr.sh file Scene id. Output in videos/tr, sheet final_tr_<id>.png
cd "$(dirname "$0")"; O=../tr; mkdir -p $O; export VLANG=tr
manim --media_dir media_tr/$2 -qm -v ERROR --progress_bar none $1 $2 >log_trf_$2.txt 2>&1 || { echo "$3 FAILED"; exit 1; }
f=media_tr/$2/videos/${1%.py}/720p30/$2.mp4
ffmpeg -v error -y -i $f -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -tune animation -movflags +faststart -an media_tr/$3.mp4 && mv media_tr/$3.mp4 $O/$3.mp4
python3 poster_tr.py $3
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/$3.mp4)
ffmpeg -v error -y -i $O/$3.mp4 -vf "fps=12/$D,scale=860:-1,tile=3x4:padding=6:color=white" -frames:v 1 final_tr_$3.png
echo "$3 $D s $(stat -c%s $O/$3.mp4) B, poster $(stat -c%s $O/$3.jpg) B"
