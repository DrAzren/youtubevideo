"""Render the YouTube thumbnails (1280x720) and TikTok covers (1080x1920) from their HTML sources."""
import os, glob
from playwright.sync_api import sync_playwright
R = '/home/user/youtubevideo/projects/bipolar/release/'
jobs = [(R + 'youtube/src/thumb_%s.html' % k, R + 'youtube/thumbnail_%s.jpg' % k, 1280, 720) for k in 'abc']
jobs += [(R + 'tiktok/src/cover_%s.html' % k, R + 'tiktok/tiktok_cover_%s.jpg' % k, 1080, 1920) for k in 'ab']
exe = next((c for c in glob.glob('/opt/pw-browsers/chromium*/chrome-linux*/chrome') if os.path.isfile(c)), None)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe, args=['--allow-file-access-from-files'])
    for src, out, w, h in jobs:
        pg = b.new_page(viewport={'width': w, 'height': h})
        pg.goto('file://' + src); pg.wait_for_timeout(600)
        pg.screenshot(path=out, type='jpeg', quality=92)
        pg.close(); print(out, os.path.getsize(out) // 1024, 'KB')
    b.close()
