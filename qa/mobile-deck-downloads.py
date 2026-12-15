"""New server-only song, corrupt response, retry and offline SQLite restart."""
import functools, hashlib, http.server, json, os, threading
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
from sqlite_bridge import install_bridge

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

catalog = Path('web-release/catalog')
index = json.loads((catalog/'mobile-v1.json').read_bytes())
song = next(entry for entry in index['entries'] if entry['id']=='another-love')
payload = (catalog/'films'/song['file']).read_bytes().replace(b'film-another-love-', b'film-test-song-')
sha = hashlib.sha256(payload).hexdigest()
index['entries'].append(dict(song,id='test-song',deckId='film-test-song',file='test-song.json',
    title='Test song',deckName='Test song',cover=None,bytes=len(payload),sha256=sha))
downloads = []
offline = False
def remote(route):
    url = route.request.url
    if offline: return route.abort()
    base = 'https://vocaboxmd.vercel.app/catalog/'
    if url==base+'mobile-v1.json':
        body = json.dumps(index)
    elif url==base+'films/test-song.json?v='+sha:
        downloads.append(url)
        body = payload if len(downloads)>1 else payload[:-1]+b' '
    else: return route.abort()
    route.fulfill(body=body,content_type='application/json',headers={'Access-Control-Allow-Origin':'*'})

server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory='dist'))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':360,'height':740},is_mobile=True,has_touch=True)
    db=install_bridge(page,'android')
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_default_timeout(5000)
    page.route('https://**/*',remote)
    page.route('**/assets/vocabox-account.js',lambda r:r.fulfill(content_type='text/javascript',body=''))
    page.goto('http://127.0.0.1:'+str(server.server_port))
    expect(page.locator('#start')).to_be_enabled()
    page.tap('#appNav [data-tab=discover]')
    card=page.locator('.discover-card',has_text='Test song')
    card.get_by_role('button',name='Bax').tap()
    expect(page.locator('.discover-sample')).to_have_count(6)
    assert not downloads
    page.locator('#discoverPreview .primary').tap()
    expect(page.locator('#toast')).to_contain_text('Dəst məlumatı')
    expect(page.locator('#deck option[value=film-test-song]')).to_have_count(0)
    card.get_by_role('button',name='Yüklə',exact=True).tap()
    expect(page.locator('#deck')).to_have_value('film-test-song')
    offline=True
    page.reload()
    expect(page.locator('#start')).to_be_enabled()
    page.tap('#appNav [data-tab=discover]')
    expect(card.get_by_role('button',name='✓ Yüklənib')).to_be_disabled()
    page.tap('#appNav [data-tab=study]')
    page.select_option('#deck','film-test-song')
    page.tap('#start')
    expect(page.locator('#reveal')).to_be_visible()
    assert len(downloads)==2 and not errors,errors
    browser.close()
    db.close()
server.shutdown()
print('New remote deck, preview, corrupt download, retry, restart and offline practice OK')
