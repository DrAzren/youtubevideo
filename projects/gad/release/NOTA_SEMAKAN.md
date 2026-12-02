# Nota Semakan — Sejarah Generalized Anxiety Disorder

**Tempoh:** 5:52 (narasi 5:46 + kad penutup) · **Format:** 16:9, 3840×2160 (4K UHD) dan 1920×1080, 30 fps, H.264 High, AAC 48 kHz stereo
**Babak:** 24 babak HyperFrames dalam 9 bab · 6 klip B-roll MAGI-2 1080p · 10 ilustrasi AI · 148 kapsyen perkataan demi perkataan · 148 SFX peralihan

## Senarai QC

| Semakan | Keputusan |
|---|---|
| Perkataan audio = skrip diluluskan | ✅ Audit Whisper large-v3: semua perbezaan hanya ejaan (nombor sebagai digit, "ini/itu", "doktor"). Tiga sisipan yang dikesan disemak semula secara berasingan dan didapati halusinasi Whisper; audio sepadan dengan skrip perkataan demi perkataan |
| Nama tokoh dieja betul pada skrin | ✅ Cicero, Robert Burton, George Beard, Jacob Da Costa, Sigmund Freud |
| Kapsyen muncul hanya selepas perkataan disebut | ✅ Penjajaran paksa MMS (709 perkataan) |
| Setiap babak bergerak; tiada babak kosong melebihi 1.5 s | ✅ Snapshot 2 bingkai bagi setiap babak telah disemak |
| SFX peralihan bervariasi dan tidak menenggelamkan suara | ✅ 26 jenis SFX; SFX −24.6 LU dan muzik −19.3 LU di bawah suara, dengan ducking automatik |
| Loudness | ✅ Master −16.0 LUFS, puncak −3.7 dBFS |
| Kredit | ✅ Higgsfield 82.5 (anggaran 82.5) · ElevenLabs 5,044 (anggaran 5,055). Kedua-duanya disahkan daripada baki akaun |
| Tiada Seedance | ✅ MAGI-2 1080p seperti diminta |
| Kulit buku asal; tiada teks rekaan pada kulit | ✅ Diguna semula daripada PDF rasmi |
| Penafian pendidikan dan talian krisis | ✅ Dalam deskripsi (999 / Talian HEAL 15555) |
| HyperFrames `lint` / `check` | ✅ 0 ralat, 0 amaran kontras |

## Sebutan (1 take, tiada ulang jana)

| Perkataan | Hasil |
|---|---|
| Freud, Cicero, Burton, Da Costa, Valium, Librium, Miltown | ✅ |
| DSM-III | ✅ Disebut "DSM-3" |
| GAD | ✅ Tidak dibaca sebagai perkataan lain |
| *angor* | 🟡 Kedengaran "anggor" — dekat dengan sebutan Latin |
| *anxietas* | 🟡 Kedengaran "anxieties" — sebutan ala Inggeris |
| meprobamate | 🟡 Kedengaran "meprobamid" |

## Perkara untuk perhatian anda

1. **Wajah tokoh sejarah:** tiada yang dijana. Cicero dan doktor Da Costa ditunjukkan dari belakang; George Beard sebagai siluet ukiran.
2. **Babak pernafasan (±4:55):** ilustrasi asal menunjukkan pakaian sukan; dalam video ia dizum ke wajah dan tangan di dada sahaja.
3. **Fakta "±4 dalam 100":** dipaparkan sebagai "anggaran sepanjang hayat (kajian WHO, ±3.7%)", sejajar dengan "dianggarkan" dalam narasi.
4. **Kriteria:** nota "DSM-5 (dewasa: sekurang-kurangnya 3 daripada 6 simptom)" dipaparkan pada babak simptom badan.

## Cara menjana semula

```bash
PROJECT=projects/gad tools/process_tts.sh                       # 2 MP3 ElevenLabs → narasi −16 LUFS
/home/user/venv/bin/python projects/gad/tools/align_tts.py       # penjajaran paksa MMS
/home/user/venv/bin/python projects/gad/tools/make_captions.py
/home/user/venv/bin/python projects/gad/tools/gen_index.py
projects/gad/tools/retime.sh                                     # klip MAGI-2 5.2 s → 7.7 s @ 30 fps
PROJECT=projects/gad /home/user/venv/bin/python tools/extract_sfx.py
PROJECT=projects/gad /home/user/venv/bin/python tools/mix.py
PROJECT=projects/gad bash tools/master.sh
cd projects/gad/video && npx hyperframes@0.8.181 render . --quality delivery --fps 30 --output ../out/Sejarah_GAD_1080p_render.mp4
# 4K: lanczos + unsharp ringan, kemudian mux audio akhir (AAC 320k)
```
