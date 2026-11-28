#!/bin/bash
# slow 5 s WAN clips to 8 s @30 fps with motion-compensated interpolation, upscale to 1920x1080
cd /home/user/youtubevideo/projects/bipolar
for f in assets/src/vid/r*.mp4; do
  b=$(basename $f)
  ffmpeg -hide_banner -loglevel error -y -i $f -an -vf "setpts=1.6*PTS,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,scale=1920:1080:flags=lanczos,unsharp=5:5:0.4" -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -movflags +faststart video/assets/vid/$b
  echo done $b
done
