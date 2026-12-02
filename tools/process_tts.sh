#!/bin/bash
# Bipolar narration: per-part loudness match -> concat (0.45 s gap) -> light voice chain -> 2-pass loudnorm -16 LUFS / -1.5 dBTP
set -e
P=/home/user/youtubevideo/${PROJECT:-projects/bipolar}
S=$P/assets/src; W=$P/work
norm() { # in out
  J=$(ffmpeg -hide_banner -i $1 -af loudnorm=I=-18:TP=-3:LRA=9:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
  read mi mtp mlra mth off <<< $(echo "$J" | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['input_i'],d['input_tp'],d['input_lra'],d['input_thresh'],d['target_offset'])")
  ffmpeg -hide_banner -loglevel error -y -i $1 -af "loudnorm=I=-18:TP=-3:LRA=9:measured_I=$mi:measured_TP=$mtp:measured_LRA=$mlra:measured_thresh=$mth:offset=$off:linear=true" -ar 48000 -ac 1 -c:a pcm_s24le $2
}
# trim leading/trailing silence of each part to <=0.15 s
for i in 1 2; do
  ffmpeg -hide_banner -loglevel error -y -i $S/tts_part$i.mp3 -af "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.15,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.15,areverse" -ar 48000 -ac 1 $W/p${i}_trim.wav
  norm $W/p${i}_trim.wav $W/p${i}_n.wav
done
ffmpeg -hide_banner -loglevel error -y -f lavfi -i anullsrc=r=48000:cl=mono -t 0.45 -c:a pcm_s24le $W/gap.wav
ffmpeg -hide_banner -loglevel error -y -i $W/p1_n.wav -i $W/gap.wav -i $W/p2_n.wav -filter_complex "[0][1][2]concat=n=3:v=0:a=1" -c:a pcm_s24le $W/narr_raw.wav
CHAIN="highpass=f=75:poles=2,equalizer=f=160:t=q:w=1.0:g=1.0,equalizer=f=320:t=q:w=1.2:g=-1.5,equalizer=f=3400:t=q:w=1.4:g=1.5,deesser=i=0.3:m=0.5:f=0.5:s=o,acompressor=threshold=-20dB:ratio=2:attack=8:release=140:makeup=1,alimiter=limit=0.85:attack=3:release=60:level=false"
ffmpeg -hide_banner -loglevel error -y -i $W/narr_raw.wav -af "$CHAIN" -ar 48000 $W/narr_proc.wav
J=$(ffmpeg -hide_banner -i $W/narr_proc.wav -af loudnorm=I=-16:TP=-1.5:LRA=7:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
read mi mtp mlra mth off <<< $(echo "$J" | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['input_i'],d['input_tp'],d['input_lra'],d['input_thresh'],d['target_offset'])")
ffmpeg -hide_banner -loglevel error -y -i $W/narr_proc.wav -af "loudnorm=I=-16:TP=-1.5:LRA=7:measured_I=$mi:measured_TP=$mtp:measured_LRA=$mlra:measured_thresh=$mth:offset=$off:linear=true" -ar 48000 -c:a pcm_s24le $W/narr_clean.wav
ffmpeg -hide_banner -loglevel error -y -i $W/narr_clean.wav -ac 1 -ar 16000 $W/clean16k.wav
