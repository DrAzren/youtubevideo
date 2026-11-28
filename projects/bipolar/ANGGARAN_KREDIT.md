# Anggaran Kredit — "Sejarah Bipolar Mood Disorder"

Semua harga Higgsfield di bawah adalah **sebut harga sebenar** (`estimate_video_cost` / `estimate_image_cost`) dari akaun anda pada 28 Nov 2026. Harga boleh berubah; prompt pengeluaran mewajibkan sebut harga semula sebelum setiap penjanaan.

## 1. Harga seunit (Higgsfield)

| Model | Tetapan | Kredit |
|---|---|---|
| **WAN 3.0** (cadangan) | 5 s, 720p, tanpa audio | **7.5** |
| WAN 3.0 | 5 s, 480p, tanpa audio | 3.75 |
| WAN 3.0 | 5 s, 1080p / 10 s, 720p | 15 |
| WAN 2.6 / WAN 2.7 | 5 s, 720p | 7.5 |
| WAN 2.7 | 5 s, 1080p | 12.5 |
| Kling 4.0 Flash | 5 s, 720p | 7.5 |
| Kling 4.0 | 5 s, 720p / 1080p | 12.5 / 18.75 |
| MAGI-2 | 5 s, 1080p (1080p sahaja) | 12.5 |
| ~~Seedance 2.5~~ | tidak digunakan | — |
| GPT Image 2.5 (ilustrasi kunci) | 16:9, 2K, medium | **0.75** |

**Pilihan model:** WAN 3.0 720p, image-to-video daripada ilustrasi GPT Image (supaya gaya konsisten dengan video skizofrenia). Harganya sama dengan Kling 4.0 Flash, tetapi WAN 3.0 menerima bingkai awal + akhir, dan MAGI-2 serta Kling 4.0 lebih mahal 67%. Audio klip dimatikan kerana kita guna narasi, muzik dan SFX sendiri.

## 2. Pakej (Higgsfield)

| Pakej | Isi | Jumlah |
|---|---|---|
| Jimat | 10 ilustrasi + 3 klip WAN 3.0 720p | **30.0 kredit** |
| **Disyorkan** | 10 ilustrasi + 6 klip WAN 3.0 720p | **52.5 kredit** |
| Premium | 10 ilustrasi + 4 klip WAN 3.0 720p + 2 klip hook MAGI-2 1080p | **62.5 kredit** |

Penimbal ulang jana: maksimum **1 klip tambahan (7.5)**. **Had keras pakej Disyorkan: 60 kredit.** Prompt menghentikan penjanaan jika jumlah mencecah had ini.

Penjimatan berbanding video skizofrenia (49.5 kredit untuk 12 imej + 4 klip): aset ini diguna semula tanpa kredit, iaitu potret Kraepelin, meja Kraepelin, bilik konsultasi, buku 3D, tekstur, fon dan perpustakaan SFX.

## 3. ElevenLabs (kredit berasingan, bukan Higgsfield)

| Item | Aksara |
|---|---|
| Skrip penuh (`tts_script.txt`) | 5,319 |
| Ujian sebutan nama (6 perkataan dalam ayat pendek) | ±400 |
| Ulang jana bahagian yang tersasul (maksimum 2 bahagian) | ±1,500 |
| **Jumlah maksimum** | **±7,200 aksara** |

- Model: `eleven_v4` (±1 kredit/aksara; Flash/Turbo separuh harga tetapi tiada tag emosi).
- Baki semasa: **111,296 aksara** (Creator: 157,701/bulan, sudah guna 46,405). Penggunaan ±6.5% sahaja.
- Audio dijana **mengikut bab** (11 bahagian), supaya ayat yang tersasul boleh diulang tanpa membayar keseluruhan skrip.

## 4. Kos sifar

| Komponen | Sebab |
|---|---|
| Grafik gerakan, tipografi, garis masa, rajah, kapsyen (HyperFrames) | Kod tempatan |
| SFX peralihan (whoosh, page flip, tick, pop, impak, riser) | Perpustakaan CC0/CC BY dalam repo + bunyi yang disintesis sendiri (`tools/mix.py`) |
| Muzik latar | Trek CC BY sedia ada dalam repo |
| Penjajaran kapsyen | MMS forced alignment (tempatan) |
| Render 1080p + 4K, SRT, stem audio | Mesin awan |
| Thumbnail YouTube + kulit TikTok (gambar Dr Azren yang sudah dipisahkan dari latar) | HTML + Playwright |

## 5. Ringkasan

| | Jumlah |
|---|---|
| **Higgsfield** | **52.5 kredit** (had keras 60) daripada baki 9,027.6 |
| **ElevenLabs** | **±5,300–7,200 aksara** daripada baki 111,296 |
| Lain-lain | 0 |
