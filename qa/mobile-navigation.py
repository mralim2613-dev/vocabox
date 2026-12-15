"""Exercise the packaged UI with local catalogs, guest storage at five viewport sizes."""
import functools, http.server, os, threading
from playwright.sync_api import sync_playwright, expect

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory='dist'))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox'])
    for width,height in [(320,568),(360,740),(390,844),(430,932),(768,1024)]:
        page=browser.new_page(viewport={'width':width,'height':height},is_mobile=True,has_touch=True)
        page.set_default_timeout(3500)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.route('**/assets/vocabox-account.js',lambda r:r.fulfill(content_type='text/javascript',body=''))
        page.route('https://**/*',lambda r:r.abort())
        page.goto('http://127.0.0.1:'+str(server.server_port))
        expect(page.locator('#start')).to_be_enabled()
        def fit():
            assert page.evaluate("document.documentElement.scrollWidth")<=width,(width,page.evaluate('document.body.dataset.page'))
        def tab(name):
            page.tap('#appNav [data-tab="'+name+'"]')
            expect(page.locator('#tab-'+name)).to_be_visible()
            fit()
        fit()
        assert page.evaluate("document.querySelector('#start').getBoundingClientRect().bottom <= document.querySelector('#appNav').getBoundingClientRect().top"),width
        for name in ['discover','decks','profile']: tab(name)
        for name in ['library','saved','settings','import']:
            page.tap('#tab-profile [data-tab="'+name+'"]')
            expect(page.locator('#tab-'+name)).to_be_visible()
            fit()
            page.tap('#pageBack')
            expect(page.locator('#tab-profile')).to_be_visible()
        tab('study')
        for action in ['card','decks']:
            page.tap('#quickAdd')
            page.tap('#addSheet [data-create="'+action+'"]')
            expect(page.locator('dialog[open]')).to_have_count(1)
            page.keyboard.press('Escape')
        page.tap('#quickAdd')
        page.tap('#addSheet [data-tab=import]')
        expect(page.locator('#tab-import')).to_be_visible()
        tab('study')
        for mode in ['flip','type','choice']:
            page.select_option('#mode',mode)
            page.tap('#start')
            expect(page.locator('#appNav')).to_be_hidden()
            fit()
            if mode=='type': page.fill('#typed','test')
            if mode=='choice':
                page.locator('[data-choice]').first.tap()
            else:
                page.tap('#reveal')
                fit()
                page.tap('#right')
            page.tap('#endSession')
            expect(page.locator('#appNav')).to_be_visible()
            page.tap('#again')
        assert not errors,errors
        print(width,height,'OK')
        page.close()
    browser.close()
server.shutdown()
