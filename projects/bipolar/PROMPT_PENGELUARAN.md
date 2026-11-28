# Prompt Pengeluaran — "Sejarah Bipolar Mood Disorder"

> Salin semua teks di bawah garis ini ke dalam sesi Claude Code baharu dengan repo `DrAzren/youtubevideo`. Hanya guna prompt ini **selepas** anda meluluskan `projects/bipolar/tts_script.txt`.

---

## MASTER PROMPT — SEJARAH BIPOLAR MOOD DISORDER | Dr Azren

### 1. Peranan & matlamat
Anda ialah pengarah dokumentari YouTube, pereka grafik gerakan, jurutera audio dan penyunting. Hasilkan dokumentari animasi pendidikan **16:9, ±5.5–6 minit**, berjudul **"Sejarah Bipolar Mood Disorder — Dari Hippocrates ke Lithium"**, dengan identiti visual yang **sama** seperti video "Sejarah Skizofrenia" dalam repo ini: navy dalam, emas pudar, gading, teal, burgundy; ilustrasi dokumentari editorial; grafik gerakan HyperFrames; kapsyen Bahasa Melayu perkataan demi perkataan.

### 2. Repo & aset yang WAJIB diguna semula (0 kredit)
- Saluran paip: `tools/` (`force_align_script.py`, `make_captions.py`, `gen_index.py`, `extract_sfx.py`, `mix.py`, `master.sh`, `process_voice.sh`).
- Komposisi: `video/src/template.html`, `video/assets/js/lib.js` dan `main.js` (enjin babak, kapsyen, penanda bab, SFX). Babak lama dalam `scenes_a/b/c.js` ialah contoh gaya.
- Aset: `video/assets/fonts`, `video/assets/tex`, `video/assets/book` (kulit buku asli: depan, spine, belakang), `video/assets/img/p_kraepelin.jpg`, `video/assets/img/06_desk_notes.jpg`, `video/assets/img/11_consult.jpg`, `video/assets/audio/music/*.mp3` (CC BY), `video/.media/audio/sfx/*` (CC0/CC BY), `deliverables/tiktok/src/drazren_cutout.png`.
- **Jangan ubah** projek skizofrenia. Buat projek baharu dalam `projects/bipolar/video/` (salin scaffolding `video/`). Parameterkan semua laluan dalam `tools/` (contohnya pemboleh ubah `PROJECT=projects/bipolar`) dan jangan tulis semula laluan keras projek lama.

### 3. Belanjawan kredit — KETAT
- **Higgsfield: maksimum 60 kredit** (rancangan 52.5). Sebelum SETIAP penjanaan, panggil `estimate_*_cost`, catat dalam `projects/bipolar/LEDGER_KREDIT.md`, dan **berhenti serta tanya saya** jika jumlah akan melebihi 60.
- **Model video yang dibenarkan:** `wan3_0` 720p 5 s, `generate_audio:false` (utama, 7.5). Alternatif: `kling_4_0_flash` 720p (7.5), `wan2_7` 720p (7.5), `magi_2` 1080p (12.5, hanya jika saya minta). **DILARANG: Seedance (semua versi).**
- **Imej:** `gpt_image_2_5`, 16:9, `quality:medium`, `resolution:2k` (0.75 setiap satu), maksimum 10 imej. Gunakan `generate_image_batch` sekali sahaja.
- **ElevenLabs:** maksimum 7,500 aksara. Semak `account_get_usage` sebelum dan selepas, kemudian laporkan penggunaan sebenar.

### 4. Audio — ElevenLabs v4, suara Dr Azren
1. Teks sumber: `projects/bipolar/tts_script.txt` (diluluskan). **Jangan ubah perkataan.**
2. Model `eleven_v4`, voice_id **`lN6exnzhuXDOyNQfsVSR`** ("Dr Azren", klon, ms-MY), `generations_count: 1`. Jangan ulang panggilan yang sama untuk "cuba lagi".
3. **Ujian sebutan dahulu** (±400 aksara): satu ayat pendek yang mengandungi Kraepelin, Falret, Baillarger, "folie circulaire", "folie à double forme", Aretaeus dan DSM-III. Dengar transkripsinya dengan `creative_transcribe_audio`. Jika ada yang tersasul, guna IPA daripada `SKRIP_SEMAKAN.md` **dalam teks TTS sahaja**.
4. Jana **mengikut bab** (11 bahagian, pisah pada `[pause]`), satu flow ElevenLabs. Muat turun setiap bahagian, cantum dengan jeda 0.45 s antara bab, kemudian proses: highpass 75 Hz → EQ ringan → limiter → loudnorm **−16 LUFS / −1.5 dBTP** (guna `tools/process_voice.sh` tanpa langkah EDL).
5. Audit: transkrip semula dengan Whisper (`tools/transcribe.py`), bandingkan dengan skrip, dan laporkan perkataan yang hilang atau tersasul. Ulang jana **hanya bahagian itu** (masih dalam had 7,500 aksara).

### 5. Kapsyen & penyegerakan
- `force_align_script.py` (MMS) menggunakan skrip **tanpa tag [ ]** sebagai teks, menghasilkan `words_final.json`, kemudian `make_captions.py` menghasilkan `captions.js`, `words.js` dan SRT.
- Semua animasi diikat pada perkataan sebenar melalui `at("frasa")` dalam babak. Jangan guna masa tetap.

### 6. Visual (HyperFrames + B-roll AI)
Ikut jadual babak dalam `SKRIP_SEMAKAN.md` (11 bab). Peraturan:
- **Setiap babak mesti bergerak:** elemen baharu setiap 3–6 s; tiada slaid statik.
- **10 ilustrasi baharu** (gaya dan awalan prompt sama seperti video skizofrenia):
  1. hook manik: lelaki moden di bilik malam penuh nota, mata segar
  2. hook murung: lelaki sama di katil, cahaya kelabu
  3. stoa Greek purba dengan doktor & pesakit
  4. skrol & tabung empat humor
  5. dewan Académie de Médecine Paris 1850-an
  6. jalan Paris 1850-an
  7. makmal Australia 1940-an dengan tabung uji garam lithium
  8. wad hospital 1940-an, pesakit bersiap pulang
  9. klinik moden: konsultasi keluarga Malaysia
  10. pesakit pulih bekerja, waktu pagi
- **6 klip B-roll** WAN 3.0 720p 5 s i2v daripada ilustrasi 1, 2, 3, 5, 7 dan 10. Lambatkan dengan `minterpolate` kepada 7–9 s, 30 fps (rujuk kaedah video skizofrenia).
- Potret: Kraepelin (repo). Falret, Baillarger dan Hippocrates hanya jika imej **domain awam** didapati di Wikimedia; jika tiada, guna siluet ukiran tanpa wajah. **Jangan jana wajah tokoh sejarah dengan AI.**
- Grafik gerakan: rajah 4 humor, gelombang mood berkitar (SVG), cabang Kraepelin, unsur "Li" dari jadual berkala, garis masa 1854 → 1899 → 1949 → 1957 → 1980 → 1994, cop MITOS, carta tempoh episod, roda pemulihan, buku 3D (guna semula), kad jenama penutup.
- Label "konsep visual, bukan data" untuk carta konseptual. Jangan buat dakwaan sebab-akibat yang tidak disokong. Jangan gambarkan pesakit sebagai ganas atau berbahaya.

### 7. Bunyi
- **SFX peralihan yang berbeza-beza:** whoosh (3 variasi + disintesis), page flip, tick jam (tahun), pop/klik UI (label), sub-boom (1854, 1949), shimmer (lithium), riser (tajuk), cop (MITOS). Semua daripada perpustakaan repo atau disintesis dalam `tools/mix.py`. **0 kredit.** SFX berada di bawah suara (ducking automatik).
- Muzik: trek CC BY dalam repo, disusun ikut bab (misteri → penemuan → harapan), ducking di bawah suara.
- Master akhir: **−16 LUFS, ≤ −1 dBTP**, AAC 48 kHz stereo.

### 8. Render & serahan
1. `npx hyperframes lint` dan `check` (0 ralat), kemudian snapshot setiap babak dan semak.
2. Render 1080p `--quality delivery`, kemudian naikkan skala ke 3840×2160 (lanczos + unsharp ringan), H.264 High, 30 fps.
3. Serahkan dalam `projects/bipolar/release/` (Git LFS): video 4K + 1080p, SRT, stem FLAC, transkrip, nota semakan, **pakej YouTube** (5 tajuk, deskripsi dengan bab & kredit CC BY, tag, komen pin), **3 thumbnail 1280×720**, dan **2 kulit TikTok 1080×1920** dengan gambar Dr Azren.
4. Laporan akhir: jumlah kredit Higgsfield dan aksara ElevenLabs **sebenar** berbanding anggaran, dan senarai QC.

### 9. QC wajib
- [ ] Perkataan audio = skrip yang diluluskan (audit Whisper)
- [ ] Nama tokoh dieja betul pada skrin
- [ ] Kapsyen muncul hanya selepas perkataan disebut
- [ ] Setiap babak bergerak; tiada babak kosong melebihi 1.5 s
- [ ] SFX peralihan bervariasi dan tidak menenggelamkan suara
- [ ] Higgsfield ≤ 60 kredit; ElevenLabs ≤ 7,500 aksara; tiada Seedance
- [ ] Kulit buku asal; tiada teks rekaan pada kulit
- [ ] Penafian pendidikan dan talian krisis (999 / Talian HEAL 15555) dalam deskripsi
