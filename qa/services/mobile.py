"""Run against disposable loopback Auth, REST and Vercel handler processes only."""
import json, functools, http.server, os, threading, sys, secrets
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from sqlite_bridge import install_bridge

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

loop='http://127.0.0.1:55435'
ref='abcdefghijklmnopqrst'
site='https://vocabox-stage.invalid'
auth='https://'+ref+'.supabase.co'
user='vocabox_trial'
password=secrets.token_urlsafe(20)
errors=[]
downloads=[]
def open_app(browser,platform):
    folder='android/app/src/main/assets/public' if platform=='android' else 'ios/App/App/public'
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=folder))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    page=browser.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
    page.set_default_timeout(7500)
    page.on('pageerror',lambda e:errors.append(str(e)))
    db=install_bridge(page,platform)
    origin='https://localhost' if platform=='android' else 'capacitor://localhost'
    base='http://127.0.0.1:'+str(server.server_port)
    def proxy(route):
        req=route.request
        if req.url.startswith(base+'/'):return route.continue_()
        if not req.url.startswith((site+'/',auth+'/')):
            errors.append('unexpected destination '+urlsplit(req.url).hostname)
            return route.abort()
        if not page.evaluate('navigator.onLine'):return route.abort()
        dest=loop+'/'+req.url.split('/',3)[3]
        if '/catalog/films/' in dest:downloads.append(dest)
        headers={k:v for k,v in req.headers.items() if k not in ('origin','host','content-length')}
        headers['origin']=origin
        response=page.request.fetch(dest,headers=headers,method=req.method,data=req.post_data_buffer,max_redirects=0)
        if '/api/' in dest:
            assert response.headers.get('access-control-allow-origin')==origin
        if response.status>=400:errors.append((req.method,urlsplit(req.url).path,response.status))
        route.fulfill(response=response,headers={**response.headers,'access-control-allow-origin':'*'})
    page.context.route('**/*',proxy)
    page.goto(base)
    expect(page.locator('#vocaboxAccount')).to_be_visible()
    if platform=='android':page.click('[data-register]')
    page.fill('#accountIdentity',user)
    page.fill('#accountPassword',password)
    with page.expect_navigation():
        page.click('[data-submit]')
    expect(page.locator('#accountButton')).to_have_text('Hesabım')
    page.add_locator_handler(page.locator('.driver-popover-close-btn'),lambda el:el.click())
    return page,db,server

def tab(page,name):page.tap('#appNav [data-tab='+name+']')
def settings(page):
    tab(page,'profile')
    page.tap('#tab-profile [data-tab=settings]')
def synced(page):
    expect(page.locator('#accountStorageStatus')).to_have_text('Dəyişikliklər sinxronlaşdırıldı.',timeout=14000)
def session(page):
    return page.evaluate("JSON.parse(localStorage.getItem('vocabox-"+ref+"-session'))")

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox'])
    for origin in ['https://localhost','capacitor://localhost']:
        for path in ['register','delete-account']:
            response=p.request.new_context().fetch(loop+'/api/'+path,method='OPTIONS',headers={
                'Origin':origin,'Access-Control-Request-Method':'POST'})
            assert response.status==204 and response.headers['access-control-allow-origin']==origin
    a,db1,s1=open_app(browser,'android')
    expect(a.locator('#start')).to_be_enabled()
    print('Android registration and login OK')
    tab(a,'discover')
    expect(a.locator('.catalog-status')).to_contain_text('yenidir')
    song=a.locator('.discover-card',has_text='Another Love')
    song.get_by_role('button',name='Bax').tap()
    expect(a.locator('#discoverPreview .discover-sample')).to_have_count(6)
    assert not downloads
    a.tap('#discoverPreview .primary')
    expect(a.locator('#deck')).to_have_value('film-another-love')
    synced(a)
    uid=session(a)['user']['id']
    print('Catalog, preview, download and sync OK')
    a.evaluate("Object.defineProperty(navigator,'onLine',{value:false,configurable:true});dispatchEvent(new Event('offline'))")
    tab(a,'study')
    a.tap('#start')
    a.tap('#reveal')
    a.tap('#right')
    a.tap('#endSession')
    a.tap('#again')
    a.evaluate("async()=>await (await import('/assets/sqlite-store.mjs')).flushClient()")
    assert db1.execute('select 1 from app_chunks where name=?',('vocabox.cloud-revision.'+uid+'.pending',)).fetchone()
    b,db2,s2=open_app(browser,'ios')
    expect(b.locator('#deck option[value=film-another-love]')).to_have_count(1)
    assert session(b)['user']['id']==uid
    settings(b)
    b.select_option('#boxCount','8')
    b.tap('.practice-settings .primary')
    synced(b)
    a.evaluate("Object.defineProperty(navigator,'onLine',{value:true});dispatchEvent(new Event('online'))")
    synced(a)
    expect(a.locator('#boxes .box')).to_have_count(8)
    b.reload()
    expect(b.locator('#deck')).to_have_value('film-another-love')
    b.evaluate("async()=>await (await import('/assets/sqlite-store.mjs')).flushClient()")
    rows=db2.execute("select payload from app_chunks where name=? order by part",('vocabox.sales.v1.auth.'+uid,))
    saved=json.loads(''.join(row[0] for row in rows))
    assert any(k.startswith('film-another-love-') and v['reviews']==1 for k,v in saved['progress'].items())
    assert len(downloads)==1
    print('Offline review, second device settings, reconnect and restore OK')
    # Independent account can only read its own rows. Keep its marker until
    # after the first account is removed to check isolation of the cascade.
    api=p.request.new_context(extra_http_headers={'Origin':'https://localhost'})
    other='second_trial'
    pwd=secrets.token_urlsafe(20)
    assert api.post(loop+'/api/register',data={'username':other,'password':pwd}).status==201
    login=api.post(loop+'/auth/v1/token?grant_type=password',
                   data={'email':other+'@vocabox-account.example','password':pwd}).json()
    auth2={'Authorization':'Bearer '+login['access_token']}
    rows=loop+'/rest/v1/vocabox_account_state'
    guides=loop+'/rest/v1/vocabox_guides'
    assert api.get(rows,headers=auth2).json()==[]
    assert api.get(guides,headers=auth2).json()==[]
    assert api.get(guides,headers={'Authorization':'Bearer '+session(b)['access_token']}).json()
    marker={'user_id':login['user']['id'],'snapshot':{'items':[]},'revision':1}
    assert api.post(rows,headers=auth2,data=marker).ok
    a.close()
    settings(b)
    b.tap('#removeMyAccount')
    b.fill('#removalInput','SİL')
    with b.expect_navigation():b.tap('#confirmRemoval .danger')
    expect(b.locator('#vocaboxAccount')).to_be_visible()
    assert not db2.execute("select 1 from app_chunks where instr(name,?)>0",(uid,)).fetchone()
    assert api.get(rows,headers=auth2).json()==[marker]
    assert api.post(loop+'/api/delete-account',headers=auth2,data={'confirm':'DELETE_SELF'}).ok
    api.dispose()
    print('Two separate accounts and cascade isolation OK')
    assert not errors,errors
    print('Self-removal, sign-out and SQLite cleanup OK')
    browser.close()
    db1.close();db2.close();s1.shutdown();s2.shutdown()
