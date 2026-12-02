#!/bin/bash
# slow 5.2 s MAGI-2 clips (1080p, 25 fps) to 7.8 s @ 30 fps with motion-compensated interpolation
cd /home/user/youtubevideo/projects/gad
for f in assets/src/vid/m*.mp4; do
  b=$(basename $f)
  ffmpeg -hide_banner -loglevel error -y -i $f -an -vf "setpts=1.5*PTS,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,unsharp=5:5:0.3" -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -movflags +faststart video/assets/vid/$b
  ffmpeg -hide_banner -loglevel error -y -sseof -0.05 -i video/assets/vid/$b -frames:v 1 -q:v 2 video/assets/vid/${b%.mp4}_last.jpg
  echo done $b
done
