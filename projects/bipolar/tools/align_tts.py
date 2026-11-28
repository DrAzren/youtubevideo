"""Forced-align the approved TTS script (tags stripped) to work/clean16k.wav with torchaudio MMS_FA.
Emissions are computed in overlapping 30 s windows and stitched; one global Viterbi alignment.
Writes work/script_lines.txt and work/words_final.json  [{w,s,e,li}]."""
import json, re
import numpy as np, soundfile as sf, torch, torchaudio
P = '/home/user/youtubevideo/projects/bipolar/'
SR = 16000
a, sr = sf.read(P + 'work/clean16k.wav', dtype='float32'); assert sr == SR
txt = open(P + 'tts_script.txt').read()
lines = []
for l in txt.splitlines():
    l = re.sub(r'\[[^\]]*\]', '', l).strip()
    l = re.sub(r'\s+', ' ', l)
    if l: lines.append(l)
open(P + 'work/script_lines.txt', 'w').write('\n'.join(lines) + '\n')

bundle = torchaudio.pipelines.MMS_FA
model = bundle.get_model(with_star=True).eval()
tok = bundle.get_tokenizer(); aligner = bundle.get_aligner()

def norm(p):
    p = p.lower().replace('’', "'")
    if re.search(r'\d', p) or p in ('dsm', 'iii'): return '*'
    p = re.sub(r"[^a-z']", '', p)
    return p

# stitched emissions
WIN, HOP = 30 * SR, 28 * SR   # windows [k*28, k*28+30) s; keep [k*28+1, k*28+29) except edges
ems = []
x = torch.from_numpy(a)
with torch.inference_mode():
    pos, k = 0, 0
    while True:
        seg = x[pos:pos + WIN][None]
        em = model(seg)[0][0]
        fr = seg.shape[1] / em.shape[0]
        last = pos + WIN >= len(a)
        k0 = 0 if k == 0 else int(round(SR / fr))
        k1 = em.shape[0] if last else int(round(29 * SR / fr))
        ems.append(em[k0:k1])
        if last: break
        pos += HOP; k += 1
E = torch.cat(ems)
ratio = len(a) / E.shape[0] / SR
print('frames', E.shape, 'sec/frame', ratio)
words, parts = [], []
for li, l in enumerate(lines):
    for w in l.split():
        ps = [norm(t) for t in re.split(r'-', w)]
        ps = [t for t in ps if t] or ['*']
        words.append((w, li, len(parts), len(ps))); parts += ps
spans = aligner(E, tok(parts))
out = []
for w, li, k, n in words:
    s = spans[k][0].start * ratio; e = spans[k + n - 1][-1].end * ratio
    out.append(dict(w=w, s=round(s, 3), e=round(e, 3), li=li))
json.dump(out, open(P + 'work/words_final.json', 'w'), ensure_ascii=False, indent=0)
print('aligned', len(out), 'words; last', out[-1])
