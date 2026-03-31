// ==================== PREVENT PHONE SCROLL ON KEYBOARD OPEN ====================
// <head> script already killed scrollIntoView + capture-phase scroll.
// This section adds belt-and-suspenders for Edge PWA standalone.

function lockScroll() {
  try { document.documentElement.scrollTop = 0; } catch(e){}
  try { document.body.scrollTop = 0; } catch(e){}
}

// Bubble-phase backup
window.addEventListener('scroll', lockScroll, { passive: false });
document.addEventListener('scroll', lockScroll, { passive: false });

// On focus: hammer lockScroll across the entire keyboard animation
document.addEventListener('focusin', function() {
  lockScroll();
  requestAnimationFrame(lockScroll);
  setTimeout(lockScroll, 30);
  setTimeout(lockScroll, 80);
  setTimeout(lockScroll, 200);
  setTimeout(lockScroll, 500);
}, true);

// visualViewport fires in Edge PWA when keyboard resizes the visual area
if (window.visualViewport) {
  window.visualViewport.addEventListener('scroll', lockScroll, { passive: true });
  window.visualViewport.addEventListener('resize', lockScroll, { passive: true });
}

// Prevent outer touchmove (allow scrollable inner areas like chat-messages)
document.body.addEventListener('touchmove', function(e) {
  let el = e.target;
  while (el && el !== document.body) {
    const ov = window.getComputedStyle(el).overflowY;
    if ((ov === 'auto' || ov === 'scroll') && el.scrollHeight > el.clientHeight) return;
    el = el.parentElement;
  }
  e.preventDefault();
}, { passive: false });

// ==================== TIME ====================
function updateTime() {
  const now = new Date();
  const h = now.getHours().toString().padStart(2,'0');
  const m = now.getMinutes().toString().padStart(2,'0');
  const statusTime = document.getElementById('status-time');
  if (statusTime) statusTime.textContent = `${h}:${m}`;
  const lockTime = document.getElementById('lock-time');
  if (lockTime) lockTime.textContent = `${h}:${m}`;
  const days = ['星期日','星期一','星期二','星期三','星期四','星期五','星期六'];
  const d = now;
  const lockDate = document.getElementById('lock-date');
  if (lockDate) lockDate.textContent = `${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}  ${days[d.getDay()]}  · 撑伞的日子 ·`;
  // Update home clock widget
  const hwTime = document.getElementById('hw-clock-time');
  const hwDate = document.getElementById('hw-clock-date');
  const hwDay  = document.getElementById('hw-clock-day');
  if (hwTime) hwTime.innerHTML = `${h}<span class="clock-widget-colon">:</span>${m}`;
  if (hwDate) hwDate.textContent = `${d.getMonth()+1}月${d.getDate()}日`;
  if (hwDay)  hwDay.textContent  = days[d.getDay()];
}
setInterval(updateTime, 1000);
updateTime();

// ==================== LOCK ====================
function checkPassword() {
  const input = document.getElementById('password-input');
  const value = input.value;
  if (value === S.pin) {
    document.getElementById('lockscreen').style.display = 'none';
    document.getElementById('homescreen').style.display = 'block';
    S.locked = false;
    document.getElementById('lock-error').textContent = '';
    clog('info', '锁屏解除');
    renderWechat();
    applyI18n();
    cloudWidgetShow();
    if (!localStorage.getItem('welcomeDismissed')) {
      showWelcomePopup();
    }
  } else {
    document.getElementById('lock-error').textContent = '密码错误，请重试';
    input.value = '';
    setTimeout(() => document.getElementById('lock-error').textContent = '', 2000);
  }
}

// ==================== WELCOME POPUP ====================
function showWelcomePopup() {
  const el = document.getElementById('welcome-popup-overlay');
  if (el) el.style.display = 'flex';
}
function welcomeClose() {
  const el = document.getElementById('welcome-popup-overlay');
  if (el) el.style.display = 'none';
}
function welcomeNoMore() {
  localStorage.setItem('welcomeDismissed', '1');
  welcomeClose();
}

// ==================== NAVIGATION ====================
function openApp(name) {
  const map = {
    wechat: 'screen-wechat', worldbook: 'screen-worldbook', settings: 'screen-settings',
    beauty: 'screen-beauty', novel: 'screen-novel', forum: 'screen-forum',
    music: 'screen-music', chars: 'screen-chars',
    presets: 'screen-presets', fonts: 'screen-fonts',
    identity: 'screen-identity', xhs: 'screen-xhs',
    tutorial: 'screen-tutorial',
    musicstudio: 'screen-musicstudio',
    citygame: 'screen-citygame',
    /* comic removed */
  };
  const scr = map[name];
  if (!scr) return;
  showScreen(scr);
  if (name === 'wechat') renderWechat();
  if (name === 'worldbook') renderWorldbook();
  if (name === 'settings') renderSettings();
  if (name === 'novel') renderNovel();
  if (name === 'forum') renderForum();
  if (name === 'music') { renderMusic(); switchMusicView(_musicCurrentView || 'list'); }
  if (name === 'beauty') renderBeauty();
  if (name === 'chars') renderChars();
  if (name === 'presets') renderPresets();
  if (name === 'fonts') renderFonts();
  if (name === 'identity') renderIdentityScreen();
  if (name === 'xhs') renderXHS();
  if (name === 'tutorial') renderTutorial();
  if (name === 'musicstudio') renderMusicStudio();
  if (name === 'citygame') renderCityGame();
  // comic app removed
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => { s.style.display = 'none'; s.classList.remove('active'); });
  const el = document.getElementById(id);
  if (el) { el.style.display = 'flex'; el.classList.add('active'); }
  S.currentScreen = id;
  // Hide cloud widget when inside an app
  cloudWidgetHide();
}

function goBack(to) {
  showScreen(to);
  if (to === 'screen-wechat') renderWechat();
  if (to === 'screen-settings') renderSettings();
}

function goHome() {
  document.querySelectorAll('.screen').forEach(s => { s.style.display = 'none'; s.classList.remove('active'); });
  document.getElementById('homescreen').style.display = 'block';
  cloudWidgetShow();
}

function goHomeHideCloud() {
  document.querySelectorAll('.screen').forEach(s => { s.style.display = 'none'; s.classList.remove('active'); });
  document.getElementById('homescreen').style.display = 'block';
}

// ==================== HOME SWIPE ====================
let touchStartX = 0;
const homePages = document.getElementById('home-pages');
homePages.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; });
homePages.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 60) {
    if (dx < 0) S.homePage = Math.min(S.homePage + 1, 2);
    else S.homePage = Math.max(S.homePage - 1, 0);
    homePages.style.transform = `translateX(-${S.homePage * 33.333}%)`;
    document.getElementById('dot0').classList.toggle('active', S.homePage === 0);
    document.getElementById('dot1').classList.toggle('active', S.homePage === 1);
    document.getElementById('dot2').classList.toggle('active', S.homePage === 2);
  }
});

// ==================== WECHAT ====================
function renderWechat() {
  const list = document.getElementById('wechat-chat-list');
  if (!list) return;
  
  // Combine regular chats and group chats into one sorted list
  let items = [];
  
  // Add individual chats
  S.chars.forEach(c => {
    const chat = S.chats[c.id] || [];
    const last = chat[chat.length - 1];
    items.push({ type: 'char', char: c, lastTs: last?.ts || 0 });
  });
  
  // Add group chats
  (S.groups || []).forEach(g => {
    const chat = S.groupChats[g.id] || [];
    const last = chat[chat.length - 1];
    items.push({ type: 'group', group: g, lastTs: last?.ts || 0 });
  });
  
  // Sort by last message time (newest first)
  items.sort((a, b) => b.lastTs - a.lastTs);
  
  if (items.length === 0) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon"><svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg></div><div class="empty-text">暂无聊天，点右上角 + 创建角色或群聊</div></div>`;
  } else {
    list.innerHTML = items.map(item => {
      if (item.type === 'char') {
        const c = item.char;
        const chat = S.chats[c.id] || [];
        const last = chat[chat.length - 1];
        const preview = last ? (last.role === 'user' ? '我: ' + last.content : (last.type === 'img' ? '[图片]' : last.content || '')) : '暂无消息';
        const badge = (c.unread || 0) > 0 ? `<div class="chat-badge">${c.unread}</div>` : '';
        const avatarHtml = c.avatar ? `<img src="${c.avatar}" alt="">` : getEmojiAvatar(c.name);
        const timeStr = last ? formatTime(last.ts) : '';
        return `<div class="chat-item" onclick="openChat('${c.id}')">
          <div class="chat-avatar">${avatarHtml}</div>
          <div class="chat-info">
            <div class="chat-name">${c.name}</div>
            <div class="chat-preview">${escHtml(preview.substring(0,40))}</div>
          </div>
          <div class="chat-meta"><span class="chat-time">${timeStr}</span>${badge}</div>
        </div>`;
      } else {
        // Group chat item
        const g = item.group;
        const chat = S.groupChats[g.id] || [];
        const last = chat[chat.length - 1];
        const preview = last ? (last.senderName ? `${last.senderName}: ${last.content||''}` : (last.role==='user' ? `${S.settings.userName||'我'}: ${last.content||''}` : last.content||'')) : '暂无消息';
        const timeStr = last ? formatTime(last.ts) : '';
        const members = (g.memberIds || []).map(id => S.chars.find(c => c.id === id)).filter(Boolean);
        // Build avatar stack
        const stackClass = members.length <= 2 ? 'two' : '';
        const avatarSlots = members.slice(0, 4).map(c => {
          const av = c.avatar ? `<img src="${c.avatar}" style="width:100%;height:100%;object-fit:cover;">` : getEmojiAvatar(c.name);
          return `<div class="ga">${av}</div>`;
        }).join('');
        const badge = (g.unread || 0) > 0 ? `<div class="chat-badge">${g.unread}</div>` : '';
        return `<div class="chat-item" onclick="openGroupChat('${g.id}')">
          <div class="chat-avatar" style="padding:0;overflow:visible;position:relative;">
            <div class="group-avatar-stack ${stackClass}">${avatarSlots}</div>
          </div>
          <div class="chat-info">
            <div class="chat-name" style="display:flex;align-items:center;gap:4px;">${escHtml(g.name)}<span style="font-size:9px;color:var(--text2);background:rgba(79,184,176,0.15);border-radius:6px;padding:1px 5px;">${members.length+1}人</span></div>
            <div class="chat-preview">${escHtml(preview.substring(0,40))}</div>
          </div>
          <div class="chat-meta"><span class="chat-time">${timeStr}</span>${badge}</div>
        </div>`;
      }
    }).join('');
  }
  // Update home tab unread badge
  const totalUnread = S.chars.reduce((s, c) => s + (c.unread || 0), 0) + (S.groups||[]).reduce((s,g) => s + (g.unread||0), 0);
  const badgeEl = document.getElementById('wx-home-badge');
  if (badgeEl) { badgeEl.textContent = totalUnread || ''; badgeEl.style.display = totalUnread > 0 ? '' : 'none'; }
}

function getEmojiAvatar(name) {
  const emojis = ['😊','🌸','🌙','⭐','🌺','🦋','🌈','💫','🎀','🍀'];
  const idx = (name || 'A').charCodeAt(0) % emojis.length;
  return emojis[idx];
}

function showWechatMenu() {
  showModal(`
    <div class="modal-handle"></div>
    <div style="display:flex;flex-direction:column;gap:10px;">
      <button class="btn btn-primary full-width" onclick="closeModal();showScreen('screen-char-create');renderCharCreateForm()">创建角色</button>
      <button class="btn btn-secondary full-width" onclick="closeModal();importChar()">导入角色卡 (PNG/JSON)</button>
      <button class="btn full-width" style="background:linear-gradient(135deg,var(--primary),var(--accent));color:#fff;border:none;border-radius:14px;padding:12px;" onclick="closeModal();openCreateGroupChat()">👥 发起群聊</button>
      <button class="btn full-width" style="background:var(--card);border:1px solid var(--border);color:var(--text);border-radius:14px;padding:12px;" onclick="closeModal();openFavorites()">⭐ 我的收藏</button>
      <button class="btn full-width" style="background:var(--card);border:1px solid var(--border);color:var(--text);border-radius:14px;padding:12px;" onclick="closeModal();openApp('identity')">🔗 联机中心</button>
    </div>
  `);
}

function importChar() {
  document.getElementById('file-char-import').click();
}

// ── 导入进度 Toast ──
function showImportToast(msg, type = 'loading') {
  let toast = document.getElementById('import-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'import-toast';
    toast.style.cssText = `
      position:absolute;bottom:110px;left:50%;transform:translateX(-50%);
      background:rgba(30,30,30,0.92);color:#fff;padding:10px 18px;border-radius:20px;
      font-size:13px;font-family:var(--font);z-index:999;white-space:nowrap;
      display:flex;align-items:center;gap:8px;box-shadow:0 4px 20px rgba(0,0,0,0.4);
      transition:opacity 0.3s;`;
    document.getElementById('phone-inner').appendChild(toast);
  }
  const icons = { loading: '⏳', ok: '✅', error: '❌', warn: '⚠️' };
  toast.innerHTML = `<span>${icons[type]||'ℹ️'}</span><span>${msg}</span>`;
  toast.style.opacity = '1';
  if (type !== 'loading') {
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 2800);
  }
}

function hideImportToast() {
  const toast = document.getElementById('import-toast');
  if (toast) { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }
}

// ── 将 Uint8Array 转为 base64 字符串（避免 spread 栈溢出）──
function uint8ToBase64(bytes) {
  let binary = '';
  const CHUNK = 8192; // 每次处理 8KB，防止栈溢出
  for (let i = 0; i < bytes.length; i += CHUNK) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
  }
  return btoa(binary);
}

// ── 将 base64 字符串安全转为 JSON（处理 UTF-8 中文）──
function base64ToJson(b64) {
  if (!b64) return null;
  // 方法1：用 TextDecoder 正确处理 UTF-8
  try {
    const binaryStr = atob(b64);
    const bytes = new Uint8Array(binaryStr.length);
    for (let i = 0; i < binaryStr.length; i++) bytes[i] = binaryStr.charCodeAt(i);
    const text = new TextDecoder('utf-8').decode(bytes);
    // The decoded text might itself be base64 (double-encoded) or direct JSON
    if (text.startsWith('{') || text.startsWith('[')) return JSON.parse(text);
    // Try decoding again if it's double-encoded base64
    try {
      const inner = atob(text.trim());
      const innerBytes = new Uint8Array(inner.length);
      for (let i = 0; i < inner.length; i++) innerBytes[i] = inner.charCodeAt(i);
      const innerText = new TextDecoder('utf-8').decode(innerBytes);
      if (innerText.startsWith('{') || innerText.startsWith('[')) return JSON.parse(innerText);
    } catch {}
    return JSON.parse(text);
  } catch {}
  // 方法2：某些工具直接写 UTF-8 文本（不是 base64）
  try { return JSON.parse(atob(b64)); } catch {}
  // 方法3：b64本身可能直接就是JSON文本（not base64）
  try { if (b64.trim().startsWith('{')) return JSON.parse(b64); } catch {}
  return null;
}

// ── 压缩图片到合理尺寸（存储用）──
// 支持 data:image/... 和 blob:// objectURL 两种格式
function compressAvatar(dataURL, maxSize = 300) {
  return new Promise(resolve => {
    if (!dataURL) { resolve(null); return; }
    // 允许 data:image 开头，也允许 blob: 开头（objectURL）
    const isValid = dataURL.startsWith('data:image') || dataURL.startsWith('blob:');
    if (!isValid) { resolve(dataURL); return; }
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      const w = Math.round(img.width * scale) || 1;
      const h = Math.round(img.height * scale) || 1;
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = () => resolve(null); // objectURL 无效时返回 null 而非失效 URL
    img.src = dataURL;
  });
}

// ── 从 PNG 字节中提取 chara chunk（优化版：不用 spread）──
async function extractPNGMeta(bytes) {
  try {
    let pos = 8;
    let chunkCount = 0;
    while (pos + 12 <= bytes.length) {
      chunkCount++;
      if (chunkCount > 2000) break; // 防死循环

      const len = ((bytes[pos] << 24) | (bytes[pos+1] << 16) | (bytes[pos+2] << 8) | bytes[pos+3]) >>> 0;

      // 安全检查
      if (len > 20 * 1024 * 1024) { pos += 12 + len; continue; } // skip >20MB chunks
      if (pos + 12 + len > bytes.length) break;

      const type = String.fromCharCode(bytes[pos+4], bytes[pos+5], bytes[pos+6], bytes[pos+7]);

      if (type === 'tEXt' || type === 'iTXt') {
        const chunkData = bytes.subarray(pos + 8, pos + 8 + len); // subarray 不拷贝内存

        // 找 null 分隔符
        let nullIdx = -1;
        for (let i = 0; i < Math.min(chunkData.length, 64); i++) {
          if (chunkData[i] === 0) { nullIdx = i; break; }
        }
        if (nullIdx === -1) { pos += 12 + len; continue; }

        // 读 key（只需前几字节，ASCII安全）
        let key = '';
        for (let i = 0; i < nullIdx; i++) key += String.fromCharCode(chunkData[i]);

        if (key === 'chara') {
          let valueStart = nullIdx + 1;
          let isCompressed = false;
          // iTXt 格式：key\0 compression_flag(1) compression_method(1) language\0 translated_key\0 value
          if (type === 'iTXt') {
            // read compression_flag and compression_method
            isCompressed = (valueStart < chunkData.length && chunkData[valueStart] === 1);
            valueStart += 2;
            // skip language tag (find next \0)
            while (valueStart < chunkData.length && chunkData[valueStart] !== 0) valueStart++;
            valueStart++; // skip \0
            // skip translated keyword (find next \0)
            while (valueStart < chunkData.length && chunkData[valueStart] !== 0) valueStart++;
            valueStart++; // skip \0
          }

          let valueBytes = chunkData.subarray(valueStart);

          // Handle zlib-compressed iTXt data
          if (isCompressed) {
            try {
              const ds = new DecompressionStream('deflate-raw');
              const writer = ds.writable.getWriter();
              const reader = ds.readable.getReader();
              writer.write(valueBytes);
              writer.close();
              const chunks = [];
              let result;
              while (!(result = await reader.read()).done) chunks.push(result.value);
              const totalLen = chunks.reduce((a, c) => a + c.length, 0);
              const merged = new Uint8Array(totalLen);
              let off = 0;
              for (const c of chunks) { merged.set(c, off); off += c.length; }
              valueBytes = merged;
            } catch (e) {
              // DecompressionStream failed, try raw
            }
          }

          // iTXt stores raw UTF-8 text (not base64); tEXt stores base64
          // Try UTF-8 text first for iTXt
          if (type === 'iTXt') {
            try {
              const txt = new TextDecoder('utf-8').decode(valueBytes).trim();
              const parsed = JSON.parse(txt.startsWith('{') || txt.startsWith('[') ? txt : atob(txt));
              if (parsed) return parsed;
            } catch {}
          }

          // ✅ 用分块方式生成 base64 字符串，避免展开运算符栈溢出
          const b64 = uint8ToBase64(valueBytes).trim().replace(/\s/g, '');

          // 尝试解析 JSON
          const parsed = base64ToJson(b64);
          if (parsed) return parsed;

          // 兜底：原始字节直接当 UTF-8 文本解析
          try { return JSON.parse(new TextDecoder('utf-8').decode(valueBytes)); } catch {}
        }
      }

      if (type === 'IEND') break; // PNG 结束块
      pos += 12 + len;
    }
  } catch (err) {
    clog('error', 'PNG元数据解析失败: ' + err.message);
  }
  return null;
}

document.getElementById('file-char-import').onchange = async function(e) {
  const files = Array.from(e.target.files);
  if (!files.length) return;
  this.value = '';

  // Bulk import: handle multiple files
  if (files.length > 1) {
    let imported = 0, failed = 0;
    showImportToast(`批量导入 ${files.length} 个角色卡…`);
    for (const file of files) {
      try {
        await _importSingleCharFile(file);
        imported++;
      } catch(err) {
        failed++;
        clog('error', `批量导入失败 ${file.name}: ${err.message}`);
      }
    }
    hideImportToast();
    showImportToast(`批量导入完成：${imported} 成功${failed > 0 ? `，${failed} 失败` : ''}`, imported > 0 ? 'ok' : 'error');
    renderWechat();
    showScreen('screen-wechat');
    return;
  }

  const file = files[0];

  showImportToast('正在解析角色卡…');
  await new Promise(r => setTimeout(r, 30));
  await _importSingleCharFile(file);
};

async function _importSingleCharFile(file) {
  try {
    if (file.name.toLowerCase().endsWith('.json')) {
      showImportToast('读取 JSON…');
      const text = await file.text();
      let data;
      try { data = JSON.parse(text); }
      catch { hideImportToast(); showImportToast('JSON格式错误', 'error'); return; }

      // JSON 内嵌头像
      let avatarURL = null;
      const rawAvatar = data.avatar || data.data?.avatar;
      if (rawAvatar) {
        showImportToast('压缩头像图片…');
        await new Promise(r => setTimeout(r, 10));
        if (rawAvatar.startsWith('data:')) {
          avatarURL = await compressAvatar(rawAvatar);
        } else if (rawAvatar.length > 100) {
          // 可能是 base64
          try {
            avatarURL = await compressAvatar('data:image/png;base64,' + rawAvatar);
          } catch {}
        }
      }

      showImportToast('保存角色…');
      await new Promise(r => setTimeout(r, 10));
      importCharFromData(data, file.name, avatarURL);
      hideImportToast();

    } else if (file.name.toLowerCase().endsWith('.png')) {
      showImportToast(`读取 PNG（${(file.size/1024).toFixed(0)} KB）…`);
      await new Promise(r => setTimeout(r, 30));

      // 并行读取：arrayBuffer 用于解析元数据，createObjectURL 用于快速预览
      const ab = await file.arrayBuffer();
      const bytes = new Uint8Array(ab);

      showImportToast('解析元数据…');
      await new Promise(r => setTimeout(r, 10));

      // 解析 PNG 元数据（同步但已优化）
      const charData = await extractPNGMeta(bytes);

      // 压缩头像（用 createObjectURL 快速加载图片）
      showImportToast('压缩头像…');
      await new Promise(r => setTimeout(r, 10));

      const blob = new Blob([ab], { type: 'image/png' });
      const objectURL = URL.createObjectURL(blob);
      const avatarDataURL = await compressAvatar(objectURL, 320);
      URL.revokeObjectURL(objectURL); // 释放内存

      showImportToast('保存角色…');
      await new Promise(r => setTimeout(r, 10));

      if (charData) {
        importCharFromData(charData, file.name, avatarDataURL);
      } else {
        // 无元数据，仅以图片导入
        const id = 'char_' + Date.now();
        S.chars.push({
          id,
          name: file.name.replace(/\.png$/i, ''),
          avatar: avatarDataURL,
          persona: '', greeting: '', worldbook: null, settings: {}
        });
        saveChars();
        renderWechat();
        showScreen('screen-wechat');
        hideImportToast();
        showImportToast('已导入（PNG中未检测到角色卡数据）', 'warn');
      }
    } else {
      showImportToast('仅支持 PNG / JSON 文件', 'error');
    }
  } catch (err) {
    clog('error', '导入失败: ' + err.message);
    hideImportToast();
    showImportToast('导入失败: ' + err.message, 'error');
  }
}

function importCharFromData(data, filename, avatarDataURL) {
  // ── 兼容 SillyTavern v1 / v2 / TavernAI 格式 ──
  // v2: { spec: 'chara_card_v2', data: { name, description, ... } }
  // v1/TavernAI: { name, description, ... }
  let d;
  if (data.spec === 'chara_card_v2' || data.spec_version === '2.0') {
    d = data.data || data;
  } else if (data.data && typeof data.data === 'object' && data.data.name) {
    // Some exporters wrap in { data: {...} } without spec field
    d = data.data;
  } else {
    d = data;
  }

  const name     = d.name || d.char_name || filename.replace(/\.(png|json)$/i, '') || '未知角色';
  let personaParts = [];
  if (d.description || d.char_persona) personaParts.push(d.description || d.char_persona);
  if (d.personality) personaParts.push('【性格】' + d.personality);
  if (d.scenario) personaParts.push('【场景】' + d.scenario);
  if (d.mes_example || d.example_dialogue) personaParts.push('【对话示例】\n' + (d.mes_example || d.example_dialogue));
  const persona  = personaParts.join('\n\n');
  const greeting = d.first_mes || d.greeting || '';
  const scenario = d.scenario || '';
  const mesExample = d.mes_example || d.example_dialogue || '';
  const tags     = d.tags || [];

  // Avatar priority: PNG image (avatarDataURL) > embedded base64 in JSON
  let avatar = avatarDataURL || null;
  if (!avatar) {
    const rawAvatar = d.avatar || data.avatar;
    if (rawAvatar && typeof rawAvatar === 'string') {
      if (rawAvatar.startsWith('data:')) {
        avatar = rawAvatar;
      } else if (rawAvatar.length > 200 && !/\.(png|jpg|jpeg|webp)$/i.test(rawAvatar)) {
        // Looks like base64
        try { avatar = 'data:image/png;base64,' + rawAvatar; } catch {}
      }
      // If it's just a filename string (e.g. "char.png"), skip it
    }
  }

  const id = 'char_' + Date.now();
  const char = {
    id, name, persona, greeting, scenario, mesExample, tags,
    worldbook: null, settings: {}, avatar
  };

  // ── 导入内嵌世界书 ──
  // SillyTavern v2 stores character_book in d (the inner data object)
  const charBook = d.character_book || d.characterBook || d.world_book || data.character_book || null;
  let wbEntryCount = 0;
  if (charBook) {
    let entries = [];
    if (charBook.entries) {
      const raw = Array.isArray(charBook.entries)
        ? charBook.entries
        : Object.values(charBook.entries);
      entries = raw.map(e => ({
        key: Array.isArray(e.keys) ? e.keys.join(', ') : (Array.isArray(e.key) ? e.key.join(', ') : (e.key || e.keys || '')),
        content: e.content || '',
        comment: e.comment || e.memo || e.name || '',
        enabled: !(e.disable || e.disabled || false),
        selective: e.selective || false,
        secondaryKey: Array.isArray(e.secondary_keys) ? e.secondary_keys.join(', ') : (e.secondary_keys || '')
      }));
    }
    if (entries.length > 0) {
      const wb = {
        id: 'wb_' + Date.now(),
        name: (charBook.name || name) + ' 世界书',
        entries
      };
      S.worldbooks.push(wb);
      saveWorldbooks();
      char.worldbook = wb.id;
      wbEntryCount = entries.length;
      clog('info', `导入内置世界书: ${wb.name}（${entries.length} 条目）`);
    }
  }

  S.chars.push(char);
  saveChars();

  // ── 自动绑定世界书到该角色的聊天设置 ──
  if (char.worldbook) {
    if (!S.chatSettings[char.id]) S.chatSettings[char.id] = {};
    S.chatSettings[char.id].worldbookIds = [char.worldbook];
    S.chatSettings[char.id].worldbookId = char.worldbook;
    try { localStorage.setItem('chatSettings', JSON.stringify(S.chatSettings)); } catch(e) { console.warn('chatSettings save failed:', e); }
    clog('info', `已自动绑定世界书 ${char.worldbook} 到角色 ${char.id}`);
  }

  renderWechat();
  showScreen('screen-wechat');

  const wbTip = wbEntryCount > 0 ? `，世界书 ${wbEntryCount} 条` : '';
  const personaTip = persona.length > 0 ? `，人设 ${persona.length} 字` : '';
  clog('info', `导入角色: ${name}${personaTip}${wbTip}`);
  hideImportToast();
  showImportToast(`已导入「${name}」${personaTip}${wbTip}`, 'ok');
  // 检测到内嵌世界书时额外提示
  if (wbEntryCount > 0) {
    setTimeout(() => showToast(`🌍 检测到内嵌世界书，已自动关联（${wbEntryCount} 条目）`), 800);
  }
}

