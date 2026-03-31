// ==================== STATE ====================
const S = {
  lang: 'zh-CN',
  locked: true,
  pin: localStorage.getItem('pin') || '1234',
  pinInput: '',
  currentScreen: 'screen-wechat',
  screenStack: [],
  chars: JSON.parse(localStorage.getItem('chars') || '[]'),
  currentCharId: null,
  chats: {}, // loaded async from IndexedDB in init() — do NOT read localStorage here
  groups: JSON.parse(localStorage.getItem('groups') || '[]'),
  groupChats: JSON.parse(localStorage.getItem('groupChats') || '{}'),
  currentGroupId: null,
  linkedProfiles: JSON.parse(localStorage.getItem('linkedProfiles') || '[]'),
  currentFriendProfileIdx: -1,
  worldbooks: JSON.parse(localStorage.getItem('worldbooks') || '[]'),
  novels: [], // loaded async from IndexedDB in init()
  forumPosts: JSON.parse(localStorage.getItem('forumPosts') || '[]'),
  musicList: JSON.parse(localStorage.getItem('musicList') || '[]'),
  currentMusicIdx: -1,
  musicPlaying: false,
  musicShuffle: false,
  musicRepeat: false,
  settings: JSON.parse(localStorage.getItem('settings') || JSON.stringify({
    apiUrl: '', apiKey: '', apiModel: 'gpt-4o',
    minimaxApiKey: '', minimaxGroupId: '',
    novelaiUrl: '', novelaiKey: '', novelaiPositive: '', novelaiNegative: '',
    safeRender: false, consoleEnabled: false,
    forumAiPost: false, charPhoneView: false,
    secureRender: false
  })),
  chatSettings: JSON.parse(localStorage.getItem('chatSettings') || '{}'),
  beauty: JSON.parse(localStorage.getItem('beauty') || '{}'),
  consoleLogs: [],
  apiHistory: JSON.parse(localStorage.getItem('apiHistory') || '[]'),
  homePage: 0,
  extraMenuOpen: false,
  diExpanded: false,
  customCSS: localStorage.getItem('customCSS') || '',
  novelaiTimer: null,
  autoPostTimer: null,
  framePhotos: JSON.parse(localStorage.getItem('framePhotos') || '[null,null,null]'),
  fontPresets: JSON.parse(localStorage.getItem('fontPresets') || '[]'),
  aiPresets: JSON.parse(localStorage.getItem('aiPresets') || '[]'),
  activePresetId: localStorage.getItem('activePresetId') || null,
  activeFontId: localStorage.getItem('activeFontId') || null,
  apiProfiles: JSON.parse(localStorage.getItem('apiProfiles') || '[]'),
  activeApiProfileId: localStorage.getItem('activeApiProfileId') || null,
  favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
  stickers: JSON.parse(localStorage.getItem('stickers') || JSON.stringify(['😂','🥺','❤️','🔥','✨','😭','🎉','💕','🌸','😎','🤔','😅','💪','🙏','👀','😍','🥰','😡','😴','🌈'])),
};

// ==================== I18N ====================
const I18N = {
  'zh-CN': { app_wechat:'微信', app_worldbook:'世界书', app_settings:'设置', app_beauty:'美化', app_novel:'小说', app_forum:'论坛', app_music:'云音乐', app_chars:'角色', back:'返回', save:'保存', send:'发送', create_char:'创建角色', chat_settings:'聊天设置', api_settings:'API设置', lock_settings:'锁屏密码', char_phone_hint:'创建角色后可以查看角色的手机界面', send_image:'发图片', send_voice:'语音', red_env:'红包', location:'位置', clear:'清空', export:'导出' },
  'zh-TW': { app_wechat:'微信', app_worldbook:'世界書', app_settings:'設置', app_beauty:'美化', app_novel:'小說', app_forum:'論壇', app_music:'雲音樂', app_chars:'角色', back:'返回', save:'儲存', send:'發送', create_char:'創建角色', chat_settings:'聊天設置', api_settings:'API設置', lock_settings:'螢幕鎖定', char_phone_hint:'建立角色後可以查看角色的手機介面', send_image:'傳圖片', send_voice:'語音', red_env:'紅包', location:'位置', clear:'清空', export:'匯出' },
  'en': { app_wechat:'WeChat', app_worldbook:'Lore Book', app_settings:'Settings', app_beauty:'Themes', app_novel:'Novel', app_forum:'Forum', app_music:'Music', app_chars:'Characters', back:'Back', save:'Save', send:'Send', create_char:'Create Character', chat_settings:'Chat Settings', api_settings:'API Settings', lock_settings:'Screen Lock', char_phone_hint:'Create characters to view their phone screens', send_image:'Image', send_voice:'Voice', red_env:'Red Env', location:'Location', clear:'Clear', export:'Export' },
  'ko': { app_wechat:'위챗', app_worldbook:'세계서', app_settings:'설정', app_beauty:'테마', app_novel:'소설', app_forum:'포럼', app_music:'음악', app_chars:'캐릭터', back:'뒤로', save:'저장', send:'전송', create_char:'캐릭터 생성', chat_settings:'채팅 설정', api_settings:'API 설정', lock_settings:'잠금 설정', char_phone_hint:'캐릭터를 만들어 폰 화면을 보세요', send_image:'이미지', send_voice:'음성', red_env:'빨간 봉투', location:'위치', clear:'지우기', export:'내보내기' },
  'es': { app_wechat:'WeChat', app_worldbook:'Libro Mundo', app_settings:'Configuración', app_beauty:'Temas', app_novel:'Novela', app_forum:'Foro', app_music:'Música', app_chars:'Personajes', back:'Atrás', save:'Guardar', send:'Enviar', create_char:'Crear Personaje', chat_settings:'Config Chat', api_settings:'Config API', lock_settings:'Contraseña', char_phone_hint:'Crea personajes para ver sus teléfonos', send_image:'Imagen', send_voice:'Voz', red_env:'Sobre Rojo', location:'Ubicación', clear:'Limpiar', export:'Exportar' }
};

function t(key) {
  return (I18N[S.lang] || I18N['zh-CN'])[key] || key;
}

function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
}

