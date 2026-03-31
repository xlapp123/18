// ==================== CHAR CREATE ====================
function renderCharCreateForm(charId) {
  const char = charId ? getChar(charId) : {};
  const isEdit = !!charId;
  if (!isEdit) S.editingCharId = null; else S.editingCharId = charId;
  document.getElementById('char-create-title').textContent = isEdit ? '编辑角色' : '创建角色';
  
  const wbOptions = S.worldbooks.map(w => `<option value="${w.id}" ${char?.worldbook===w.id?'selected':''}>📚 ${w.name}</option>`).join('');
  
  document.getElementById('char-create-form').innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;margin-bottom:20px;">
      <div onclick="changeNewCharAvatar()" style="width:80px;height:80px;border-radius:20px;background:var(--primary2);display:flex;align-items:center;justify-content:center;font-size:36px;cursor:pointer;overflow:hidden;" id="new-char-avatar-preview">
        ${char?.avatar ? `<img src="${char.avatar}" style="width:100%;height:100%;object-fit:cover;">` : '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg>'}
      </div>
      <p class="text-sm mt8">点击设置头像</p>
    </div>
    <label class="text-sm">角色名称 *</label>
    <input id="new-char-name" class="input-field" value="${char?.name||''}" placeholder="输入角色名称">
    <label class="text-sm mt8">角色人设</label>
    <textarea id="new-char-persona" class="input-field" rows="4">${char?.persona||''}</textarea>
    <label class="text-sm mt8">开场白</label>
    <textarea id="new-char-greeting" class="input-field" rows="3">${char?.greeting||''}</textarea>
    <label class="text-sm mt8">关联世界书</label>
    <select id="new-char-wb" class="input-field"><option value="">无</option>${wbOptions}</select>
    <div class="flex-row mt16">
      <button class="btn btn-secondary" style="flex:1;" onclick="exportNewChar('json')">导出JSON</button>
      <button class="btn btn-secondary" style="flex:1;" onclick="exportNewChar('png')">导出PNG</button>
    </div>
  `;
  S._newCharAvatar = char?.avatar || null;
}

function changeNewCharAvatar() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = 'image/*';
  input.onchange = e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      S._newCharAvatar = reader.result;
      const el = document.getElementById('new-char-avatar-preview');
      if (el) el.innerHTML = `<img src="${reader.result}" style="width:100%;height:100%;object-fit:cover;">`;
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

function saveChar() {
  const name = document.getElementById('new-char-name')?.value?.trim();
  if (!name) { alert('请输入角色名称'); return; }
  const id = S.editingCharId || 'char_' + Date.now();
  const char = {
    id, name,
    avatar: S._newCharAvatar || null,
    persona: document.getElementById('new-char-persona')?.value || '',
    greeting: document.getElementById('new-char-greeting')?.value || '',
    worldbook: document.getElementById('new-char-wb')?.value || null,
    settings: {}
  };
  if (S.editingCharId) {
    const idx = S.chars.findIndex(c => c.id === S.editingCharId);
    if (idx >= 0) S.chars[idx] = char;
  } else {
    S.chars.push(char);
  }
  saveChars();
  goBack('screen-wechat');
  renderWechat();
  clog('info', `角色保存: ${name}`);
}

// ── AI Polish Persona ──
async function aiPolishPersona() {
  const persona = document.getElementById('new-char-persona')?.value?.trim();
  if (!persona) { alert('请先输入角色人设内容'); return; }
  if (!S.settings.apiUrl || !S.settings.apiKey) { alert('请先在设置中配置API'); return; }
  
  const btn = event?.target;
  if (btn) { btn.disabled = true; btn.textContent = 'AI处理中...'; }
  
  try {
    const resp = await fetch((S.settings.apiUrl||'').replace(/\/$/,'') + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o',
        max_tokens: 1000,
        messages: [{
          role: 'user',
          content: `请润色以下角色人设，使其更加生动、立体、有细节感。保留原始设定的核心特征，增加性格细节、说话方式、行为习惯、背景故事等描述，以第三人称叙述，直接输出润色后的人设文本，不需要任何解释：\n\n${persona}`
        }]
      })
    });
    const data = await resp.json();
    const polished = data.choices?.[0]?.message?.content?.trim() || '';
    if (!polished) throw new Error('AI未返回内容');
    
    showModal(`
      <div class="modal-handle"></div>
      <div class="modal-title">AI润色结果</div>
      <div style="background:var(--bg2);border-radius:12px;padding:12px;max-height:300px;overflow-y:auto;font-size:13px;line-height:1.7;color:var(--text1);white-space:pre-wrap;">${escHtml(polished)}</div>
      <div style="display:flex;gap:8px;margin-top:12px;">
        <button class="btn btn-primary" style="flex:1;" onclick="applyPolishedPersona(${JSON.stringify(polished).replace(/</g,'\\u003c')});closeModal()">应用</button>
        <button class="btn btn-secondary" style="flex:1;" onclick="closeModal()">取消</button>
      </div>
    `);
  } catch(e) {
    alert('AI润色失败：' + e.message);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'AI润色人设'; }
  }
}

function applyPolishedPersona(text) {
  const el = document.getElementById('new-char-persona');
  if (el) { el.value = text; showToast('人设已更新'); }
}

// ── AI Generate Worldbook ──
async function aiGenerateWorldbookFromChar() {
  const name = document.getElementById('new-char-name')?.value?.trim() || '角色';
  const persona = document.getElementById('new-char-persona')?.value?.trim();
  if (!persona) { alert('请先输入角色人设内容'); return; }
  if (!S.settings.apiUrl || !S.settings.apiKey) { alert('请先在设置中配置API'); return; }
  
  const btn = event?.target;
  if (btn) { btn.disabled = true; btn.textContent = 'AI处理中...'; }
  
  try {
    const resp = await fetch((S.settings.apiUrl||'').replace(/\/$/,'') + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o',
        max_tokens: 2000,
        messages: [{
          role: 'user',
          content: `根据以下角色设定，为角色「${name}」生成5-8个世界书词条，包含人物关系、重要地点、世界观设定、重要事件等。
必须以JSON数组格式输出，每个词条包含：key（触发词/关键词），content（词条内容，100-200字），comment（备注说明）。
只输出JSON数组，不要其他内容：

角色设定：${persona}`
        }]
      })
    });
    const data = await resp.json();
    let raw = data.choices?.[0]?.message?.content?.trim() || '';
    raw = raw.replace(/```json|```/g, '').trim();
    let entries;
    try { entries = JSON.parse(raw); } catch(e) { throw new Error('AI返回格式错误，请重试'); }
    if (!Array.isArray(entries) || entries.length === 0) throw new Error('AI未生成有效词条');
    
    const previewHtml = entries.map((e,i) => `
      <div style="background:var(--bg2);border-radius:10px;padding:10px;margin-bottom:8px;">
        <div style="font-weight:600;font-size:13px;color:var(--primary);">${escHtml(e.key||'词条'+(i+1))}</div>
        <div style="font-size:12px;color:var(--text1);margin-top:4px;line-height:1.6;">${escHtml(e.content||'')}</div>
        ${e.comment ? `<div style="font-size:11px;color:var(--text2);margin-top:4px;">${escHtml(e.comment)}</div>` : ''}
      </div>`).join('');
    
    const wbNameDefault = `${name}的世界书`;
    showModal(`
      <div class="modal-handle"></div>
      <div class="modal-title">AI生成世界书</div>
      <div style="font-size:12px;color:var(--text2);margin-bottom:8px;">共生成 ${entries.length} 个词条，确认保存？</div>
      <label class="text-sm">世界书名称</label>
      <input id="ai-wb-name" class="input-field" value="${escHtml(wbNameDefault)}" style="margin-bottom:8px;">
      <div style="max-height:280px;overflow-y:auto;">${previewHtml}</div>
      <div style="display:flex;gap:8px;margin-top:12px;">
        <button class="btn btn-primary" style="flex:1;" onclick="saveAiGeneratedWorldbook(${JSON.stringify(JSON.stringify(entries)).replace(/</g,'\\u003c')})">保存并绑定</button>
        <button class="btn btn-secondary" style="flex:1;" onclick="closeModal()">取消</button>
      </div>
    `);
  } catch(e) {
    alert('世界书生成失败：' + e.message);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'AI生成世界书'; }
  }
}

function saveAiGeneratedWorldbook(entriesJson) {
  const wbNameEl = document.getElementById('ai-wb-name');
  const wbName = wbNameEl?.value?.trim() || '新世界书';
  let entries;
  try { entries = JSON.parse(entriesJson); } catch(e) { alert('数据解析失败'); return; }
  
  const wbId = 'wb_' + Date.now();
  const wb = {
    id: wbId,
    name: wbName,
    entries: entries.map((e, i) => ({
      id: 'wbe_' + Date.now() + '_' + i,
      key: e.key || '词条' + (i+1),
      content: e.content || '',
      comment: e.comment || '',
      enabled: true
    }))
  };
  
  S.worldbooks.push(wb);
  localStorage.setItem('worldbooks', JSON.stringify(S.worldbooks));
  
  // Update the worldbook select in char create form
  const wbSelect = document.getElementById('new-char-wb');
  if (wbSelect) {
    const opt = document.createElement('option');
    opt.value = wbId;
    opt.textContent = wbName;
    opt.selected = true;
    wbSelect.appendChild(opt);
  }
  
  closeModal();
  showToast(`世界书「${wbName}」已保存并绑定`);
}

function exportNewChar(format) {
  const name = document.getElementById('new-char-name')?.value?.trim() || '角色';
  const persona = document.getElementById('new-char-persona')?.value || '';
  const greeting = document.getElementById('new-char-greeting')?.value || '';
  const wb = document.getElementById('new-char-wb')?.value;
  const data = { name, description: persona, first_mes: greeting, char_version: '1.0' };
  if (format === 'json') {
    downloadJSON(data, name + '.json');
  } else {
    // PNG export - embed metadata
    const canvas = document.createElement('canvas');
    canvas.width = 200; canvas.height = 200;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ff85a1';
    ctx.fillRect(0, 0, 200, 200);
    ctx.fillStyle = '#fff';
    ctx.font = '80px serif';
    ctx.textAlign = 'center';
    ctx.fillText(name.charAt(0), 100, 130);
    // Note: proper PNG metadata injection would require a library
    // For now, just download the canvas
    const link = document.createElement('a');
    link.download = name + '.png';
    link.href = canvas.toDataURL();
    link.click();
  }
}

function renderSettings() {
  const s = S.settings;
  const langNames = { 'zh-CN':'简体中文','zh-TW':'繁体中文','en':'English','ko':'한국어','es':'Español' };
  document.getElementById('settings-content').innerHTML = `
    <div class="settings-section">
      <div class="settings-section-title">个人信息</div>
      <div class="settings-item" onclick="editUserName()">
        <span class="item-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span><span class="item-label">我的名字</span>
        <span class="item-value">${s.userName || '未设置'}</span>
        <span class="chevron">›</span>
      </div>
    </div>
    <div class="settings-section">
      <div class="settings-section-title">API配置</div>
      <div class="settings-item" onclick="showScreen('screen-api-settings');renderApiSettings()">
        <span class="item-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg></span><span class="item-label">聊天API</span>
        <span class="item-value">${s.apiUrl ? '已配置' : '未配置'}</span>
        <span class="chevron">›</span>
      </div>
      <div class="settings-item" onclick="openApiProfileManager()">
        <span class="item-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg></span><span class="item-label">API 预设管理</span>
        <span class="item-value">${(function(){ const active = (S.apiProfiles||[]).find(p => p.id === S.activeApiProfileId); return active ? active.name : ((S.apiProfiles||[]).length > 0 ? (S.apiProfiles||[]).length + ' 套' : '未配置'); })()}</span>
        <span class="chevron">›</span>
      </div>
    </div>
    <div class="settings-section">
      <div class="settings-section-title">界面</div>
      <div class="settings-item" onclick="showLangPicker()">
        <span class="item-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg></span><span class="item-label">切换语言</span>
        <span class="item-value">${langNames[S.lang] || S.lang}</span>
        <span class="chevron">›</span>
      </div>
      <div class="settings-item">
        <span class="item-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg></span><span class="item-label">深色模式</span>
        <button class="toggle-switch ${s.darkMode?'on':''}" id="dark-mode-toggle" onclick="toggleDarkMode(this)"></button>
      </div>
      <div class="settings-item" onclick="showFontPicker()">
        <span class="item-icon">文</span><span class="item-label">字体风格</span>
        <span class="item-value">${{default:'默认',serif:'衬线体',mono:'等宽',round:'手写'}[s.fontStyle||'default']||'默认'}</span>
        <span class="chevron">›</span>
      </div>
      <div class="settings-item" onclick="showBubbleThemePicker()">
        <span class="item-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg></span><span class="item-label">气泡主题</span>
        <span class="item-value">${{default:'青绿默认',pink_blue:'粉蓝',dark_purple:'暗紫星空',warm_orange:'橙暖秋',forest:'墨绿极简',monochrome:'黑白简约'}[s.bubbleThemeGlobal||'default']||'青绿默认'}</span>
        <span class="chevron">›</span>
      </div>
      <div class="settings-item" onclick="openApp('beauty')">
        <span class="item-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 011.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg></span><span class="item-label">主题美化</span>
        <span class="chevron">›</span>
      </div>
      <div class="settings-item" onclick="openApp('fonts')">
        <span class="item-icon">字</span><span class="item-label">字体管理</span>
        <span class="chevron">›</span>
      </div>
    </div>
    <div class="settings-section">
      <div class="settings-section-title">功能</div>
      <div class="settings-item">
        <span class="item-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><span class="item-label">安全渲染模式</span>
        <button class="toggle-switch ${s.secureRender?'on':''}" onclick="toggleSetting('secureRender',this)"></button>
      </div>
      <div class="settings-item">
        <span class="item-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></span>
        <div style="flex:1;">
          <div class="item-label">界面渲染</div>
          <div style="font-size:11px;color:var(--text2);margin-top:2px;">开启后消息中的 HTML 代码将被渲染展示</div>
        </div>
        <button class="toggle-switch ${s.htmlRender?'on':''}" onclick="toggleHtmlRender(this)"></button>
      </div>
      <div class="settings-item" onclick="showScreen('screen-console');renderConsole()">
        <span class="item-icon">控</span><span class="item-label">移动端控制台</span>
        <span class="chevron">›</span>
      </div>
      <div class="settings-item">
        <span class="item-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg></span><span class="item-label">允许论坛AI发帖</span>
        <button class="toggle-switch ${s.forumAiPost?'on':''}" onclick="toggleSetting('forumAiPost',this)"></button>
      </div>
      <div class="settings-item" onclick="openApp('presets')">
        <span class="item-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg></span><span class="item-label">AI预设管理</span>
        <span class="chevron">›</span>
      </div>
    </div>
    <div class="settings-section">
      <div class="settings-section-title">数据管理</div>
      <div class="settings-item" onclick="exportAllData()">
        <span class="item-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg></span><span class="item-label">导出全部数据</span>
        <span class="item-value">备份</span>
        <span class="chevron">›</span>
      </div>
      <div class="settings-item" onclick="importAllData()">
        <span class="item-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span><span class="item-label">导入数据</span>
        <span class="item-value">恢复</span>
        <span class="chevron">›</span>
      </div>
      <div class="settings-item" onclick="compressAllImages()">
        <span class="item-icon">压</span><span class="item-label">压缩图片数据</span>
        <span class="item-value">减少内存</span>
        <span class="chevron">›</span>
      </div>
      <div class="settings-item" onclick="compressAllData()">
        <span class="item-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></span><span class="item-label">压缩全部数据</span>
        <span class="item-value">深度清理</span>
        <span class="chevron">›</span>
      </div>
    </div>
    <div class="settings-section">
      <div class="settings-section-title">安全</div>
      <div class="settings-item" onclick="showScreen('screen-lock-settings');renderLockSettings()">
        <span class="item-icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg></span><span class="item-label">锁屏密码</span>
        <span class="chevron">›</span>
      </div>
    </div>
    <div class="settings-section">
      <div class="settings-section-title">关于</div>
      <div class="settings-item">
        <span class="item-icon">ℹ</span><span class="item-label">云朵机</span>
        <span class="item-value">v2.1</span>
      </div>
    </div>
  `;
}

// ==================== API PROFILE MANAGER ====================
function saveApiProfiles() {
  localStorage.setItem('apiProfiles', JSON.stringify(S.apiProfiles));
}

function openApiProfileManager() {
  renderApiProfileManager();
  showModal(document.getElementById('_api-profile-modal-content')?.innerHTML || _buildApiProfileModalHtml());
}

function _buildApiProfileModalHtml() {
  const profiles = S.apiProfiles || [];
  const activeId = S.activeApiProfileId;
  const profileRows = profiles.map((p, i) => `
    <div style="display:flex;align-items:center;gap:8px;padding:10px 12px;background:${p.id === activeId ? 'rgba(79,184,176,0.12)' : 'var(--card)'};border-radius:12px;border:1.5px solid ${p.id === activeId ? 'var(--primary)' : 'var(--border)'};margin-bottom:8px;">
      <div style="flex:1;min-width:0;cursor:pointer;" onclick="applyApiProfile('${p.id}');closeModal();renderSettings();" title="点击切换到此预设">
        <div style="font-size:13px;font-weight:700;color:${p.id === activeId ? 'var(--primary)' : 'var(--text)'};display:flex;align-items:center;gap:6px;">
          ${escHtml(p.name)}
          ${p.id === activeId ? '<span style="font-size:10px;background:var(--primary);color:#fff;padding:1px 6px;border-radius:8px;">使用中</span>' : '<span style="font-size:10px;color:var(--text2);padding:1px 6px;border:1px solid var(--border);border-radius:8px;">点击切换</span>'}
        </div>
        <div style="font-size:11px;color:var(--text2);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(p.apiUrl || '未配置')} · ${escHtml(p.model || '?')}</div>
      </div>
      <button onclick="event.stopPropagation();editApiProfile('${p.id}');" style="padding:5px 8px;background:var(--border);color:var(--text);border:none;border-radius:8px;font-size:12px;cursor:pointer;font-family:var(--font);">编辑</button>
      <button onclick="event.stopPropagation();deleteApiProfile('${p.id}');" style="padding:5px 8px;background:rgba(255,59,48,0.12);color:var(--red);border:none;border-radius:8px;font-size:12px;cursor:pointer;font-family:var(--font);">删除</button>
    </div>`).join('');
  return `
    <div class="modal-handle"></div>
    <div class="modal-title">API 预设管理</div>
    <div style="font-size:12px;color:var(--text2);margin-bottom:12px;">保存多套 API 配置，一键切换主 API / 备用 API</div>
    ${profiles.length === 0 ? '<div style="text-align:center;padding:20px;color:var(--text2);font-size:13px;">暂无预设，点下方按钮添加</div>' : profileRows}
    <button class="btn btn-primary full-width mt8" onclick="closeModal();addApiProfile();">+ 保存当前配置为新预设</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">关闭</button>
  `;
}

function addApiProfile() {
  const s = S.settings;
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">添加 API 预设</div>
    <label class="text-sm">预设名称</label>
    <input id="ap-name" class="input-field" placeholder="例如：主API / 备用API / DeepSeek" value="${escHtml(s.apiUrl ? (s.apiModel || '') + ' 配置' : '新预设')}">
    <label class="text-sm">API地址</label>
    <input id="ap-url" class="input-field" value="${escHtml(s.apiUrl || '')}" placeholder="https://api.openai.com">
    <label class="text-sm">API Key</label>
    <input id="ap-key" class="input-field" type="password" value="${escHtml(s.apiKey || '')}" placeholder="sk-...">
    <label class="text-sm">模型</label>
    <input id="ap-model" class="input-field" value="${escHtml(s.apiModel || '')}" placeholder="gpt-4o">
    <label class="text-sm">Temperature</label>
    <input id="ap-temp" class="input-field" type="number" step="0.1" min="0" max="2" value="${s.temperature || 0.8}">
    <label class="text-sm">最大Token</label>
    <input id="ap-maxtokens" class="input-field" type="number" value="${s.maxTokens || 2000}">
    <div style="display:flex;gap:8px;margin-top:10px;">
      <button class="btn btn-primary" style="flex:1;" onclick="saveNewApiProfile()">保存</button>
      <button class="btn btn-secondary" style="flex:1;" onclick="closeModal()">取消</button>
    </div>
  `);
}

function saveNewApiProfile() {
  const name = document.getElementById('ap-name')?.value?.trim();
  if (!name) { alert('请填写预设名称'); return; }
  const profile = {
    id: 'apf_' + Date.now(),
    name,
    apiUrl: document.getElementById('ap-url')?.value?.trim() || '',
    apiKey: document.getElementById('ap-key')?.value?.trim() || '',
    model: document.getElementById('ap-model')?.value?.trim() || '',
    temperature: parseFloat(document.getElementById('ap-temp')?.value) || 0.8,
    maxTokens: parseInt(document.getElementById('ap-maxtokens')?.value) || 2000,
  };
  S.apiProfiles.push(profile);
  saveApiProfiles();
  closeModal();
  showToast(`已保存预设「${profile.name}」`);
  openApiProfileManager();
}

function editApiProfile(id) {
  const p = S.apiProfiles.find(p => p.id === id);
  if (!p) return;
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">编辑预设「${escHtml(p.name)}」</div>
    <label class="text-sm">预设名称</label>
    <input id="ep-name" class="input-field" value="${escHtml(p.name)}">
    <label class="text-sm">API地址</label>
    <input id="ep-url" class="input-field" value="${escHtml(p.apiUrl || '')}" placeholder="https://api.openai.com">
    <label class="text-sm">API Key</label>
    <input id="ep-key" class="input-field" type="password" value="${escHtml(p.apiKey || '')}" placeholder="sk-...">
    <label class="text-sm">模型</label>
    <input id="ep-model" class="input-field" value="${escHtml(p.model || '')}" placeholder="gpt-4o">
    <label class="text-sm">Temperature</label>
    <input id="ep-temp" class="input-field" type="number" step="0.1" min="0" max="2" value="${p.temperature || 0.8}">
    <label class="text-sm">最大Token</label>
    <input id="ep-maxtokens" class="input-field" type="number" value="${p.maxTokens || 2000}">
    <div style="display:flex;gap:8px;margin-top:10px;">
      <button class="btn btn-primary" style="flex:1;" onclick="saveEditedApiProfile('${id}')">保存</button>
      <button class="btn btn-secondary" style="flex:1;" onclick="closeModal();openApiProfileManager();">取消</button>
    </div>
  `);
}

function saveEditedApiProfile(id) {
  const p = S.apiProfiles.find(p => p.id === id);
  if (!p) return;
  p.name = document.getElementById('ep-name')?.value?.trim() || p.name;
  p.apiUrl = document.getElementById('ep-url')?.value?.trim() || '';
  p.apiKey = document.getElementById('ep-key')?.value?.trim() || '';
  p.model = document.getElementById('ep-model')?.value?.trim() || '';
  p.temperature = parseFloat(document.getElementById('ep-temp')?.value) || 0.8;
  p.maxTokens = parseInt(document.getElementById('ep-maxtokens')?.value) || 2000;
  saveApiProfiles();
  closeModal();
  showToast(`预设「${p.name}」已更新`);
  openApiProfileManager();
}

function applyApiProfile(id) {
  const p = S.apiProfiles.find(p => p.id === id);
  if (!p) return;
  S.settings.apiUrl = p.apiUrl;
  S.settings.apiKey = p.apiKey;
  S.settings.apiModel = p.model;
  S.settings.temperature = p.temperature;
  S.settings.maxTokens = p.maxTokens;
  S.activeApiProfileId = id;
  localStorage.setItem('activeApiProfileId', id);
  saveSettings();
  showToast(`已切换至「${p.name}」`);
  // Refresh inline preset list if API settings screen is open
  if (S.currentScreen === 'screen-api-settings') {
    setTimeout(renderApiSettings, 100);
  }
}

function deleteApiProfile(id) {
  if (!confirm('确认删除此预设？')) return;
  S.apiProfiles = S.apiProfiles.filter(p => p.id !== id);
  if (S.activeApiProfileId === id) {
    S.activeApiProfileId = null;
    localStorage.removeItem('activeApiProfileId');
  }
  saveApiProfiles();
  closeModal();
  openApiProfileManager();
}

function editUserName() {
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">设置我的名字</div>
    <div style="font-size:12px;color:var(--text2);margin-bottom:12px;">此名字会在小说、群聊中作为你的角色名使用（替换 {{user}}）</div>
    <input id="username-input" class="input-field" placeholder="请输入你的名字" value="${escHtml(S.settings.userName || '')}">
    <button class="btn btn-primary full-width mt8" onclick="saveUserName()">保存</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
  setTimeout(() => document.getElementById('username-input')?.focus(), 100);
}

function saveUserName() {
  const name = document.getElementById('username-input')?.value?.trim();
  if (!name) { alert('请输入名字'); return; }
  S.settings.userName = name;
  saveSettings();
  closeModal();
  renderSettings();
  showToast(`已设置名字为「${name}」`);
}

function toggleSetting(key, btn) {
  S.settings[key] = !S.settings[key];
  btn.classList.toggle('on', S.settings[key]);
  saveSettings();
}

function toggleHtmlRender(btn) {
  S.settings.htmlRender = !S.settings.htmlRender;
  btn.classList.toggle('on', S.settings.htmlRender);
  saveSettings();
  showToast(S.settings.htmlRender ? '界面渲染已开启，HTML代码将被渲染展示' : '界面渲染已关闭');
  // Re-render current chat messages to apply change
  if (typeof renderChatMessages === 'function') renderChatMessages();
}

// ── 数据导出/导入/压缩 ──
async function exportAllData() {
  // 先从 IDB 读取最新的 favorites/stickers，确保导出完整
  const [latestFavs, latestStickers] = await Promise.all([
    FavoritesIDB.load().catch(() => S.favorites || []),
    StickersIDB.load().catch(() => S.stickers || [])
  ]);
  const data = {
    version: 3,
    exportTime: new Date().toISOString(),
    chars: S.chars,
    chats: S.chats,
    worldbooks: S.worldbooks,
    novels: S.novels,
    forumPosts: S.forumPosts,
    musicList: S.musicList,
    settings: S.settings,
    chatSettings: S.chatSettings,
    beauty: S.beauty,
    customCSS: S.customCSS,
    framePhotos: S.framePhotos,
    fontPresets: S.fontPresets || [],
    aiPresets: S.aiPresets || [],
    favorites: latestFavs,
    stickers: latestStickers,
    groups: S.groups || [],
    groupChats: S.groupChats || {},
    moments: S.moments || [],
    linkedProfiles: S.linkedProfiles || [],
    apiProfiles: S.apiProfiles || [],
  };
  downloadJSON(data, 'ai_phone_backup_' + new Date().toISOString().slice(0,10) + '.json');
  clog('info', '数据已导出（含收藏、贴纸、群聊、朋友圈等全量数据）');
}

function importAllData() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = '.json';
  input.onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      if (data.chars) { S.chars = data.chars; saveChars(); }
      if (data.chats) { S.chats = data.chats; saveChats(); }
      if (data.worldbooks) { S.worldbooks = data.worldbooks; saveWorldbooks(); }
      if (data.novels) { S.novels = data.novels; saveNovels(S.novels); }
      if (data.forumPosts) { S.forumPosts = data.forumPosts; saveForumPosts(); }
      if (data.musicList) { S.musicList = data.musicList; DexieKV.set('musicList', S.musicList); try { localStorage.setItem('musicList', JSON.stringify(S.musicList)); } catch(e){} }
      if (data.settings) { S.settings = data.settings; saveSettings(); }
      if (data.chatSettings) { S.chatSettings = data.chatSettings; DexieKV.set('chatSettings', S.chatSettings); try { localStorage.setItem('chatSettings', JSON.stringify(S.chatSettings)); } catch(e){} }
      if (data.beauty) { S.beauty = data.beauty; DexieKV.set('beauty', S.beauty); try { localStorage.setItem('beauty', JSON.stringify(S.beauty)); } catch(e){} if (data.beauty.vars) applyCSSVars(data.beauty.vars); }
      if (data.customCSS) { S.customCSS = data.customCSS; DexieKV.set('customCSS', data.customCSS); try { localStorage.setItem('customCSS', data.customCSS); } catch(e){} let st = document.getElementById('custom-style'); if (!st) { st = document.createElement('style'); st.id = 'custom-style'; document.head.appendChild(st); } st.textContent = data.customCSS; }
      if (data.framePhotos) { S.framePhotos = data.framePhotos; DexieKV.set('framePhotos', data.framePhotos); try { localStorage.setItem('framePhotos', JSON.stringify(data.framePhotos)); } catch(e){} }
      if (data.fontPresets) { S.fontPresets = data.fontPresets; DexieKV.set('fontPresets', data.fontPresets); try { localStorage.setItem('fontPresets', JSON.stringify(data.fontPresets)); } catch(e){} }
      if (data.aiPresets) { S.aiPresets = data.aiPresets; DexieKV.set('aiPresets', data.aiPresets); try { localStorage.setItem('aiPresets', JSON.stringify(data.aiPresets)); } catch(e){} }
      if (data.favorites) { S.favorites = data.favorites; saveFavorites(); }
      if (data.stickers) { S.stickers = data.stickers; saveStickers(); }
      if (data.groups) { S.groups = data.groups; saveGroups(); }
      if (data.groupChats) { S.groupChats = data.groupChats; saveGroupChats(); }
      if (data.moments) { S.moments = data.moments; DexieKV.set('moments', S.moments); try { localStorage.setItem('moments', JSON.stringify(S.moments)); } catch(e){} }
      if (data.linkedProfiles) { S.linkedProfiles = data.linkedProfiles; DexieKV.set('linkedProfiles', S.linkedProfiles); try { localStorage.setItem('linkedProfiles', JSON.stringify(S.linkedProfiles)); } catch(e){} }
      if (data.apiProfiles) { S.apiProfiles = data.apiProfiles; DexieKV.set('apiProfiles', S.apiProfiles); try { localStorage.setItem('apiProfiles', JSON.stringify(S.apiProfiles)); } catch(e){} }
      alert('数据导入成功！请刷新页面完成恢复。');
      clog('info', '数据已导入（含收藏、贴纸、群聊等全量数据）');
    } catch (err) {
      alert('导入失败: ' + err.message);
    }
  };
  input.click();
}

async function compressAllImages() {
  const QUALITY = 0.5;
  const MAX_SIZE = 400;
  let compressed = 0;
  
  const compressDataURL = (dataURL) => new Promise(resolve => {
    if (!dataURL || !dataURL.startsWith('data:image')) { resolve(dataURL); return; }
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = Math.min(1, MAX_SIZE / Math.max(img.width, img.height));
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', QUALITY));
    };
    img.onerror = () => resolve(dataURL);
    img.src = dataURL;
  });
  
  // Compress char avatars
  for (const c of S.chars) {
    if (c.avatar && c.avatar.startsWith('data:')) {
      c.avatar = await compressDataURL(c.avatar);
      compressed++;
    }
  }
  saveChars();
  
  // Compress frame photos
  for (let i = 0; i < S.framePhotos.length; i++) {
    if (S.framePhotos[i]) {
      S.framePhotos[i] = await compressDataURL(S.framePhotos[i]);
      compressed++;
    }
  }
  localStorage.setItem('framePhotos', JSON.stringify(S.framePhotos));
  renderPhotoFrame();
  
  // Compress chat settings avatars
  for (const charId in S.chatSettings) {
    const cs = S.chatSettings[charId];
    if (cs.charAvatar) { cs.charAvatar = await compressDataURL(cs.charAvatar); compressed++; }
    if (cs.myAvatar) { cs.myAvatar = await compressDataURL(cs.myAvatar); compressed++; }
  }
  localStorage.setItem('chatSettings', JSON.stringify(S.chatSettings));
  
  clog('info', `压缩完成，共处理 ${compressed} 张图片`);
  alert(`图片压缩完成！共处理了 ${compressed} 张图片。`);
}

async function compressAllData() {
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">压缩全部数据</div>
    <div style="font-size:13px;color:var(--text2);margin-bottom:14px;line-height:1.6;">
      此操作将压缩所有图片、精简聊天记录上限(200条/对话)、清理论坛旧帖(保留100条)和API历史(保留50条)。<br>
      <span style="color:var(--red);font-weight:600;">注意：建议先导出备份！</span>
    </div>
    <div id="compress-progress" style="display:none;padding:12px;background:var(--bg);border-radius:10px;margin-bottom:12px;font-size:12px;color:var(--text2);line-height:1.7;"></div>
    <button class="btn btn-primary full-width" id="compress-start-btn" onclick="doCompressAllData()">开始压缩</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
}

async function doCompressAllData() {
  const progress = document.getElementById('compress-progress');
  const startBtn = document.getElementById('compress-start-btn');
  if (startBtn) { startBtn.disabled = true; startBtn.textContent = '压缩中...'; }
  if (progress) progress.style.display = 'block';
  const setProgress = (msg) => { if (progress) progress.innerHTML += msg + '<br>'; };

  const getBefore = () => {
    let size = 0;
    for (let i = 0; i < localStorage.length; i++) {
      size += (localStorage.getItem(localStorage.key(i)) || '').length;
    }
    return size;
  };
  const before = getBefore();

  setProgress('正在压缩头像和图片...');
  const QUALITY = 0.5, MAX_SIZE = 400;
  const compressDataURL = (dataURL) => new Promise(resolve => {
    if (!dataURL || !dataURL.startsWith('data:image')) { resolve(dataURL); return; }
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = Math.min(1, MAX_SIZE / Math.max(img.width, img.height));
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', QUALITY));
    };
    img.onerror = () => resolve(dataURL);
    img.src = dataURL;
  });
  let imgCount = 0;
  for (const c of S.chars) {
    if (c.avatar && c.avatar.startsWith('data:')) { c.avatar = await compressDataURL(c.avatar); imgCount++; }
  }
  saveChars();
  for (let i = 0; i < S.framePhotos.length; i++) {
    if (S.framePhotos[i]) { S.framePhotos[i] = await compressDataURL(S.framePhotos[i]); imgCount++; }
  }
  localStorage.setItem('framePhotos', JSON.stringify(S.framePhotos));
  for (const charId in S.chatSettings) {
    const cs = S.chatSettings[charId];
    if (cs.charAvatar) { cs.charAvatar = await compressDataURL(cs.charAvatar); imgCount++; }
    if (cs.myAvatar) { cs.myAvatar = await compressDataURL(cs.myAvatar); imgCount++; }
  }
  localStorage.setItem('chatSettings', JSON.stringify(S.chatSettings));
  setProgress('&nbsp;&nbsp;图片: 已压缩 ' + imgCount + ' 张');

  setProgress('正在精简聊天记录(每对话保留最新200条)...');
  let chatTrimmed = 0;
  for (const charId in S.chats) {
    const chat = S.chats[charId] || [];
    if (chat.length > 200) { chatTrimmed += chat.length - 200; S.chats[charId] = chat.slice(-200); }
  }
  saveChats();
  setProgress('&nbsp;&nbsp;聊天: 已删除 ' + chatTrimmed + ' 条旧消息');

  setProgress('正在清理论坛旧帖(保留最新100条)...');
  const forumBefore = S.forumPosts.length;
  if (S.forumPosts.length > 100) { S.forumPosts = S.forumPosts.slice(-100); saveForumPosts(); }
  setProgress('&nbsp;&nbsp;论坛: ' + (forumBefore - S.forumPosts.length) + ' 条旧帖已清理');

  setProgress('正在清理API历史和控制台...');
  S.apiHistory = (S.apiHistory || []).slice(-50);
  localStorage.setItem('apiHistory', JSON.stringify(S.apiHistory));
  S.consoleLogs = S.consoleLogs.slice(-100);

  const after = getBefore();
  const savedKB = Math.max(0, Math.round((before - after) / 1024));
  setProgress('<b>全部完成！共释放约 ' + savedKB + ' KB 存储空间。</b>');
  if (startBtn) { startBtn.textContent = '关闭'; startBtn.disabled = false; startBtn.onclick = closeModal; }
  clog('info', `数据压缩完成，共释放 ${savedKB} KB`);
}


function previewBubbleCSS() {
  const css = document.getElementById('cs-bubbleCSS')?.value || '';
  applyBubbleCSSToChat(css);
  showToast('气泡CSS已预览，保存后生效');
}

function importBubbleCSSFile() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = '.css,.txt';
  input.onchange = e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const el = document.getElementById('cs-bubbleCSS');
      if (el) { el.value = reader.result; showToast('CSS文件已导入'); }
    };
    reader.readAsText(file);
  };
  input.click();
}

function showBubbleCssHelp() {
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">气泡CSS示例</div>
    <div style="font-size:12px;color:var(--text2);margin-bottom:10px;">复制以下代码到CSS输入框中使用：</div>
    <div style="background:#1a1a1a;color:#e8e8e8;border-radius:10px;padding:12px;font-family:monospace;font-size:11px;line-height:1.7;overflow-x:auto;white-space:pre;">/* 圆角方形气泡 */
.msg-bubble {
  border-radius: 4px;
}

/* 渐变发送气泡 */
.message-row.outgoing .msg-bubble {
  background: linear-gradient(135deg, #ff85a1, #c0392b);
  color: #fff;
}

/* 淡蓝色接收气泡 */
.message-row.incoming .msg-bubble {
  background: #e8f4ff;
  color: #1a3a5c;
  border: 1px solid #c8dff5;
}

/* 添加阴影 */
.msg-bubble {
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}</div>
    <button class="btn btn-primary full-width mt8" onclick="closeModal()">关闭</button>
  `);
}

function applyBubbleCSSToChat(css) {
  let styleEl = document.getElementById('custom-bubble-css-style');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'custom-bubble-css-style';
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = css || '';
}

function showLangPicker() {
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">选择语言</div>
    ${[['zh-CN','简体中文'],['zh-TW','繁体中文'],['en','English'],['ko','한국어'],['es','Español']].map(([code,label]) => `
      <div class="settings-item" onclick="setLang('${code}')">
        <span class="item-label">${label}</span>
        ${S.lang===code ? '<span>✓</span>' : ''}
      </div>
    `).join('')}
  `);
}

function setLang(code) {
  S.lang = code;
  localStorage.setItem('lang', code);
  applyI18n();
  closeModal();
  renderSettings();
}

function renderApiSettings() {
  const s = S.settings;
  document.getElementById('api-settings-content').innerHTML = `
    <div class="api-warning">API密钥仅存储在本地，不会上传到任何服务器</div>
    
    <h3 style="margin:16px 0 8px;font-size:15px;color:var(--text);">聊天API</h3>
    <label class="text-sm">API类型</label>
    <select id="api-type" class="input-field" onchange="updateApiUrlHint()">
      <option value="openai" ${s.apiType==='openai'||!s.apiType?'selected':''}>OpenAI兼容</option>
      <option value="claude" ${s.apiType==='claude'?'selected':''}>Anthropic Claude</option>
      <option value="gemini" ${s.apiType==='gemini'?'selected':''}>Google Gemini</option>
      <option value="custom" ${s.apiType==='custom'?'selected':''}>自定义</option>
    </select>
    <label class="text-sm">API地址</label>
    <input id="api-url" class="input-field" value="${s.apiUrl||''}" placeholder="https://api.openai.com">
    <div id="api-url-hint" class="text-sm" style="margin-bottom:8px;color:var(--primary)"></div>
    <label class="text-sm">API Key</label>
    <input id="api-key" class="input-field" type="password" value="${s.apiKey||''}" placeholder="sk-...">
    <label class="text-sm">模型</label>
    <div style="display:flex;gap:8px;align-items:center;margin:4px 0;">
      <select id="api-model-select" class="input-field" style="flex:1;" onchange="document.getElementById('api-model').value=this.value">
        ${s.apiModel ? `<option value="${s.apiModel}" selected>${s.apiModel}</option>` : '<option value="">请先拉取模型</option>'}
      </select>
      <button id="fetch-models-btn" class="btn btn-secondary" style="white-space:nowrap;padding:8px 12px;font-size:13px;" onclick="fetchModels()">拉取模型</button>
    </div>
    <input id="api-model" class="input-field" value="${s.apiModel||''}" placeholder="或手动输入模型名" style="margin-top:4px;">
    <p style="font-size:11px;color:var(--text2);margin:2px 0 8px;">下拉选择已拉取的模型，或在上方手动输入</p>
    <label class="text-sm">Temperature</label>
    <input id="api-temp" class="input-field" type="number" step="0.1" min="0" max="2" value="${s.temperature||0.8}">
    <label class="text-sm">最大Token</label>
    <input id="api-maxtokens" class="input-field" type="number" value="${s.maxTokens||2000}">
    <div style="display:flex;gap:8px;margin-top:10px;">
      <button class="btn btn-secondary" style="flex:1;" onclick="testApi()">测试连接</button>
      <button class="btn btn-primary" style="flex:1;" onclick="saveApiSettingsAsPreset()">保存为预设</button>
    </div>

    <!-- API预设管理内嵌区域 -->
    <div style="margin-top:14px;background:rgba(79,184,176,0.06);border:1px solid rgba(79,184,176,0.18);border-radius:12px;padding:12px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <div style="font-size:13px;font-weight:700;color:var(--accent);">API预设管理</div>
        <button onclick="openApiProfileManager()" style="font-size:11px;background:none;border:1px solid var(--primary);color:var(--primary);border-radius:8px;padding:3px 10px;cursor:pointer;font-family:var(--font);">管理全部</button>
      </div>
      <div id="api-preset-quick-list" style="display:flex;flex-direction:column;gap:6px;">
        ${(S.apiProfiles||[]).length === 0
          ? '<div style="font-size:12px;color:var(--text2);text-align:center;padding:8px 0;">暂无预设，填写上方API信息后点击"保存为预设"</div>'
          : (S.apiProfiles||[]).map(p => `
            <div style="display:flex;align-items:center;gap:8px;padding:8px 10px;background:${p.id === S.activeApiProfileId ? 'rgba(79,184,176,0.12)' : 'var(--card)'};border-radius:10px;border:1px solid ${p.id === S.activeApiProfileId ? 'var(--primary)' : 'var(--border)'};">
              <div style="flex:1;min-width:0;cursor:pointer;" onclick="applyApiProfile('${p.id}');renderApiSettings();" title="点击切换">
                <div style="font-size:12px;font-weight:700;color:${p.id === S.activeApiProfileId ? 'var(--primary)' : 'var(--text)'};display:flex;align-items:center;gap:5px;">
                  ${escHtml(p.name)}
                  ${p.id === S.activeApiProfileId ? '<span style="font-size:9px;background:var(--primary);color:#fff;padding:1px 5px;border-radius:6px;">使用中</span>' : '<span style="font-size:9px;color:var(--text2);padding:1px 5px;border:1px solid var(--border);border-radius:6px;">切换</span>'}
                </div>
                <div style="font-size:10px;color:var(--text2);margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(p.model||'?')}</div>
              </div>
            </div>`).join('')
        }
      </div>
    </div>
    
    <h3 style="margin:16px 0 8px;font-size:15px;color:var(--text);">MiniMax语音API</h3>
    <label class="text-sm">MiniMax API Key</label>
    <input id="minimax-key" class="input-field" type="password" value="${s.minimaxApiKey||''}" placeholder="minimax api key">
    <label class="text-sm">MiniMax Group ID</label>
    <input id="minimax-groupid" class="input-field" value="${s.minimaxGroupId||''}" placeholder="group_id">
    
    <h3 style="margin:16px 0 8px;font-size:15px;color:var(--text);">NovelAI生图</h3>
    <label class="text-sm">NovelAI API地址</label>
    <input id="nai-url" class="input-field" value="${s.novelaiUrl||'https://image.novelai.net'}" placeholder="https://image.novelai.net">
    <label class="text-sm mt8">NovelAI API Key (Bearer Token)</label>
    <input id="nai-key" class="input-field" type="password" value="${s.novelaiKey||''}" placeholder="粘贴 Bearer Token">

    <label class="text-sm mt8">模型</label>
    <select id="nai-model" class="input-field">
      <option value="nai-diffusion-4-5-full" ${(s.novelaiModel||'nai-diffusion-4-5-full')==='nai-diffusion-4-5-full'?'selected':''}>NAI Diffusion V4.5 Full 🔥（最新，画质最强）</option>
      <option value="nai-diffusion-4-5-curated" ${s.novelaiModel==='nai-diffusion-4-5-curated'?'selected':''}>NAI Diffusion V4.5 Curated（稳定版）</option>
      <option value="nai-diffusion-4-full" ${s.novelaiModel==='nai-diffusion-4-full'?'selected':''}>NAI Diffusion V4 Full（写实/人像）</option>
      <option value="nai-diffusion-4-curated" ${s.novelaiModel==='nai-diffusion-4-curated'?'selected':''}>NAI Diffusion V4 Curated（质量稳定）</option>
      <option value="nai-diffusion-3" ${s.novelaiModel==='nai-diffusion-3'?'selected':''}>NAI Diffusion Anime V3（纯二次元风格）</option>
      <option value="nai-diffusion-4-curated-preview" ${s.novelaiModel==='nai-diffusion-4-curated-preview'?'selected':''}>NAI Diffusion V4 Curated Preview</option>
      <option value="nai-diffusion-4-full-preview" ${s.novelaiModel==='nai-diffusion-4-full-preview'?'selected':''}>NAI Diffusion V4 Full Preview</option>
      <option value="nai-diffusion-2" ${s.novelaiModel==='nai-diffusion-2'?'selected':''}>NAI Diffusion Anime V2</option>
      <option value="safe-diffusion" ${s.novelaiModel==='safe-diffusion'?'selected':''}>NAI Diffusion Furry（Safe）</option>
    </select>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
      <div>
        <label class="text-sm">宽度 Width</label>
        <select id="nai-width" class="input-field">
          ${[512,640,768,832,1024,1216].map(v=>`<option value="${v}" ${(s.novelaiWidth||832)==v?'selected':''}>${v}</option>`).join('')}
        </select>
      </div>
      <div>
        <label class="text-sm">高度 Height</label>
        <select id="nai-height" class="input-field">
          ${[512,640,768,832,1024,1216].map(v=>`<option value="${v}" ${(s.novelaiHeight||1216)==v?'selected':''}>${v}</option>`).join('')}
        </select>
      </div>
      <div>
        <label class="text-sm">步数 Steps (1-50)</label>
        <input id="nai-steps" class="input-field" type="number" min="1" max="50" value="${s.novelaiSteps||28}">
      </div>
      <div>
        <label class="text-sm">CFG Scale (1-10)</label>
        <input id="nai-cfg" class="input-field" type="number" step="0.5" min="1" max="10" value="${s.novelaiCfg||6}">
      </div>
    </div>

    <label class="text-sm mt8">采样器 Sampler</label>
    <select id="nai-sampler" class="input-field">
      ${['k_euler_ancestral','k_euler','k_dpmpp_2s_ancestral','k_dpmpp_2m','k_dpmpp_sde','ddim_v3'].map(v=>`<option value="${v}" ${(s.novelaiSampler||'k_euler_ancestral')===v?'selected':''}>${v}</option>`).join('')}
    </select>

    <label class="text-sm mt8">噪声计划 Noise Schedule</label>
    <select id="nai-noise" class="input-field">
      ${['karras','exponential','polyexponential','native'].map(v=>`<option value="${v}" ${(s.novelaiNoiseSchedule||'karras')===v?'selected':''}>${v}</option>`).join('')}
    </select>

    <label class="text-sm mt8">正面提示词 Positive Prompt</label>
    <textarea id="nai-pos" class="input-field" rows="3" placeholder="best quality, amazing quality...">${s.novelaiPositive||''}</textarea>

    <label class="text-sm mt8">负面提示词 Negative Prompt</label>
    <textarea id="nai-neg" class="input-field" rows="3" placeholder="lowres, bad quality...">${s.novelaiNegative||''}</textarea>

    <label class="text-sm mt8">固定种子 Seed（0=随机）</label>
    <input id="nai-seed" class="input-field" type="number" min="0" value="${s.novelaiSeed||0}">

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
      <div class="settings-item" style="border:1px solid var(--border);border-radius:10px;padding:10px;">
        <span class="item-label" style="font-size:13px;">自动质量词</span>
        <button class="toggle-switch ${s.novelaiQuality!==false?'on':''}" id="nai-quality" onclick="this.classList.toggle('on')"></button>
      </div>
      <div class="settings-item" style="border:1px solid var(--border);border-radius:10px;padding:10px;">
        <span class="item-label" style="font-size:13px;">SMEA <span style="font-size:10px;color:var(--text2);">（仅V3）</span></span>
        <button class="toggle-switch ${s.novelaiSmea?'on':''}" id="nai-smea" onclick="this.classList.toggle('on')"></button>
      </div>
      <div class="settings-item" style="border:1px solid var(--border);border-radius:10px;padding:10px;">
        <span class="item-label" style="font-size:13px;">SMEA DYN <span style="font-size:10px;color:var(--text2);">（仅V3）</span></span>
        <button class="toggle-switch ${s.novelaiSmeaDyn?'on':''}" id="nai-smea-dyn" onclick="this.classList.toggle('on')"></button>
      </div>
      <div class="settings-item" style="border:1px solid var(--border);border-radius:10px;padding:10px;">
        <span class="item-label" style="font-size:13px;">动态阈值</span>
        <button class="toggle-switch ${s.novelaiDynThresh?'on':''}" id="nai-dynthresh" onclick="this.classList.toggle('on')"></button>
      </div>
    </div>
    <button class="btn btn-secondary full-width mt8" onclick="testNovelAI()">测试生成一张图</button>
  `;
}

function updateApiUrlHint() {
  const type = document.getElementById('api-type')?.value;
  const hints = {
    openai: 'https://api.openai.com',
    claude: 'https://api.anthropic.com',
    gemini: 'https://generativelanguage.googleapis.com/v1beta',
    custom: ''
  };
  const urlInput = document.getElementById('api-url');
  const hint = document.getElementById('api-url-hint');
  if (hints[type]) {
    if (hint) hint.textContent = '提示: ' + hints[type] + '  (请勿填写/v1)';
    if (urlInput && !urlInput.value) urlInput.value = hints[type];
  } else {
    if (hint) hint.textContent = '';
  }
}

async function fetchModels() {
  const url = document.getElementById('api-url')?.value?.trim();
  const key = document.getElementById('api-key')?.value?.trim();
  if (!url || !key) { alert('请先填写API地址和Key'); return; }
  const btn = document.getElementById('fetch-models-btn');
  if (btn) { btn.textContent = '拉取中...'; btn.disabled = true; }
  try {
    const baseUrl = url.replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/models', {
      headers: { 'Authorization': `Bearer ${key}`, 'Content-Type': 'application/json' }
    });
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    const data = await resp.json();
    const models = (data.data || data.models || []).map(m => typeof m === 'string' ? m : (m.id || m.name || '')).filter(Boolean);
    if (!models.length) throw new Error('未返回任何模型');
    const currentVal = document.getElementById('api-model-select')?.value || S.settings.apiModel || '';
    const selectEl = document.getElementById('api-model-select');
    if (selectEl) {
      selectEl.innerHTML = models.map(m => `<option value="${m}" ${m===currentVal?'selected':''}>${m}</option>`).join('');
      selectEl.style.display = 'block';
    }
    clog('info', `拉取到 ${models.length} 个模型`);
  } catch (err) {
    alert('拉取模型失败: ' + err.message);
    clog('error', '拉取模型失败: ' + err.message);
  } finally {
    if (btn) { btn.textContent = '拉取模型'; btn.disabled = false; }
  }
}

function saveApiSettings() {
  S.settings.apiType = document.getElementById('api-type')?.value;
  const rawUrl = document.getElementById('api-url')?.value?.trim() || '';
  S.settings.apiUrl = rawUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
  S.settings.apiKey = document.getElementById('api-key')?.value?.trim();
  // Prefer manual input if filled, otherwise use select
  const manualModel = document.getElementById('api-model')?.value?.trim();
  const selectModel = document.getElementById('api-model-select')?.value?.trim();
  S.settings.apiModel = (manualModel && manualModel !== (selectModel||'')) ? manualModel : (selectModel || manualModel || 'gpt-4o');
  S.settings.temperature = parseFloat(document.getElementById('api-temp')?.value) || 0.8;
  S.settings.maxTokens = parseInt(document.getElementById('api-maxtokens')?.value) || 2000;
  S.settings.minimaxApiKey = document.getElementById('minimax-key')?.value?.trim();
  S.settings.minimaxGroupId = document.getElementById('minimax-groupid')?.value?.trim();
  S.settings.novelaiUrl    = document.getElementById('nai-url')?.value?.trim();
  S.settings.novelaiKey    = document.getElementById('nai-key')?.value?.trim();
  S.settings.novelaiModel  = document.getElementById('nai-model')?.value;
  S.settings.novelaiWidth  = parseInt(document.getElementById('nai-width')?.value)  || 832;
  S.settings.novelaiHeight = parseInt(document.getElementById('nai-height')?.value) || 1216;
  S.settings.novelaiSteps  = parseInt(document.getElementById('nai-steps')?.value)  || 28;
  S.settings.novelaiCfg    = parseFloat(document.getElementById('nai-cfg')?.value)  || 5.0;
  S.settings.novelaiSampler = document.getElementById('nai-sampler')?.value || 'k_euler_ancestral';
  S.settings.novelaiNoiseSchedule = document.getElementById('nai-noise')?.value || 'karras';
  S.settings.novelaiPositive = document.getElementById('nai-pos')?.value;
  S.settings.novelaiNegative = document.getElementById('nai-neg')?.value;
  S.settings.novelaiSeed   = parseInt(document.getElementById('nai-seed')?.value)   || 0;
  S.settings.novelaiQuality   = document.getElementById('nai-quality')?.classList.contains('on');
  S.settings.novelaiSmea      = document.getElementById('nai-smea')?.classList.contains('on');
  S.settings.novelaiSmeaDyn   = document.getElementById('nai-smea-dyn')?.classList.contains('on');
  S.settings.novelaiDynThresh = document.getElementById('nai-dynthresh')?.classList.contains('on');
  saveSettings();
  clog('info', 'API设置已保存');
  goBack('screen-settings');
}

function saveApiSettingsWithPreset() {
  // First save the settings
  S.settings.apiType = document.getElementById('api-type')?.value;
  const rawUrl = document.getElementById('api-url')?.value?.trim() || '';
  S.settings.apiUrl = rawUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
  S.settings.apiKey = document.getElementById('api-key')?.value?.trim();
  const manualModel = document.getElementById('api-model')?.value?.trim();
  const selectModel = document.getElementById('api-model-select')?.value?.trim();
  S.settings.apiModel = (manualModel && manualModel !== (selectModel||'')) ? manualModel : (selectModel || manualModel || 'gpt-4o');
  S.settings.temperature = parseFloat(document.getElementById('api-temp')?.value) || 0.8;
  S.settings.maxTokens = parseInt(document.getElementById('api-maxtokens')?.value) || 2000;
  S.settings.minimaxApiKey = document.getElementById('minimax-key')?.value?.trim();
  S.settings.minimaxGroupId = document.getElementById('minimax-groupid')?.value?.trim();
  S.settings.novelaiUrl    = document.getElementById('nai-url')?.value?.trim();
  S.settings.novelaiKey    = document.getElementById('nai-key')?.value?.trim();
  S.settings.novelaiModel  = document.getElementById('nai-model')?.value;
  S.settings.novelaiWidth  = parseInt(document.getElementById('nai-width')?.value)  || 832;
  S.settings.novelaiHeight = parseInt(document.getElementById('nai-height')?.value) || 1216;
  S.settings.novelaiSteps  = parseInt(document.getElementById('nai-steps')?.value)  || 28;
  S.settings.novelaiCfg    = parseFloat(document.getElementById('nai-cfg')?.value)  || 5.0;
  S.settings.novelaiSampler = document.getElementById('nai-sampler')?.value || 'k_euler_ancestral';
  S.settings.novelaiNoiseSchedule = document.getElementById('nai-noise')?.value || 'karras';
  S.settings.novelaiPositive = document.getElementById('nai-pos')?.value;
  S.settings.novelaiNegative = document.getElementById('nai-neg')?.value;
  S.settings.novelaiSeed   = parseInt(document.getElementById('nai-seed')?.value)   || 0;
  S.settings.novelaiQuality   = document.getElementById('nai-quality')?.classList.contains('on');
  S.settings.novelaiSmea      = document.getElementById('nai-smea')?.classList.contains('on');
  S.settings.novelaiSmeaDyn   = document.getElementById('nai-smea-dyn')?.classList.contains('on');
  S.settings.novelaiDynThresh = document.getElementById('nai-dynthresh')?.classList.contains('on');
  saveSettings();
  clog('info', 'API设置已保存');
  // Now prompt to save as preset
  const url = S.settings.apiUrl || '';
  const key = S.settings.apiKey || '';
  const model = S.settings.apiModel || '';
  const temp = S.settings.temperature || 0.8;
  const maxTok = S.settings.maxTokens || 2000;
  const suggestedName = model ? model : (url ? url.replace(/https?:\/\//, '').split('/')[0] : '新预设');
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">为此配置命名并保存预设</div>
    <div style="font-size:12px;color:var(--text2);margin-bottom:12px;line-height:1.6;">设置已保存。请为当前API配置起一个名字，方便以后在"API预设管理"中快速切换。</div>
    <label class="text-sm">预设名称</label>
    <input id="save-preset-name" class="input-field" value="${escHtml(suggestedName)}" placeholder="例如：主API / 备用Claude / DeepSeek">
    <div style="margin:8px 0;padding:8px 10px;background:var(--bg);border-radius:8px;font-size:11px;color:var(--text2);line-height:1.7;">
      地址：${escHtml(url || '未填')}<br>模型：${escHtml(model || '未填')}<br>Temperature：${temp}  最大Token：${maxTok}
    </div>
    <div style="display:flex;gap:8px;margin-top:10px;">
      <button class="btn btn-primary" style="flex:1;" onclick="confirmSavePresetAndBack()">保存预设</button>
      <button class="btn btn-secondary" style="flex:1;" onclick="closeModal();goBack('screen-settings');">跳过</button>
    </div>
  `);
  setTimeout(() => { const inp = document.getElementById('save-preset-name'); if (inp) { inp.focus(); inp.select(); } }, 100);
}

function confirmSavePresetAndBack() {
  const name = document.getElementById('save-preset-name')?.value?.trim();
  if (!name) { alert('请填写预设名称'); return; }
  const profile = {
    id: 'apf_' + Date.now(),
    name,
    apiUrl: S.settings.apiUrl || '',
    apiKey: S.settings.apiKey || '',
    model: S.settings.apiModel || '',
    temperature: S.settings.temperature || 0.8,
    maxTokens: S.settings.maxTokens || 2000,
  };
  if (!S.apiProfiles) S.apiProfiles = [];
  // Avoid duplicate by name
  const existIdx = S.apiProfiles.findIndex(p => p.name === name);
  if (existIdx >= 0) { S.apiProfiles[existIdx] = { ...S.apiProfiles[existIdx], ...profile, id: S.apiProfiles[existIdx].id }; }
  else { S.apiProfiles.push(profile); }
  S.activeApiProfileId = existIdx >= 0 ? S.apiProfiles[existIdx].id : profile.id;
  localStorage.setItem('activeApiProfileId', S.activeApiProfileId);
  saveApiProfiles();
  closeModal();
  showToast(`预设「${name}」已保存`);
  goBack('screen-settings');
}

function saveApiSettingsAsPreset() {
  const url = document.getElementById('api-url')?.value?.trim() || '';
  const key = document.getElementById('api-key')?.value?.trim() || '';
  const manualModel = document.getElementById('api-model')?.value?.trim();
  const selectModel = document.getElementById('api-model-select')?.value?.trim();
  const model = (manualModel && manualModel !== (selectModel||'')) ? manualModel : (selectModel || manualModel || '');
  const temp = parseFloat(document.getElementById('api-temp')?.value) || 0.8;
  const maxTok = parseInt(document.getElementById('api-maxtokens')?.value) || 2000;
  if (!url && !key) { alert('请先填写API地址和Key再保存预设'); return; }
  // Suggest a name based on model or URL
  const suggestedName = model ? model : (url ? url.replace(/https?:\/\//, '').split('/')[0] : '新预设');
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">保存为API预设</div>
    <div style="font-size:12px;color:var(--text2);margin-bottom:12px;line-height:1.6;">将当前填写的API配置保存为预设，下次可在"API预设管理"中一键切换。</div>
    <label class="text-sm">预设名称</label>
    <input id="quick-preset-name" class="input-field" value="${escHtml(suggestedName)}" placeholder="例如：主API / 备用Claude / DeepSeek">
    <div style="margin:8px 0;padding:8px 10px;background:var(--bg);border-radius:8px;font-size:11px;color:var(--text2);line-height:1.7;">
      地址：${escHtml(url || '未填')}<br>
      模型：${escHtml(model || '未填')}<br>
      Temperature：${temp}  最大Token：${maxTok}
    </div>
    <div style="display:flex;gap:8px;margin-top:10px;">
      <button class="btn btn-primary" style="flex:1;" onclick="confirmSaveApiAsPreset('${escHtml(url)}','${escHtml(key)}','${escHtml(model)}',${temp},${maxTok})">保存预设</button>
      <button class="btn btn-secondary" style="flex:1;" onclick="closeModal()">取消</button>
    </div>
  `);
  setTimeout(() => {
    const inp = document.getElementById('quick-preset-name');
    if (inp) { inp.focus(); inp.select(); }
  }, 100);
}

function confirmSaveApiAsPreset(url, key, model, temp, maxTokens) {
  const name = document.getElementById('quick-preset-name')?.value?.trim();
  if (!name) { alert('请填写预设名称'); return; }
  const profile = {
    id: 'apf_' + Date.now(),
    name,
    apiUrl: url,
    apiKey: key,
    model,
    temperature: temp,
    maxTokens,
  };
  if (!S.apiProfiles) S.apiProfiles = [];
  S.apiProfiles.push(profile);
  saveApiProfiles();
  closeModal();
  showToast(`已保存预设「${name}」`);
  // Refresh the inline preset list in settings
  renderApiSettings();
}

async function testApi() {
  const url = document.getElementById('api-url')?.value?.trim();
  const key = document.getElementById('api-key')?.value?.trim();
  const model = document.getElementById('api-model')?.value?.trim() || document.getElementById('api-model-select')?.value?.trim() || 'gpt-4o';
  if (!url || !key) { alert('请填写API地址和Key'); return; }
  const btn = event?.target;
  const origText = btn?.textContent;
  if (btn) { btn.textContent = '测试中…'; btn.disabled = true; }
  try {
    const baseUrl = url.replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
      body: JSON.stringify({ model, messages: [{ role: 'user', content: 'Hi, reply with just "OK"' }], max_tokens: 10, stream: false })
    });
    if (resp.ok) {
      const data = await resp.json();
      const reply = data.choices?.[0]?.message?.content || '(无回复)';
      alert(`连接成功！\n模型回复：${reply}`);
      clog('info', 'API测试成功: ' + reply);
    } else {
      const e = await resp.text();
      alert(`API错误 ${resp.status}:\n${e.substring(0,300)}`);
    }
  } catch (err) {
    alert('连接失败: ' + err.message);
  } finally {
    if (btn) { btn.textContent = origText; btn.disabled = false; }
  }
}

async function testNovelAI() {
  // 优先从DOM中读取当前填写的值（即使未保存也能测试）
  const domKey  = document.getElementById('nai-key')?.value?.trim() || S.settings.novelaiKey;
  if (!domKey) { alert('请先填写 NovelAI API Key'); return; }
  const btn = event?.target;
  if (btn) { btn.textContent = '生成中...'; btn.disabled = true; }
  try {
    // 从DOM读取最新填写的参数
    const domPos  = document.getElementById('nai-pos')?.value?.trim()  || S.settings.novelaiPositive || '';
    const domNeg  = document.getElementById('nai-neg')?.value?.trim()  || S.settings.novelaiNegative || '';
    const domUrl  = document.getElementById('nai-url')?.value?.trim()  || S.settings.novelaiUrl || 'https://image.novelai.net';
    const domModel= document.getElementById('nai-model')?.value         || S.settings.novelaiModel  || 'nai-diffusion-4-5-full';
    const domSteps= parseInt(document.getElementById('nai-steps')?.value) || S.settings.novelaiSteps || 28;
    const domCfg  = parseFloat(document.getElementById('nai-cfg')?.value) || S.settings.novelaiCfg || 5;
    const domSampler = document.getElementById('nai-sampler')?.value    || S.settings.novelaiSampler || 'k_euler_ancestral';
    const domNoise   = document.getElementById('nai-noise')?.value      || S.settings.novelaiNoiseSchedule || 'karras';
    const domQuality = document.getElementById('nai-quality')?.classList.contains('on') ?? (S.settings.novelaiQuality !== false);
    const domSmea    = document.getElementById('nai-smea')?.classList.contains('on')    || S.settings.novelaiSmea    || false;
    const domSmeaDyn = document.getElementById('nai-smea-dyn')?.classList.contains('on')|| S.settings.novelaiSmeaDyn || false;

    const defaultQuality = 'best quality, amazing quality, very aesthetic, absurdres';
    // 正面提示词：用户填写的词 + 测试场景 + 兜底质量词
    const positiveParts = [];
    if (domPos) positiveParts.push(domPos);
    positiveParts.push('1girl, smile');
    if (!/masterpiece|best quality|amazing quality|very aesthetic/i.test(domPos))
      positiveParts.push(defaultQuality);
    const positivePrompt = positiveParts.join(', ');

    // 负面提示词：用户填写或默认
    const negativePrompt = domNeg || 'lowres, {bad}, error, fewer, extra, missing, worst quality, jpeg artifacts, bad quality, watermark, unfinished, displeasing, chromatic aberration, signature, extra digits, artistic error, username, scan, [abstract]';

    clog('info', `[测试] 正面词: ${positivePrompt.substring(0,100)}`);
    clog('info', `[测试] 负面词: ${negativePrompt.substring(0,80)}`);

    const apiBase = domUrl.replace(/\/$/, '');
    const isV4test = /nai-diffusion-4/.test(domModel);

    // V4/V4.5 和 V3 参数结构不同
    const testParams = isV4test ? {
      params_version: 3,
      width: 512, height: 512,
      steps: domSteps,
      scale: domCfg,
      sampler: 'k_euler_ancestral',
      noise_schedule: 'native',          // V4.5 必须 native
      negative_prompt: negativePrompt,
      n_samples: 1,
      ucPreset: 3,
      qualityToggle: domQuality,
      dynamic_thresholding: false,       // V4.5 不支持
      seed: Math.floor(Math.random() * 4294967295),
      v4_prompt: {
        caption: { base_caption: positivePrompt, char_captions: [] },
        use_coords: false, use_order: true
      },
      v4_negative_prompt: {
        caption: { base_caption: negativePrompt, char_captions: [] },
        use_coords: false, use_order: true
      }
    } : {
      width: 512, height: 512,
      steps: domSteps,
      scale: domCfg,
      sampler: domSampler,
      noise_schedule: domNoise,
      negative_prompt: negativePrompt,
      n_samples: 1,
      qualityToggle: domQuality,
      sm: domSmea,
      sm_dyn: domSmeaDyn,
      seed: Math.floor(Math.random() * 4294967295)
    };

    const resp = await fetch(`${apiBase}/ai/generate-image`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${domKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input: positivePrompt,
        model: domModel,
        action: 'generate',
        parameters: testParams
      })
    });
    const imgUrl = await parseNovelAIResponse(resp);
    // 用 DOM 创建而非 innerHTML，避免大型 base64 字符串被浏览器截断
    closeModal();
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay center';
    overlay.onclick = e => { if (e.target === overlay) closeModal(); };
    const sheet = document.createElement('div');
    sheet.className = 'modal-sheet center-modal';
    const titleEl = document.createElement('div');
    titleEl.className = 'modal-title';
    titleEl.textContent = 'NovelAI 测试成功';
    const testImg = document.createElement('img');
    testImg.style.cssText = 'width:100%;border-radius:12px;max-height:400px;object-fit:contain;display:block;cursor:pointer;';
    testImg.alt = '测试图片';
    testImg.onclick = closeModal;
    testImg.src = imgUrl; // 直接赋值，不经过 innerHTML
    const hintP = document.createElement('p');
    hintP.className = 'text-sm text-center mt8';
    hintP.textContent = '点击图片关闭';
    sheet.appendChild(titleEl);
    sheet.appendChild(testImg);
    sheet.appendChild(hintP);
    overlay.appendChild(sheet);
    document.getElementById('phone-inner').appendChild(overlay);
    modalEl = overlay;
    clog('info', 'NovelAI测试生图成功');
  } catch (err) {
    alert('生成失败：' + err.message);
    clog('error', 'NovelAI测试失败: ' + err.message);
  } finally {
    if (btn) { btn.textContent = '测试生成一张图'; btn.disabled = false; }
  }
}

function renderLockSettings() {
  document.getElementById('lock-settings-content').innerHTML = `
    <div class="content-pad">
      <p class="text-sm" style="margin-bottom:16px;">更改锁屏密码需要输入当前密码进行验证</p>
      <label class="text-sm">当前密码</label>
      <input id="ls-current" class="input-field" type="password" placeholder="输入当前密码">
      <label class="text-sm mt8">新密码（4位数字）</label>
      <input id="ls-new" class="input-field" type="password" maxlength="4" placeholder="输入新密码">
      <label class="text-sm mt8">确认新密码</label>
      <input id="ls-confirm" class="input-field" type="password" maxlength="4" placeholder="再次输入新密码">
      <button class="btn btn-primary full-width mt16" onclick="changeLockPin()">确认更改</button>
    </div>
  `;
}

function changeLockPin() {
  const cur = document.getElementById('ls-current')?.value;
  const nw = document.getElementById('ls-new')?.value;
  const cf = document.getElementById('ls-confirm')?.value;
  if (cur !== S.pin) { alert('当前密码错误'); return; }
  if (!/^\d{4}$/.test(nw)) { alert('新密码必须是4位数字'); return; }
  if (nw !== cf) { alert('两次输入密码不一致'); return; }
  S.pin = nw;
  localStorage.setItem('pin', nw);
  alert('密码已更改');
  goBack('screen-settings');
}

function renderConsole() {
  const log = document.getElementById('console-log');
  log.innerHTML = S.consoleLogs.map(l => `<div class="console-entry ${l.type}"><span class="console-time">${formatTime(l.ts)}</span>${escHtml(l.msg)}</div>`).join('');
  log.scrollTop = log.scrollHeight;
}

function clearConsole() { S.consoleLogs = []; renderConsole(); }

function exportConsoleLogs() {
  const lines = S.consoleLogs.map(l => `[${new Date(l.ts).toISOString()}] [${l.type.toUpperCase()}] ${l.msg}`).join('\n');
  const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `console_${new Date().toISOString().replace(/[:.]/g,'-')}.txt`;
  a.click();
  URL.revokeObjectURL(url);
  clog('info', `已导出 ${S.consoleLogs.length} 条日志`);
}

function clog(type, msg) {
  S.consoleLogs.push({ type, msg, ts: Date.now() });
  if (S.consoleLogs.length > 200) S.consoleLogs.shift();
  if (S.currentScreen === 'screen-console') renderConsole();
}

// 全局错误捕获 — 将未捕获的JS错误自动写入移动端控制台
window.addEventListener('error', function(e) {
  const loc = (e.filename ? e.filename.split('/').pop() : '') + (e.lineno ? ':' + e.lineno : '');
  clog('error', '[未捕获异常] ' + (e.message || String(e)) + (loc ? '  (' + loc + ')' : ''));
}, true);
window.addEventListener('unhandledrejection', function(e) {
  const reason = e.reason instanceof Error
    ? e.reason.message + (e.reason.stack ? '\n' + e.reason.stack.split('\n').slice(0,3).join('\n') : '')
    : String(e.reason || '未知原因');
  clog('error', '[未处理Promise拒绝] ' + reason);
});

// ==================== WORLDBOOK ====================
function renderWorldbook() {
  const list = document.getElementById('wb-list');
  if (S.worldbooks.length === 0) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon"><svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg></div><div class="empty-text">暂无世界书，点右上角+创建</div></div>`;
    return;
  }
  list.innerHTML = S.worldbooks.map(wb => `
    <div class="wb-item" onclick="editWorldbook('${wb.id}')">
      <div class="wb-item-title">${escHtml(wb.name)}${wb.isGlobal ? ' <span style="font-size:10px;background:var(--primary);color:#fff;border-radius:6px;padding:1px 6px;margin-left:4px;">全局</span>' : ''}</div>
      <div class="wb-item-meta">${(wb.entries||[]).length} 条目 · 点击编辑</div>
    </div>
  `).join('');
}

function createWorldbook() {
  const wb = { id: 'wb_' + Date.now(), name: '新世界书', entries: [] };
  S.worldbooks.push(wb);
  saveWorldbooks();
  editWorldbook(wb.id);
}

function editWorldbook(id) {
  const wb = S.worldbooks.find(w => w.id === id);
  if (!wb) return;
  S.editingWbId = id;
  document.getElementById('wb-editor-title').textContent = wb.name;
  renderWbEditor(wb);
  showScreen('screen-wb-editor');
}

function renderWbEditor(wb) {
  const isGlobal = wb.isGlobal || false;
  document.getElementById('wb-editor-content').innerHTML = `
    <label class="text-sm">世界书名称</label>
    <input id="wb-name" class="input-field" value="${escHtml(wb.name)}">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);margin-bottom:6px;">
      <div>
        <span style="font-size:13px;font-weight:600;color:var(--text);">开启全局世界书</span>
        <div style="font-size:11px;color:var(--text2);margin-top:2px;">开启后，该世界书会自动注入所有角色的AI对话与小说创作中</div>
      </div>
      <button class="toggle-switch ${isGlobal ? 'on' : ''}" id="wb-global-toggle" onclick="this.classList.toggle('on')"></button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin:12px 0 8px;">
      <span class="text-sm">条目 (${(wb.entries||[]).length})</span>
      <button class="btn btn-secondary" style="font-size:12px;padding:6px 14px;" onclick="addWbEntry()">+ 添加条目</button>
    </div>
    <div id="wb-entries">
      ${(wb.entries||[]).map((e,i) => renderWbEntry(e,i)).join('')}
    </div>
    <div class="flex-row mt16">
      <button class="btn btn-secondary" style="flex:1;" onclick="exportWorldbook('${wb.id}')">导出JSON</button>
      <button class="btn btn-danger" style="flex:1;" onclick="deleteWorldbook('${wb.id}')">删除</button>
    </div>
  `;
}

function renderWbEntry(e, i) {
  return `<div class="wb-item" style="margin-bottom:8px;" id="wb-entry-${i}">
    <input class="input-field" style="margin-bottom:6px;" placeholder="关键词（逗号分隔）" value="${escHtml(e.key||'')}">
    <textarea class="input-field" rows="3" placeholder="内容">${escHtml(e.content||'')}</textarea>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--text2);">
        <input type="checkbox" ${e.enabled!==false?'checked':''}>启用
      </label>
      <button class="btn btn-danger" style="font-size:12px;padding:4px 12px;" onclick="removeWbEntry(${i})">删除</button>
    </div>
  </div>`;
}

function addWbEntry() {
  const wb = S.worldbooks.find(w => w.id === S.editingWbId);
  if (!wb) return;
  wb.entries = wb.entries || [];
  wb.entries.push({ key: '', content: '', enabled: true });
  saveWorldbooks();
  renderWbEditor(wb);
}

function removeWbEntry(i) {
  const wb = S.worldbooks.find(w => w.id === S.editingWbId);
  if (!wb) return;
  wb.entries.splice(i, 1);
  saveWorldbooks();
  renderWbEditor(wb);
}

function saveWorldbook() {
  const wb = S.worldbooks.find(w => w.id === S.editingWbId);
  if (!wb) return;
  wb.name = document.getElementById('wb-name')?.value || wb.name;
  wb.isGlobal = document.getElementById('wb-global-toggle')?.classList.contains('on') || false;
  const entries = document.querySelectorAll('#wb-entries .wb-item');
  wb.entries = Array.from(entries).map(el => {
    const inputs = el.querySelectorAll('input, textarea');
    return {
      key: inputs[0]?.value || '',
      content: inputs[1]?.value || '',
      enabled: inputs[2]?.checked !== false
    };
  });
  saveWorldbooks();
  clog('info', `世界书已保存: ${wb.name}${wb.isGlobal ? '（已开启全局）' : ''}`);
  goBack('screen-worldbook');
  renderWorldbook();
}

function deleteWorldbook(id) {
  if (!confirm('确认删除该世界书？')) return;
  S.worldbooks = S.worldbooks.filter(w => w.id !== id);
  saveWorldbooks();
  goBack('screen-worldbook');
  renderWorldbook();
}

function exportWorldbook(id) {
  const wb = S.worldbooks.find(w => w.id === id);
  if (!wb) return;
  downloadJSON(wb, wb.name + '.json');
}

function exportAllWorldbooks() {
  downloadJSON(S.worldbooks, 'worldbooks.json');
}

function importWorldbook() {
  document.getElementById('file-wb-import').click();
}

document.getElementById('file-wb-import').onchange = async function(e) {
  const file = e.target.files[0]; if (!file) return;
  this.value = '';
  const text = await file.text();
  try {
    const data = JSON.parse(text);
    // Support SillyTavern worldbook format
    let wb;
    if (data.entries) {
      // ST format
      wb = {
        id: 'wb_' + Date.now(),
        name: data.name || file.name.replace('.json',''),
        entries: Object.values(data.entries).map(e => ({
          key: (e.key || e.keys || []).join(','),
          content: e.content || '',
          enabled: !e.disable
        }))
      };
    } else if (Array.isArray(data)) {
      wb = { id: 'wb_' + Date.now(), name: file.name.replace('.json',''), entries: data };
    } else {
      wb = { id: 'wb_' + Date.now(), name: data.name || file.name.replace('.json',''), entries: data.entries || [] };
    }
    S.worldbooks.push(wb);
    saveWorldbooks();
    renderWorldbook();
    clog('info', `已导入世界书: ${wb.name}`);
    alert(`已导入世界书: ${wb.name}，共${wb.entries.length}条目`);
  } catch { alert('JSON解析失败'); }
};

