# Nota Semakan — Sejarah Bipolar Mood Disorder

**Tempoh:** 6:00 (narasi 5:54 + kad penutup) · **Format:** 16:9, 3840×2160 (4K UHD) dan 1920×1080, 30 fps, H.264 High, AAC 48 kHz stereo
**Babak:** 27 babak HyperFrames dalam 9 bab · 6 klip B-roll AI · 10 ilustrasi AI · 156 kapsyen perkataan demi perkataan · 167 SFX peralihan

## Senarai QC

| Semakan | Keputusan |
|---|---|
| Perkataan audio = skrip diluluskan (audit Whisper large-v3) | ✅ 742 perkataan skrip lawan 740 transkrip; **tiada perkataan hilang atau tertambah**. Semua perbezaan hanya ejaan (nombor sebagai digit, "manic depressive", "doktor") |
| Nama tokoh dieja betul pada skrin | ✅ Hippocrates, Aretaeus, Jean-Pierre Falret, Jules Baillarger, Emil Kraepelin, John Cade, Karl Leonhard |
| Kapsyen muncul hanya selepas perkataan disebut | ✅ Penjajaran paksa MMS; disemak silang dengan Whisper (median ±0.18 s) dan jeda senyap audio |
| Setiap babak bergerak; tiada babak kosong melebihi 1.5 s | ✅ Snapshot 2 bingkai bagi setiap babak telah disemak |
| SFX peralihan bervariasi dan tidak menenggelamkan suara | ✅ 28 jenis SFX; SFX −24 LU dan muzik −19.5 LU di bawah suara, dengan ducking automatik |
| Loudness | ✅ Master −16.0 LUFS, puncak −3.5 dBFS |
| Higgsfield ≤ 60 kredit; tiada Seedance | ✅ 52.5 kredit (disahkan daripada baki akaun) |
| ElevenLabs | ⚠️ 5,308 aksara dihantar (1 take, 2 bahagian), tetapi kaunter akaun naik 8,455. Lihat `../LEDGER_KREDIT.md` |
| Kulit buku asal; tiada teks rekaan pada kulit | ✅ Diguna semula daripada PDF rasmi |
| Penafian pendidikan dan talian krisis | ✅ Dalam deskripsi (999 / Talian HEAL 15555) |
| HyperFrames `lint` / `check` | ✅ 0 ralat. Ada 3 amaran kontras kecil pada lower third di atas tingkap Paris yang terang; teks diberi bayang |

## Sebutan (1 take, tiada ulang jana)

| Perkataan | Hasil | Nota |
|---|---|---|
| Lithium | ✅ "Lithium" (disahkan dalam mod Bahasa Inggeris) | Whisper Melayu mengejanya "lisium" |
| DSM-III | ✅ Disebut "DSM-3" | |
| Kraepelin, Falret, Hippocrates | ✅ | |
| Aretaeus | 🟡 Kedengaran "Arathias" | Boleh diterima |
| Baillarger | 🟡 Kedengaran "Bellagé" | Sebutan Perancis ialah /bajaʁʒe/ ("ba-yar-zhé"). Dekat, tetapi tidak tepat |
| "Take care" | ✅ | Whisper Melayu menterjemahkannya sebagai "jaga diri" |

Jika anda mahu Baillarger dibetulkan, hanya ayat itu perlu dijana semula (±250 aksara) dan disambung. Tetapi ini melanggar arahan "1 take sahaja", jadi tidak dibuat.

## Perkara untuk perhatian anda

1. **Babak Hippocrates (0:44–0:59) dan Paris (1:38–1:49):** lower third nama tokoh muncul di atas ilustrasi AI generik (doktor Greek; dua doktor berdebat). Ia bukan potret sebenar. Jika mahu, saya boleh tambah label kecil "ilustrasi" atau alihkan lower third ke panel tekstur.
2. **Fakta "1–2 dalam 100":** dipaparkan sebagai "anggaran kekerapan seumur hidup", sejajar dengan sebutan "dianggarkan" dalam narasi.
3. **Carta tempoh episod:** berdasarkan kriteria DSM-5; nota "hipomania ≥ 4 hari" dipaparkan. Carta episod/berfungsi dilabel "Ilustrasi konsep, bukan data".

## Cara menjana semula

```bash
# audio (dari 2 MP3 ElevenLabs dalam projects/bipolar/assets/src/)
tools/process_tts.sh
/home/user/venv/bin/python projects/bipolar/tools/align_tts.py       # kapsyen: penjajaran paksa MMS
/home/user/venv/bin/python projects/bipolar/tools/make_captions.py
/home/user/venv/bin/python projects/bipolar/tools/gen_index.py
PROJECT=projects/bipolar /home/user/venv/bin/python tools/extract_sfx.py
PROJECT=projects/bipolar /home/user/venv/bin/python tools/mix.py
PROJECT=projects/bipolar bash tools/master.sh
# video
cd projects/bipolar/video && npx hyperframes@0.8.181 render . --quality delivery --fps 30 --output ../out/Sejarah_Bipolar_1080p_render.mp4
# 4K: lanczos + unsharp ringan, kemudian mux audio akhir
```
