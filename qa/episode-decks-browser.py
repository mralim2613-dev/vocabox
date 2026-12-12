"""Mobile release smoke test. Uses only local fixture data and a mocked account store."""
import json
import os
from playwright.sync_api import expect, sync_playwright

url = os.getenv('VOCABOX_TEST_URL', 'http://127.0.0.1:8765/')
snapshot = None
fixture = [dict(zip(['type','en','az','definition','example','episodeTag'],row),id='film-friends-s01-%04d'%(i+1),
                source='Friends',exampleSource='Vocabox üçün yazılmış orijinal cümlə') for i,row in enumerate([
    ['word','roommate','ev yoldaşı','A person who shares a home with you.','My roommate made coffee for us.','0101'],
    ['phrase','make yourself at home','özünü evindəki kimi hiss et','','Come in and make yourself at home.','0101'],
    ['word','unpack','çantadakı əşyaları çıxarmaq','To take things out of a bag or a box.','I will unpack my suitcase after lunch.','0201'],
    ['phrase','give me a hand','mənə kömək et','','Could you give me a hand with these boxes?','0201'],
    ['word','reunion','yenidən görüş','An event where people meet again after a long time.','We planned a small reunion for Saturday.','0102'],
    ['phrase','catch up','son xəbərləri bölüşmək','','Let’s get coffee and catch up.','0102']])]
errors = []
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'), args=['--no-sandbox'])
    def open_context(account=False):
        context = browser.new_context(viewport={'width':390,'height':844}, has_touch=True,
                                      is_mobile=True,service_workers='block' if account else 'allow')
        context.route('https://**', lambda r:r.abort())
        # Small fixture instead of the full Friends deck, so episode order is easy to assert.
        context.route('**/catalog/films/friends-s01.json', lambda r:r.fulfill(content_type='application/json',body=json.dumps({'items':fixture,'licenses':[]})))
        if account:
            def storage(route):
                route.fulfill(content_type='text/javascript',body=
                    "window.vocaboxAccountStorage={ready:Promise.resolve('fixture-user'),"
                    "load:async(_,local)=>("+json.dumps(snapshot)+")||local,"
                    "save:(_,raw)=>window.qaSnapshot=JSON.parse(raw),markLoaded:()=>{}};")
            context.route('**/assets/vocabox-account.js', storage)
        page = context.new_page()
        page.on('pageerror', lambda error:errors.append(str(error)))
        page.goto(url)
        expect(page.locator('#start')).to_be_enabled(timeout=15000)
        if page.locator('#vocaboxAccount').is_visible():
            page.locator('#vocaboxAccount').get_by_role('button',name='Bağla').click()
        return context,page

    def menu(page, tab):
        page.locator('#mobileNavButton').tap()
        page.locator('#mobileNavigation [data-tab="'+tab+'"]').tap()
        expect(page.locator('#mobileNavigation')).not_to_be_visible()
        expect(page.locator('#tab-'+tab)).to_be_visible()

    def demo(page):
        menu(page,'discover')
        grid=page.locator('#discoverGrid')
        expect(grid.get_by_role('heading',name='Zootopia (2016)')).to_be_visible()
        page.locator('#discoverChips').get_by_role('button',name='Filmlər',exact=True).tap()
        expect(grid.get_by_role('heading',name='Harry Potter və Fəlsəfə Daşı (2001)')).to_be_visible()
        expect(grid.get_by_role('heading',name='Zootopia (2016)')).to_have_count(0)
        expect(grid.locator('img').first).to_have_js_property('complete',True)
        page.locator('#discoverChips').get_by_role('button',name='Seriallar').tap()
        card=grid.locator('.discover-card',has_text='Friends')
        card.get_by_role('button',name='Bax').tap()
        expect(page.locator('#discoverPreview')).to_contain_text('roommate')
        page.locator('#discoverPreview').get_by_role('button',name='Bağla').tap()
        if card.get_by_role('button',name='Əlavə et').count():
            card.get_by_role('button',name='Əlavə et').tap()
        expect(card.get_by_role('button',name='✓ Dəstlərimdədir')).to_be_visible()
        menu(page,'study')
        expect(page.locator('#episodeStart')).to_be_visible()
        expect(page.locator('#episodeStart option')).to_have_count(4)

    def start(page, tag):
        page.locator('#start').tap()
        expect(page.locator('#card .pill')).to_contain_text(tag)
    def stop(page):
        page.locator('#endSession').tap()
        page.locator('#again').tap()

    first,page=open_context(account=True)
    demo(page)
    start(page,'0101')
    stop(page)
    start(page,'0101')
    stop(page)
    snapshot = page.evaluate('window.qaSnapshot')
    exposure = [r for r in snapshot['progress'].values() if r.get('seenAt')]
    assert len(exposure)==2 and all(r['reviews']==0 and r['level']==3 for r in exposure)
    first.close()

    second,page=open_context(account=True)
    expect(page.locator('#episodeStart')).to_be_visible()
    start(page,'0201')  # A second context restored the saved exposure.
    stop(page)
    page.locator('#box').select_option('3')
    start(page,'0101')  # Specific Leitner level keeps earliest eligible episode.
    page.locator('#reveal').tap()
    expect(page.locator('#answerBack')).to_contain_text('orijinal cümlə')
    page.locator('#right').tap()
    expect(page.locator('#feedback')).to_contain_text('3 → 4')
    stop(page)
    page.locator('#box').select_option('all')
    page.locator('#episodeStart').select_option('0102')
    start(page,'0102')
    stop(page)
    second.close()

    third,page=open_context()
    demo(page)
    page.wait_for_function('navigator.serviceWorker.controller',timeout=15000)
    assert page.evaluate("caches.keys().then(names=>names.some(n=>n.startsWith('vocabox-episodes-')))")
    third.set_offline(True)
    page.reload()
    expect(page.locator('#episodeStart')).to_be_visible()
    if page.locator('#vocaboxAccount').is_visible():
        page.locator('#vocaboxAccount').get_by_role('button',name='Bağla').click()
    start(page,'0101')
    third.close()

    fourth,page=open_context(account=True)
    demo(page)
    menu(page,'import')
    page.locator('#importTarget').select_option('film-friends-s01')
    rows=[{'type':'phrase','en':'drop by','az':'baş çəkmək','definition':'must not appear',
           'example':'Could you drop by tonight?','episodeTag':'0102','exampleSource':'QA · later'},
          {'type':'phrase','en':'drop by','az':'baş çəkmək','definition':'must not appear',
           'example':'I’ll drop by after work.','episodeTag':'0201','exampleSource':'QA · earlier'}]
    page.locator('#importText').fill(json.dumps(rows))
    page.locator('#preview').tap()
    expect(page.locator('#previewInfo')).to_contain_text('1 yeni kart')
    page.locator('#apply').tap()
    expect(page.locator('#tab-library')).to_be_visible()
    imported=page.evaluate("window.qaSnapshot.items.find(c=>c.term==='drop by')")
    assert (imported['episodeTag'],imported['exampleSource'],imported['definition'])==('0201','QA · earlier','')
    fourth.close()
    assert not errors, errors
    print('PASS: 390px hamburger, discover add/preview, first exposure before grading, mock account restore, level order, manual start, episode JSON import, offline reload')
