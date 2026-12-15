// One device-wide schedule. The OS pending request is the source of truth.
export const reminderId=761001;
const valid=time=>typeof time==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(time);

export function daily(time){
  if(!valid(time))throw Error('Invalid reminder time');
  const [hour,minute]=time.split(':').map(Number);
  return {
    id:reminderId,title:'Vocabox · Məşq vaxtıdır',
    body:'Bu gün bir neçə dəqiqəni sözlərini təkrarlamağa ayır.',
    schedule:{on:{hour,minute,second:0},repeats:true},
    isExactNotification:false,smallIcon:'ic_vocabox_reminder',
    extra:{time}
  };
}

export async function inspect(plugin){
  // A delivered Android notification may remain visible after cancellation.
  const {notifications}=await plugin.getAll({state:'SCHEDULED'});
  const item=notifications.find(n=>n.id===reminderId);
  const enabled=(await plugin.areEnabled()).value;
  return {scheduled:!!item,blocked:!enabled&&(await plugin.checkPermissions()).display==='denied',
    time:valid(item?.extra?.time)?item.extra.time:null,enabled};
}

export async function save(plugin,time){
  const notification=daily(time);
  if((await plugin.checkPermissions()).display!=='granted'){
    if((await plugin.requestPermissions()).display!=='granted')return false;
  }
  if(!(await plugin.areEnabled()).value)return false;
  // Both platforms replace a request by id. Never cancel unrelated notifications.
  await plugin.schedule({notifications:[notification]});
  return true;
}

export const cancel=plugin=>plugin.cancel({notifications:[{id:reminderId}]});

export function mountReminders(core){
  if(!core.isNativePlatform()||!core.isPluginAvailable('LocalNotifications'))return;
  const plugin=core.registerPlugin('LocalNotifications');
  const panel=document.createElement('form');
  panel.className='panel reminders';
  panel.innerHTML=`<h2>Gündəlik məşq xatırlatması</h2>
    <p class="small muted">Hər gün bu telefonda, yerli vaxtla. İnternet tələb olunmur.</p>
    <div class="row between"><label for="reminderTime">Bildiriş vaxtı</label>
    <input required id="reminderTime" type="time" value="20:00"></div>
    <div class="row"><button class="primary" type="submit">Aktiv et</button>
    <button type="button" hidden>Söndür</button></div>
    <p class="small muted" role="status" aria-live="polite"></p>`;
  document.querySelector('#tab-settings .topline').after(panel);
  const input=panel.querySelector('input'),status=panel.querySelector('[role=status]');
  const [submit,stop]=panel.querySelectorAll('button');
  const denied='Telefonun ayarlarında Vocabox üçün bildirişlərə icazə ver.';
  let busy=false,dirty=false;
  input.oninput=()=>{dirty=true};
  async function update(action){
    if(busy)return;
    busy=input.disabled=submit.disabled=stop.disabled=true;
    let message='';
    try{
      if(action==='save'){
        if(await save(plugin,input.value))dirty=false;
        else message=denied;
      }
      if(action==='stop'){await cancel(plugin);dirty=false}
    }catch{message='Dəyişiklik alınmadı. Yenidən cəhd et.'}
    try{
      const current=await inspect(plugin);
      if(!dirty&&current.time)input.value=current.time;
      stop.hidden=!current.scheduled;
      submit.textContent=current.scheduled?'Saatı yadda saxla':'Aktiv et';
      if(action==='save'&&!message&&current.time!==input.value)message='Vaxt saxlanılmadı. Yenidən cəhd et.';
      if(action==='stop'&&current.scheduled)message='Söndürmək alınmadı. Yenidən cəhd et.';
      status.textContent=message||((current.blocked||current.scheduled&&!current.enabled)?denied:
        current.scheduled?'Aktivdir · Hər gün '+(current.time||''):'Xatırlatma söndürülüb.');
    }catch{status.textContent='Bildirişlərin vəziyyəti yoxlanılmadı. Yenidən cəhd et.'}
    finally{busy=input.disabled=submit.disabled=stop.disabled=false}
  }
  panel.onsubmit=e=>{e.preventDefault();void update('save')};
  stop.onclick=()=>void update('stop');
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)void update()});
  plugin.addListener('localNotificationActionPerformed',({notification,actionId})=>{
    if(notification.id!==reminderId||actionId!=='tap'||document.querySelector('dialog[open],body.in-practice'))return;
    document.querySelector('#appNav [data-tab=study]')?.click();
  }).catch(()=>{ /* The launch screen already opens study. */ });
  void update();
}
