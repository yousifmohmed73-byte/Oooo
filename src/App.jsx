import React, { useMemo, useState } from 'react';
import {
  MessageCircle, Users, Radio, CircleDot, Phone, Settings, Search, Plus,
  Send, Paperclip, Smile, MoreVertical, Video, PhoneCall, UserRound,
  Bell, Shield, Palette, Globe, HelpCircle, LogOut, ChevronLeft, Image,
  Mic, CheckCheck, Pin, Hash, Crown, X, Menu, Camera, LockKeyhole,
  UserPlus, Sparkles, SlidersHorizontal, FileText, Link2, Trash2
} from 'lucide-react';

const initialChats = [
  { id: 1, name: 'أحمد محمد', avatar: 'أ', color: 'lavender', msg: 'تمام، هبعتلك التفاصيل', time: '16:20', unread: 2, online: true },
  { id: 2, name: 'مجموعة الأصدقاء', avatar: '👥', color: 'pink', msg: 'محمود: مين جاي النهارده؟', time: '15:45', unread: 5, group: true },
  { id: 3, name: 'ريم محمد', avatar: 'ر', color: 'peach', msg: 'شكراً جداً ❤️', time: '14:30', unread: 0 },
  { id: 4, name: 'قناة التقنية', avatar: '✦', color: 'blue', msg: 'نزلنا منشور جديد', time: '13:10', unread: 0, channel: true },
  { id: 5, name: 'كريم عبدالله', avatar: 'ك', color: 'mint', msg: 'بكلمك بعدين', time: '12:50', unread: 0, online: true },
];
const contacts = [
  ['أحمد محمد','أ','متصل الآن','lavender'],['ريم محمد','ر','آخر ظهور منذ 5 دقائق','peach'],
  ['كريم عبدالله','ك','متصل الآن','mint'],['نورهان','ن','آخر ظهور منذ ساعة','pink'],
  ['محمود علي','م','آخر ظهور اليوم','blue'],['سارة','س','متصل الآن','lavender']
];
const initialMessages = [
  {id:1, mine:false, text:'أهلاً! عامل إيه؟', time:'16:18'},
  {id:2, mine:true, text:'الحمد لله، تمام ❤️', time:'16:19'},
  {id:3, mine:false, text:'حابب أضيفك للجروب الجديد', time:'16:20'}
];
const nav = [
  ['chats','المحادثات',MessageCircle],['contacts','جهات الاتصال',Users],['groups','المجموعات',Users],
  ['channels','القنوات',Radio],['status','الحالة',CircleDot],['calls','المكالمات',Phone],['settings','الإعدادات',Settings]
];

function Avatar({label, color='lavender', online=false, large=false}) {
  return <span className={`avatar ${color} ${large?'large':''}`}>{label}<i className={online?'online':''}/></span>;
}
function Modal({title, close, children}) {
  return <div className="modal-backdrop" onMouseDown={close}><section className="modal" onMouseDown={e=>e.stopPropagation()}>
    <header className="modal-head"><h3>{title}</h3><button className="icon-btn" onClick={close}><X size={19}/></button></header>{children}
  </section></div>;
}
export default function App() {
  const [page,setPage] = useState('chats');
  const [active,setActive] = useState(1);
  const [chats,setChats] = useState(initialChats);
  const [messages,setMessages] = useState(initialMessages);
  const [draft,setDraft] = useState('');
  const [query,setQuery] = useState('');
  const [modal,setModal] = useState('');
  const [modalName,setModalName] = useState('');
  const [mobileMenu,setMobileMenu] = useState(false);
  const [logged,setLogged] = useState(true);
  const [phone,setPhone] = useState('');
  const [tab,setTab] = useState('all');
  const [notice,setNotice] = useState('');
  const [theme,setTheme] = useState('purple');
  const [muted,setMuted] = useState(false);
  const [privacy,setPrivacy] = useState(true);
  const activeChat = chats.find(c=>c.id===active) || chats[0];
  const filtered = useMemo(()=>chats.filter(c=>c.name.includes(query)),[chats,query]);
  const pageTitle = nav.find(n=>n[0]===page)?.[1] || 'المحادثات';
  const toast = (s)=>{setNotice(s); window.clearTimeout(window.__chatxToast); window.__chatxToast=window.setTimeout(()=>setNotice(''),2300);};
  const send = (e)=>{e.preventDefault(); if(!draft.trim()) return; setMessages(m=>[...m,{id:Date.now(),mine:true,text:draft.trim(),time:'الآن'}]); setDraft('');};
  const createItem = ()=>{if(!modalName.trim()){toast('اكتب الاسم أولاً');return;} const id=Date.now(); setChats(c=>[{id,name:modalName.trim(),avatar:modal==='group'?'👥':'✦',color:'lavender',msg:modal==='group'?'تم إنشاء المجموعة':'قناة جديدة',time:'الآن',unread:0,group:modal==='group',channel:modal==='channel'},...c]); setActive(id); setModal('');setModalName('');setPage('chats');toast('تم إنشاء '+(modal==='group'?'المجموعة':'القناة')+' في العرض التجريبي');};
  if(!logged) return <main className="login-page">
    <div className="login-orb orb-one"/><div className="login-orb orb-two"/>
    <section className="login-card">
      <div className="brand-mark"><MessageCircle size={32}/></div><div className="brand-name">Chat<span>X</span></div>
      <p className="muted center">مساحتك للتواصل والمحادثات والمجتمعات</p>
      <div className="login-art"><div className="bubble b1">✦</div><div className="bubble b2">♡</div><MessageCircle size={76}/></div>
      <h1>أهلاً بيك في ChatX</h1><p className="muted center">كل محادثاتك ومجموعاتك في مكان واحد</p>
      <label className="field-label">رقم الهاتف</label>
      <div className="phone-field"><span>🇪🇬 +20</span><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="أدخل رقم الهاتف" inputMode="tel"/></div>
      <button className="primary full" onClick={()=>{if(phone.replace(/\D/g,'').length<8){toast('أدخل رقم هاتف صحيحاً للمتابعة التجريبية');return;}setLogged(true);toast('أهلاً بيك في ChatX');}}>متابعة <ChevronLeft size={18}/></button>
      <p className="tiny center">واجهة تجريبية — ربط إرسال كود التحقق يتم لاحقاً</p>
    </section>{notice&&<div className="toast">{notice}</div>}
  </main>;

  return <div className={`app-shell theme-${theme}`}>
    <aside className={`sidebar ${mobileMenu?'open':''}`}>
      <div className="brand"><div className="brand-mark small"><MessageCircle size={20}/></div><b>Chat<span>X</span></b><button className="close-menu icon-btn" onClick={()=>setMobileMenu(false)}><X/></button></div>
      <div className="side-profile"><Avatar label="ي" color="lavender" online/><div><b>يوسف محمد</b><small>متاح الآن</small></div><button className="icon-btn" onClick={()=>setPage('settings')}><MoreVertical size={18}/></button></div>
      <nav>{nav.map(([id,label,Icon])=><button key={id} className={`nav-item ${page===id?'selected':''}`} onClick={()=>{setPage(id);setMobileMenu(false);}}><Icon size={19}/><span>{label}</span>{id==='chats'&&<em>3</em>}</button>)}</nav>
      <div className="side-bottom"><div className="upgrade"><Crown size={19}/><div><b>ChatX Plus</b><small>مميزات إضافية قريباً</small></div></div><button className="nav-item" onClick={()=>{setLogged(false);setPage('chats')}}><LogOut size={18}/> تسجيل الخروج</button></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><button className="icon-btn menu-btn" onClick={()=>setMobileMenu(true)}><Menu/></button><div><h2>{pageTitle}</h2><small>مساحتك للتواصل كل يوم 💜</small></div><div className="top-actions"><button className="icon-btn" onClick={()=>toast('لا توجد إشعارات جديدة')}><Bell/></button><button className="icon-btn" onClick={()=>setPage('settings')}><Settings/></button><Avatar label="ي" color="lavender"/></div></header>
      {page==='chats'&&<div className="chat-layout">
        <section className="chat-list panel"><div className="section-head"><div><h3>رسائلك</h3><small>آخر محادثاتك</small></div><button className="round-action" onClick={()=>setModal('newchat')}><Plus/></button></div>
          <div className="search-box"><Search size={17}/><input placeholder="ابحث عن محادثة..." value={query} onChange={e=>setQuery(e.target.value)}/><SlidersHorizontal size={16}/></div>
          <div className="filter-tabs"><button className={tab==='all'?'active':''} onClick={()=>setTab('all')}>الكل</button><button className={tab==='unread'?'active':''} onClick={()=>setTab('unread')}>غير مقروءة</button><button className={tab==='groups'?'active':''} onClick={()=>setTab('groups')}>المجموعات</button></div>
          <div className="chat-items">{filtered.filter(c=>tab==='all'||(tab==='unread'?c.unread>0:c.group)).map(c=><button key={c.id} className={`chat-row ${active===c.id?'chosen':''}`} onClick={()=>setActive(c.id)}><Avatar label={c.avatar} color={c.color} online={c.online}/><span className="chat-info"><b>{c.name} {c.channel&&<Radio size={13}/>}</b><small>{c.msg}</small></span><span className="chat-meta"><small>{c.time}</small>{c.unread>0&&<em>{c.unread}</em>}</span></button>)}</div>
        </section>
        <section className="conversation panel"><div className="conversation-head"><div className="person"><Avatar label={activeChat.avatar} color={activeChat.color} online={activeChat.online}/><div><b>{activeChat.name}</b><small>{activeChat.online?'متصل الآن':'آخر ظهور مؤخراً'}</small></div></div><div className="head-actions"><button className="icon-btn" onClick={()=>toast('المكالمات تحتاج ربط خدمة صوت وفيديو')}><Phone/></button><button className="icon-btn" onClick={()=>toast('مكالمات الفيديو تحتاج ربط خدمة خارجية')}><Video/></button><button className="icon-btn" onClick={()=>toast('إعدادات المحادثة')}><MoreVertical/></button></div></div>
          <div className="date-chip">اليوم</div><div className="messages">{messages.map(m=><div key={m.id} className={`message-line ${m.mine?'mine':''}`}>{!m.mine&&<Avatar label={activeChat.avatar} color={activeChat.color}/>}<div className="message-bubble">{m.text}<small>{m.time} {m.mine&&<CheckCheck size={13}/>}</small></div></div>)}</div>
          <form className="composer" onSubmit={send}><button type="button" className="icon-btn" onClick={()=>toast('اختيار الملفات والصور سيتم ربطه لاحقاً')}><Paperclip/></button><button type="button" className="icon-btn" onClick={()=>setDraft(d=>d+' 😊')}><Smile/></button><input value={draft} onChange={e=>setDraft(e.target.value)} placeholder="اكتب رسالتك هنا..."/><button type="button" className="icon-btn" onClick={()=>toast('تسجيل الصوت يحتاج ربط خدمة لاحقاً')}><Mic/></button><button className="send-btn" aria-label="إرسال"><Send size={18}/></button></form>
        </section>
      </div>}
      {page==='contacts'&&<section className="page-panel panel"><div className="section-head"><div><h3>جهات الاتصال</h3><small>الأشخاص المتاحون للتواصل</small></div><button className="primary" onClick={()=>setModal('contact')}><UserPlus size={17}/> إضافة جهة اتصال</button></div><div className="search-box"><Search size={17}/><input placeholder="ابحث بالاسم أو رقم الهاتف..."/></div><div className="contact-grid">{contacts.map(([name,letter,status,color])=><article className="contact-card" key={name}><Avatar label={letter} color={color} online={status==='متصل الآن'} large/><b>{name}</b><small>{status}</small><div><button className="primary soft" onClick={()=>{setPage('chats');setActive(1);toast('افتح محادثة جديدة من زر +');}}><MessageCircle size={15}/> مراسلة</button><button className="icon-btn" onClick={()=>toast('تم فتح خيارات جهة الاتصال')}><MoreVertical/></button></div></article>)}</div></section>}
      {page==='groups'&&<section className="page-panel panel"><div className="section-head"><div><h3>المجموعات</h3><small>مجتمعاتك ومجموعاتك المفضلة</small></div><button className="primary" onClick={()=>setModal('group')}><Plus size={17}/> إنشاء مجموعة</button></div><div className="feature-banner"><Users size={35}/><div><h3>اجمع أصحابك في مكان واحد</h3><p>أنشئ مجموعة وشارك رابط الدعوة وأدر الأعضاء والمشرفين.</p></div><button className="white-btn" onClick={()=>setModal('group')}>إنشاء مجموعة</button></div><div className="cards-grid">{['مجموعة الأصدقاء','مجتمع المصممين','دفعة المدرسة','عشاق التقنية'].map((n,i)=><article className="community-card" key={n}><div className={`community-cover cover${i}`}><Users size={30}/></div><h3>{n}</h3><small>{[125,87,64,92][i]} عضو</small><div className="community-foot"><span>مشرف المجموعة: أحمد</span><button className="icon-btn" onClick={()=>toast('إدارة الأعضاء والمشرفين ستُربط بالخلفية')}><MoreVertical/></button></div><button className="primary soft full" onClick={()=>toast('تم فتح تفاصيل المجموعة التجريبية')}>فتح المجموعة</button></article>)}</div></section>}
      {page==='channels'&&<section className="page-panel panel"><div className="section-head"><div><h3>القنوات</h3><small>اكتشف محتوى جديد وتابع ما يهمك</small></div><button className="primary" onClick={()=>setModal('channel')}><Plus size={17}/> إنشاء قناة</button></div><div className="search-box"><Search size={17}/><input placeholder="ابحث عن قناة..."/></div><div className="cards-grid">{['أخبار العالم','التقنية والتكنولوجيا','الرياضة','عالم التصميم'].map((n,i)=><article className="channel-card" key={n}><div className={`channel-icon cover${i}`}>{['🌍','💻','⚽','🎨'][i]}</div><div><h3>{n}</h3><small>{['12.5 ألف','8.9 ألف','17.5 ألف','5.1 ألف'][i]} متابع</small><p>آخر المنشورات والتحديثات من القناة.</p></div><button className="primary soft" onClick={e=>e.currentTarget.textContent=e.currentTarget.textContent==='متابعة'?'تتابعها':'متابعة'}>متابعة</button></article>)}</div></section>}
      {page==='status'&&<section className="page-panel panel"><div className="section-head"><div><h3>الحالة</h3><small>شارك لحظاتك مع أصدقائك</small></div><button className="primary" onClick={()=>setModal('status')}><Plus size={17}/> إضافة حالة</button></div><div className="status-grid"><button className="status-add" onClick={()=>setModal('status')}><span>＋</span><b>أضف حالتك</b><small>صورة أو نص أو فيديو</small></button>{contacts.slice(0,5).map(([n,l,s,c],i)=><button className="status-card" key={n} onClick={()=>toast('عرض حالة '+n)}><Avatar label={l} color={c} large/><b>{n}</b><small>منذ {i+1} ساعة</small></button>)}</div></section>}
      {page==='calls'&&<section className="page-panel panel"><div className="section-head"><div><h3>المكالمات</h3><small>سجل مكالماتك</small></div><button className="primary" onClick={()=>toast('ميزة الاتصال ستحتاج ربط خدمة صوت وفيديو')}><PhoneCall size={17}/> مكالمة جديدة</button></div><div className="filter-tabs"><button className="active">الكل</button><button>الواردة</button><button>الصادرة</button><button>الفائتة</button></div>{contacts.slice(0,5).map(([n,l,s,c],i)=><div className="call-row" key={n}><Avatar label={l} color={c}/><div><b>{n}</b><small>{i%2?'مكالمة صادرة':'مكالمة واردة'} · اليوم {i+1}:20</small></div><button className="icon-btn" onClick={()=>toast('الاتصال يحتاج تفعيل الخدمة')}><Phone size={19}/></button></div>)}</section>}
      {page==='settings'&&<section className="page-panel panel"><div className="section-head"><div><h3>الإعدادات</h3><small>خصص تجربتك على ChatX</small></div></div><div className="settings-profile"><Avatar label="ي" color="lavender" large/><div><h3>يوسف محمد</h3><small>@yosif · +20 {phone||'رقم الهاتف'}</small></div><button className="primary soft" onClick={()=>setModal('profile')}>تعديل الملف الشخصي</button></div><h3 className="subheading">المظهر والألوان</h3><div className="theme-picker">{[['purple','موف'],['rose','وردي'],['blue','أزرق'],['green','أخضر']].map(([t,n])=><button key={t} className={`theme-swatch ${t} ${theme===t?'picked':''}`} onClick={()=>setTheme(t)}><i/>{n}</button>)}</div><div className="settings-list"><button onClick={()=>setMuted(!muted)}><Bell/><span><b>الإشعارات</b><small>{muted?'الإشعارات مكتومة':'إدارة تنبيهات الرسائل'}</small></span><em>{muted?'متوقف':'مفعل'}</em></button><button onClick={()=>setPrivacy(!privacy)}><Shield/><span><b>الخصوصية والأمان</b><small>التحكم في ظهورك ومعلوماتك</small></span><em>{privacy?'مفعل':'مخصص'}</em></button><button onClick={()=>toast('إعدادات اللغة ستضاف لاحقاً')}><Globe/><span><b>اللغة</b><small>العربية</small></span></button><button onClick={()=>toast('مركز المساعدة قريباً')}><HelpCircle/><span><b>المساعدة والدعم</b><small>الأسئلة الشائعة والتواصل</small></span></button></div></section>}
    </main>
    {modal&&<Modal title={modal==='group'?'إنشاء مجموعة':modal==='channel'?'إنشاء قناة':modal==='newchat'?'محادثة جديدة':modal==='contact'?'إضافة جهة اتصال':modal==='status'?'إضافة حالة':'تعديل الملف الشخصي'} close={()=>setModal('')}>
      {(modal==='group'||modal==='channel')&&<><label className="field-label">اسم {modal==='group'?'المجموعة':'القناة'}</label><input className="modal-input" value={modalName} onChange={e=>setModalName(e.target.value)} placeholder="اكتب الاسم هنا"/><label className="field-label">الوصف (اختياري)</label><textarea className="modal-input" placeholder="اكتب وصفاً مختصراً..."/><div className="modal-note"><Shield size={16}/> يمكنك إضافة المشرفين وإدارة الصلاحيات بعد ربط النظام الخلفي.</div><button className="primary full" onClick={createItem}>إنشاء الآن</button></>}
      {modal==='newchat'&&<><label className="field-label">ابحث عن شخص</label><input className="modal-input" placeholder="الاسم أو رقم الهاتف"/><div className="modal-note">سيتم ربط البحث بقاعدة بيانات المستخدمين لاحقاً.</div><button className="primary full" onClick={()=>{setModal('');setPage('contacts')}}>عرض جهات الاتصال</button></>}
      {modal==='contact'&&<><label className="field-label">رقم الهاتف</label><input className="modal-input" placeholder="+20 1X XXX XXXX"/><button className="primary full" onClick={()=>{setModal('');toast('إضافة جهات الاتصال تحتاج ربط قاعدة البيانات')}}>متابعة</button></>}
      {modal==='status'&&<><label className="field-label">اكتب ما تريد مشاركته</label><textarea className="modal-input" placeholder="اكتب حالة جديدة..."/><button className="primary full" onClick={()=>{setModal('');toast('نشر الحالة يحتاج ربط التخزين والخلفية')}}>نشر الحالة</button></>}
      {modal==='profile'&&<><label className="field-label">الاسم الظاهر</label><input className="modal-input" defaultValue="يوسف محمد"/><label className="field-label">نبذة شخصية</label><textarea className="modal-input" placeholder="اكتب نبذة عنك..."/><button className="primary full" onClick={()=>{setModal('');toast('حفظ الملف الشخصي يحتاج قاعدة بيانات')}}>حفظ التغييرات</button></>}
    </Modal>}
    {notice&&<div className="toast">{notice}</div>}
  </div>;
}
