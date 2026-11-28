"""Whisper audit transcription: transcribe_audit.py <wav16k> <out.json> <model> [initial_prompt]"""
import sys, json
from faster_whisper import WhisperModel
import soundfile as sf
src, out, model_name = sys.argv[1], sys.argv[2], sys.argv[3]
prompt = sys.argv[4] if len(sys.argv) > 4 else None
m = WhisperModel(model_name, device="cpu", compute_type="int8", cpu_threads=4)
audio, _ = sf.read(src, dtype="float32")
segs, info = m.transcribe(audio, language="ms", word_timestamps=True, vad_filter=False, beam_size=5, initial_prompt=prompt)
res = []
for s in segs:
    res.append({"start": s.start, "end": s.end, "text": s.text,
                "words": [{"w": w.word, "s": w.start, "e": w.end, "p": w.probability} for w in s.words]})
    print(f"[{s.start:7.2f}-{s.end:7.2f}] {s.text}", flush=True)
json.dump(res, open(out, "w"), ensure_ascii=False, indent=1)
