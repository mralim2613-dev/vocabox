"""Check reminder UI against an isolated Capacitor bridge. No network access."""
import functools, http.server, os, threading
from playwright.sync_api import sync_playwright, expect
from sqlite_bridge import install_bridge

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox'])
    for platform,folder,width in [('android','android/app/src/main/assets/public',320),('ios','ios/App/App/public',390)]:
        server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=folder))
        threading.Thread(target=server.serve_forever,daemon=True).start()
        page=browser.new_page(viewport={'width':width,'height':740},is_mobile=True,has_touch=True)
        page.set_default_timeout(4000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.route('https://**/*',lambda r:r.abort())
        page.route('**/assets/vocabox-account.js',lambda r:r.fulfill(content_type='text/javascript',body=''))
        db=install_bridge(page,platform)
        # A single init script extends the test bridge before any app code runs.
        page.route('**/assets/index-episode-*.js',lambda route:route.fulfill(content_type='text/javascript',body="""
        const capTest=window.Capacitor;
        const originalPromise=capTest.nativePromise,originalCallback=capTest.nativeCallback;
        capTest.PluginHeaders.push({name:'LocalNotifications',methods:[
          {name:'addListener',rtype:'callback'},
          ...['getAll','areEnabled','checkPermissions','requestPermissions','schedule','cancel'].map(name=>({name,rtype:'promise'}))
        ]});
        capTest.nativeCallback=(p,m,o,c)=>{
          if(p!=='LocalNotifications')return originalCallback(p,m,o,c);
          window.tapReminder=c;
          return 'reminder';
        };
        capTest.nativePromise=async(p,m,o)=>{
          if(p!=='LocalNotifications')return originalPromise(p,m,o);
          if(m==='getAll'&&o.state==='SCHEDULED')return {notifications:JSON.parse(sessionStorage.pending||'[]')};
          if(m==='areEnabled')return {value:sessionStorage.perm==='granted'};
          if(m==='requestPermissions'){sessionStorage.asked='yes';sessionStorage.perm='denied'}
          if(m==='requestPermissions'||m==='checkPermissions')return {display:sessionStorage.perm||'prompt'};
          if(m==='schedule')sessionStorage.pending=JSON.stringify(o.notifications);
          if(m==='cancel')sessionStorage.pending='[]';
          return {};
        };
        """+route.fetch().text()))
        page.goto('http://127.0.0.1:'+str(server.server_port))
        def settings():
            expect(page.locator('#start')).to_be_enabled()
            page.tap('#appNav [data-tab=profile]')
            page.tap('#tab-profile [data-tab=settings]')
            expect(page.locator('#reminderTime')).to_be_visible()
            assert page.evaluate('document.documentElement.scrollWidth')<=width
        settings()
        status=page.locator('.reminders [role=status]')
        save=page.locator('.reminders .primary')
        expect(status).to_contain_text('söndürülüb')
        assert not page.evaluate('sessionStorage.asked')
        save.tap()
        expect(status).to_contain_text('icazə ver')
        assert not page.evaluate('sessionStorage.pending')
        page.evaluate("sessionStorage.perm='granted';document.dispatchEvent(new Event('visibilitychange'))")
        save.tap()
        expect(status).to_contain_text('20:00')
        page.fill('#reminderTime','07:15')
        save.tap()
        expect(status).to_contain_text('07:15')
        page.reload()
        settings()
        expect(page.locator('#reminderTime')).to_have_value('07:15')
        page.evaluate("tapReminder({actionId:'tap',notification:JSON.parse(sessionStorage.pending)[0]})")
        expect(page.locator('#tab-study')).to_be_visible()
        settings()
        page.locator('.reminders button[type=button]').tap()
        expect(status).to_contain_text('söndürülüb')
        assert page.evaluate('sessionStorage.pending')=='[]' and not errors,errors
        page.close()
        db.close()
        server.shutdown()
        print(platform,'permissions, change, restart, tap, disable OK')
    browser.close()
