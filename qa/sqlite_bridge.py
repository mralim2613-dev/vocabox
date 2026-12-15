"""Exercise the Capacitor JS proxy against a real, isolated SQLite database."""
import sqlite3
import json

def install_bridge(page, platform):
    db = sqlite3.connect(':memory:')
    db.row_factory = sqlite3.Row
    def bridge(plugin, method, opts):
        assert plugin=='CapacitorSQLite' and opts.get('database','vocabox')=='vocabox'
        if method in ('checkConnectionsConsistency','createConnection','open'):
            return {}
        if method=='execute':
            db.executescript(opts['statements'])
            return {}
        if method=='query':
            rows = [dict(row) for row in db.execute(opts['statement'],opts['values'])]
            if platform=='ios' and rows:
                rows.insert(0,{'ios_columns':list(rows[0])})
            return {'values':rows}
        assert method in ('executeSet','run') and opts['transaction']
        before = db.total_changes
        with db:
            for item in opts.get('set',[opts]):
                db.execute(item['statement'],item['values'])
        return {'changes':{'changes':db.total_changes-before}}
    page.expose_function('testSQLite',bridge)
    page.add_init_script("""
        window.CapacitorCustomPlatform={name:"""+json.dumps(platform)+"""};
        window.Capacitor={
          nativeCallback:(plugin,method,options,callback)=>{
            if(plugin==='App'&&options.eventName==='backButton')window.pressAndroidBack=callback;
            if(plugin==='App'&&options.eventName==='appUrlOpen')window.openDeck=callback;
            return 'listener';
          },
          PluginHeaders:[{name:'App',methods:[{name:'getLaunchUrl',rtype:'promise'},{name:'addListener',rtype:'callback'}]},{name:'CapacitorSQLite',methods:
            ['execute','query','executeSet','run','checkConnectionsConsistency','open','createConnection']
              .map(name=>({name,rtype:'promise'}))}],
          nativePromise:(...args)=>args[0]==='App'?Promise.resolve(window.launchDeck):window.testSQLite(...args)
        };
    """)
    return db
