"""GAD: generate plan.js (scene windows anchored to narration words) and index.html from src/template.html."""
import json, re, sys
import soundfile as sf
P = '/home/user/youtubevideo/projects/gad/'
W = json.load(open(P + 'work/words_final.json'))
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
N = [norm(w['w']) for w in W]

def at(ph, n=1):
    p = [norm(x) for x in ph.split()]
    c = 0
    for i in range(len(N)):
        if N[i:i + len(p)] == p:
            c += 1
            if c == n: return W[i]['s']
    raise SystemExit('anchor not found: ' + ph)

_n = sf.info(P + 'work/narr_clean.wav')
DURATION = round(_n.frames / _n.samplerate + 6.4, 2)  # narration + end card
AUDIO = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else 'assets/audio/final_mix.wav'
UHD = '--uhd' in sys.argv

SCENES = [  # (id, anchor phrase | time, chapter number, chapter label, theme)
    ('s01', 0.0, 'I', 'Bayangkan', 'modern'),
    ('s02', 'tak ada apaapa yang berlaku', None, None, 'modern'),
    ('s03', 'orang sekeliling kata', None, None, 'modern'),
    ('s04', 'hari ni kita kenal', None, None, 'hist'),
    ('s05', 'kisah ni bermula', 'II', 'Rom Purba', 'hist'),
    ('s06', 'pada tahun 1621', None, None, 'hist'),
    ('s07', 'kemudian abad kesembilan', 'III', 'Abad ke-19', 'hist'),
    ('s08', 'pada tahun 1871', None, None, 'hist'),
    ('s09', 'titik penting datang', 'IV', 'Vienna, 1895', 'hist'),
    ('s10', 'banyak teori freud', None, None, 'hist'),
    ('s11', 'sekarang rawatan', 'V', 'Era Ubat Penenang', 'modern'),
    ('s12', 'kemudian datang ubat', None, None, 'modern'),
    ('s13', 'tapi lamakelamaan', None, None, 'modern'),
    ('s14', 'habis tu bila pula', 'VI', 'Nama “GAD”', 'modern'),
    ('s15', 'pada mulanya tempohnya', None, None, 'modern'),
    ('s16', 'sekarang satu salah faham', 'VII', 'Mitos', 'modern'),
    ('s17', 'semua orang risau', None, None, 'modern'),
    ('s18', 'jadi tolong jangan', None, None, 'modern'),
    ('s19', 'hari ni kajian antarabangsa', 'VIII', 'Hari Ini', 'modern'),
    ('s20', 'rawatannya ada', None, None, 'modern'),
    ('s21', 'dengan rawatan yang betul', None, None, 'modern'),
    ('s22', 'dari cicero di rom', 'IX', 'Perjalanan', 'modern'),
    ('s23', 'dalam buku saya', None, None, 'modern'),
    ('s24', 'kalau anda atau ahli', None, None, 'modern'),
]
LEAD, OVERLAP = 0.35, 0.8
starts = [round(a if isinstance(a, float) else max(0.0, at(a) - LEAD), 3) for _, a, *_ in SCENES]
plan = {'duration': DURATION, 'scenes': []}
for i, (sid, a, cn, cl, theme) in enumerate(SCENES):
    e = (starts[i + 1] + OVERLAP) if i + 1 < len(SCENES) else DURATION
    plan['scenes'].append(dict(id=sid, start=starts[i], end=round(e, 3), chapter=cn, label=cl, theme=theme))

VD = 7.65  # retimed clips are 7.7 s
VIDEOS = [  # id, src, start, max duration, scene index
    ('v1', 'assets/vid/m1_awake.mp4', 0.0, VD, 0),
    ('v2', 'assets/vid/m2_office.mp4', round(at('tak ada apaapa yang berlaku') - 0.35, 3), VD, 1),
    ('v3', 'assets/vid/m3_rome.mp4', round(at('ahli falsafah cicero') - 0.5, 3), VD, 4),
    ('v4', 'assets/vid/m4_tent.mp4', round(at('pada tahun 1871') - 0.35, 3), VD, 7),
    ('v5', 'assets/vid/m5_pharmacy.mp4', round(at('pada tahun 1955') - 0.5, 3), VD, 10),
    ('v6', 'assets/vid/m6_family.mp4', round(at('dengan rawatan yang betul') - 0.35, 3), VD, 20),
]
def _bound(st, du, si):
    nxt = plan['scenes'][si + 1]['start'] if si + 1 < len(plan['scenes']) else DURATION
    return round(min(du, nxt + 0.6 - st), 3)
VIDEOS = [(v[0], v[1], v[2], _bound(v[2], v[3], v[4]), v[4]) for v in VIDEOS]
plan['videos'] = {v[0]: dict(src=v[1], start=v[2], dur=v[3], scene=v[4]) for v in VIDEOS}
open(P + 'video/assets/js/plan.js', 'w').write('window.PLAN=' + json.dumps(plan, ensure_ascii=False) + ';\n')

parts = []
for i, sc in enumerate(plan['scenes']):
    d = round(sc['end'] - sc['start'], 3)
    parts.append(f'      <div id="{sc["id"]}" class="clip scene" data-start="{sc["start"]}" data-duration="{d}" data-track-index="1" style="z-index:{10 + 2 * i}"></div>')
    parts.append(f'      <div id="{sc["id"]}-fx" class="clip scene fx" data-start="{sc["start"]}" data-duration="{d}" data-track-index="3" style="z-index:{70 + i}"></div>')
for vid, src, st, du, si in VIDEOS:
    parts.append(f'      <div id="{vid}-wrap" class="vwrap" style="z-index:{11 + 2 * si}"><video id="{vid}" class="clip" src="{src}" muted playsinline data-start="{st}" data-duration="{du}" data-track-index="2"></video></div>')
html = open(P + 'video/src/template.html').read()
if UHD:
    html = html.replace('data-width="1920" data-height="1080"', 'data-width="3840" data-height="2160"')
    html = html.replace('width=1920, height=1080', 'width=3840, height=2160')
    html = html.replace('html, body { width: 1920px; height: 1080px;', 'html, body { width: 3840px; height: 2160px;')
    html = html.replace('{{SCENES}}', '      <div id="stage" style="position:absolute;left:0;top:0;width:1920px;height:1080px;transform:scale(2);transform-origin:0 0;overflow:hidden">\n{{SCENES}}')
    html = html.replace('      <audio id="mix"', '      </div>\n      <audio id="mix"')
html = html.replace('{{SCENES}}', '\n'.join(parts)).replace('{{DURATION}}', str(DURATION)).replace('{{AUDIO}}', AUDIO)
open(P + 'video/index.html', 'w').write(html)
for sc in plan['scenes']:
    print(sc['id'], sc['start'], sc['end'], round(sc['end'] - sc['start'], 1), sc['label'] or '')
print(json.dumps(plan['videos']))
