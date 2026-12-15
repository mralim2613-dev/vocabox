"""Run after npm run sync. Chromium WebView simulation, no production writes."""
from pathlib import Path
from sqlite_bridge import install_bridge
import os, time, threading, functools, http.server
from playwright.sync_api import sync_playwright, expect

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.mjs':'text/javascript'}

user='00000000-0000-4000-a000-000000000001'
errors, requests, snapshots = [], [], []
def backend(route):
    req=route.request
    path=req.url.split('?')[0]
    headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*',
             'Access-Control-Allow-Methods':'POST, GET, PATCH, OPTIONS'}
    if req.method=='OPTIONS':
        return route.fulfill(status=204,headers=headers)
    requests.append(path)
    if path in ('https://vocaboxmd.vercel.app/catalog/mobile-v1.json',
                'https://vocaboxmd.vercel.app/catalog/films/another-love.json'):
        return route.fulfill(body=Path('web-release/'+path.split('.app/')[1]).read_bytes(),
                             headers=headers,content_type='application/json')
    data={}
    if path.endswith('/auth/v1/token'):
        assert req.post_data_json['email']=='trial_user@vocabox-account.example'
        data=dict(access_token='local-test',refresh_token='local-refresh',expires_in=3600,
                  token_type='bearer',expires_at=int(time.time())+3600,
                  user=dict(id=user,email='trial_user@vocabox-account.example'))
    elif path.endswith('/auth/v1/settings'):
        data={'external':{'email':True}}
    elif path=='https://vocaboxmd.vercel.app/api/register':
        assert req.post_data_json['username']=='trial_user'
        data={'ok':True}
    elif path.endswith('/api/delete-account'):
        assert req.headers['authorization']=='Bearer local-test'
        assert req.post_data_json=={'confirm':'DELETE_SELF'}
        if requests.count(path)%2:
            return route.fulfill(status=503,json={'ok':False},headers=headers)
        data={'ok':True,'id':user}
    elif path.endswith('/vocabox_account_state'):
        if req.method=='GET':
            data=snapshots[-1:]
        else:
            snapshots.append(req.post_data_json)
            data=[{'revision':snapshots[-1]['revision']}]
    elif path.endswith('/vocabox_guides'):
        data=[{'guide':'v1.'+name} for name in ('home','study','menu','session','card','discover','intro','start','library')]
    else:
        errors.append(path)
        return route.abort()
    route.fulfill(json=data,headers=headers)

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox'])
    for i,folder in enumerate(['android/app/src/main/assets/public','ios/App/App/public']):
        server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=folder))
        threading.Thread(target=server.serve_forever,daemon=True).start()
        page=browser.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
        page.set_default_timeout(5500)
        page.on('pageerror',lambda e:errors.append(e.stack or str(e)))
        page.context.route('**/*',lambda r: r.continue_() if r.request.url.startswith('http://127.0.0.1:') else backend(r))
        page.on('requestfailed',lambda r:print('failed',r.url,r.failure))
        page.add_init_script("""localStorage.setItem('vocabox.user_language','ru');
            localStorage.setItem('vocabox.user_number','old-user');
            """)
        db=install_bridge(page,"ios" if i else "android")
        page.goto('http://127.0.0.1:'+str(server.server_port))
        expect(page.locator('#vocaboxAccount')).to_be_visible()
        page.locator('#vocaboxAccount [data-guest]').get_by_text('Məxfilik siyasəti').tap(timeout=4000)
        expect(page.locator('#privacyDialog')).to_be_visible()
        page.locator('#privacyDialog [data-close]').first.tap()
        if not i: page.click('[data-register]')
        page.fill('#accountIdentity','trial_user')
        page.fill('#accountPassword','local-fake-password')
        with page.expect_navigation():
            page.click('[data-submit]')
        expect(page.locator('#accountButton')).to_have_text('Hesabım')
        expect(page.locator('#start')).to_be_enabled()
        expect(page.locator('#vb-help')).to_have_count(1)
        assert page.input_value('#language')=='en'
        assert page.evaluate("localStorage.getItem('vocabox.user_number')")=='old-user'
        assert not page.is_visible('#installVocabox')
        assert page.evaluate('''async()=>{for(const file of performance.getEntriesByType("resource")
          .map(e=>e.name).filter(n=>n.includes("/assets/index-episode-"))){
          const js=await (await fetch(file)).text();
          const files=[...js.matchAll(/import\\("\\.\\/(index-[\\w-]+\\.js)"\\)/g)];
          for(const [,chunk] of files)await import(new URL(chunk,file));return new Set(files.map(m=>m[1])).size}}''')==2
        def menu(name):
            if name=='settings':
                page.tap('#appNav [data-tab=profile]')
                page.tap('#tab-profile [data-tab=settings]')
            elif name=='saved':
                page.tap('.header-actions [data-tab=saved]')
            else:
                page.tap('#appNav [data-tab="'+name+'"]')
        menu('settings')
        for kind, expected in [('Privacy','SQLite'), ('Terms','Məzmundan istifadə')]:
            page.tap('#open'+kind+'Btn',timeout=4000)
            dialog=page.locator('#'+kind.lower()+'Dialog')
            expect(dialog).to_be_visible()
            expect(dialog).to_contain_text(expected)
            dialog.locator('[data-close]').last.tap(timeout=4000)
            expect(dialog).to_be_hidden()
        menu('study')
        if not i:
            page.tap('#quickAdd')
            page.evaluate('window.pressAndroidBack()')
            expect(page.locator('#addSheet')).to_be_hidden()
            menu('settings')
            page.evaluate('window.pressAndroidBack()')
            expect(page.locator('#tab-profile')).to_be_visible()
            expect(page.locator('#profileName')).to_have_text('trial_user')
            page.evaluate('window.pressAndroidBack()')
            expect(page.locator('#tab-study')).to_be_visible()
            menu('settings')
            page.select_option('#boxCount','8')
            page.fill('[aria-label="Qutu 4 gün"]','5')
            page.fill('[aria-label="Qutu 4 izah faizi"]','100')
            page.tap('.practice-settings .primary')
            menu('decks')
            expect(page.locator('#appNav [data-tab=discover]')).to_have_count(0)
            expect(page.locator('#language option[value=es]')).to_have_count(0)
            expect(page.locator('#webDecks')).to_have_attribute('href','https://vocaboxmd.vercel.app/discover.html')
            page.once('dialog',lambda d:d.accept())
            page.evaluate("window.openDeck({url:'vocabox://deck/another-love'})")
            expect(page.locator('#deck')).to_have_value('film-another-love')
            menu('study')
            page.select_option('#kind','word')
            page.select_option('#size','10')
            page.tap('#start')
            page.locator('#card [aria-pressed]').first.tap()
            page.tap('#reveal')
            page.tap('#right')
            page.wait_for_timeout(1600)
            assert snapshots and snapshots[-1]['snapshot']['progress']
            assert any(v>0 for v in snapshots[-1]['snapshot']['savedCards'].values())
        else:
            expect(page.locator('#deck')).to_have_value('film-another-love')
            expect(page.locator('#kind')).to_have_value('word')
            expect(page.locator('#size')).to_have_value('10')
            expect(page.locator('#boxes .box')).to_have_count(8)
            menu('settings')
            expect(page.locator('[aria-label="Qutu 4 gün"]')).to_have_value('5')
            expect(page.locator('[aria-label="Qutu 4 izah faizi"]')).to_have_value('100')
            menu('study')
            page.select_option('#box','4')
            expect(page.locator('#start')).to_be_disabled()
            expect(page.locator('#includeFrozen')).to_have_count(0)
            page.evaluate("window.originalNow=Date.now; const later=Date.now()+6*86400000; Date.now=()=>later")
            page.select_option('#box','all')
            page.select_option('#box','4')
            page.tap('#start')
            expect(page.locator('#card')).to_contain_text('izah')
            page.tap('#endSession')
            page.tap('#again')
            page.evaluate("Date.now=window.originalNow")
            menu('saved')
            expect(page.locator('#savedCards')).to_contain_text('Another Love')
        page.evaluate("async()=>await (await import('/assets/sqlite-store.mjs')).flushClient()")
        assert not page.evaluate("Object.keys(localStorage).some(k=>k.startsWith('vocabox.sales.v1'))")
        name='vocabox.sales.v1.auth.'+user
        raw=''.join(row[0] for row in db.execute('SELECT payload FROM app_chunks WHERE name=? ORDER BY part',(name,)))
        import json
        assert json.loads(raw)['progress']
        # Reopen with the server disabled to ensure the state really came from SQLite.
        page.context.route('**/rest/v1/**',lambda route:route.fulfill(status=400,json={'message':'offline'},headers={'Access-Control-Allow-Origin':'*'}))
        page.reload()
        expect(page.locator('#deck')).to_have_value('film-another-love')
        expect(page.locator('#boxes .box')).to_have_count(8)
        assert not page.is_visible('#storageWarning')
        # Simulate a pre-upgrade WebView holding only a local, user-specific snapshot.
        # This resets the disposable fixture database, never an application database.
        page.evaluate('([k,v])=>localStorage.setItem(k,v)',[name,raw])
        with db:
            db.execute('DELETE FROM app_chunks')
        page.reload()
        expect(page.locator('#deck')).to_have_value('film-another-love')
        expect(page.locator('#boxes .box')).to_have_count(8)
        assert page.evaluate('k=>localStorage.getItem(k)',name) is None
        archive=''.join(row[0] for row in db.execute('SELECT payload FROM app_chunks WHERE name=? ORDER BY part',(name+'.migration',)))
        assert raw==archive
        # Persist an offline change, terminate the WebView and emulate another device.
        if i:
            import copy
            page.evaluate("Object.defineProperty(navigator,'onLine',{value:false,configurable:true});window.dispatchEvent(new Event('offline'))")
            menu('settings')
            page.fill('[aria-label="Qutu 4 gün"]','9')
            page.tap('.practice-settings .primary')
            page.evaluate("async()=>await (await import('/assets/sqlite-store.mjs')).flushClient()")
            remote=copy.deepcopy(snapshots[-1])
            remote['revision']+=1
            remote['snapshot']['decks'].append(dict(id='second',language='en',kind='custom',name='Second phone'))
            snapshots.append(remote)
            page.reload()
            expect(page.locator('#deck')).to_have_value('film-another-love')
            page.context.unroute('**/rest/v1/**')
            page.evaluate("window.dispatchEvent(new Event('online'))")
            expect(page.locator('#accountStorageStatus')).to_have_text('Dəyişikliklər sinxronlaşdırıldı.', timeout=12000)
            expect(page.locator('#deck option[value=second]')).to_have_count(1)
            assert snapshots[-1]['snapshot']['practice']['rules'][3]['days']==9
            assert any(d['id']=='second' for d in snapshots[-1]['snapshot']['decks'])
            assert not db.execute('SELECT 1 FROM app_chunks WHERE name=?',('vocabox.cloud-revision.'+user+'.pending',)).fetchone()
            print('offline change, restart, concurrent remote edit and automatic reconnect OK')
        print(folder,'SQLite offline reopen and legacy migration OK')
        # The first platform ends with the REST fixture offline. Keep this
        # independent deletion scenario from mutating the sync fixture.
        page.context.route('**/rest/v1/**', lambda r: r.fulfill(
            json=snapshots[-1:] if '/vocabox_account_state' in r.request.url else
            [{'guide':'v1.'+name} for name in ('home','study','menu','session','card','discover','intro','start','library')],
            headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'}))
        page.reload()
        expect(page.locator("#deck")).to_have_value("film-another-love")
        menu('settings')
        page.tap('#removeMyAccount')
        expect(page.locator('#confirmRemoval .danger')).to_be_disabled()
        page.tap('#confirmRemoval button[type=button]')
        page.tap('#removeMyAccount')
        page.fill('#removalInput','SİL')
        page.tap('#confirmRemoval .danger')
        expect(page.locator('#confirmRemoval [role=alert]')).to_contain_text('təsdiqlənmədi')
        assert db.execute('SELECT 1 FROM app_chunks WHERE name=?',('vocabox.sales.v1.auth.'+user,)).fetchone()
        with page.expect_navigation():
            page.tap('#confirmRemoval .danger')
        expect(page.locator('#vocaboxAccount')).to_be_visible()
        assert not db.execute("SELECT 1 FROM app_chunks WHERE instr(name,?)>0",(user,)).fetchone()
        assert not page.evaluate("localStorage.getItem('vocabox-mhegdrwpqtemmsxemyql-session')")
        print('Cancellation, server failure, profile-only deletion and logout OK')
        page.close()
        db.close()
        server.shutdown()
        server.server_close()
    assert requests.count('https://vocaboxmd.vercel.app/catalog/films/another-love.json')==1
    assert requests.count('https://vocaboxmd.vercel.app/api/register')==1
    assert any(x.endswith('/vocabox_guides') for x in requests)
    assert not errors,errors
    browser.close()
