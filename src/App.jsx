
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  MessageCircle, Users, CircleDot, Phone, Settings, Search, Plus,
  Paperclip, Smile, Send, Image, Video, MoreHorizontal, ArrowRight,
  Camera, Bell, Shield, Palette, LogOut, UserPlus, CheckCheck,
  ChevronLeft, Hash, Menu, X, Sparkles, Bookmark, Pin, Folder,
  Compass, Moon, Sun, Trash2, Copy, Reply, Archive, VolumeX,
  Volume2, Ban, Flag, BadgeCheck, Link, File, Mic, Sticker,
  AtSign, Edit3, Check, Upload, User, Megaphone
} from 'lucide-react';

const navItems = [
  { id: 'chats', label: 'المحادثات', icon: MessageCircle },
  { id: 'contacts', label: 'الأشخاص', icon: Users },
  { id: 'stories', label: 'الحالات', icon: CircleDot },
  { id: 'calls', label: 'المكالمات', icon: Phone },
  { id: 'groups', label: 'المجموعات', icon: Users },
  { id: 'channels', label: 'القنوات', icon: Hash },
  { id: 'discover', label: 'اكتشف', icon: Compass },
  { id: 'archive', label: 'الأرشيف', icon: Archive },
];

const EMOJIS = [
  '😀','😃','😄','😁','😆','😅','😂','🤣','🥲','😊','😇','🙂','🙃','😉','😍','🥰',
  '😘','😋','😎','🤩','🥳','😏','😴','😭','😢','😡','🤬','🤔','🤗','🤫','🤭','🫡',
  '👍','👎','👏','🙌','🤝','🙏','💪','❤️','🧡','💛','💚','💙','💜','🖤','🤍','💔',
  '🔥','✨','⭐','🌟','💯','🎉','🎊','🎁','🌹','🌸','🌺','🌻','🌈','☀️','🌙','⚡',
  '🐱','🐶','🦊','🐼','🦁','🐸','🐵','🐧','🦋','🍀','🍎','🍕','🍔','🍟','🍫','☕',
  '⚽','🏀','🎮','🎧','🎵','🚀','💻','📱','📷','💡','📌','✈️','🏆','🎯','💎','👀'
];

const readStore = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const saveStore = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // قد تكون مساحة التخزين ممتلئة أو الملف كبيراً.
  }
};

function Brand() {
  return (
    <div className="brand">
      <div className="brand-mark"><MessageCircle size={22} /></div>
      <span>Chat<span>X</span></span>
    </div>
  );
}

function Avatar({ src, name = '؟', size = 'md', online = false }) {
  return (
    <div className={`avatar ${size}`}>
      {src ? <img src={src} alt="الصورة الشخصية" /> : <span>{name?.trim()?.[0] || '؟'}</span>}
      {online && <i />}
    </div>
  );
}

function App() {
  const [stage, setStage] = useState(() => localStorage.getItem('chatx-profile') ? 'app' : 'profile');
  const [active, setActive] = useState('chats');
  const [mobilePane, setMobilePane] = useState('list');
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showChatMenu, setShowChatMenu] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [showSticker, setShowSticker] = useState(false);
  const [showRequest, setShowRequest] = useState('');
  const [dark, setDark] = useState(() => localStorage.getItem('chatx-theme') === 'dark');

  const initialProfile = readStore('chatx-profile', {});
  const [profileName, setProfileName] = useState(initialProfile.name || '');
  const [username, setUsername] = useState(initialProfile.username || '');
  const [bio, setBio] = useState(initialProfile.bio || '');
  const [photo, setPhoto] = useState(initialProfile.photo || '');
  const [phone, setPhone] = useState(initialProfile.phone || '');

  const [chats, setChats] = useState(() => readStore('chatx-chats', []));
  const [messages, setMessages] = useState(() => readStore('chatx-messages', {}));
  const [groups, setGroups] = useState(() => readStore('chatx-groups', []));
  const [channels, setChannels] = useState(() => readStore('chatx-channels', []));
  const [stories, setStories] = useState(() => readStore('chatx-stories', []));
  const [archived, setArchived] = useState(() => readStore('chatx-archived', []));
  const [muted, setMuted] = useState(() => readStore('chatx-muted', []));
  const [blocked, setBlocked] = useState(() => readStore('chatx-blocked', []));
  const [pinned, setPinned] = useState(() => readStore('chatx-pinned', []));
  const [saved, setSaved] = useState(() => readStore('chatx-saved', []));

  const [newName, setNewName] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [groupName, setGroupName] = useState('');
  const [channelName, setChannelName] = useState('');
  const [storyText, setStoryText] = useState('');
  const [requestText, setRequestText] = useState('');
  const [requestSubject, setRequestSubject] = useState('');
  const [chatFilter, setChatFilter] = useState('all');

  const fileInputRef = useRef(null);

  const displayName = profileName || 'حسابك الشخصي';

  const persist = (key, value, setter) => {
    setter(value);
    saveStore(key, value);
  };

  const flash = (text) => {
    setNotice(text);
    window.setTimeout(() => setNotice(''), 2600);
  };

  const filePick = (event, callback) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 12 * 1024 * 1024) {
      flash('حجم الملف أكبر من 12 ميجابايت');
      event.target.value = '';
      return;
    }
    callback(URL.createObjectURL(file));
  };

  const saveProfile = () => {
    if (!profileName.trim()) return flash('اكتب اسم العرض أولاً');
    const cleanUsername = username.trim().replace(/^@/, '').replace(/\s/g, '');
    if (cleanUsername && !/^[a-zA-Z0-9_.]{3,30}$/.test(cleanUsername)) {
      return flash('اسم المستخدم يجب أن يكون 3 أحرف على الأقل وبدون مسافات');
    }
    const profile = {
      name: profileName.trim(),
      username: cleanUsername,
      bio: bio.trim(),
      photo,
      phone: phone.trim()
    };
    saveStore('chatx-profile', profile);
    setUsername(cleanUsername);
    setStage('app');
    flash('تم حفظ ملفك الشخصي على هذا الجهاز');
  };

  const addChat = (person) => {
    const clean = person.trim().replace(/^@/, '');
    if (!clean) return flash('اكتب اسم المستخدم');
    if (clean.toLowerCase() === username.toLowerCase()) return flash('لا يمكنك بدء محادثة مع نفسك');
    if (blocked.includes(clean)) return flash('هذا المستخدم موجود في قائمة الحظر');
    const next = [...new Set([clean, ...chats])];
    persist('chatx-chats', next, setChats);
    setSelected(clean);
    setShowNew(false);
    setNewUsername('');
    setMobilePane('chat');
    setActive('chats');
  };

  const send = (content = message, type = 'text', fileUrl = '') => {
    if (!selected) return;
    if (!content.trim() && !fileUrl) return;
    const item = {
      id: Date.now() + Math.random(),
      text: content.trim(),
      type,
      fileUrl,
      time: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
      sender: 'me'
    };
    const next = { ...messages, [selected]: [...(messages[selected] || []), item] };
    persist('chatx-messages', next, setMessages);
    setMessage('');
    setShowEmoji(false);
    setShowSticker(false);
  };

  const removeChat = (person) => {
    persist('chatx-chats', chats.filter(x => x !== person), setChats);
    const nextMessages = { ...messages };
    delete nextMessages[person];
    persist('chatx-messages', nextMessages, setMessages);
    persist('chatx-archived', archived.filter(x => x !== person), setArchived);
    setSelected(null);
    setShowChatMenu(false);
    flash('تم حذف المحادثة من هذا الجهاز');
  };

  const toggleArchive = (person) => {
    const next = archived.includes(person) ? archived.filter(x => x !== person) : [...archived, person];
    persist('chatx-archived', next, setArchived);
    setShowChatMenu(false);
    flash(archived.includes(person) ? 'تم إلغاء الأرشفة' : 'تمت أرشفة المحادثة');
  };

  const toggleMute = (person) => {
    const next = muted.includes(person) ? muted.filter(x => x !== person) : [...muted, person];
    persist('chatx-muted', next, setMuted);
    setShowChatMenu(false);
    flash(muted.includes(person) ? 'تم إلغاء الكتم' : 'تم كتم المحادثة');
  };

  const togglePin = (person) => {
    const next = pinned.includes(person) ? pinned.filter(x => x !== person) : [...pinned, person];
    persist('chatx-pinned', next, setPinned);
  };

  const blockUser = (person) => {
    persist('chatx-blocked', [...new Set([...blocked, person])], setBlocked);
    setShowChatMenu(false);
    setSelected(null);
    flash('تم حظر المستخدم محلياً');
  };

  const addGroup = () => {
    if (!groupName.trim()) return flash('اكتب اسم المجموعة');
    const next = [...groups, { id: Date.now(), name: groupName.trim(), members: 1 }];
    persist('chatx-groups', next, setGroups);
    setGroupName('');
    setShowNew(false);
    flash('تم إنشاء المجموعة على هذا الجهاز');
  };

  const addChannel = () => {
    if (!channelName.trim()) return flash('اكتب اسم القناة');
    const next = [...channels, { id: Date.now(), name: channelName.trim() }];
    persist('chatx-channels', next, setChannels);
    setChannelName('');
    setShowNew(false);
    flash('تم إنشاء القناة على هذا الجهاز');
  };

  const addStory = () => {
    if (!storyText.trim()) return flash('اكتب محتوى الحالة');
    const next = [{ id: Date.now(), text: storyText.trim(), time: new Date().toLocaleString('ar-EG'), owner: true }, ...stories];
    persist('chatx-stories', next, setStories);
    setStoryText('');
    setShowNew(false);
    flash('تمت إضافة الحالة محلياً');
  };

  const shareInvite = async () => {
    const link = window.location.origin + window.location.pathname + '?invite=' + encodeURIComponent(username || 'chatx');
    try {
      if (navigator.share) await navigator.share({ title: 'انضم إلى ChatX', text: 'تعال نتواصل على ChatX', url: link });
      else {
        await navigator.clipboard.writeText(link);
        flash('تم نسخ رابط الدعوة');
      }
    } catch {
      flash('تعذر فتح المشاركة');
    }
  };

  const sendRequest = () => {
    if (!requestSubject.trim() || !requestText.trim()) return flash('اكتب عنوان الطلب والتفاصيل');
    const requests = readStore('chatx-requests', []);
    saveStore('chatx-requests', [...requests, {
      id: Date.now(),
      subject: requestSubject.trim(),
      text: requestText.trim(),
      date: new Date().toISOString(),
      type: showRequest
    }]);
    setRequestSubject('');
    setRequestText('');
    setShowRequest('');
    flash('تم حفظ الطلب على هذا الجهاز');
  };

  const visibleChats = useMemo(() => {
    let list = chats.filter(x => x.toLowerCase().includes(query.toLowerCase()));
    if (active === 'archive') list = list.filter(x => archived.includes(x));
    else list = list.filter(x => !archived.includes(x));
    if (chatFilter === 'pinned') list = list.filter(x => pinned.includes(x));
    return [...list].sort((a, b) => Number(pinned.includes(b)) - Number(pinned.includes(a)));
  }, [chats, query, active, archived, chatFilter, pinned]);

  useEffect(() => {
    if (stage === 'profile' && initialProfile.name) setStage('app');
  }, []);

  if (stage === 'profile') {
    return (
      <main className="setup-screen">
        <Brand />
        <section className="setup-card">
          <div className="step-label">إعداد الحساب <span>ملفك الشخصي</span></div>
          <div className="progress"><i /></div>
          <h1>أهلاً بك في ChatX</h1>
          <p>أنشئ ملفك الشخصي. يمكنك تعديل بياناتك في أي وقت.</p>
          <label className="photo-picker">
            <input type="file" accept="image/*" onChange={e => filePick(e, setPhoto)} />
            <Avatar src={photo} name={profileName} size="xl" />
            <span className="camera-badge"><Camera size={17} /></span>
            <small>إضافة أو تغيير الصورة</small>
          </label>
          <label>اسم العرض</label>
          <input className="plain-input" value={profileName} onChange={e => setProfileName(e.target.value)} placeholder="اكتب اسمك" />
          <label>اسم المستخدم <small>اختياري</small></label>
          <input className="plain-input" value={username} onChange={e => setUsername(e.target.value)} placeholder="مثال: yourname" />
          <label>رقم الهاتف <small>اختياري حالياً</small></label>
          <input className="plain-input" value={phone} onChange={e => setPhone(e.target.value)} placeholder="رقم الهاتف" inputMode="tel" />
          <label>نبذة عنك <small>اختياري</small></label>
          <textarea className="plain-input" rows="3" value={bio} onChange={e => setBio(e.target.value)} placeholder="اكتب نبذة بسيطة عنك..." />
          <button className="primary wide" onClick={saveProfile}>حفظ ومتابعة <ArrowRight size={18} /></button>
        </section>
      </main>
    );
  }

  const title = navItems.find(n => n.id === active)?.label || 'المحادثات';

  return (
    <main className={`app-shell ${dark ? 'theme-dark' : ''}`}>
      <aside className="rail">
        <Brand />
        <div className="rail-nav">
          {navItems.map(n => {
            const Icon = n.icon;
            return (
              <button key={n.id} className={active === n.id ? 'chosen' : ''} title={n.label}
                onClick={() => { setActive(n.id); setSelected(null); setMobilePane('list'); }}>
                <Icon size={21} /><span>{n.label}</span>
              </button>
            );
          })}
        </div>
        <div className="rail-bottom">
          <button title="الإعدادات" onClick={() => setShowSettings(true)}><Settings size={20} /></button>
          <button title="الملف الشخصي" onClick={() => setShowProfile(true)}><Avatar src={photo} name={displayName} /></button>
        </div>
      </aside>

      <section className={`list-panel ${mobilePane === 'chat' ? 'hide-mobile' : ''}`}>
        <div className="list-top">
          <div><div className="hello">مرحباً 👋</div><h1>{title}</h1></div>
          <button className="icon-btn" onClick={() => setShowNew(true)} title="إضافة"><Plus size={21} /></button>
        </div>
        <div className="search-box">
          <Search size={18} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="ابحث هنا..." />
        </div>

        {(active === 'chats' || active === 'archive') && (
          <>
            <div className="list-filter">
              <button className={chatFilter === 'all' ? 'selected-filter' : ''} onClick={() => setChatFilter('all')}>الكل</button>
              <button className={chatFilter === 'pinned' ? 'selected-filter' : ''} onClick={() => setChatFilter('pinned')}>المثبتة</button>
            </div>
            <div className="chat-list">
              {visibleChats.map(person => (
                <button className="chat-list-item" key={person} onClick={() => { setSelected(person); setMobilePane('chat'); }}>
                  <Avatar name={person} />
                  <span className="chat-list-copy">
                    <b>{person}</b>
                    <small>{muted.includes(person) ? '🔕 مكتومة' : archived.includes(person) ? 'مؤرشفة' : pinned.includes(person) ? '📌 مثبتة' : 'افتح المحادثة'}</small>
                  </span>
                  {pinned.includes(person) && <Pin size={15} />}
                </button>
              ))}
            </div>
            {visibleChats.length === 0 && <div className="empty-list"><MessageCircle size={30} /><h3>لا توجد محادثات هنا</h3><p>ابدأ بإضافة اسم مستخدم تعرفه.</p><button className="outline-btn" onClick={() => setShowNew(true)}><Plus size={17} /> محادثة جديدة</button></div>}
          </>
        )}

        {active === 'contacts' && (
          <div className="empty-list">
            <Users size={32} /><h3>جهات اتصال الهاتف</h3>
            <p>ستظهر جهات الاتصال بعد ربط خدمة الحسابات وتفعيل صلاحية الوصول وموافقتك.</p>
            <button className="outline-btn" onClick={() => flash('ربط جهات الاتصال يحتاج Backend وتكامل الهاتف')}>إعداد جهات الاتصال</button>
          </div>
        )}

        {active === 'stories' && (
          <div className="feature-list">
            <button className="feature-action" onClick={() => setShowNew(true)}><Plus size={17} /> إضافة حالة</button>
            {stories.map(s => <div className="discover-row" key={s.id}><Avatar src={s.photo} name={s.owner ? displayName : '؟'} /><span><b>{s.owner ? 'حالتك' : 'حالة'}</b><small>{s.text}</small></span></div>)}
            {stories.length === 0 && <p>لا توجد حالات بعد. أضف أول حالة لك.</p>}
          </div>
        )}

        {active === 'groups' && (
          <div className="feature-list">
            <button className="feature-action" onClick={() => setShowNew(true)}><Plus size={17} /> إنشاء مجموعة</button>
            {groups.map(g => <div className="discover-row" key={g.id}><Avatar name={g.name} /><span><b>{g.name}</b><small>{g.members} عضو</small></span><button onClick={() => flash('المجموعة محفوظة محلياً؛ إضافة أعضاء تحتاج Backend')}>فتح</button></div>)}
            {groups.length === 0 && <p>لم تنشئ أي مجموعة بعد.</p>}
          </div>
        )}

        {active === 'channels' && (
          <div className="feature-list">
            <button className="feature-action" onClick={() => setShowNew(true)}><Plus size={17} /> إنشاء قناة</button>
            {channels.map(c => <div className="discover-row" key={c.id}><Avatar name={c.name} /><span><b>{c.name}</b><small>قناتك</small></span></div>)}
            {channels.length === 0 && <p>لم تنشئ أي قناة بعد.</p>}
          </div>
        )}

        {active === 'calls' && <div className="empty-list"><Phone size={32} /><h3>المكالمات</h3><p>المكالمات الصوتية والمرئية تحتاج خدمة اتصال وربطاً بالخادم.</p></div>}
        {active === 'discover' && <div className="empty-list"><Compass size={32} /><h3>اكتشف ChatX</h3><p>لن نعرض أشخاصاً أو مجتمعات وهمية. ستظهر النتائج عند ربط البحث بالخادم.</p></div>}
        <div className="list-bottom-note"><Shield size={15} /> بيانات هذه النسخة محفوظة محلياً</div>
      </section>

      <section className={`main-panel ${mobilePane === 'list' ? 'hide-mobile' : ''}`}>
        {selected ? (
          <>
            <header className="chat-header">
              <button className="back-mobile icon-btn" onClick={() => setMobilePane('list')}><ChevronLeft /></button>
              <Avatar name={selected} size="lg" />
              <div className="chat-person"><strong>{selected}</strong><small>محادثة محلية على هذا الجهاز</small></div>
              <div className="header-actions">
                <button className="icon-btn" onClick={() => flash('المكالمات تحتاج خدمة اتصال')}><Phone size={19} /></button>
                <button className="icon-btn" onClick={() => flash('مكالمات الفيديو تحتاج خدمة اتصال')}><Video size={20} /></button>
                <button className="icon-btn" onClick={() => setShowChatMenu(!showChatMenu)}><MoreHorizontal size={21} /></button>
              </div>
            </header>

            {showChatMenu && (
              <div className="chat-tools">
                <button onClick={() => togglePin(selected)}><Pin size={15} /> {pinned.includes(selected) ? 'إلغاء التثبيت' : 'تثبيت المحادثة'}</button>
                <button onClick={() => toggleArchive(selected)}><Archive size={15} /> {archived.includes(selected) ? 'إلغاء الأرشفة' : 'أرشفة المحادثة'}</button>
                <button onClick={() => toggleMute(selected)}>{muted.includes(selected) ? <Volume2 size={15} /> : <VolumeX size={15} />} {muted.includes(selected) ? 'إلغاء الكتم' : 'كتم المحادثة'}</button>
                <button onClick={() => shareInvite()}><Link size={15} /> دعوة صديق</button>
                <button onClick={() => blockUser(selected)}><Ban size={15} /> حظر المستخدم</button>
                <button onClick={() => removeChat(selected)}><Trash2 size={15} /> حذف المحادثة</button>
              </div>
            )}

            <div className="chat-content">
              <div className="chat-welcome">
                <Avatar name={selected} size="xl" />
                <h2>{selected}</h2>
                <p>بداية المحادثة</p>
                <span className="privacy-pill"><Shield size={13} /> محادثة محلية غير متصلة بالخادم</span>
              </div>

              {(messages[selected] || []).map(m => (
                <div className="message-row mine" key={m.id}>
                  <div className="message-bubble">
                    {m.type === 'image' && m.fileUrl && <img src={m.fileUrl} alt="صورة مرفقة" style={{ maxWidth: '220px', borderRadius: '12px', display: 'block' }} />}
                    {m.type === 'video' && m.fileUrl && <video src={m.fileUrl} controls style={{ maxWidth: '230px', borderRadius: '12px' }} />}
                    {m.type === 'file' && <a href={m.fileUrl} download={m.text}><File size={17} /> {m.text}</a>}
                    {m.type === 'sticker' ? <span style={{ fontSize: '48px' }}>{m.text}</span> : m.type === 'text' ? m.text : null}
                    <small>{m.time} <CheckCheck size={13} /></small>
                    <span className="message-actions">
                      <button title="حفظ" onClick={() => persist('chatx-saved', [...saved, m.id], setSaved)}><Bookmark size={13} /></button>
                      <button title="نسخ" onClick={() => { navigator.clipboard?.writeText(m.text); flash('تم النسخ'); }}><Copy size={13} /></button>
                      <button title="رد" onClick={() => setMessage(`رداً على: ${m.text} `)}><Reply size={13} /></button>
                      <button title="حذف" onClick={() => { const next = { ...messages, [selected]: messages[selected].filter(x => x.id !== m.id) }; persist('chatx-messages', next, setMessages); }}><Trash2 size={13} /></button>
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {showEmoji && <div className="emoji-panel">{EMOJIS.map((emoji, i) => <button key={i} onClick={() => setMessage(v => v + emoji)}>{emoji}</button>)}</div>}
            {showSticker && <div className="emoji-panel sticker-panel">{['😀','😍','😂','🥰','😎','😭','🔥','❤️','👍','🎉','🤝','🙏'].map((emoji, i) => <button key={i} onClick={() => send(emoji, 'sticker')}>{emoji}</button>)}</div>}

            <div className="composer">
              <button className="icon-btn" title="الملصقات" onClick={() => { setShowSticker(!showSticker); setShowEmoji(false); }}><Sticker size={20} /></button>
              <label className="icon-btn attach file-attach" title="إرفاق ملف">
                <Paperclip size={20} />
                <input type="file" onChange={e => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  const url = URL.createObjectURL(f);
                  const type = f.type.startsWith('image/') ? 'image' : f.type.startsWith('video/') ? 'video' : 'file';
                  send(f.name, type, url);
                  e.target.value = '';
                }} />
              </label>
              <input value={message} onChange={e => setMessage(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="اكتب رسالتك هنا..." />
              <button className="icon-btn" title="الإيموجي" onClick={() => { setShowEmoji(!showEmoji); setShowSticker(false); }}><Smile size={20} /></button>
              <button className="send-btn" onClick={() => send()}><Send size={18} /></button>
            </div>
          </>
        ) : (
          <div className="welcome-panel">
            <div className="welcome-orbit orbit-one" /><div className="welcome-orbit orbit-two" />
            <div className="welcome-icon"><MessageCircle size={43} /></div>
            <div className="welcome-tag">مساحتك للتواصل</div>
            <h1>مرحباً، {displayName.split(' ')[0]}</h1>
            <p>اختر محادثة أو أنشئ واحدة جديدة.<br />لن تظهر حسابات تجريبية أو أسماء وهمية.</p>
            <button className="primary" onClick={() => setShowNew(true)}><Plus size={18} /> إنشاء محادثة</button>
            <div className="welcome-shortcuts"><span><Users size={16} /> الأشخاص</span><span><CircleDot size={16} /> الحالات</span><span><Phone size={16} /> المكالمات</span></div>
          </div>
        )}
      </section>

      {showNew && (
        <div className="modal-backdrop" onClick={() => setShowNew(false)}>
          <section className="modal" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowNew(false)}><X size={19} /></button>
            <div className="modal-icon"><Plus size={22} /></div>
            <h2>إضافة جديدة</h2>
            <p>اختر ما تريد إنشاءه. البيانات تحفظ محلياً في هذه النسخة.</p>
            <label>محادثة جديدة باسم المستخدم</label>
            <div className="search-box modal-search"><AtSign size={18} /><input value={newUsername} onChange={e => setNewUsername(e.target.value)} placeholder="اسم المستخدم" /></div>
            <button className="primary wide" onClick={() => addChat(newUsername)}>بدء المحادثة</button>
            <div className="divider" />
            <label>إنشاء مجموعة</label>
            <input className="plain-input" value={groupName} onChange={e => setGroupName(e.target.value)} placeholder="اسم المجموعة" />
            <button className="outline-btn wide" onClick={addGroup}><Users size={16} /> إنشاء مجموعة</button>
            <label>إنشاء قناة</label>
            <input className="plain-input" value={channelName} onChange={e => setChannelName(e.target.value)} placeholder="اسم القناة" />
            <button className="outline-btn wide" onClick={addChannel}><Megaphone size={16} /> إنشاء قناة</button>
            <label>إضافة حالة نصية</label>
            <textarea className="plain-input" rows="2" value={storyText} onChange={e => setStoryText(e.target.value)} placeholder="ماذا تريد أن تشارك؟" />
            <button className="outline-btn wide" onClick={addStory}><CircleDot size={16} /> نشر الحالة</button>
          </section>
        </div>
      )}

      {showProfile && (
        <div className="modal-backdrop" onClick={() => setShowProfile(false)}>
          <section className="modal profile-modal" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowProfile(false)}><X size={19} /></button>
            <Avatar src={photo} name={displayName} size="xl" />
            <h2>{displayName}</h2>
            <p>@{username || 'لم تضف اسم مستخدم'}</p>
            <label>اسم العرض<input className="plain-input" value={profileName} onChange={e => setProfileName(e.target.value)} /></label>
            <label>اسم المستخدم<input className="plain-input" value={username} onChange={e => setUsername(e.target.value)} placeholder="username" /></label>
            <label>رقم الهاتف<input className="plain-input" value={phone} onChange={e => setPhone(e.target.value)} inputMode="tel" /></label>
            <label>نبذة الحساب<input className="plain-input" value={bio} onChange={e => setBio(e.target.value)} /></label>
            <label className="upload-line"><Camera size={17} /> تغيير الصورة<input type="file" accept="image/*" onChange={e => filePick(e, setPhoto)} /></label>
            <button className="primary wide" onClick={() => { saveProfile(); setShowProfile(false); }}>حفظ التعديلات</button>
            <button className="outline-btn wide" onClick={shareInvite}><Link size={16} /> مشاركة رابط دعوة</button>
          </section>
        </div>
      )}

      {showSettings && (
        <div className="modal-backdrop" onClick={() => setShowSettings(false)}>
          <section className="modal" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowSettings(false)}><X size={19} /></button>
            <div className="modal-icon"><Settings size={22} /></div>
            <h2>الإعدادات</h2>
            <button className="settings-row" onClick={() => flash('إشعارات المتصفح تحتاج إعداداً وربطاً بالخادم')}><Bell size={19} /> الإشعارات <span>إدارة</span></button>
            <button className="settings-row" onClick={() => setShowRequest('شكوى')}><Flag size={19} /> إرسال شكوى <span>فتح</span></button>
            <button className="settings-row" onClick={() => setShowRequest('طلب توثيق')}><BadgeCheck size={19} /> طلب توثيق الحساب <span>فتح</span></button>
            <button className="settings-row" onClick={() => setShowRequest('طلب دعم')}><Shield size={19} /> طلب مساعدة <span>فتح</span></button>
            <button className="settings-row" onClick={() => { setDark(!dark); localStorage.setItem('chatx-theme', !dark ? 'dark' : 'light'); }}><Palette size={19} /> المظهر <span>{dark ? 'داكن' : 'فاتح'}</span></button>
            <button className="settings-row" onClick={shareInvite}><Link size={19} /> دعوة صديق <span>مشاركة</span></button>
            <button className="outline-btn wide" onClick={() => setShowSettings(false)}>إغلاق</button>
          </section>
        </div>
      )}

      {showRequest && (
        <div className="modal-backdrop" onClick={() => setShowRequest('')}>
          <section className="modal" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowRequest('')}><X size={19} /></button>
            <div className="modal-icon"><Flag size={22} /></div>
            <h2>{showRequest}</h2>
            <p>اكتب التفاصيل. سيتم حفظ الطلب محلياً في هذه النسخة، ولن يصل إلى إدارة فعلية قبل ربط الخادم.</p>
            <label>عنوان الطلب</label>
            <input className="plain-input" value={requestSubject} onChange={e => setRequestSubject(e.target.value)} placeholder="العنوان" />
            <label>التفاصيل</label>
            <textarea className="plain-input" rows="4" value={requestText} onChange={e => setRequestText(e.target.value)} placeholder="اكتب التفاصيل هنا..." />
            <button className="primary wide" onClick={sendRequest}>حفظ الطلب</button>
          </section>
        </div>
      )}

      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}><Menu size={21} /></button>
      {menuOpen && <div className="mobile-nav">{navItems.map(n => { const Icon = n.icon; return <button key={n.id} onClick={() => { setActive(n.id); setSelected(null); setMobilePane('list'); setMenuOpen(false); }}><Icon size={18} />{n.label}</button>; })}</div>}
      {notice && <div className="toast-note">{notice}</div>}
      <div className="prototype-label">ChatX · نسخة واجهة محلية · الحسابات والمراسلة بين الأجهزة تحتاج Backend</div>
    </main>
  );
}

export default App;
