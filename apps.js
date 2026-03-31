// ==================== BEAUTY ====================
const THEMES = [
  {
    id: 'magic', name: '魔法元素', emoji: '✨',
    icons: ['🔮','⚡','🌟','🎆','💫','🪄','🌙','✨'],
    vars: { '--primary':'#8b5cf6','--bg':'#f5f3ff','--card':'rgba(255,255,255,0.9)','--primary2':'#c4b5fd','--accent':'#6d28d9','--text':'#1e1b4b','--text2':'#6b7280','--border':'rgba(139,92,246,0.22)','--bubble-out':'#8b5cf6','--bubble-in':'rgba(255,255,255,0.97)','--bubble-out-text':'#fff','--bubble-in-text':'#1e1b4b','--bar':'rgba(237,233,254,0.85)','--dock':'rgba(196,181,253,0.55)','--home-grad':'linear-gradient(160deg,#ede9fe 0%,#ddd6fe 35%,#c4b5fd 65%,#ede9fe 100%)' },
    preview: 'linear-gradient(135deg,#8b5cf6,#c4b5fd)'
  },
  {
    id: 'animals', name: '可爱动物', emoji: '🐱',
    icons: ['🐱','🐶','🐰','🐻','🦊','🐼','🐸','🐨'],
    vars: { '--primary':'#f59e0b','--bg':'#fffbeb','--card':'rgba(255,255,255,0.92)','--primary2':'#fcd34d','--accent':'#d97706','--text':'#1c1917','--text2':'#78716c','--border':'rgba(245,158,11,0.22)','--bubble-out':'#f59e0b','--bubble-in':'rgba(255,255,255,0.97)','--bubble-out-text':'#fff','--bubble-in-text':'#1c1917','--bar':'rgba(254,243,199,0.85)','--dock':'rgba(253,211,77,0.55)','--home-grad':'linear-gradient(160deg,#fef3c7 0%,#fde68a 35%,#fcd34d 65%,#fffbeb 100%)' },
    preview: 'linear-gradient(135deg,#f59e0b,#fcd34d)'
  },
  {
    id: 'sakura', name: '樱花物语', emoji: '🌸',
    icons: ['🌸','🌷','🌺','🌹','🪷','💮','🌼','🌻'],
    vars: { '--primary':'#ec4899','--bg':'#fdf2f8','--card':'rgba(255,255,255,0.93)','--primary2':'#f9a8d4','--accent':'#db2777','--text':'#1e1b1e','--text2':'#9d4f7a','--border':'rgba(236,72,153,0.2)','--bubble-out':'#ec4899','--bubble-in':'rgba(255,255,255,0.97)','--bubble-out-text':'#fff','--bubble-in-text':'#1e1b1e','--bar':'rgba(252,231,243,0.88)','--dock':'rgba(249,168,212,0.55)','--home-grad':'linear-gradient(160deg,#fce7f3 0%,#fbcfe8 35%,#f9a8d4 65%,#fdf2f8 100%)' },
    preview: 'linear-gradient(135deg,#ec4899,#f9a8d4)'
  },
  {
    id: 'ocean', name: '深海梦境', emoji: '🌊',
    icons: ['🌊','🐬','🐠','🦈','🐙','🦑','🐡','⚓'],
    vars: { '--primary':'#0ea5e9','--bg':'#f0f9ff','--card':'rgba(255,255,255,0.9)','--primary2':'#7dd3fc','--accent':'#0284c7','--text':'#0c1a2e','--text2':'#4b7ea8','--border':'rgba(14,165,233,0.2)','--bubble-out':'#0ea5e9','--bubble-in':'rgba(255,255,255,0.97)','--bubble-out-text':'#fff','--bubble-in-text':'#0c1a2e','--bar':'rgba(224,242,254,0.88)','--dock':'rgba(125,211,252,0.55)','--home-grad':'linear-gradient(160deg,#e0f2fe 0%,#bae6fd 35%,#7dd3fc 65%,#e0f2fe 100%)' },
    preview: 'linear-gradient(135deg,#0ea5e9,#7dd3fc)'
  },
  {
    id: 'forest', name: '森林精灵', emoji: '🌿',
    icons: ['🌿','🍀','🌱','🌲','🍃','🌳','🌾','🍁'],
    vars: { '--primary':'#22c55e','--bg':'#f0fdf4','--card':'rgba(255,255,255,0.9)','--primary2':'#86efac','--accent':'#16a34a','--text':'#052e16','--text2':'#4b8a5e','--border':'rgba(34,197,94,0.2)','--bubble-out':'#22c55e','--bubble-in':'rgba(255,255,255,0.97)','--bubble-out-text':'#fff','--bubble-in-text':'#052e16','--bar':'rgba(220,252,231,0.88)','--dock':'rgba(134,239,172,0.55)','--home-grad':'linear-gradient(160deg,#dcfce7 0%,#bbf7d0 35%,#86efac 65%,#f0fdf4 100%)' },
    preview: 'linear-gradient(135deg,#22c55e,#86efac)'
  },
  {
    id: 'galaxy', name: '星河夜幕', emoji: '🌌',
    icons: ['🌌','⭐','🌟','💫','🌙','☄️','🔭','🪐'],
    vars: { '--primary':'#a855f7','--bg':'#0f0a1e','--card':'#1a1030','--primary2':'#7e22ce','--accent':'#c084fc','--text':'#f3e8ff','--text2':'#a78bfa','--border':'rgba(168,85,247,0.25)','--bubble-out':'#7c3aed','--bubble-in':'#1e1040','--bubble-out-text':'#fff','--bubble-in-text':'#e9d5ff','--bar':'rgba(30,16,64,0.9)','--dock':'rgba(109,40,217,0.6)','--home-grad':'linear-gradient(160deg,#0f0a1e 0%,#1e1040 40%,#2e0a4e 70%,#0f0a1e 100%)' },
    preview: 'linear-gradient(135deg,#0f0a1e,#a855f7)'
  },
  {
    id: 'candy', name: '糖果乐园', emoji: '🍭',
    icons: ['🍭','🍬','🍰','🧁','🍩','🍫','🎂','🍡'],
    vars: { '--primary':'#f472b6','--bg':'#fff0fb','--card':'rgba(255,255,255,0.95)','--primary2':'#fbcfe8','--accent':'#db2777','--text':'#2d0a1e','--text2':'#9d4f7a','--border':'rgba(244,114,182,0.22)','--bubble-out':'linear-gradient(135deg,#f472b6,#fb923c)','--bubble-in':'rgba(255,255,255,0.97)','--bubble-out-text':'#fff','--bubble-in-text':'#2d0a1e','--bar':'rgba(252,231,243,0.9)','--dock':'rgba(251,207,232,0.6)','--home-grad':'linear-gradient(160deg,#fff0fb 0%,#fce7f3 35%,#fbcfe8 65%,#fff0fb 100%)' },
    preview: 'linear-gradient(135deg,#f472b6,#fb923c)'
  },
];

function renderBeauty() {
  // themes-grid removed; just ensure wallpaper tab is shown by default
  const wallpaperTab = document.getElementById('beauty-wallpaper-tab');
  const cssTab = document.getElementById('beauty-css-tab');
  const importTab = document.getElementById('beauty-import-tab');
  if (wallpaperTab) wallpaperTab.style.display = 'block';
  if (cssTab) cssTab.style.display = 'none';
  if (importTab) importTab.style.display = 'none';
  // Mark first tab button as active
  const firstTabBtn = document.querySelector('#screen-beauty .tab-btn');
  if (firstTabBtn) {
    document.querySelectorAll('#screen-beauty .tab-btn').forEach(b => b.classList.remove('active'));
    firstTabBtn.classList.add('active');
  }
  renderWallpaperPreviews();
}

function applyTheme(id) {
  const theme = THEMES.find(t => t.id === id);
  if (!theme) return;
  S.beauty.themeId = id;
  S.beauty.vars = theme.vars;
  localStorage.setItem('beauty', JSON.stringify(S.beauty));
  applyCSSVars(theme.vars);
  renderBeauty();
  showToast('主题已切换：' + theme.name + ' ' + (theme.emoji || ''));
  clog('info', '主题已切换: ' + theme.name);
}

function applyCSSVars(vars) {
  const root = document.documentElement;
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));

  // Also update inline backgrounds that don't use CSS variables
  // Status bar
  const statusBar = document.querySelector('.status-bar');
  if (statusBar) {
    const bar = vars['--bar'] || '';
    if (bar) statusBar.style.background = bar;
  }

  // Home dock
  const dock = document.querySelector('.home-dock');
  if (dock) {
    const dockVal = vars['--dock'] || '';
    if (dockVal) dock.style.background = dockVal;
  }

  // Home screen gradient
  const homeGrad = vars['--home-grad'];
  if (homeGrad) {
    const hs = document.getElementById('homescreen');
    if (hs) { hs.style.background = homeGrad; hs.style.backgroundImage = ''; }
    // Also update phone-inner for the background
    const pi = document.getElementById('phone-inner');
    if (pi) pi.style.background = homeGrad;
    // All home pages
    document.querySelectorAll('.home-page').forEach(p => {
      p.style.background = 'transparent';
    });
  }

  // Dock background
  const dockEl = document.querySelector('.home-dock');
  if (dockEl && vars['--dock']) dockEl.style.background = vars['--dock'];

  // Cloud decorations adapt
  document.querySelectorAll('.home-cloud-deco').forEach(el => {
    const isDark = (vars['--bg'] || '').includes('0f0a') || (vars['--bg'] || '').includes('1a1a');
    el.style.background = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.55)';
  });
}

function switchBeautyTab(tab, btn) {
  ['wallpaper','css','import'].forEach(t => {
    const el = document.getElementById(`beauty-${t}-tab`);
    if (el) el.style.display = 'none';
  });
  const target = document.getElementById(`beauty-${tab}-tab`);
  if (target) target.style.display = tab === 'css' ? 'flex' : 'block';
  btn.closest('.tabs').querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  if (tab === 'wallpaper') renderWallpaperPreviews();
}

function renderWallpaperPreviews() {
  const desktopWp = S.beauty.desktopWallpaper || null;
  const lockWp = S.beauty.lockscreenWallpaper || null;
  const dPrev = document.getElementById('desktop-wp-preview');
  const lPrev = document.getElementById('lockscreen-wp-preview');
  if (dPrev) {
    dPrev.innerHTML = desktopWp ? `<img src="${desktopWp}" style="width:100%;height:100%;object-fit:cover;">` : '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#aaa" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>';
  }
  if (lPrev) {
    lPrev.innerHTML = lockWp ? `<img src="${lockWp}" style="width:100%;height:100%;object-fit:cover;">` : '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#aaa" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>';
  }
}

function importWallpaper(type) {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = 'image/*';
  input.onchange = e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      applyWallpaper(type, reader.result);
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

function urlWallpaper(type) {
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">${type === 'desktop' ? '桌面' : '锁屏'}壁纸URL</div>
    <input id="wp-url-input" class="input-field" placeholder="https://example.com/image.jpg">
    <button class="btn btn-primary full-width mt8" onclick="confirmUrlWallpaper('${type}')">确认应用</button>
  `);
}

function confirmUrlWallpaper(type) {
  const url = document.getElementById('wp-url-input')?.value?.trim();
  if (!url) { alert('请输入URL'); return; }
  closeModal();
  applyWallpaper(type, url);
}

function applyWallpaper(type, src) {
  if (!S.beauty) S.beauty = {};
  if (type === 'desktop') {
    S.beauty.desktopWallpaper = src;
    const hs = document.getElementById('homescreen');
    if (hs) { hs.style.backgroundImage = `url(${src})`; hs.style.backgroundSize = 'cover'; hs.style.backgroundPosition = 'center'; }
  } else {
    S.beauty.lockscreenWallpaper = src;
    const ls = document.getElementById('lockscreen');
    if (ls) { ls.style.backgroundImage = `url(${src})`; ls.style.backgroundSize = 'cover'; ls.style.backgroundPosition = 'center'; }
  }
  localStorage.setItem('beauty', JSON.stringify(S.beauty));
  renderWallpaperPreviews();
  clog('info', `壁纸已设置: ${type}`);
}

function clearWallpaper(type) {
  if (!S.beauty) S.beauty = {};
  if (type === 'desktop') {
    delete S.beauty.desktopWallpaper;
    const hs = document.getElementById('homescreen');
    if (hs) { hs.style.backgroundImage = ''; }
  } else {
    delete S.beauty.lockscreenWallpaper;
    const ls = document.getElementById('lockscreen');
    if (ls) { ls.style.backgroundImage = ''; }
  }
  localStorage.setItem('beauty', JSON.stringify(S.beauty));
  renderWallpaperPreviews();
}

function applyCSS() {
  const css = document.getElementById('beauty-css-input')?.value;
  if (!css) return;
  // Apply CSS
  let style = document.getElementById('custom-style');
  if (!style) { style = document.createElement('style'); style.id = 'custom-style'; document.head.appendChild(style); }
  style.textContent = css;
  S.customCSS = css;
  localStorage.setItem('customCSS', css);
  clog('info', 'CSS已应用');
  alert('CSS已应用！');
}

function resetCSS() {
  const style = document.getElementById('custom-style');
  if (style) style.textContent = '';
  S.customCSS = '';
  localStorage.removeItem('customCSS');
  document.getElementById('beauty-css-input').value = '';
  // Reset to cute theme
  applyTheme('cute');
  clog('info', 'CSS已重置');
}

function importBeautyFile() {
  document.getElementById('file-beauty-import').click();
}

document.getElementById('file-beauty-import').onchange = async function(e) {
  const file = e.target.files[0]; if (!file) return;
  this.value = '';
  const status = document.getElementById('beauty-import-status');
  if (file.name.endsWith('.json')) {
    const text = await file.text();
    try {
      const data = JSON.parse(text);
      if (data.vars) {
        S.beauty = data;
        localStorage.setItem('beauty', JSON.stringify(data));
        applyCSSVars(data.vars);
        if (status) status.textContent = '✅ 主题已导入';
      } else if (data.css) {
        applyCSS();
        if (status) status.textContent = '✅ CSS已导入';
      } else {
        if (status) status.textContent = '⚠️ 格式不支持';
      }
    } catch { if (status) status.textContent = '❌ JSON解析失败'; }
  } else {
    if (status) status.textContent = '⚠️ 仅支持JSON文件';
  }
};

function exportBeauty() {
  const data = { ...S.beauty, css: S.customCSS, exportTime: new Date().toISOString() };
  downloadJSON(data, 'beauty_theme.json');
}

// ==================== CHARS ====================
function renderChars() {
  const list = document.getElementById('chars-list');
  if (S.chars.length === 0) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon"><svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div><div class="empty-text">暂无角色</div></div>`;
    return;
  }
  list.innerHTML = S.chars.map(c => `
    <div class="char-select-item" onclick="editChar('${c.id}')">
      <div class="chat-avatar">${c.avatar ? `<img src="${c.avatar}">` : getEmojiAvatar(c.name)}</div>
      <div class="chat-info">
        <div class="chat-name">${escHtml(c.name)}</div>
        <div class="chat-preview">${escHtml(c.persona?.substring(0,40)||'无人设')}</div>
      </div>
      <span class="chevron">›</span>
    </div>
  `).join('');
}

function editChar(id) {
  showScreen('screen-char-create');
  renderCharCreateForm(id);
}

// ==================== AI QUICK CHAR CREATE ====================
async function aiQuickGenerateChar() {
  const brief = document.getElementById('ai-char-brief')?.value?.trim();
  if (!brief) { showToast('请先输入角色简要描述'); return; }
  if (!S.settings.apiUrl || !S.settings.apiKey) { alert('请先在设置中配置API'); return; }

  const btn = document.getElementById('ai-char-gen-btn');
  const loadingEl = document.getElementById('ai-char-loading');
  const resultEl = document.getElementById('ai-char-result');
  if (btn) btn.style.display = 'none';
  if (loadingEl) loadingEl.style.display = 'block';
  if (resultEl) resultEl.style.display = 'none';

  try {
    const baseUrl = S.settings.apiUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o',
        max_tokens: 40000,
        temperature: 0.92,
        messages: [{
          role: 'system',
          content: `你是一位专业的角色设定创作者。根据用户提供的角色简要描述，创作详细的角色人设和世界书设定。
输出严格为以下JSON格式，不要输出任何其他内容：
{
  "name": "角色名字",
  "persona": "详细的角色人设（600字以上）：包含外貌描写（五官、身形、穿着风格）、性格特点（至少5个维度，含矛盾面）、说话方式和口头禅、成长经历（童年、青少年、现在）、情感创伤或重要事件、内心世界与潜意识欲望、与{{user}}互动时的行为模式。写得真实立体，像真人一样有缺点和矛盾。不要概括，不要模板，要具体细节。",
  "worldbook": "世界书/背景设定（400字以上）：角色所处的世界观、时代背景、社会环境、角色的日常生活圈子、重要地点、人际关系网络、该世界的规则和氛围。要与角色人设完全吻合，不出现矛盾。"
}`
        }, {
          role: 'user',
          content: `角色简要描述：${brief}\n\n请为这个角色创作详细的人设和世界书设定。`
        }]
      })
    });
    const data = await resp.json();
    if (data.error) throw new Error(data.error.message);
    let raw = data.choices?.[0]?.message?.content?.trim() || '';
    raw = raw.replace(/```json|```/g, '').trim();
    let result;
    try { result = JSON.parse(raw); } catch { throw new Error('AI返回格式错误，请重试'); }

    const personaEl = document.getElementById('ai-char-persona-result');
    const wbEl = document.getElementById('ai-char-wb-result');
    const nameEl = document.getElementById('ai-char-name-input');
    if (personaEl) personaEl.value = result.persona || '';
    if (wbEl) wbEl.value = result.worldbook || '';
    if (nameEl) nameEl.value = result.name || '';

    if (resultEl) resultEl.style.display = 'flex';
  } catch(err) {
    alert('生成失败：' + err.message);
    if (btn) btn.style.display = 'block';
  } finally {
    if (loadingEl) loadingEl.style.display = 'none';
    if (btn) btn.style.display = 'block';
  }
}

function aiCharSaveToWechat() {
  const name = document.getElementById('ai-char-name-input')?.value?.trim();
  const persona = document.getElementById('ai-char-persona-result')?.value?.trim();
  const wbText = document.getElementById('ai-char-wb-result')?.value?.trim();
  if (!name) { showToast('请填写角色名称'); return; }

  // Create worldbook entry if there's worldbook content
  let wbId = null;
  if (wbText) {
    const wb = { id: 'wb_' + Date.now(), name: `${name}的世界书`, entries: [{ id: 'e1', keyword: name, content: wbText, enabled: true }] };
    if (!S.worldbooks) S.worldbooks = [];
    S.worldbooks.push(wb);
    localStorage.setItem('worldbooks', JSON.stringify(S.worldbooks));
    wbId = wb.id;
  }

  const char = { id: 'char_' + Date.now(), name, persona: persona || '', greeting: '', worldbook: wbId || '', avatar: '' };
  if (!S.chars) S.chars = [];
  S.chars.push(char);
  saveChars();

  // Initialize chat
  if (!S.chats[char.id]) S.chats[char.id] = [];
  saveChats();

  showToast(`角色「${name}」已创建`);
  goBack('screen-chars');
  renderChars();
  renderWechat();
}

// ==================== CHAR PHONE VIEWS ====================
function renderCharPhonePage() {
  // The third desktop page now has calendar + desk widgets (static HTML)
  // Just render the calendar and desk frame on init/refresh
  renderCalendar();
  renderDeskPhotoFrame();
  loadRainSig();
}

function viewCharPhone(charId) {
  const char = getChar(charId);
  if (!char) return;
  const cs = getCS(charId);
  
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">${escHtml(char.name)} 的手机</div>
    <div style="background:#1a1a2e;border-radius:16px;padding:16px;min-height:200px;">
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:16px;">
        <div style="display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;" onclick="alert('${char.name}看到了你们的聊天记录')">
          <div style="width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,#07c160,#1aad19);display:flex;align-items:center;justify-content:center;">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </div>
          <span style="font-size:10px;color:#fff;">微信</span>
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
          <div style="width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,#e17055,#d63031);display:flex;align-items:center;justify-content:center;">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="18" r="3"/><circle cx="15" cy="15" r="3"/><path d="M9 9V3l6 3-6 3"/></svg>
          </div>
          <span style="font-size:10px;color:#fff;">音乐</span>
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
          <div style="width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,#6c5ce7,#a29bfe);display:flex;align-items:center;justify-content:center;">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          </div>
          <span style="font-size:10px;color:#fff;">相册</span>
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
          <div style="width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,#fd79a8,#fdcb6e);display:flex;align-items:center;justify-content:center;">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          </div>
          <span style="font-size:10px;color:#fff;">日历</span>
        </div>
      </div>
      <div style="background:rgba(255,255,255,0.1);border-radius:10px;padding:10px;">
        <p style="font-size:12px;color:#aaa;text-align:center;">点击微信可看到${char.name}与你的聊天</p>
      </div>
    </div>
  `);
  
  if (cs.charKnowsPhone) {
    addSysMsg(charId, `[系统] ${char.name}查看了你的手机`);
  }
}

// ==================== MODAL ====================
let modalEl = null;
function showModal(html) {
  closeModal();
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', '操作面板');
  overlay.onclick = e => { if (e.target === overlay) closeModal(); };
  // Close on Escape key
  overlay._escHandler = (e) => { if (e.key === 'Escape') closeModal(); };
  document.addEventListener('keydown', overlay._escHandler);
  const sheet = document.createElement('div');
  sheet.className = 'modal-sheet';
  sheet.innerHTML = html;
  overlay.appendChild(sheet);
  document.getElementById('phone-inner').appendChild(overlay);
  modalEl = overlay;
  // Move focus to first focusable element inside modal
  requestAnimationFrame(() => {
    const focusable = sheet.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (focusable.length) focusable[0].focus();
  });
}

function showCenterModal(html) {
  closeModal();
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay center';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', '操作面板');
  overlay.onclick = e => { if (e.target === overlay) closeModal(); };
  overlay._escHandler = (e) => { if (e.key === 'Escape') closeModal(); };
  document.addEventListener('keydown', overlay._escHandler);
  const sheet = document.createElement('div');
  sheet.className = 'modal-sheet center-modal';
  sheet.innerHTML = html;
  overlay.appendChild(sheet);
  document.getElementById('phone-inner').appendChild(overlay);
  modalEl = overlay;
  requestAnimationFrame(() => {
    const focusable = sheet.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (focusable.length) focusable[0].focus();
  });
}

function closeModal() {
  if (modalEl) {
    if (modalEl._escHandler) document.removeEventListener('keydown', modalEl._escHandler);
    modalEl.remove();
    modalEl = null;
    // Return focus to the element that was focused before modal opened
    if (document._lastFocusedBeforeModal) {
      try { document._lastFocusedBeforeModal.focus(); } catch(e) {}
      document._lastFocusedBeforeModal = null;
    }
  }
}

// ==================== IMAGE VIEWER ====================
// 通过消息索引查找图片（避免在 HTML 属性中嵌入大型 base64）
function viewChatImg(imgEl) {
  const src = imgEl.src; // 从 DOM 元素直接读取 src，避免 HTML 属性截断问题
  if (src) viewImgDirect(src);
}

function viewImg(src) {
  viewImgDirect(src);
}

function viewImgDirect(src) {
  closeModal();
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay center';
  overlay.onclick = e => { if (e.target === overlay) closeModal(); };

  const sheet = document.createElement('div');
  sheet.className = 'modal-sheet center-modal';
  sheet.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:10px;padding:16px;';
  // 点击图片本体才关闭，不影响按钮
  sheet.onclick = e => { if (e.target === sheet) closeModal(); };

  const img = document.createElement('img');
  img.style.cssText = 'width:100%;border-radius:12px;max-height:440px;object-fit:contain;display:block;cursor:pointer;';
  img.alt = '图片';
  img.onclick = closeModal;
  img.src = src;

  // 下载按钮
  const btnRow = document.createElement('div');
  btnRow.style.cssText = 'display:flex;gap:8px;width:100%;margin-top:4px;';

  const dlBtn = document.createElement('button');
  dlBtn.className = 'btn btn-primary';
  dlBtn.style.cssText = 'flex:1;font-size:14px;';
  dlBtn.textContent = '⬇️ 下载图片';
  dlBtn.onclick = e => {
    e.stopPropagation();
    downloadChatImg(src);
  };

  const closeBtn = document.createElement('button');
  closeBtn.className = 'btn btn-secondary';
  closeBtn.style.cssText = 'flex:1;font-size:14px;';
  closeBtn.textContent = '✕ 关闭';
  closeBtn.onclick = closeModal;

  btnRow.appendChild(dlBtn);
  btnRow.appendChild(closeBtn);

  sheet.appendChild(img);
  sheet.appendChild(btnRow);
  overlay.appendChild(sheet);
  document.getElementById('phone-inner').appendChild(overlay);
  modalEl = overlay;
}

// 下载聊天中的图片（含 NovelAI base64 图片）
function downloadChatImg(src) {
  try {
    const a = document.createElement('a');
    a.download = `云朵机_图片_${Date.now()}.png`;
    if (src.startsWith('data:')) {
      // base64 图片，直接赋给 href 即可
      a.href = src;
      a.click();
    } else {
      // URL 图片，用 fetch 转为 blob 再下载（避免跨域问题时降级为新标签）
      fetch(src)
        .then(r => r.blob())
        .then(blob => {
          const url = URL.createObjectURL(blob);
          a.href = url;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 5000);
        })
        .catch(() => {
          // 降级：在新标签中打开
          window.open(src, '_blank');
        });
    }
    showToast('图片已保存到下载文件夹');
  } catch(e) {
    showToast('下载失败，请长按图片手动保存');
  }
}

// ==================== HELPERS ====================
function escHtml(str) {
  return String(str||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function formatTime(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  const now = new Date();
  const diff = now - d;
  if (diff < 60000) return '刚刚';
  if (diff < 3600000) return Math.floor(diff/60000) + '分钟前';
  if (diff < 86400000) return d.getHours().toString().padStart(2,'0') + ':' + d.getMinutes().toString().padStart(2,'0');
  return (d.getMonth()+1) + '/' + d.getDate();
}

function formatDuration(secs) {
  const m = Math.floor(secs/60);
  const s = Math.floor(secs%60).toString().padStart(2,'0');
  return `${m}:${s}`;
}

function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

function saveChars() {
  CharsIDB.save(S.chars); // async IndexedDB with localStorage fallback
  renderCharPhonePage();
}
function saveChats() {
  ChatsIDB.save(S.chats); // async IndexedDB, no localStorage quota limit
}
/** 收藏 — 存入 IndexedDB，突破 5 MB 限制 */
function saveFavorites() {
  FavoritesIDB.save(S.favorites || []);
}
/** 贴纸 — 存入 IndexedDB，支持 base64 图片 */
function saveStickers() {
  StickersIDB.save(S.stickers || []);
}
/** 世界书 — DexieKV 避免 localStorage 5 MB 限制 */
function saveWorldbooks() {
  DexieKV.set('worldbooks', S.worldbooks);
  // 同时写一份小副本到 localStorage 作快速读缓存
  try { localStorage.setItem('worldbooks', JSON.stringify(S.worldbooks)); } catch(e) {}
}
/** 设置 — DexieKV 作主存储，localStorage 兜底缓存 */
function saveSettings() {
  DexieKV.set('settings', S.settings);
  try { localStorage.setItem('settings', JSON.stringify(S.settings)); } catch(e) {}
}
function renderWechatIfVisible() { if (S.currentScreen === 'screen-wechat') renderWechat(); }

// ==================== PHOTO FRAME WIDGET ====================
function renderPhotoFrame() {
  for (let i = 0; i < 3; i++) {
    const slot = document.getElementById('pslot-' + i);
    if (!slot) continue;
    const photo = S.framePhotos[i];
    if (photo) {
      slot.innerHTML = `<img src="${photo}" alt="照片${i+1}" onerror="this.parentNode.innerHTML='<div class=\\'slot-empty\\'><div>⚠️</div><span>加载失败</span></div>'">`;
    } else {
      slot.innerHTML = `<div class="slot-empty"><div><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg></div><span>添加照片</span></div>`;
    }
  }
}

// ── Rain Signature Widget ──
function openRainSigEditor() {
  const isSunny = (typeof cloudState !== 'undefined') && cloudState === 2;
  const curRain = localStorage.getItem('rainSig') || localStorage.getItem('rainSignature') || '总有人穿过大雨拥抱你';
  const curSunny = localStorage.getItem('sunnySig') || '雨后初晴，所有的等待都值得';
  showModal(`
    <div style="padding:4px 0;">
      <div style="font-size:14px;font-weight:700;color:var(--text);margin-bottom:12px;">编辑签名</div>
      <div style="font-size:12px;color:var(--text2);margin-bottom:6px;">🌧️ 雨天签名</div>
      <textarea id="rain-sig-input" style="width:100%;height:60px;border:1px solid var(--border);border-radius:10px;padding:10px;font-size:13px;font-family:var(--font);resize:none;background:var(--bg);color:var(--text);outline:none;" placeholder="写下你的雨天签名…">${escHtml(curRain)}</textarea>
      <div style="font-size:12px;color:var(--text2);margin-top:10px;margin-bottom:6px;">☀️ 晴天签名</div>
      <textarea id="sunny-sig-input" style="width:100%;height:60px;border:1px solid var(--border);border-radius:10px;padding:10px;font-size:13px;font-family:var(--font);resize:none;background:var(--bg);color:var(--text);outline:none;" placeholder="写下你的晴天签名…">${escHtml(curSunny)}</textarea>
      <div style="display:flex;gap:8px;margin-top:12px;">
        <button class="btn btn-primary" style="flex:1;" onclick="saveRainSig()">保存</button>
        <button class="btn btn-secondary" style="flex:1;" onclick="closeModal()">取消</button>
      </div>
    </div>
  `);
}
function saveRainSig() {
  const rainVal = document.getElementById('rain-sig-input')?.value?.trim();
  const sunnyVal = document.getElementById('sunny-sig-input')?.value?.trim();
  if (rainVal) { localStorage.setItem('rainSig', rainVal); localStorage.setItem('rainSignature', rainVal); }
  if (sunnyVal) localStorage.setItem('sunnySig', sunnyVal);
  // Update display
  if (rainVal) { const d = document.getElementById('rain-sig-display'); if (d) d.textContent = rainVal; }
  if (sunnyVal) { const d = document.getElementById('sunny-sig-display'); if (d) d.textContent = sunnyVal; }
  if (typeof updateWeatherSignature === 'function') updateWeatherSignature();
  closeModal();
  showToast('签名已保存');
}
function loadRainSig() {
  const sig = localStorage.getItem('rainSig') || localStorage.getItem('rainSignature');
  if (sig) {
    const disp = document.getElementById('rain-sig-display');
    if (disp) disp.textContent = sig;
  }
  const sunnySig = localStorage.getItem('sunnySig');
  if (sunnySig) {
    const dispS = document.getElementById('sunny-sig-display');
    if (dispS) dispS.textContent = sunnySig;
  }
}

function openPhotoFrameManager(e) {
  if (e) e.stopPropagation();
  const photosHTML = [0,1,2].map(i => {
    const photo = S.framePhotos[i];
    return `
    <div style="background:var(--bg);border-radius:14px;padding:10px;border:1px solid var(--border);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <span style="font-size:12px;font-weight:600;color:var(--text);">相框 ${i+1}</span>
        ${photo ? `<button onclick="clearFramePhoto(${i})" style="font-size:11px;color:var(--red);background:none;border:none;cursor:pointer;">删除</button>` : ''}
      </div>
      ${photo ? `<img src="${photo}" style="width:100%;height:70px;object-fit:cover;border-radius:8px;margin-bottom:8px;" onerror="this.style.display='none'">` : '<div style="height:70px;background:linear-gradient(135deg,#ffe0ea,#ffd6f0);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:24px;margin-bottom:8px;">📷</div>'}
      <div style="display:flex;gap:6px;">
        <button class="btn btn-secondary" style="flex:1;font-size:11px;padding:6px;" onclick="importFramePhoto(${i})">📂 本地图片</button>
        <button class="btn btn-secondary" style="flex:1;font-size:11px;padding:6px;" onclick="urlFramePhoto(${i})">网络链接</button>
      </div>
    </div>`;
  }).join('');

  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">相框管理</div>
    <div style="display:flex;flex-direction:column;gap:10px;">${photosHTML}</div>
    <button class="btn btn-primary full-width" style="margin-top:12px;" onclick="closeModal()">完成</button>
  `);
}

function importFramePhoto(idx) {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = 'image/*';
  input.onchange = e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      S.framePhotos[idx] = reader.result;
      localStorage.setItem('framePhotos', JSON.stringify(S.framePhotos));
      renderPhotoFrame();
      closeModal();
      openPhotoFrameManager(null);
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

function urlFramePhoto(idx) {
  const url = prompt('请输入图片URL地址：');
  if (!url || !url.trim()) return;
  // Test if URL is valid-ish
  const trimmed = url.trim();
  S.framePhotos[idx] = trimmed;
  localStorage.setItem('framePhotos', JSON.stringify(S.framePhotos));
  renderPhotoFrame();
  closeModal();
  openPhotoFrameManager(null);
}

function clearFramePhoto(idx) {
  S.framePhotos[idx] = null;
  localStorage.setItem('framePhotos', JSON.stringify(S.framePhotos));
  renderPhotoFrame();
  closeModal();
  openPhotoFrameManager(null);
}

// ==================== CHARGING DETECTION ====================
navigator.getBattery?.().then(battery => {
  const onCharging = () => {
    if (battery.charging) {
      const anim = document.getElementById('charging-anim');
      anim.style.display = 'block';
      setTimeout(() => anim.style.display = 'none', 3000);
    }
  };
  battery.addEventListener('chargingchange', onCharging);
});

// Simulate charging detection via Page Visibility + device connection
window.addEventListener('visibilitychange', () => {
  if (!document.hidden && navigator.getBattery) {
    navigator.getBattery().then(b => {
      if (b.charging) {
        const anim = document.getElementById('charging-anim');
        anim.style.display = 'block';
        setTimeout(() => anim.style.display = 'none', 3000);
      }
    });
  }
});

// ==================== PRESET APP ====================
function renderPresets() {
  const list = document.getElementById('presets-list');
  const presets = S.aiPresets || [];
  if (presets.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg></div>
        <div class="empty-text">暂无预设。点击右上角"导入"添加SillyTavern预设文件（.json）</div>
      </div>
      <div style="margin-top:16px;padding:12px;background:var(--card);border-radius:12px;border:1px solid var(--border);">
        <div style="font-size:13px;color:var(--text2);line-height:1.6;">
          <b>支持的预设格式：</b><br>
          • SillyTavern 预设 JSON（包含 temperature, top_p, frequency_penalty 等参数）<br>
          • 支持 system_prompt 字段作为系统提示词模板<br>
          • 应用后将影响AI回复的风格和输出质量
        </div>
      </div>`;
    return;
  }
  list.innerHTML = presets.map(p => `
    <div class="wb-item" style="margin-bottom:10px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
        <div>
          <div class="wb-item-title">${escHtml(p.name)}</div>
          <div class="wb-item-meta">${p.description || '无描述'}</div>
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          ${S.activePresetId === p.id ? '<span style="font-size:11px;color:var(--primary);font-weight:600;">✓ 使用中</span>' : ''}
          <button class="btn btn-primary" style="font-size:12px;padding:6px 12px;" onclick="applyPreset('${p.id}')">应用</button>
          <button class="btn btn-danger" style="font-size:12px;padding:6px 12px;" onclick="deletePreset('${p.id}')">删除</button>
        </div>
      </div>
      <div style="font-size:11px;color:var(--text2);">
        temp:${p.temperature||'?'} top_p:${p.top_p||'?'} freq:${p.frequency_penalty||0}
        ${p.system_prompt ? ' | 含系统提示词' : ''}
      </div>
    </div>
  `).join('');
}

function importPreset() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = '.json';
  input.onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      // Parse SillyTavern preset format
      const preset = {
        id: 'preset_' + Date.now(),
        name: data.name || file.name.replace('.json',''),
        description: data.description || '',
        temperature: data.temperature ?? data.temp ?? 0.8,
        top_p: data.top_p ?? 1,
        top_k: data.top_k ?? 0,
        frequency_penalty: data.frequency_penalty ?? 0,
        presence_penalty: data.presence_penalty ?? 0,
        max_tokens: data.max_length || data.max_tokens || 2000,
        system_prompt: data.system_prompt || data.main_prompt || '',
        context_percentage: data.context_percentage || 85,
        raw: data // keep raw for reference
      };
      S.aiPresets.push(preset);
      localStorage.setItem('aiPresets', JSON.stringify(S.aiPresets));
      renderPresets();
      clog('info', `导入预设: ${preset.name}`);
      alert(`已导入预设：${preset.name}`);
    } catch (err) {
      alert('预设导入失败: ' + err.message);
    }
  };
  input.click();
}

function applyPreset(id) {
  const preset = S.aiPresets.find(p => p.id === id);
  if (!preset) return;
  // Apply preset parameters to settings
  S.settings.temperature = preset.temperature;
  S.settings.maxTokens = preset.max_tokens;
  S.activePresetId = id;
  localStorage.setItem('activePresetId', id);
  saveSettings();
  // If preset has system_prompt, store it as base system prompt
  if (preset.system_prompt) {
    S.settings.baseSystemPrompt = preset.system_prompt;
    saveSettings();
  }
  renderPresets();
  clog('info', `已应用预设: ${preset.name}`);
  alert(`已应用预设：${preset.name}\n温度:${preset.temperature} | 最大Token:${preset.max_tokens}`);
}

function deletePreset(id) {
  if (!confirm('确认删除此预设？')) return;
  S.aiPresets = S.aiPresets.filter(p => p.id !== id);
  localStorage.setItem('aiPresets', JSON.stringify(S.aiPresets));
  if (S.activePresetId === id) { S.activePresetId = null; localStorage.removeItem('activePresetId'); }
  renderPresets();
}

// ==================== FONT APP ====================
function renderFonts() {
  const list = document.getElementById('fonts-list');
  const fonts = S.fontPresets || [];
  const activeName = fonts.find(f => f.id === S.activeFontId)?.name || '';
  list.innerHTML = `
    <div style="margin-bottom:12px;padding:12px;background:var(--card);border-radius:12px;border:1px solid var(--border);">
      <div style="font-size:13px;color:var(--text2);margin-bottom:6px;">输入Google Fonts链接或字体文件直链(.ttf/.woff2)，保存后点击应用即可切换全局字体</div>
      ${S.activeFontId ? `<div style="margin-bottom:8px;padding:6px 10px;background:rgba(79,184,176,0.1);border-radius:8px;font-size:12px;color:var(--primary);">当前字体：${escHtml(activeName)}</div>` : ''}
      <input id="font-url-input" class="input-field" placeholder="https://fonts.googleapis.com/css2?family=..." oninput="previewFont(this.value)">
      <input id="font-name-input" class="input-field" style="margin-top:6px;" placeholder="预设名称（例如：优雅衬线体）">
      <div id="font-preview-area" style="margin-top:8px;padding:12px;background:var(--bg);border-radius:8px;font-size:18px;min-height:48px;border:1px dashed var(--border);">
        <span id="font-preview-text" style="font-family:inherit;">我是字体预览文字 Hello World 123</span>
      </div>
      <div style="display:flex;gap:8px;margin-top:8px;">
        <button class="btn btn-primary" style="flex:2;" onclick="saveFontPreset()">保存字体预设</button>
        ${S.activeFontId ? `<button class="btn btn-secondary" style="flex:1;" onclick="resetFontPreset()">恢复默认</button>` : ''}
      </div>
    </div>
    ${fonts.length === 0 ? '<div class="empty-state"><div class="empty-icon"><svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="10" y="2" width="4" height="20" rx="2"/><rect x="2" y="2" width="20" height="4" rx="2"/></svg></div><div class="empty-text">暂无字体预设<br><span style="font-size:12px;">填写链接后保存即可添加</span></div></div>' :
      fonts.map(f => `
        <div class="wb-item" style="margin-bottom:8px;${f.id === S.activeFontId ? 'border:1.5px solid var(--primary);background:rgba(79,184,176,0.06);' : ''}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <div style="flex:1;min-width:0;">
              <div class="wb-item-title" style="display:flex;align-items:center;gap:6px;">
                ${escHtml(f.name)}
                ${f.id === S.activeFontId ? '<span style="font-size:10px;background:var(--primary);color:#fff;padding:1px 6px;border-radius:8px;">使用中</span>' : ''}
              </div>
              <div style="font-size:14px;color:var(--text2);margin-top:4px;font-family:${escHtml(f.fontFamily||'inherit')};">预览文字 Hello 123 你好</div>
              <div style="font-size:10px;color:var(--text2);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:0.6;">${escHtml(f.url||'')}</div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;">
              <button class="btn btn-primary" style="font-size:12px;padding:5px 10px;" onclick="applyFontPreset('${f.id}')">${f.id === S.activeFontId ? '重新应用' : '应用'}</button>
              <button class="btn btn-danger" style="font-size:12px;padding:5px 10px;" onclick="deleteFontPreset('${f.id}')">删除</button>
            </div>
          </div>
        </div>
      `).join('')
    }
  `;
}

function previewFont(url) {
  if (!url || !url.trim()) return;
  const existing = document.getElementById('preview-font-link');
  if (existing) existing.remove();
  let fontFamily = 'PreviewFont';
  if (url.match(/\.(ttf|otf|woff|woff2)(\?|$)/i)) {
    // Direct font file URL — inject @font-face
    const nameInput = document.getElementById('font-name-input');
    fontFamily = (nameInput?.value?.trim() || 'PreviewFont').replace(/\s+/g, '_');
    const style = document.createElement('style');
    style.id = 'preview-font-link';
    style.textContent = `@font-face { font-family: '${fontFamily}'; src: url('${url}'); }`;
    document.head.appendChild(style);
  } else if (url.startsWith('http')) {
    // Google Fonts or other CSS link
    const link = document.createElement('link');
    link.id = 'preview-font-link';
    link.rel = 'stylesheet';
    link.href = url;
    document.head.appendChild(link);
    const gMatch = url.match(/family=([^:&+]+)/);
    if (gMatch) fontFamily = gMatch[1].replace(/\+/g, ' ').split(':')[0].trim();
  }
  const preview = document.getElementById('font-preview-text');
  if (preview) {
    setTimeout(() => {
      preview.style.fontFamily = `'${fontFamily}', sans-serif`;
    }, 600);
  }
}

function saveFontPreset() {
  const url = document.getElementById('font-url-input')?.value?.trim();
  const name = document.getElementById('font-name-input')?.value?.trim();
  if (!url || !name) { alert('请填写字体链接和名称'); return; }
  // Try to extract font-family from Google Fonts URL
  let fontFamily = 'CustomFont_' + Date.now();
  const gMatch = url.match(/family=([^:&+]+)/);
  if (gMatch) {
    fontFamily = gMatch[1].replace(/\+/g, ' ').split(':')[0].trim();
  } else if (url.match(/\.(ttf|otf|woff|woff2)(\?|$)/i)) {
    // Direct font file — use the preset name as font-family
    fontFamily = name.replace(/\s+/g, '_');
  }
  const preset = { id: 'font_' + Date.now(), name, url, fontFamily };
  S.fontPresets.push(preset);
  localStorage.setItem('fontPresets', JSON.stringify(S.fontPresets));
  // Clear inputs
  const urlInput = document.getElementById('font-url-input');
  const nameInput = document.getElementById('font-name-input');
  if (urlInput) urlInput.value = '';
  if (nameInput) nameInput.value = '';
  renderFonts();
  showToast(`字体预设「${name}」已保存`);
  clog('info', `字体预设已保存: ${name} (${fontFamily})`);
}

function applyFontPreset(id) {
  const f = S.fontPresets.find(p => p.id === id);
  if (!f) return;
  // Load font stylesheet
  const existing = document.getElementById('active-font-link');
  if (existing) existing.remove();
  const link = document.createElement('link');
  link.id = 'active-font-link';
  link.rel = 'stylesheet';
  link.href = f.url;
  document.head.appendChild(link);
  // Wait a tick for font to load, then apply everywhere
  setTimeout(() => {
    const fontVal = `'${f.fontFamily}', sans-serif`;
    // 1. CSS variable (affects var(--font) usages)
    document.documentElement.style.setProperty('--font', fontVal);
    // 2. Directly set on phone-inner so ALL text inside the phone switches
    const phoneInner = document.getElementById('phone-inner');
    if (phoneInner) phoneInner.style.fontFamily = fontVal;
    // 3. Also set on body for any outside-phone text
    document.body.style.fontFamily = fontVal;
    // 4. Inject a style tag to override all font-family rules inside #phone-inner
    let fontOverrideStyle = document.getElementById('font-override-style');
    if (!fontOverrideStyle) {
      fontOverrideStyle = document.createElement('style');
      fontOverrideStyle.id = 'font-override-style';
      document.head.appendChild(fontOverrideStyle);
    }
    fontOverrideStyle.textContent = `
      #phone-inner, #phone-inner * {
        font-family: '${f.fontFamily}', sans-serif !important;
      }
    `;
    showToast(`已应用字体「${f.name}」`);
  }, 600);
  S.activeFontId = id;
  localStorage.setItem('activeFontId', id);
  localStorage.setItem('activeFontUrl', f.url);
  localStorage.setItem('activeFontFamily', f.fontFamily);
  renderFonts();
  clog('info', `已应用字体: ${f.name}`);
}

function addFontPreset() {
  // Focus the font URL input
  const el = document.getElementById('font-url-input');
  if (el) el.focus();
}

function goToForumPost(postId) {
  openApp('forum');
  // Scroll to the post after render
  setTimeout(() => {
    const posts = document.querySelectorAll('#forum-list .forum-post');
    const all = S.forumPosts;
    const idx = all.findIndex(p => p.id === postId);
    if (idx >= 0 && posts[idx]) {
      posts[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
      posts[idx].style.outline = '2px solid var(--primary)';
      setTimeout(() => { if (posts[idx]) posts[idx].style.outline = ''; }, 2000);
    }
  }, 200);
}

function deleteFontPreset(id) {
  S.fontPresets = S.fontPresets.filter(f => f.id !== id);
  localStorage.setItem('fontPresets', JSON.stringify(S.fontPresets));
  if (S.activeFontId === id) { S.activeFontId = null; localStorage.removeItem('activeFontId'); }
  renderFonts();
}

function resetFontPreset() {
  // Remove override style
  const override = document.getElementById('font-override-style');
  if (override) override.remove();
  // Remove active font link
  const link = document.getElementById('active-font-link');
  if (link) link.remove();
  // Reset CSS variable to default
  document.documentElement.style.setProperty('--font', "'Noto Sans SC', sans-serif");
  const phoneInner = document.getElementById('phone-inner');
  if (phoneInner) phoneInner.style.fontFamily = '';
  document.body.style.fontFamily = '';
  S.activeFontId = null;
  localStorage.removeItem('activeFontId');
  localStorage.removeItem('activeFontUrl');
  localStorage.removeItem('activeFontFamily');
  showToast('已恢复默认字体');
  renderFonts();
}
// ==================== GROUP CHAT ====================
function saveGroups() {
  DexieKV.set('groups', S.groups);
  try { localStorage.setItem('groups', JSON.stringify(S.groups)); } catch(e) {}
}
function saveGroupChats() {
  DexieKV.set('groupChats', S.groupChats);
  try { localStorage.setItem('groupChats', JSON.stringify(S.groupChats)); } catch(e) {}
}

function openCreateGroupChat() {
  if (S.chars.length < 2) {
    showModal(`
      <div class="modal-handle"></div>
      <div class="modal-title">建群聊</div>
      <div style="font-size:13px;color:var(--text2);text-align:center;padding:20px 0;">至少需要 2 个角色才能建群<br>请先创建或导入更多角色</div>
      <button class="btn btn-primary full-width" onclick="closeModal()">知道了</button>
    `);
    return;
  }
  // Render char selection UI
  const charCheckboxes = S.chars.map(c => {
    const av = c.avatar ? `<img src="${c.avatar}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">` : getEmojiAvatar(c.name);
    return `<div class="group-member-tag" id="grp-sel-${c.id}" onclick="toggleGroupMember('${c.id}')">
      <div style="width:24px;height:24px;border-radius:50%;overflow:hidden;flex-shrink:0;background:var(--primary2);display:flex;align-items:center;justify-content:center;font-size:11px;">${av}</div>
      <span>${escHtml(c.name)}</span>
    </div>`;
  }).join('');
  
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">发起群聊</div>
    <div style="font-size:12px;color:var(--text2);margin-bottom:4px;">你（${escHtml(S.settings.userName || '我')}）将作为群成员参与</div>
    <div style="font-size:12px;font-weight:600;color:var(--text);margin-bottom:8px;">选择角色成员（至少2个）：</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;" id="group-member-selector">
      ${charCheckboxes}
    </div>
    <div style="margin-bottom:10px;">
      <label style="font-size:12px;color:var(--text2);">群聊名称（可留空）</label>
      <input id="group-name-input" class="input-field" placeholder="群聊名称..." style="margin-top:4px;">
    </div>
    <div id="group-create-err" style="font-size:12px;color:var(--red);min-height:16px;"></div>
    <button class="btn btn-primary full-width mt8" onclick="confirmCreateGroup()">创建群聊</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
  // Track selections
  window._groupSelections = new Set();
}

function toggleGroupMember(charId) {
  const el = document.getElementById('grp-sel-' + charId);
  if (!el) return;
  if (window._groupSelections.has(charId)) {
    window._groupSelections.delete(charId);
    el.classList.remove('selected');
  } else {
    window._groupSelections.add(charId);
    el.classList.add('selected');
  }
}

function confirmCreateGroup() {
  const sel = [...(window._groupSelections || [])];
  if (sel.length < 2) {
    document.getElementById('group-create-err').textContent = '请至少选择 2 个角色';
    return;
  }
  const nameInput = document.getElementById('group-name-input')?.value?.trim();
  const memberNames = sel.map(id => S.chars.find(c => c.id === id)?.name || '').filter(Boolean);
  const groupName = nameInput || memberNames.slice(0, 3).join('、') + '的群聊';
  
  const group = {
    id: 'grp_' + Date.now(),
    name: groupName,
    memberIds: sel,
    createdAt: Date.now(),
    unread: 0,
  };
  S.groups.push(group);
  saveGroups();
  closeModal();
  openGroupChat(group.id);
}

function openGroupChat(groupId) {
  const g = S.groups.find(g => g.id === groupId);
  if (!g) return;
  S.currentGroupId = groupId;
  // Clear unread
  g.unread = 0;
  saveGroups();
  
  document.getElementById('group-chat-name').textContent = g.name;
  const members = (g.memberIds || []).map(id => S.chars.find(c => c.id === id)).filter(Boolean);
  document.getElementById('group-chat-count').textContent = `${members.length + 1}人（含我）`;
  
  showScreen('screen-group-chat');
  
  // Render member bar
  renderGroupMemberBar(g, members);
  
  if (!S.groupChats[groupId]) S.groupChats[groupId] = [];
  
  // Add greeting sys msg if first time
  if (S.groupChats[groupId].length === 0) {
    S.groupChats[groupId].push({ type: 'sys', content: `群聊「${g.name}」已创建，成员：${S.settings.userName || '我'}、${members.map(c => c.name).join('、')}`, ts: Date.now() });
    saveGroupChats();
  }
  
  renderGroupMessages();
}

function renderGroupMemberBar(g, members) {
  const bar = document.getElementById('group-member-bar');
  if (!bar) return;
  // User pill
  let html = `<span style="font-size:11px;color:var(--text2);margin-right:4px;flex-shrink:0;">成员：</span>`;
  const _barMyName = S.settings.userName || '我';
  const _barMyAvatar = S.settings.globalMyAvatar;
  const _barAvatarHtml = _barMyAvatar ? `<img src="${_barMyAvatar}" style="width:16px;height:16px;border-radius:50%;object-fit:cover;vertical-align:middle;">` : '😊';
  html += `<span style="font-size:11px;background:linear-gradient(135deg,var(--primary),var(--accent));color:#fff;border-radius:20px;padding:3px 8px;flex-shrink:0;">${_barAvatarHtml} ${escHtml(_barMyName)}</span> `;
  html += members.map(c => {
    const av = c.avatar ? `<img src="${c.avatar}" style="width:16px;height:16px;border-radius:50%;object-fit:cover;vertical-align:middle;">` : `<span>${getEmojiAvatar(c.name)}</span>`;
    return `<span style="font-size:11px;background:var(--card);border:1px solid var(--border);border-radius:20px;padding:3px 8px;flex-shrink:0;cursor:pointer;" onclick="showGroupMemberInfo('${c.id}')">${av} ${escHtml(c.name)}</span>`;
  }).join('');
  bar.innerHTML = html;
}

function showGroupMemberInfo(charId) {
  const c = S.chars.find(c => c.id === charId);
  if (!c) return;
  const av = c.avatar ? `<img src="${c.avatar}" style="width:64px;height:64px;border-radius:50%;object-fit:cover;">` : `<div style="width:64px;height:64px;border-radius:50%;background:var(--primary2);display:flex;align-items:center;justify-content:center;font-size:28px;">${getEmojiAvatar(c.name)}</div>`;
  showModal(`
    <div class="modal-handle"></div>
    <div style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px 0;">
      ${av}
      <div style="font-size:17px;font-weight:700;color:var(--text);">${escHtml(c.name)}</div>
      ${c.persona ? `<div style="font-size:12px;color:var(--text2);text-align:center;max-height:80px;overflow:auto;line-height:1.6;">${escHtml(c.persona.substring(0,200))}</div>` : ''}
    </div>
    <button class="btn btn-primary full-width" onclick="closeModal();openChat('${c.id}')">💬 单独聊天</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">关闭</button>
  `);
}

function renderGroupMessages() {
  const groupId = S.currentGroupId;
  const g = S.groups.find(g => g.id === groupId);
  if (!g) return;
  const msgs = S.groupChats[groupId] || [];
  const container = document.getElementById('group-chat-messages');
  if (!container) return;
  
  const members = (g.memberIds || []).map(id => S.chars.find(c => c.id === id)).filter(Boolean);
  const memberMap = {};
  members.forEach(c => { memberMap[c.id] = c; });
  
  container.innerHTML = msgs.map((msg, i) => {
    if (msg.type === 'sys') {
      return `<div class="sys-msg">${escHtml(msg.content)}</div>`;
    }
    const isOut = msg.role === 'user';
    let avatarHtml, senderName;
    const _myDisplayName = S.settings.userName || '我';
    if (isOut) {
      const _myGlobalAvatar = S.settings.globalMyAvatar;
      avatarHtml = _myGlobalAvatar ? `<img src="${_myGlobalAvatar}" alt="">` : '<svg viewBox="0 0 24 24" width="36" height="36"><circle cx="12" cy="12" r="12" fill="#4fb8b0"/><circle cx="12" cy="9" r="4" fill="#fff"/><ellipse cx="12" cy="21" rx="7" ry="4.5" fill="#fff"/></svg>';
      senderName = _myDisplayName;
    } else {
      const c = memberMap[msg.charId] || { name: msg.senderName || '?', avatar: null };
      avatarHtml = c.avatar ? `<img src="${c.avatar}" alt="">` : getEmojiAvatar(c.name);
      senderName = c.name || msg.senderName || '?';
    }
    
    let bubbleContent = '';
    if (msg.type === 'img') {
      bubbleContent = `<div class="msg-img"><img src="${msg.content}" alt="图片"></div>`;
    } else {
      bubbleContent = isOut ? escHtml(msg.content || '').replace(/\n/g,'<br>') : renderMarkdown(msg.content || '');
    }
    
    return `<div class="message-row ${isOut ? 'outgoing' : 'incoming'} fade-in">
      <div class="msg-bubble-wrap">
        <div class="msg-avatar">${avatarHtml}</div>
        <div style="min-width:0;max-width:calc(100% - 50px);">
          ${!isOut ? `<div class="group-msg-sender">${escHtml(senderName)}</div>` : ''}
          <div class="msg-bubble">${bubbleContent}</div>
        </div>
      </div>
      <span class="msg-time">${formatTime(msg.ts)}</span>
    </div>`;
  }).join('');
  
  setTimeout(() => { container.scrollTop = container.scrollHeight; }, 50);
}

function sendGroupMsg() {
  const input = document.getElementById('group-chat-input');
  const text = input.value.trim();
  if (!text || !S.currentGroupId) return;
  
  input.value = '';
  input.style.height = 'auto';
  
  if (!S.groupChats[S.currentGroupId]) S.groupChats[S.currentGroupId] = [];
  S.groupChats[S.currentGroupId].push({ role: 'user', content: text, ts: Date.now() });
  saveGroupChats();
  renderGroupMessages();
  
  // Close extra menu
  document.getElementById('group-extra-menu').style.display = 'none';
}

function groupChatKeyDown(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendGroupMsg(); }
}

function toggleGroupExtraMenu() {
  const el = document.getElementById('group-extra-menu');
  if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

async function triggerGroupAI() {
  const groupId = S.currentGroupId;
  const g = S.groups.find(g => g.id === groupId);
  if (!g) return;
  
  if (!S.settings.apiUrl || !S.settings.apiKey) {
    if (!S.groupChats[groupId]) S.groupChats[groupId] = [];
    S.groupChats[groupId].push({ type: 'sys', content: '请先在设置中配置API', ts: Date.now() });
    renderGroupMessages(); return;
  }
  
  const members = (g.memberIds || []).map(id => S.chars.find(c => c.id === id)).filter(Boolean);
  if (members.length === 0) return;
  
  // Each member responds in turn
  for (const char of members) {
    await getGroupAIResponse(groupId, char);
  }
}

async function getGroupAIResponse(groupId, char) {
  const g = S.groups.find(g => g.id === groupId);
  if (!g) return;
  const msgs = S.groupChats[groupId] || [];
  const members = (g.memberIds || []).map(id => S.chars.find(c => c.id === id)).filter(Boolean);
  
  // Show "正在输入" in group header status
  const groupStatusEl = document.getElementById('group-chat-count');
  if (groupStatusEl) groupStatusEl.textContent = `${char.name} 正在输入…`;
  
  // Build system prompt for this char in group context
  const otherMembers = members.filter(m => m.id !== char.id).map(m => m.name).join('、');
  const _gcUserName = S.settings.userName || '用户';
  let sysPrompt = '';
  if (S.settings.baseSystemPrompt) sysPrompt += S.settings.baseSystemPrompt + '\n\n';
  sysPrompt += `你正在参与一个微信群聊。群聊成员：${_gcUserName}（用户）、${members.map(m=>m.name).join('、')}。\n`;
  sysPrompt += `你的身份是"${char.name}"，角色设定如下：\n${char.persona || ''}\n\n`;
  sysPrompt += `【重要】群聊中"${_gcUserName}"指代正在和你们聊天的用户本人，请始终将其识别为对方，不可将其当作第三方角色。\n`;
  // Inject global worldbooks
  const gwbTexts = S.worldbooks.filter(w => w.isGlobal).flatMap(w => (w.entries||[]).filter(e=>e.enabled!==false).map(e=>e.content)).join('\n');
  if (gwbTexts) sysPrompt += `\n【世界书设定——必须严格遵守】\n${gwbTexts}\n\n`;
  sysPrompt += `规则：
1. 以"${char.name}"的身份说话，只输出你说的话（纯对话内容）。
2. 群聊中可以自然提到其他成员的名字，但禁止使用【名字】或@【名字】格式，直接写名字即可（例如：李月，你说得对！）。
3. 禁止输出动作描写、括号内容、旁白等非对话内容。
4. 禁止输出"（微笑）"、"*点头*"、"【...】"等任何括号或星号包裹的动作。
5. 口语化自然，符合角色性格，中文回复，一般1-3句话。`;

  // Show typing
  const container = document.getElementById('group-chat-messages');
  const typingId = 'gtyping_' + Date.now();
  const avatarHtml = char.avatar ? `<img src="${char.avatar}" alt="">` : getEmojiAvatar(char.name);
  if (container) {
    const td = document.createElement('div');
    td.id = typingId;
    td.className = 'message-row incoming fade-in';
    td.innerHTML = `
      <div class="msg-bubble-wrap">
        <div class="msg-avatar">${avatarHtml}</div>
        <div>
          <div class="group-msg-sender">${escHtml(char.name)}</div>
          <div class="msg-bubble"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>
        </div>
      </div>`;
    container.appendChild(td);
    container.scrollTop = container.scrollHeight;
  }
  
  const limit = 20;
  // 将群聊历史构建为合法的交替消息格式
  // 关键修复：多个AI角色连续发言会产生多条连续 assistant 消息，
  // 许多 API 不允许这种情况，需要合并连续同角色消息
  const rawMsgs = msgs.slice(-limit).filter(m => m.type !== 'sys');
  const history = [];
  for (const m of rawMsgs) {
    const role = m.role === 'user' ? 'user' : 'assistant';
    const prefix = m.role === 'user'
      ? `[${_gcUserName}]: `
      : `[${m.senderName || char.name}]: `;
    const content = prefix + (m.type === 'img' ? '[图片]' : (m.content || ''));
    if (history.length > 0 && history[history.length - 1].role === role) {
      // 合并连续同角色消息，避免 API 报错
      history[history.length - 1].content += '\n' + content;
    } else {
      history.push({ role, content });
    }
  }
  // 确保第一条消息是 user（部分 API 要求必须以 user 开头）
  if (history.length > 0 && history[0].role === 'assistant') {
    history.unshift({ role: 'user', content: '[系统] 群聊开始' });
  }
  
  const payload = {
    model: S.settings.apiModel || 'gpt-4o',
    messages: [{ role: 'system', content: sysPrompt }, ...history],
    max_tokens: S.settings.maxTokens || 800,
    temperature: S.settings.temperature || 0.9,
    stream: true
  };
  
  try {
    const baseUrl = (S.settings.apiUrl || '').replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify(payload)
    });
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    
    const msgObj = { role: 'assistant', charId: char.id, senderName: char.name, content: '', ts: Date.now() };
    S.groupChats[groupId].push(msgObj);
    
    // Remove typing
    document.getElementById(typingId)?.remove();
    
    // Stream
    const reader = resp.body.getReader();
    const decoder = new TextDecoder();
    let buf = '';
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      const lines = buf.split('\n');
      buf = lines.pop();
      for (const line of lines) {
        if (!line.startsWith('data: ')) continue;
        const d = line.slice(6).trim();
        if (d === '[DONE]') break;
        try {
          const j = JSON.parse(d);
          const delta = j.choices?.[0]?.delta?.content || '';
          if (delta) {
            msgObj.content += delta;
            renderGroupMessages();
          }
        } catch {}
      }
    }
    
    // ── 清理AI群聊回复：去除动作描写和错误@格式 ──
    if (msgObj.content) {
      // 去掉 *动作* 、（动作）、【标签】等
      let cleaned = msgObj.content
        .replace(/\*[^*\n]+\*/g, '')
        .replace(/（[^）\n]+）/g, '')
        .replace(/\([^\)\n]{1,40}\)/g, '')
        .replace(/【[^】\n]+】/g, '')
        .replace(/\[[^\]\n]+\]/g, '');
      // 修复 @【名字】 → 直接使用名字
      cleaned = cleaned.replace(/@【([^】]+)】/g, '$1');
      cleaned = cleaned.replace(/@\[([^\]]+)\]/g, '$1');
      // 去掉 @{{user}} 等残留
      cleaned = cleaned.replace(/@\{\{[^}]+\}\}/g, '');
      msgObj.content = cleaned.replace(/\n{3,}/g, '\n\n').trim();
    }

    // Update group unread if not viewing
    if (S.currentScreen !== 'screen-group-chat' || S.currentGroupId !== groupId) {
      const gi = S.groups.findIndex(g => g.id === groupId);
      if (gi >= 0) { S.groups[gi].unread = (S.groups[gi].unread || 0) + 1; saveGroups(); }
    }
    saveGroupChats();
    renderGroupMessages();
    renderWechatIfVisible();
    // Restore group member count in header
    if (groupStatusEl) {
      const g2 = S.groups.find(g => g.id === groupId);
      const mems = (g2?.memberIds||[]).map(id => S.chars.find(c=>c.id===id)).filter(Boolean);
      groupStatusEl.textContent = `${mems.length + 1}人（含我）`;
    }
  } catch (err) {
    document.getElementById(typingId)?.remove();
    if (groupStatusEl) {
      const g2 = S.groups.find(g => g.id === groupId);
      const mems = (g2?.memberIds||[]).map(id => S.chars.find(c=>c.id===id)).filter(Boolean);
      groupStatusEl.textContent = `${mems.length + 1}人（含我）`;
    }
    S.groupChats[groupId].push({ type: 'sys', content: `⚠️ ${char.name} 回复失败: ${err.message}`, ts: Date.now() });
    saveGroupChats();
    renderGroupMessages();
  }
}

function clearGroupChat() {
  if (!S.currentGroupId) return;
  if (!confirm('确认清空此群聊记录？')) return;
  S.groupChats[S.currentGroupId] = [];
  saveGroupChats();
  renderGroupMessages();
  document.getElementById('group-extra-menu').style.display = 'none';
}

function exportGroupChat() {
  const groupId = S.currentGroupId;
  const g = S.groups.find(g => g.id === groupId);
  if (!g) return;
  const msgs = S.groupChats[groupId] || [];
  let txt = `群聊「${g.name}」聊天记录\n导出时间：${new Date().toLocaleString()}\n${'='.repeat(40)}\n`;
  msgs.forEach(m => {
    if (m.type === 'sys') { txt += `[系统] ${m.content}\n`; return; }
    const sender = m.role === 'user' ? (S.settings.userName || '我') : (m.senderName || '?');
    txt += `[${formatTime(m.ts)}] ${sender}:\n${m.content || '[图片]'}\n\n`;
  });
  const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = `群聊_${g.name}.txt`; a.click();
  URL.revokeObjectURL(url);
  document.getElementById('group-extra-menu').style.display = 'none';
}

function groupSendImg() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = 'image/*';
  input.onchange = e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (!S.groupChats[S.currentGroupId]) S.groupChats[S.currentGroupId] = [];
      S.groupChats[S.currentGroupId].push({ role: 'user', type: 'img', content: reader.result, ts: Date.now() });
      saveGroupChats(); renderGroupMessages();
    };
    reader.readAsDataURL(file);
  };
  input.click();
  document.getElementById('group-extra-menu').style.display = 'none';
}

function showGroupInfo() {
  const g = S.groups.find(g => g.id === S.currentGroupId);
  if (!g) return;
  const members = (g.memberIds || []).map(id => S.chars.find(c => c.id === id)).filter(Boolean);
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">${escHtml(g.name)}</div>
    <div style="font-size:12px;color:var(--text2);margin-bottom:12px;">群成员 ${members.length + 1} 人</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
      <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
        <div style="width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--accent));display:flex;align-items:center;justify-content:center;font-size:20px;">😊</div>
        <span style="font-size:10px;color:var(--text2);">${escHtml(S.settings.userName || '我')}</span>
      </div>
      ${members.map(c => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
        <div style="width:44px;height:44px;border-radius:50%;overflow:hidden;background:var(--primary2);display:flex;align-items:center;justify-content:center;font-size:20px;">
          ${c.avatar ? `<img src="${c.avatar}" style="width:100%;height:100%;object-fit:cover;">` : getEmojiAvatar(c.name)}
        </div>
        <span style="font-size:10px;color:var(--text2);">${escHtml(c.name)}</span>
      </div>`).join('')}
    </div>
    <button class="btn btn-danger full-width" onclick="disbandGroup();closeModal()">解散群聊</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">关闭</button>
  `);
}

function disbandGroup() {
  if (!S.currentGroupId) return;
  if (!confirm('确认解散群聊？')) return;
  S.groups = S.groups.filter(g => g.id !== S.currentGroupId);
  delete S.groupChats[S.currentGroupId];
  saveGroups(); saveGroupChats();
  goBack('screen-wechat');
  renderWechat();
}

// ==================== USER IDENTITY CODE ====================
function getOrCreateUserCode() {
  let code = localStorage.getItem('userIdentityCode');
  if (!code) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    code = Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    localStorage.setItem('userIdentityCode', code);
  }
  return code;
}

function renderIdentityScreen() {
  const code = getOrCreateUserCode();
  // Format as XXXX-XXXX
  const display = code.substring(0, 4) + '-' + code.substring(4);
  const codeEl = document.getElementById('my-identity-code');
  if (codeEl) codeEl.textContent = display;
  renderLinkedFriends();
}

function refreshIdentity() {
  // Re-render, code stays the same
  renderIdentityScreen();
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">重置身份码</div>
    <div style="font-size:13px;color:var(--text2);margin-bottom:16px;">重置后旧身份码失效，好友需重新连接。确定重置？</div>
    <button class="btn btn-danger full-width" onclick="doResetIdentityCode()">确定重置</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
}

function doResetIdentityCode() {
  localStorage.removeItem('userIdentityCode');
  closeModal();
  renderIdentityScreen();
}

function copyIdentityCode() {
  const code = getOrCreateUserCode();
  const display = code.substring(0, 4) + '-' + code.substring(4);
  if (navigator.clipboard) {
    navigator.clipboard.writeText(display).then(() => showToastInfo('已复制', '身份码已复制到剪贴板'));
  } else {
    prompt('复制此身份码：', display);
  }
}

function shareMyProfile() {
  const code = getOrCreateUserCode();
  const display = code.substring(0, 4) + '-' + code.substring(4);
  const peerReady = myPeer && !myPeer.destroyed && myPeer.open;
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">分享我的身份码</div>
    <div style="font-size:11px;color:var(--text2);margin-bottom:12px;">把下方身份码发给好友，好友输入后即可直接 P2P 连接</div>
    <div style="background:linear-gradient(135deg,var(--primary),var(--accent));padding:20px;border-radius:16px;text-align:center;margin-bottom:12px;">
      <div style="font-size:32px;font-weight:700;color:#fff;letter-spacing:6px;font-family:monospace;">${display}</div>
      <div style="font-size:11px;color:rgba(255,255,255,0.75);margin-top:6px;">你的专属身份码</div>
    </div>
    <div style="font-size:11px;color:${peerReady ? '#4cd964' : '#ff9f0a'};text-align:center;margin-bottom:10px;">
      ${peerReady ? '联机已就绪，等待好友连接' : '正在初始化联机服务...'}
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-primary" style="flex:1;" onclick="copyIdentityCode()">复制</button>
      <button class="btn btn-secondary" style="flex:1;" onclick="closeModal()">关闭</button>
    </div>
  `);
}

// copyShareCode removed - now using identity code directly via PeerJS

// ==================== P2P PEER CONNECTION ====================
let myPeer = null;
let peerConnections = {};

function buildProfile() {
  return {
    v: 2,
    code: getOrCreateUserCode(),
    name: localStorage.getItem('myNickname') || '用户',
    chars: S.chars.map(c => ({
      id: c.id, name: c.name, persona: c.persona || '',
      avatar: c.avatar || null, greeting: c.greeting || ''
    })),
    novels: S.novels.map(n => ({
      id: n.id, title: n.title, desc: n.desc || '', genre: n.genre || '',
      cover: n.cover || '', author: n.author || '用户',
      chapters: (n.chapters || []).map(ch => ({ title: ch.title, content: (ch.content || '').substring(0, 5000) }))
    }))
  };
}

function codeTopeerId(code) {
  return 'aismphone-' + code.replace(/[\s\-]/g, '').toLowerCase();
}

function setPeerStatus(msg, color) {
  const el = document.getElementById('peer-status');
  if (el) { el.textContent = msg; el.style.color = color || ''; }
}

// ── PeerJS 按需加载 ──
// PeerJS 只在 P2P 功能真正被调用时才动态加载，避免无条件引入无完整性校验的第三方脚本。
// 使用 cdnjs 提供带 integrity 校验的版本；若加载失败则降级到 unpkg 并提示用户。
let _peerJsLoading = false;
let _peerJsLoaded = false;

function _loadPeerJs(callback) {
  if (_peerJsLoaded) { callback(true); return; }
  if (_peerJsLoading) { setTimeout(() => _loadPeerJs(callback), 200); return; }
  _peerJsLoading = true;
  setPeerStatus('正在加载联机库...', '#ff9f0a');

  const CDNJS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js';
  const CDNJS_INTEGRITY = 'sha512-0M/bBiAoXzJPgHovClDCFZIbDPMoRjpSTYSbkB0AkBqw1yBY3tPnBJAKvJP8ZRWqXH1xFMcRz9ioENXMlmLQ==';
  const FALLBACK_URL = 'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';

  function tryLoad(url, integrity, fallbackFn) {
    const s = document.createElement('script');
    s.src = url;
    s.crossOrigin = 'anonymous';
    if (integrity) s.integrity = integrity;
    s.onload = () => {
      _peerJsLoaded = true;
      _peerJsLoading = false;
      callback(true);
    };
    s.onerror = () => {
      document.head.removeChild(s);
      if (fallbackFn) { fallbackFn(); } else {
        _peerJsLoading = false;
        setPeerStatus('联机库加载失败，请检查网络', '#ff3b30');
        callback(false);
      }
    };
    document.head.appendChild(s);
  }

  tryLoad(CDNJS_URL, CDNJS_INTEGRITY, () => {
    // cdnjs 失败时降级到 unpkg（无 integrity，仅作容错）
    tryLoad(FALLBACK_URL, null, null);
  });
}

function initPeer() {
  const code = getOrCreateUserCode();
  const peerId = codeTopeerId(code);

  _loadPeerJs((ok) => {
    if (!ok || typeof Peer === 'undefined') {
      setPeerStatus('联机库加载失败，请检查网络后重试', '#ff3b30');
      return;
    }
    _initPeerCore(peerId);
  });
}

function _initPeerCore(peerId) {
  if (myPeer && !myPeer.destroyed) myPeer.destroy();

  myPeer = new Peer(peerId);

  myPeer.on('open', () => {
    setPeerStatus('联机已就绪，等待好友连接', '#4cd964');
  });

  myPeer.on('connection', (conn) => {
    setPeerStatus('有好友正在连接...', '#007aff');
    setupConn(conn);
  });

  myPeer.on('error', (err) => {
    if (err.type === 'unavailable-id') {
      setPeerStatus('身份码冲突，正在重置...', '#ff9f0a');
      doResetIdentityCode();
      setTimeout(initPeer, 500);
    } else if (err.type === 'network' || err.type === 'disconnected') {
      setPeerStatus('网络断开，重连中...', '#ff9f0a');
      setTimeout(initPeer, 3000);
    } else {
      setPeerStatus('联机暂不可用：' + err.type, '#ff3b30');
    }
  });

  myPeer.on('disconnected', () => {
    setPeerStatus('连接中断，正在重连...', '#ff9f0a');
    myPeer.reconnect();
  });
}

function setupConn(conn) {
  conn.on('open', () => {
    peerConnections[conn.peer] = conn;
    // Always send our profile when connection opens
    conn.send({ type: 'profile', data: buildProfile() });
  });

  conn.on('data', (data) => {
    if (data.type === 'profile') {
      receiveProfile(data.data, conn);
    } else if (data.type === 'xhs-dm') {
      // Receive DM from another player via XHS
      XHS_DM.messages.push({from: data.fromId || conn.peer, text: data.text, ts: Date.now()});
      xhsRenderDMMessages();
      xhsShowNPCNotify('收到来自 ' + (data.fromId || '对方') + ' 的私信');
    }
  });

  conn.on('close', () => {
    delete peerConnections[conn.peer];
    setPeerStatus('联机已就绪，等待好友连接', '#4cd964');
  });

  conn.on('error', (err) => {
    showToastInfo('连接错误', err.message);
  });
}

function receiveProfile(profile, conn) {
  if (!profile || !profile.code) return;

  const existing = (S.linkedProfiles || []).findIndex(p => p.code === profile.code);
  if (existing >= 0) {
    S.linkedProfiles[existing] = profile;
  } else {
    if (!S.linkedProfiles) S.linkedProfiles = [];
    S.linkedProfiles.push(profile);
  }
  localStorage.setItem('linkedProfiles', JSON.stringify(S.linkedProfiles));
  renderLinkedFriends();

  const idx = (S.linkedProfiles || []).findIndex(p => p.code === profile.code);
  setPeerStatus(`已连接 ${escHtml(profile.name || profile.code)}`, '#4cd964');

  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">连接成功！</div>
    <div style="font-size:13px;color:var(--text2);margin-bottom:6px;">已连接好友：</div>
    <div style="font-size:16px;font-weight:700;color:var(--text);margin-bottom:4px;">${escHtml(profile.name || profile.code)}</div>
    <div style="font-size:12px;color:var(--text2);">角色 ${(profile.chars||[]).length} 个 · 小说 ${(profile.novels||[]).length} 本</div>
    <button class="btn btn-primary full-width mt8" onclick="closeModal();viewFriendProfile(${idx})">查看好友主页</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">稍后再看</button>
  `);
}

function formatCodeInput(input) {
  let val = input.value.replace(/[^A-Za-z0-9]/g, '').toUpperCase().substring(0, 8);
  if (val.length > 4) val = val.substring(0, 4) + '-' + val.substring(4);
  input.value = val;
}

function connectFriend() {
  const raw = document.getElementById('link-code-input')?.value?.trim();
  if (!raw) { showToastInfo('提示', '请输入好友的身份码'); return; }

  const code = raw.replace(/[\s\-]/g, '').toUpperCase();
  if (code.length !== 8) {
    showToastInfo('格式错误', '身份码应为 8 位，如 ABCD-EFGH');
    return;
  }

  if (code === getOrCreateUserCode()) {
    showToastInfo('提示', '不能连接自己的身份码哦');
    return;
  }

  if (!myPeer || myPeer.destroyed || !myPeer.open) {
    showToastInfo('初始化中', '联机服务还未就绪，请稍后再试');
    if (!myPeer || myPeer.destroyed) initPeer();
    return;
  }

  const peerId = codeTopeerId(code);
  setPeerStatus('正在连接好友...', '#007aff');
  showToastInfo('连接中...', '正在连接好友，请稍候');

  const conn = myPeer.connect(peerId, { reliable: true });

  let connected = false;

  conn.on('open', () => {
    connected = true;
    document.getElementById('link-code-input').value = '';
    setupConn(conn);
  });

  conn.on('error', (err) => {
    setPeerStatus('连接失败，请重试', '#ff3b30');
    showToastInfo('连接失败', err.message || '对方可能不在线');
  });

  // Timeout check
  setTimeout(() => {
    if (!connected) {
      setPeerStatus('连接超时，请重试', '#ff9f0a');
      showToastInfo('连接超时', '请确认好友身份码正确且对方在线');
    }
  }, 12000);
}

function renderLinkedFriends() {
  const sec = document.getElementById('linked-friends-section');
  const list = document.getElementById('linked-friends-list');
  if (!sec || !list) return;
  
  const profiles = S.linkedProfiles || [];
  if (profiles.length === 0) { sec.style.display = 'none'; return; }
  sec.style.display = 'block';
  
  list.innerHTML = profiles.map((p, i) => `
    <div class="linked-profile-card" onclick="viewFriendProfile(${i})">
      <div style="width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--accent));display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;">👤</div>
      <div style="flex:1;min-width:0;">
        <div style="font-size:14px;font-weight:700;color:var(--text);">${escHtml(p.name || p.code)}</div>
        <div style="font-size:11px;color:var(--text2);">角色 ${(p.chars||[]).length} · 小说 ${(p.novels||[]).length} · 码 ${p.code?.substring(0,4)}-${p.code?.substring(4)}</div>
      </div>
      <button onclick="event.stopPropagation();removeFriendProfile(${i})" style="background:none;border:none;color:var(--red);font-size:16px;cursor:pointer;padding:4px;">🗑️</button>
    </div>
  `).join('');
}

function removeFriendProfile(idx) {
  if (!confirm('确认移除该好友？')) return;
  S.linkedProfiles.splice(idx, 1);
  localStorage.setItem('linkedProfiles', JSON.stringify(S.linkedProfiles));
  renderLinkedFriends();
}

function viewFriendProfile(idx) {
  const profiles = S.linkedProfiles || [];
  const p = profiles[idx];
  if (!p) return;
  S.currentFriendProfileIdx = idx;
  
  document.getElementById('friend-profile-title').textContent = escHtml(p.name || '好友主页');
  showScreen('screen-friend-profile');
  renderFriendProfileContent(p);
}

function renderFriendProfileContent(p) {
  const content = document.getElementById('friend-profile-content');
  if (!content) return;
  
  const charsHtml = (p.chars || []).length > 0 ? `
    <div style="background:#fff;margin:8px;border-radius:14px;padding:12px;border:1px solid #eee;">
      <div style="font-size:13px;font-weight:700;color:var(--text);margin-bottom:10px;">TA的角色 (${p.chars.length})</div>
      ${p.chars.map(c => {
        const av = c.avatar ? `<img src="${c.avatar}" style="width:40px;height:40px;border-radius:50%;object-fit:cover;">` : `<div style="width:40px;height:40px;border-radius:50%;background:var(--primary2);display:flex;align-items:center;justify-content:center;font-size:18px;">${getEmojiAvatar(c.name)}</div>`;
        return `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #f5f5f5;">
          ${av}
          <div style="flex:1;min-width:0;">
            <div style="font-size:14px;font-weight:600;color:#1a1a1a;">${escHtml(c.name)}</div>
            <div style="font-size:11px;color:#888;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;">${escHtml((c.persona||'').substring(0,60))}</div>
          </div>
          <button onclick="importFriendChar('${btoa(unescape(encodeURIComponent(JSON.stringify(c))))}')" style="background:var(--primary);color:#fff;border:none;border-radius:8px;padding:4px 10px;font-size:11px;cursor:pointer;flex-shrink:0;">导入</button>
        </div>`;
      }).join('')}
    </div>` : '';
  
  const novelsHtml = (p.novels || []).length > 0 ? `
    <div style="background:#fff;margin:8px;border-radius:14px;padding:12px;border:1px solid #eee;">
      <div style="font-size:13px;font-weight:700;color:var(--text);margin-bottom:10px;">TA的小说 (${p.novels.length})</div>
      ${p.novels.map(n => `
        <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #f5f5f5;cursor:pointer;" onclick="readFriendNovel('${btoa(unescape(encodeURIComponent(JSON.stringify(n))))}')">
          <div style="width:44px;height:58px;border-radius:6px;background:linear-gradient(145deg,#e8c89a,#8b4513);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;overflow:hidden;">
            ${n.cover && (n.cover.startsWith('http') || n.cover.startsWith('data:')) ? `<img src="${n.cover}" style="width:100%;height:100%;object-fit:cover;">` : '📖'}
          </div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:13px;font-weight:700;color:#1a1a1a;">${escHtml(n.title)}</div>
            <div style="font-size:11px;color:#10b981;">by ${escHtml(n.author || p.name || '作者')}</div>
            <div style="font-size:11px;color:#888;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;">${escHtml(n.desc||'')}</div>
            <div style="font-size:10px;color:#aaa;">${(n.chapters||[]).length} 章</div>
          </div>
          <span style="color:var(--primary);font-size:13px;">›</span>
        </div>`).join('')}
    </div>` : '';
  
  const emptyHtml = (!p.chars?.length && !p.novels?.length) ? 
    `<div style="text-align:center;padding:40px;color:var(--text2);">该好友暂无公开内容</div>` : '';
  
  content.innerHTML = `
    <div style="padding:16px 8px 0;">
      <div style="display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,var(--primary),var(--accent));border-radius:16px;padding:16px;color:#fff;margin:0 8px;">
        <div style="width:56px;height:56px;border-radius:50%;background:rgba(255,255,255,0.3);display:flex;align-items:center;justify-content:center;font-size:26px;border:2px solid rgba(255,255,255,0.5);">👤</div>
        <div>
          <div style="font-size:18px;font-weight:700;">${escHtml(p.name || '好友')}</div>
          <div style="font-size:11px;opacity:0.8;">身份码：${p.code?.substring(0,4)}-${p.code?.substring(4)}</div>
          <div style="font-size:11px;opacity:0.75;margin-top:2px;">${(p.chars||[]).length}个角色 · ${(p.novels||[]).length}本小说</div>
        </div>
      </div>
    </div>
    <div style="padding-bottom:20px;">
      ${emptyHtml}${charsHtml}${novelsHtml}
    </div>`;
}

function importFriendChar(encodedChar) {
  try {
    const c = JSON.parse(decodeURIComponent(escape(atob(encodedChar))));
    // Check if already imported
    const already = S.chars.find(x => x.name === c.name && x.persona === c.persona);
    if (already) { alert(`「${c.name}」已存在`); return; }
    const newChar = { ...c, id: 'char_' + Date.now() };
    S.chars.push(newChar);
    saveChars();
    showToastInfo(`已导入「${c.name}」`, '可以在微信聊天中找到该角色');
  } catch (e) { alert('导入失败：' + e.message); }
}

function readFriendNovel(encodedNovel) {
  try {
    const n = JSON.parse(decodeURIComponent(escape(atob(encodedNovel))));
    if (!n.chapters || n.chapters.length === 0) { alert('该小说暂无章节内容'); return; }
    // Show a simple reader modal
    showModal(`
      <div class="modal-handle"></div>
      <div class="modal-title">📖 ${escHtml(n.title)}</div>
      <div style="font-size:11px;color:var(--text2);margin-bottom:8px;">by ${escHtml(n.author || '?')} · ${n.chapters.length}章</div>
      <div style="max-height:400px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;">
        ${n.chapters.map((ch, i) => `
          <div style="background:var(--card);border-radius:10px;padding:10px;border:1px solid var(--border);">
            <div style="font-size:13px;font-weight:700;color:var(--text);margin-bottom:6px;">第${i+1}章 ${escHtml(ch.title||'')}</div>
            <div style="font-size:12px;color:var(--text2);line-height:1.8;max-height:150px;overflow-y:auto;">${escHtml(ch.content||'').replace(/\n/g,'<br>')}</div>
          </div>`).join('')}
      </div>
      <button class="btn btn-secondary full-width mt8" onclick="closeModal()">关闭</button>
    `);
  } catch (e) { alert('读取失败：' + e.message); }
}

function inviteFriendToGroup() {
  const idx = S.currentFriendProfileIdx;
  const profiles = S.linkedProfiles || [];
  const p = profiles[idx];
  if (!p || !p.chars || p.chars.length === 0) { alert('好友没有可用角色'); return; }
  
  // Import friend chars temporarily and open create group
  if (S.groups.length === 0 && S.chars.length === 0) {
    alert('请先导入好友角色，再建群聊'); return;
  }
  
  // Show option to import chars then create group
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">邀请好友角色入群</div>
    <div style="font-size:12px;color:var(--text2);margin-bottom:10px;">先导入好友的角色，然后创建群聊将其加入</div>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
      ${p.chars.map(c => `<div style="display:flex;align-items:center;gap:8px;padding:8px;background:var(--card);border-radius:10px;border:1px solid var(--border);">
        <div style="font-size:20px;">${getEmojiAvatar(c.name)}</div>
        <div style="flex:1;font-size:13px;font-weight:600;color:var(--text);">${escHtml(c.name)}</div>
        <button onclick="importFriendChar('${btoa(unescape(encodeURIComponent(JSON.stringify(c))))}');this.textContent='✅已导入';this.disabled=true" style="background:var(--primary);color:#fff;border:none;border-radius:8px;padding:4px 10px;font-size:11px;cursor:pointer;">导入</button>
      </div>`).join('')}
    </div>
    <button class="btn btn-primary full-width" onclick="closeModal();openCreateGroupChat()">去建群聊</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
}

function saveLinkedProfiles() {
  localStorage.setItem('linkedProfiles', JSON.stringify(S.linkedProfiles || []));
}

// ==================== CALENDAR WIDGET ====================
let calViewYear = new Date().getFullYear();
let calViewMonth = new Date().getMonth();

function renderCalendar() {
  const titleEl = document.getElementById('cal-month-title');
  const gridEl = document.getElementById('cal-grid');
  const todayEl = document.getElementById('cal-today-info');
  if (!gridEl) return;
  
  const now = new Date();
  const today = now.getDate();
  const todayMonth = now.getMonth();
  const todayYear = now.getFullYear();
  
  const monthNames = ['一月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月'];
  if (titleEl) titleEl.textContent = `${calViewYear}年 ${monthNames[calViewMonth]}`;
  
  const firstDay = new Date(calViewYear, calViewMonth, 1).getDay();
  const daysInMonth = new Date(calViewYear, calViewMonth + 1, 0).getDate();
  
  let html = '';
  // Empty cells for first week
  for (let i = 0; i < firstDay; i++) {
    html += '<div></div>';
  }
  // Day cells
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday = d === today && calViewMonth === todayMonth && calViewYear === todayYear;
    const isWeekend = (new Date(calViewYear, calViewMonth, d).getDay() === 0 || new Date(calViewYear, calViewMonth, d).getDay() === 6);
    html += `<div style="text-align:center;padding:3px 1px;font-size:11px;cursor:pointer;border-radius:50%;width:22px;height:22px;display:flex;align-items:center;justify-content:center;margin:0 auto;
      ${isToday ? 'background:var(--primary);color:#fff;font-weight:700;' : isWeekend ? 'color:var(--primary);' : 'color:var(--text);'}
    " onclick="calDayClick(${d})">${d}</div>`;
  }
  gridEl.innerHTML = html;
  
  if (todayEl) {
    const days = ['周日','周一','周二','周三','周四','周五','周六'];
    todayEl.textContent = `今天 ${todayYear}/${todayMonth+1}/${today} ${days[now.getDay()]}`;
  }
}

function calendarPrev() {
  calViewMonth--;
  if (calViewMonth < 0) { calViewMonth = 11; calViewYear--; }
  renderCalendar();
}

function calendarNext() {
  calViewMonth++;
  if (calViewMonth > 11) { calViewMonth = 0; calViewYear++; }
  renderCalendar();
}

function calDayClick(d) {
  // Show a small info for the selected day
}

// ==================== DESK PHOTO FRAME ====================
function openDeskPhotoOptions() {
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">书桌相框</div>
    <div style="font-size:13px;color:var(--text2);margin-bottom:12px;">选择放入相框的照片</div>
    <button class="btn btn-secondary full-width" style="margin-bottom:8px;" onclick="deskPhotoFromLocal()">📂 从本地文件导入</button>
    <button class="btn btn-secondary full-width" style="margin-bottom:8px;" onclick="deskPhotoFromUrl()">🔗 输入图片URL</button>
    ${localStorage.getItem('deskPhoto') ? '<button class="btn btn-danger full-width" onclick="clearDeskPhoto()">清除照片</button>' : ''}
    <button class="btn full-width mt8" style="background:var(--border);color:var(--text);" onclick="closeModal()">取消</button>
  `);
}

function deskPhotoFromLocal() {
  closeModal();
  const input = document.createElement('input');
  input.type = 'file'; input.accept = 'image/*';
  input.onchange = e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setDeskPhoto(reader.result);
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

function deskPhotoFromUrl() {
  closeModal();
  const url = prompt('请输入图片URL：');
  if (url && url.trim()) setDeskPhoto(url.trim());
}

function setDeskPhoto(src) {
  localStorage.setItem('deskPhoto', src);
  renderDeskPhotoFrame();
}

function clearDeskPhoto() {
  localStorage.removeItem('deskPhoto');
  renderDeskPhotoFrame();
  closeModal();
}

function renderDeskPhotoFrame() {
  const content = document.getElementById('desk-photo-content');
  const frame = document.getElementById('desk-photo-frame');
  if (!content) return;
  const photo = localStorage.getItem('deskPhoto');
  if (photo) {
    content.innerHTML = `<img src="${photo}" style="width:100%;height:100%;object-fit:cover;border-radius:2px;">`;
    if (frame) frame.style.padding = '4px';
  } else {
    content.innerHTML = `<div style="font-size:24px;"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#8b6349" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></div><div style="font-size:9px;color:#8b6349;text-align:center;">点击放入照片</div>`;
    if (frame) frame.style.padding = '6px';
  }
}


// ==================== ICON DRAG / REARRANGE ====================
let _iconEditMode = false;
let _iconLongPressTimer = null;
let _iconDragEl = null;
let _iconDragOverEl = null;
let _iconDragPage = null;

function enterIconEditMode(pageEl) {
  _iconEditMode = true;
  _iconDragPage = pageEl;
  pageEl.classList.add('icons-edit-mode');
  // Add hint
  let hint = document.getElementById('edit-mode-hint');
  if (!hint) {
    hint = document.createElement('div');
    hint.id = 'edit-mode-hint';
    hint.textContent = '长按拖动调换位置，点击空白处退出';
    document.getElementById('phone-inner').appendChild(hint);
  }
  // Click outside to exit
  setTimeout(() => {
    document.addEventListener('touchstart', _exitEditIfOutside, true);
    document.addEventListener('click', _exitEditIfOutside, true);
  }, 300);
}

function _exitEditIfOutside(e) {
  const insidePage = _iconDragPage && _iconDragPage.contains(e.target);
  if (!insidePage) exitIconEditMode();
}

function exitIconEditMode() {
  _iconEditMode = false;
  if (_iconDragPage) _iconDragPage.classList.remove('icons-edit-mode');
  _iconDragPage = null;
  const hint = document.getElementById('edit-mode-hint');
  if (hint) hint.remove();
  document.removeEventListener('touchstart', _exitEditIfOutside, true);
  document.removeEventListener('click', _exitEditIfOutside, true);
}

function _iconLongPressStart(e, iconEl, pageEl) {
  if (_iconEditMode) return; // already in edit mode
  _iconLongPressTimer = setTimeout(() => {
    _iconLongPressTimer = null;
    enterIconEditMode(pageEl);
    // Trigger slight vibration
    if (navigator.vibrate) navigator.vibrate(30);
  }, 600);
}

function _iconLongPressEnd() {
  if (_iconLongPressTimer) { clearTimeout(_iconLongPressTimer); _iconLongPressTimer = null; }
}

function _iconDragStart(e, iconEl) {
  if (!_iconEditMode) return;
  _iconDragEl = iconEl;
  iconEl.classList.add('dragging');
  e.dataTransfer && (e.dataTransfer.effectAllowed = 'move');
}

function _iconDragOver(e, iconEl) {
  if (!_iconEditMode || !_iconDragEl || iconEl === _iconDragEl) return;
  e.preventDefault();
  if (_iconDragOverEl && _iconDragOverEl !== iconEl) _iconDragOverEl.classList.remove('drag-over');
  _iconDragOverEl = iconEl;
  iconEl.classList.add('drag-over');
}

function _iconDragEnd(e, iconEl) {
  if (!_iconEditMode) return;
  iconEl.classList.remove('dragging');
  if (_iconDragOverEl) {
    _iconDragOverEl.classList.remove('drag-over');
    // Swap positions in DOM
    const parent = iconEl.parentNode;
    const overParent = _iconDragOverEl.parentNode;
    if (parent === overParent) {
      const children = [...parent.children];
      const idxA = children.indexOf(iconEl);
      const idxB = children.indexOf(_iconDragOverEl);
      if (idxA < idxB) {
        parent.insertBefore(iconEl, _iconDragOverEl.nextSibling);
      } else {
        parent.insertBefore(iconEl, _iconDragOverEl);
      }
    }
    _iconDragOverEl = null;
  }
  _iconDragEl = null;
}

// Touch-based drag (for mobile)
let _touchDragEl = null, _touchDragClone = null, _touchDragOffX = 0, _touchDragOffY = 0;

function _iconTouchDragStart(e, iconEl) {
  if (!_iconEditMode) return;
  e.stopPropagation();
  const touch = e.touches[0];
  const rect = iconEl.getBoundingClientRect();
  _touchDragOffX = touch.clientX - rect.left;
  _touchDragOffY = touch.clientY - rect.top;
  _touchDragEl = iconEl;

  // Create floating clone
  _touchDragClone = iconEl.cloneNode(true);
  _touchDragClone.style.cssText = `position:fixed;z-index:999;pointer-events:none;opacity:0.85;
    width:${rect.width}px;height:${rect.height}px;
    left:${touch.clientX - _touchDragOffX}px;top:${touch.clientY - _touchDragOffY}px;
    transform:scale(1.15);transition:none;`;
  document.body.appendChild(_touchDragClone);
  iconEl.style.opacity = '0.3';
}

function _iconTouchDragMove(e) {
  if (!_touchDragEl || !_touchDragClone) return;
  e.preventDefault(); e.stopPropagation();
  const touch = e.touches[0];
  _touchDragClone.style.left = (touch.clientX - _touchDragOffX) + 'px';
  _touchDragClone.style.top  = (touch.clientY - _touchDragOffY) + 'px';

  // Find icon under touch point
  _touchDragClone.style.display = 'none';
  const under = document.elementFromPoint(touch.clientX, touch.clientY);
  _touchDragClone.style.display = '';
  const overIcon = under?.closest('.app-icon');
  if (_iconDragOverEl && _iconDragOverEl !== overIcon) _iconDragOverEl.classList.remove('drag-over');
  if (overIcon && overIcon !== _touchDragEl) {
    _iconDragOverEl = overIcon;
    overIcon.classList.add('drag-over');
  } else {
    _iconDragOverEl = null;
  }
}

function _iconTouchDragEnd(e) {
  if (!_touchDragEl) return;
  e.stopPropagation();
  _touchDragEl.style.opacity = '';
  if (_touchDragClone) { _touchDragClone.remove(); _touchDragClone = null; }
  if (_iconDragOverEl) {
    _iconDragOverEl.classList.remove('drag-over');
    const parent = _touchDragEl.parentNode;
    if (parent === _iconDragOverEl.parentNode) {
      const children = [...parent.children];
      const idxA = children.indexOf(_touchDragEl);
      const idxB = children.indexOf(_iconDragOverEl);
      if (idxA < idxB) parent.insertBefore(_touchDragEl, _iconDragOverEl.nextSibling);
      else parent.insertBefore(_touchDragEl, _iconDragOverEl);
    }
    _iconDragOverEl = null;
  }
  _touchDragEl = null;
}

// Attach drag handlers to all home page icons
function attachIconDragHandlers() {
  document.querySelectorAll('.home-page .app-icon, .home-page .dock-icon').forEach(icon => {
    const page = icon.closest('.home-page');
    if (!page) return;
    // Long press to enter edit mode
    icon.addEventListener('touchstart', e => _iconLongPressStart(e, icon, page), { passive: true });
    icon.addEventListener('touchend', _iconLongPressEnd, { passive: true });
    icon.addEventListener('touchmove', _iconLongPressEnd, { passive: true });
    // Touch drag
    icon.addEventListener('touchstart', e => { if (_iconEditMode) _iconTouchDragStart(e, icon); }, { passive: true });
    // Desktop drag
    icon.setAttribute('draggable', 'true');
    icon.addEventListener('dragstart', e => _iconDragStart(e, icon));
    icon.addEventListener('dragover', e => _iconDragOver(e, icon));
    icon.addEventListener('dragend', e => _iconDragEnd(e, icon));
  });

  // Global touch move/end for touch drag
  document.addEventListener('touchmove', e => { if (_touchDragEl) _iconTouchDragMove(e); }, { passive: false });
  document.addEventListener('touchend', e => { if (_touchDragEl) _iconTouchDragEnd(e); }, { passive: true });
}

// Run after DOM ready
setTimeout(attachIconDragHandlers, 2000);

function init() {
  // Apply saved language
  S.lang = localStorage.getItem('lang') || 'zh-CN';
  
  // Apply saved theme
  if (S.beauty.vars) applyCSSVars(S.beauty.vars);
  
  // Apply custom CSS
  if (S.customCSS) {
    let style = document.createElement('style');
    style.id = 'custom-style';
    style.textContent = S.customCSS;
    document.head.appendChild(style);
    document.getElementById('beauty-css-input').value = S.customCSS;
  }
  
  // Apply saved wallpapers
  if (S.beauty.desktopWallpaper) {
    const hs = document.getElementById('homescreen');
    if (hs) { hs.style.backgroundImage = `url(${S.beauty.desktopWallpaper})`; hs.style.backgroundSize = 'cover'; hs.style.backgroundPosition = 'center'; }
  }
  if (S.beauty.lockscreenWallpaper) {
    const ls = document.getElementById('lockscreen');
    if (ls) { ls.style.backgroundImage = `url(${S.beauty.lockscreenWallpaper})`; ls.style.backgroundSize = 'cover'; ls.style.backgroundPosition = 'center'; }
  }

  applyI18n();
  renderCharPhonePage();
  renderPhotoFrame();
  renderCalendar();
  renderDeskPhotoFrame();
  
  // Init shared data
  S.moments = JSON.parse(localStorage.getItem('moments') || '[]');
  S.todos = JSON.parse(localStorage.getItem('todos') || '[]');
  S.stickerPack = JSON.parse(localStorage.getItem('stickerPack') || '[]');
  S.vcActive = false;
  
  // Load chats from IndexedDB (bypasses ~5 MB localStorage quota)
  ChatsIDB.load().then(chats => {
    S.chats = chats;
    if (S.currentScreen === 'screen-chat') renderChatMessages();
    renderWechatIfVisible();
    clog('info', `聊天记录加载完成，共 ${Object.keys(S.chats).length} 个会话`);
  }).catch(err => {
    clog('warn', '聊天记录加载失败: ' + err);
  });
  
  // Load novels from IndexedDB (supports files > 5 MB that exceed localStorage quota)
  NovelsIDB.load().then(novels => {
    S.novels = novels;
    // Refresh novel shelf if it's already visible
    const shelfEl = document.getElementById('novel-shelf-section');
    if (shelfEl) renderNovel();
    clog('info', `小说库加载完成，共 ${S.novels.length} 本`);
  }).catch(err => {
    clog('warn', '小说库加载失败: ' + err);
  });

  // Load forum posts from IndexedDB
  ForumIDB.load().then(posts => {
    S.forumPosts = posts;
    if (S.currentScreen === 'screen-forum') renderForum();
    clog('info', `论坛帖子加载完成，共 ${S.forumPosts.length} 条`);
  }).catch(err => {
    clog('warn', '论坛帖子加载失败: ' + err);
  });

  // Load XHS posts from IndexedDB
  XhsIDB.load().then(posts => {
    XHS.posts = posts;
    if (S.currentScreen === 'screen-xhs') renderXHS();
    clog('info', `小红书帖子加载完成，共 ${XHS.posts.length} 条`);
  }).catch(err => {
    clog('warn', '小红书帖子加载失败: ' + err);
  });

  // Init identity code (generates if not exists)
  getOrCreateUserCode();
  
  // Init P2P peer connection
  setTimeout(initPeer, 800);
  
  // Update profile tab wechat id to use identity code
  const wxIdEl = document.querySelector('.wx-profile-id');
  if (wxIdEl) {
    const code = getOrCreateUserCode();
    wxIdEl.textContent = `身份码：${code.substring(0,4)}-${code.substring(4)}`;
  }
  
  // Ensure WeChat shows home tab by default
  switchWxTab('home');
  
  // Load chars from IndexedDB (bypasses ~5 MB localStorage quota, fixes WeChat import)
  CharsIDB.load().then(chars => {
    if (chars && chars.length > 0) {
      S.chars = chars;
      renderWechat();
      renderCharPhonePage();
    }
    clog('info', `角色加载完成，共 ${S.chars.length} 个角色`);
  }).catch(err => {
    clog('warn', '角色加载失败: ' + err);
  });

  clog('info', '云朵机初始化完成');
  clog('info', `已有 ${S.chars.length} 个角色（IDB异步加载中）, ${S.worldbooks.length} 本世界书`);
  
  // Load sticker pack
  S.stickerPack = JSON.parse(localStorage.getItem('stickerPack') || '[]');

  // Load favorites from IndexedDB (async, replaces localStorage reads)
  FavoritesIDB.load().then(favs => {
    S.favorites = favs;
    if (S.currentScreen === 'screen-favorites') renderFavorites();
    clog('info', `收藏加载完成，共 ${S.favorites.length} 条`);
  }).catch(err => { clog('warn', '收藏加载失败: ' + err); });

  // Load stickers from IndexedDB (async, supports base64 images)
  StickersIDB.load().then(stickers => {
    if (stickers && stickers.length > 0) S.stickers = stickers;
    clog('info', `贴纸加载完成，共 ${S.stickers.length} 个`);
  }).catch(err => { clog('warn', '贴纸加载失败: ' + err); });

  if (S.settings.forumAiPost && S.chars.length > 0) startAIPosting();

  // Load music list from IndexedDB (supports large audio files)
  DexieKV.get('musicList').then(stored => {
    if (stored && Array.isArray(stored) && stored.length > 0) {
      S.musicList = stored;
      clog('info', `音乐列表已从IDB加载，共 ${stored.length} 首`);
    }
  }).catch(e => { clog('warn', '音乐列表IDB加载失败: ' + e); });

  // Apply saved font preset on startup
  const savedFontUrl = localStorage.getItem('activeFontUrl');
  const savedFontFamily = localStorage.getItem('activeFontFamily');
  if (savedFontUrl && savedFontFamily) {
    const existing = document.getElementById('active-font-link');
    if (!existing) {
      const link = document.createElement('link');
      link.id = 'active-font-link';
      link.rel = 'stylesheet';
      link.href = savedFontUrl;
      document.head.appendChild(link);
    }
    const fontVal = `'${savedFontFamily}', sans-serif`;
    document.documentElement.style.setProperty('--font', fontVal);
    const phoneInner = document.getElementById('phone-inner');
    if (phoneInner) phoneInner.style.fontFamily = fontVal;
    document.body.style.fontFamily = fontVal;
    // Inject override style (delayed to let font load)
    setTimeout(() => {
      let fontOverrideStyle = document.getElementById('font-override-style');
      if (!fontOverrideStyle) {
        fontOverrideStyle = document.createElement('style');
        fontOverrideStyle.id = 'font-override-style';
        document.head.appendChild(fontOverrideStyle);
      }
      fontOverrideStyle.textContent = `
        #phone-inner, #phone-inner * {
          font-family: '${savedFontFamily}', sans-serif !important;
        }
      `;
    }, 800);
  }
}

init();

// Remove splash screen from DOM after animation completes
setTimeout(() => {
  const splash = document.getElementById('splash-screen');
  if (splash) splash.remove();
}, 3500);
</script>
