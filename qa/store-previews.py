"""Render draft store screenshots from the real mobile UI with local fixtures."""
import functools, http.server, os, threading
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

def fixture(route):
    path=route.request.url.split('?')[0]
    if path=='https://vocaboxmd.vercel.app/catalog/mobile-v1.json':
        return route.fulfill(body=Path('web-release/catalog/mobile-v1.json').read_bytes(),
            content_type='application/json',headers={'Access-Control-Allow-Origin':'*'})
    if path.endswith('/auth/v1/settings'):
        return route.fulfill(json={'external':{'email':True}},headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'})
    return route.abort()

server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory='dist'))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox'])
    for target,w,h,d in [('android',360,640,3),('iphone',440,956,3),('ipad',1032,1376,2)]:
        dest=Path('release/previews',target)
        dest.mkdir(parents=True,exist_ok=True)
        page=browser.new_page(viewport={'width':w,'height':h},is_mobile=True,has_touch=True,device_scale_factor=d,locale='az-AZ')
        page.set_default_timeout(6000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.context.route('**/*',lambda r:r.continue_() if r.request.url.startswith('http://127.0.0.1:') else fixture(r))
        page.goto('http://127.0.0.1:'+str(server.server_port))
        expect(page.locator('#vocaboxAccount')).to_be_visible()
        page.keyboard.press('Escape')
        expect(page.locator('#vocaboxAccount')).to_be_hidden()
        expect(page.locator('#start')).to_be_enabled()
        def shot(name):
            page.evaluate("window.scrollTo(0,0)")
            page.evaluate("document.fonts.ready")
            page.wait_for_timeout(450)
            assert not errors,errors
            assert page.evaluate('document.documentElement.scrollWidth')<=w
            page.screenshot(path=dest/(name+'.jpg'),quality=93,animations='disabled')
        shot('01-study')
        page.tap('#appNav [data-tab=discover]')
        expect(page.locator('.catalog-status')).to_contain_text('yenidir')
        page.get_by_role('button',name='Mahnılar',exact=True).tap()
        shot('02-discover')
        page.tap('#appNav [data-tab=study]')
        page.select_option('#mode','flip')
        page.tap('#start')
        page.tap('#reveal')
        expect(page.locator('#right')).to_be_visible()
        shot('03-flashcard')
        page.tap('#endSession')
        page.tap('#again')
        page.select_option('#mode','choice')
        page.tap('#start')
        expect(page.locator('[data-choice]').first).to_be_visible()
        shot('04-choice')
        page.close()
        print(target,'OK')
    browser.close()
server.shutdown()
