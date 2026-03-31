// ==================== 真实微信接入助手 ====================
const WX_BRIDGE = { mode: null, selectedCharId: null };

// ── 获取当前选中角色（降级到第一个） ──
function wxBridgeGetSelectedChar() {
  if (WX_BRIDGE.selectedCharId) {
    const found = S.chars.find(c => c.id === WX_BRIDGE.selectedCharId);
    if (found) return found;
  }
  return S.chars[0] || null;
}

// ── 构建完整 System Prompt（含世界书） ──
function wxBridgeGetCharSysPrompt(char) {
  if (!char) return '你是一个有帮助的AI助手，请简洁友好地回答问题。';
  let sys = `你是${char.name}。\n\n`;
  if (char.persona) sys += `【角色人设】\n${char.persona}\n\n`;
  if (char.worldbook) {
    const wb = (S.worldbooks || []).find(w => w.id === char.worldbook);
    if (wb && Array.isArray(wb.entries)) {
      const enabled = wb.entries.filter(e => e.enabled !== false && e.content);
      if (enabled.length > 0) {
        sys += `【世界书/背景设定】\n${enabled.map(e => e.content).join('\n\n')}\n\n`;
      }
    }
  }
  if (char.greeting) sys += `【开场白参考】${char.greeting}\n\n`;
  sys += `【角色要求】请严格按角色人设与用户对话，保持角色性格的一致性，使用中文自然回复。`;
  return sys;
}

// ── 角色选择器 HTML ──
function _buildCharSelectorHtml() {
  const selChar = wxBridgeGetSelectedChar();
  const charItems = S.chars.map(c => {
    const isSel = selChar && c.id === selChar.id;
    const av = c.avatar
      ? `<img src="${escHtml(c.avatar)}" style="width:22px;height:22px;border-radius:50%;object-fit:cover;">`
      : `<span style="font-size:12px;">${getEmojiAvatar(c.name)}</span>`;
    return `<div onclick="wxBridgeSelectChar('${c.id}')" style="display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:20px;border:2px solid ${isSel?'#07c160':'var(--border)'};background:${isSel?'rgba(7,193,96,0.1)':'var(--card)'};cursor:pointer;margin:3px;">
      ${av}
      <span style="font-size:12px;font-weight:600;color:${isSel?'#07c160':'var(--text)'};">${escHtml(c.name)}</span>
      ${isSel?'<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#07c160" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>':''}
    </div>`;
  }).join('');
  const infoRow = selChar ? `<div style="margin-top:6px;padding:7px 10px;background:rgba(7,193,96,0.06);border:1px solid rgba(7,193,96,0.2);border-radius:10px;font-size:11px;color:var(--text2);line-height:1.7;">
    已选：<b style="color:var(--text);">${escHtml(selChar.name)}</b>
    &nbsp;·&nbsp; 人设 ${(selChar.persona||'').length} 字
    ${selChar.worldbook ? '&nbsp;·&nbsp; 含世界书' : ''}
    ${selChar.greeting ? '&nbsp;·&nbsp; 含开场白' : ''}
  </div>` : '';
  return `<div style="margin-bottom:14px;padding:12px;background:rgba(79,184,176,0.05);border:1px solid var(--border);border-radius:14px;">
    <div style="font-size:12px;font-weight:700;color:var(--text);margin-bottom:8px;">🎭 选择接入微信的角色</div>
    ${S.chars.length === 0
      ? '<div style="font-size:12px;color:var(--text2);margin-bottom:8px;">暂无角色 · 请先在「角色」页面创建，或点击下方导入角色卡</div>'
      : `<div style="display:flex;flex-wrap:wrap;margin:-3px;margin-bottom:4px;">${charItems}</div>`
    }
    ${infoRow}
    <button onclick="wxBridgeImportCharCard()" style="margin-top:8px;width:100%;padding:8px 0;background:rgba(79,184,176,0.06);border:1.5px dashed var(--primary);border-radius:10px;font-size:12px;color:var(--primary);font-weight:600;cursor:pointer;font-family:var(--font);">📁 导入角色卡（JSON / PNG 格式）</button>
  </div>`;
}

// ── 切换选中角色并刷新详情 ──
function wxBridgeSelectChar(charId) {
  WX_BRIDGE.selectedCharId = charId;
  const detailEl = document.getElementById('wx-bridge-detail');
  if (!detailEl) return;
  if (WX_BRIDGE.mode === 'work') detailEl.innerHTML = _buildWorkDetail();
  else if (WX_BRIDGE.mode === 'mp')  detailEl.innerHTML = _buildMpDetail();
}

// ── 导入角色卡（SillyTavern JSON / PNG 格式）──
function wxBridgeImportCharCard() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,.png';
  input.onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    try {
      let charData = null;
      if (file.name.toLowerCase().endsWith('.png')) {
        charData = await _wxParsePngCharCard(file);
      } else {
        const text = await file.text();
        charData = _wxParseJsonCharCard(JSON.parse(text));
      }
      if (!charData || !charData.name) throw new Error('未能解析到有效角色数据');

      // 检查是否已有同名同人设角色
      const dup = S.chars.find(c => c.name === charData.name && (c.persona||'') === (charData.persona||''));
      if (dup) {
        WX_BRIDGE.selectedCharId = dup.id;
        showToast(`已选中已有角色「${dup.name}」`);
        renderWxBridge();
        return;
      }

      // 创建新角色
      const newChar = {
        id: 'char_' + Date.now(),
        name: charData.name,
        persona: charData.persona || '',
        greeting: charData.greeting || '',
        avatar: charData.avatar || '',
        worldbook: ''
      };

      // 处理世界书条目
      if (charData.worldbookEntries && charData.worldbookEntries.length > 0) {
        const wb = {
          id: 'wb_' + Date.now(),
          name: newChar.name + '的世界书',
          entries: charData.worldbookEntries.map((en, i) => ({
            id: 'we' + i,
            keyword: (en.keys || []).join(',') || newChar.name,
            content: en.content || '',
            enabled: true
          }))
        };
        if (!S.worldbooks) S.worldbooks = [];
        S.worldbooks.push(wb);
        saveWorldbooks();
        newChar.worldbook = wb.id;
      }

      if (!S.chars) S.chars = [];
      S.chars.push(newChar);
      saveChars();
      if (!S.chats[newChar.id]) S.chats[newChar.id] = [];
      saveChats();

      WX_BRIDGE.selectedCharId = newChar.id;
      showToast(`角色「${newChar.name}」已导入并选中 ✅`);
      renderWxBridge();
      renderWechatIfVisible();
    } catch(err) {
      alert('导入失败：' + err.message);
    }
  };
  input.click();
}

// ── 解析 PNG 角色卡（SillyTavern tEXt/iTXt chara 块）──
async function _wxParsePngCharCard(file) {
  const buf = await file.arrayBuffer();
  const bytes = new Uint8Array(buf);
  // 校验 PNG 魔术字节
  if (bytes[0]!==137||bytes[1]!==80||bytes[2]!==78||bytes[3]!==71)
    throw new Error('不是有效的 PNG 文件');
  let offset = 8;
  while (offset + 12 <= bytes.length) {
    const length = ((bytes[offset]<<24)|(bytes[offset+1]<<16)|(bytes[offset+2]<<8)|bytes[offset+3])>>>0;
    const type = String.fromCharCode(bytes[offset+4],bytes[offset+5],bytes[offset+6],bytes[offset+7]);
    if (type === 'tEXt' || type === 'iTXt') {
      const data = bytes.subarray(offset + 8, offset + 8 + length);
      // 找关键字终止符
      let ki = 0; while (ki < data.length && data[ki] !== 0) ki++;
      const keyword = new TextDecoder().decode(data.subarray(0, ki));
      if (keyword === 'chara') {
        let vi = ki + 1;
        if (type === 'iTXt') {
          // iTXt 额外字段: comp_flag(1), comp_method(1), language_tag\0, translated_keyword\0
          vi += 2;
          while (vi < data.length && data[vi] !== 0) vi++; vi++;
          while (vi < data.length && data[vi] !== 0) vi++; vi++;
        }
        const b64 = new TextDecoder().decode(data.subarray(vi));
        const json = JSON.parse(atob(b64.trim()));
        return _wxParseJsonCharCard(json);
      }
    }
    if (type === 'IEND') break;
    offset += 12 + length;
  }
  throw new Error('PNG 中未找到角色卡数据（需包含 chara 文本块）');
}

// ── 解析 JSON 角色卡（V1 / V2 / 内部格式）──
function _wxParseJsonCharCard(raw) {
  // V2 规范
  const d = (raw.spec === 'chara_card_v2' && raw.data) ? raw.data : raw;
  // 优先使用内部格式的 persona 字段
  let persona = d.persona || '';
  if (!persona) {
    const parts = [];
    if (d.description)  parts.push(d.description);
    if (d.personality)  parts.push('【性格】' + d.personality);
    if (d.scenario)     parts.push('【背景】' + d.scenario);
    if (d.mes_example)  parts.push('【对话示例】' + d.mes_example);
    persona = parts.join('\n\n');
  }
  // 世界书
  let worldbookEntries = null;
  const cb = d.character_book;
  if (cb && Array.isArray(cb.entries) && cb.entries.length > 0) {
    worldbookEntries = cb.entries.map(en => ({ keys: en.keys || [], content: en.content || '' }));
  }
  return {
    name: d.name || '未命名角色',
    persona: persona.trim(),
    greeting: d.first_mes || d.greeting || '',
    avatar: d.avatar || '',
    worldbookEntries
  };
}

function renderWxBridge() {
  const el = document.getElementById('wx-bridge-content');
  if (el) el.innerHTML = _buildWxBridgeHtml();
}

function _buildWxBridgeHtml() {
  const apiUrl = S.settings.apiUrl || '';
  const apiKey = S.settings.apiKey || '';
  const apiModel = S.settings.apiModel || 'gpt-4o';
  const ok = !!(apiUrl && apiKey);
  return `
  <div style="background:linear-gradient(145deg,#07c160,#09bb70);padding:24px 20px 40px;text-align:center;position:relative;overflow:hidden;">
    <div style="position:absolute;top:-20px;right:-20px;width:120px;height:120px;background:rgba(255,255,255,0.08);border-radius:50%;"></div>
    <div style="position:absolute;bottom:-30px;left:-30px;width:100px;height:100px;background:rgba(255,255,255,0.06);border-radius:50%;"></div>
    <div style="font-size:44px;margin-bottom:8px;">💬</div>
    <div style="font-size:18px;font-weight:800;color:#fff;">在真实微信里聊AI</div>
    <div style="font-size:13px;color:rgba(255,255,255,0.85);margin-top:6px;line-height:1.6;">通过微信公众号或企业微信机器人<br>让您的AI角色在真实微信中回复消息</div>
  </div>
  <div style="margin:-18px 16px 0;background:#fff;border-radius:16px;padding:16px;box-shadow:0 4px 20px rgba(0,0,0,0.10);position:relative;z-index:2;">
    <div style="font-size:12px;font-weight:700;color:#07c160;margin-bottom:8px;">⚙️ 工作原理</div>
    <div style="font-size:12px;color:var(--text2);line-height:1.9;">
      1️⃣ 您在微信里发消息给公众号 / 企业微信机器人<br>
      2️⃣ <b style="color:#1a3a38;">Cloudflare Worker（免费中转服务器）</b>接收微信消息<br>
      &nbsp;&nbsp;&nbsp;&nbsp;↳ 微信强制要求对方有公开 HTTPS 服务器才能收消息<br>
      3️⃣ Worker 调用您配置的 <b style="color:#1a3a38;">OpenAI 兼容 AI API</b><br>
      &nbsp;&nbsp;&nbsp;&nbsp;当前：<code style="background:rgba(7,193,96,0.1);padding:1px 5px;border-radius:4px;font-size:11px;">${apiUrl ? apiUrl.replace(/https?:\/\//,'').split('/')[0] : '未配置，请先去设置填写'}</code><br>
      4️⃣ AI 生成回复 → Worker → 微信推送给您
    </div>
    <div style="margin-top:10px;padding:8px 10px;background:rgba(24,144,255,0.06);border:1px solid rgba(24,144,255,0.2);border-radius:10px;font-size:11px;color:#1890ff;line-height:1.7;">
      💡 <b>AI 部分支持任意 OpenAI 兼容接口</b>（DeepSeek / Claude / 通义 / Ollama 等均可）只需在「设置」填入 API 地址和 Key。Cloudflare 仅做消息中转，不参与 AI 计算，完全免费。
    </div>
  </div>
  <div style="padding:20px 16px 8px;">
    <div style="font-size:14px;font-weight:700;color:var(--text);margin-bottom:12px;">选择接入方式</div>
    <div onclick="wxBridgeSelectMode('work')" style="background:var(--card);border:2px solid ${WX_BRIDGE.mode==='work'?'#07c160':'var(--border)'};border-radius:16px;padding:16px;margin-bottom:12px;cursor:pointer;">
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="width:44px;height:44px;background:linear-gradient(135deg,#1890ff,#096dd9);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">🏢</div>
        <div style="flex:1;">
          <div style="font-size:14px;font-weight:700;color:var(--text);">企业微信群机器人</div>
          <div style="font-size:12px;color:var(--text2);margin-top:2px;">无需公众号，最简单，5分钟搞定</div>
        </div>
        <div style="width:20px;height:20px;border-radius:50%;border:2px solid ${WX_BRIDGE.mode==='work'?'#07c160':'var(--border)'};background:${WX_BRIDGE.mode==='work'?'#07c160':'transparent'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">${WX_BRIDGE.mode==='work'?'<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>':''}</div>
      </div>
      <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">
        <span style="font-size:10px;background:rgba(24,144,255,0.1);color:#1890ff;padding:2px 8px;border-radius:8px;">⚡ 最简单</span>
        <span style="font-size:10px;background:rgba(7,193,96,0.1);color:#07c160;padding:2px 8px;border-radius:8px;">✅ 无需公众号</span>
      </div>
    </div>
    <div onclick="wxBridgeSelectMode('mp')" style="background:var(--card);border:2px solid ${WX_BRIDGE.mode==='mp'?'#07c160':'var(--border)'};border-radius:16px;padding:16px;margin-bottom:12px;cursor:pointer;">
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="width:44px;height:44px;background:linear-gradient(135deg,#07c160,#09bb70);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">📢</div>
        <div style="flex:1;">
          <div style="font-size:14px;font-weight:700;color:var(--text);">微信公众号</div>
          <div style="font-size:12px;color:var(--text2);margin-top:2px;">完整方案，任何关注者发消息均可自动回复</div>
        </div>
        <div style="width:20px;height:20px;border-radius:50%;border:2px solid ${WX_BRIDGE.mode==='mp'?'#07c160':'var(--border)'};background:${WX_BRIDGE.mode==='mp'?'#07c160':'transparent'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">${WX_BRIDGE.mode==='mp'?'<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>':''}</div>
      </div>
      <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">
        <span style="font-size:10px;background:rgba(7,193,96,0.1);color:#07c160;padding:2px 8px;border-radius:8px;">✅ 官方支持</span>
        <span style="font-size:10px;background:rgba(255,193,7,0.1);color:#b8860b;padding:2px 8px;border-radius:8px;">⚠️ 需要公众号</span>
      </div>
    </div>
  </div>
  <div id="wx-bridge-detail">
    ${WX_BRIDGE.mode === 'work' ? _buildWorkDetail() : WX_BRIDGE.mode === 'mp' ? _buildMpDetail() : '<div style="margin:0 16px;padding:20px;text-align:center;background:var(--card);border-radius:16px;border:1px dashed var(--border);"><div style="font-size:32px;margin-bottom:8px;">☝️</div><div style="font-size:14px;color:var(--text2);">请选择上方的接入方式</div></div>'}
  </div>
  <div style="margin:12px 16px 20px;padding:12px 14px;background:${ok?'rgba(7,193,96,0.08)':'rgba(255,59,48,0.08)'};border:1px solid ${ok?'rgba(7,193,96,0.3)':'rgba(255,59,48,0.3)'};border-radius:12px;">
    <div style="font-size:12px;font-weight:700;color:${ok?'#07c160':'#ff3b30'};margin-bottom:6px;">${ok?'✅ 已配置AI API（将用于微信对话）':'⚠️ 请先配置AI API'}</div>
    <div style="font-size:11px;color:var(--text2);line-height:1.6;">API：${apiUrl||'未配置'}<br>模型：${apiModel}<br>Key：${apiKey?'已填写':'未填写'}</div>
    ${!ok?`<button onclick="goHome();openApp('settings');" style="margin-top:8px;width:100%;padding:8px;background:#07c160;color:#fff;border:none;border-radius:10px;font-size:13px;font-weight:700;cursor:pointer;font-family:var(--font);">前往设置配置AI API</button>`:''}
  </div>`;
}

function _buildWorkDetail() {
  const apiUrl = (S.settings.apiUrl||'https://api.openai.com').replace(/\/+$/,'').replace(/\/v1$/,'');
  const apiKey = S.settings.apiKey||'';
  const model = S.settings.apiModel||'gpt-4o';
  const maxTok = S.settings.maxTokens||500;
  const temp = S.settings.temperature||0.8;
  const selChar = wxBridgeGetSelectedChar();
  const sysPrompt = wxBridgeGetCharSysPrompt(selChar);
  const botName = selChar?.name || 'AI助手';
  return `
  <div style="margin:0 16px 16px;padding:16px;background:var(--card);border-radius:16px;border:1px solid var(--border);">
    <div style="font-size:14px;font-weight:700;color:var(--text);margin-bottom:12px;">🏢 企业微信群机器人配置</div>
    ${_buildCharSelectorHtml()}
    <div style="background:rgba(24,144,255,0.08);border-radius:12px;padding:12px;margin-bottom:14px;font-size:12px;color:var(--text2);line-height:2;">
      <b style="color:var(--text);">① 添加机器人</b> → 企业微信群 → 右上角… → 群机器人 → 添加机器人<br>
      <b style="color:var(--text);">② 复制Webhook</b> → 创建后复制以 qyapi.weixin.qq.com 开头的地址<br>
      <b style="color:var(--text);">③ 部署Worker</b> → 按下方步骤在 Cloudflare 部署（免费）<br>
      <b style="color:var(--text);">④ 触发对话</b> → 通过生成的网页发消息，AI回复出现在群里
    </div>
    <label style="font-size:12px;font-weight:700;color:var(--text);display:block;margin-bottom:6px;">企业微信 Webhook 地址</label>
    <input id="wxwork-webhook" class="input-field" placeholder="https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=..." style="font-size:12px;margin-bottom:10px;">
    <label style="font-size:12px;font-weight:700;color:var(--text);display:block;margin-bottom:6px;">机器人名称</label>
    <input id="wxwork-botname" class="input-field" value="${botName}" style="font-size:12px;margin-bottom:10px;">
    <label style="font-size:12px;font-weight:700;color:var(--text);display:block;margin-bottom:6px;">AI人设（System Prompt）</label>
    <textarea id="wxwork-sysprompt" class="input-field" rows="3" style="font-size:12px;resize:vertical;margin-bottom:12px;">${sysPrompt}</textarea>
    <button onclick="generateWorkWorkerCode()" style="width:100%;padding:12px;background:linear-gradient(135deg,#1890ff,#096dd9);color:#fff;border:none;border-radius:12px;font-size:14px;font-weight:700;cursor:pointer;font-family:var(--font);">🚀 生成部署代码</button>
    <div id="wxwork-code-output" style="display:none;margin-top:14px;"></div>
  </div>`;
}

function _buildMpDetail() {
  const apiUrl = (S.settings.apiUrl||'https://api.openai.com').replace(/\/+$/,'').replace(/\/v1$/,'');
  const apiKey = S.settings.apiKey||'';
  const model = S.settings.apiModel||'gpt-4o';
  const maxTok = S.settings.maxTokens||500;
  const temp = S.settings.temperature||0.8;
  const selChar = wxBridgeGetSelectedChar();
  const sysPrompt = wxBridgeGetCharSysPrompt(selChar);
  const botName = selChar?.name || 'AI助手';
  const defaultToken = 'aibot' + Math.floor(Math.random()*9999);
  return `
  <div style="margin:0 16px 16px;padding:16px;background:var(--card);border-radius:16px;border:1px solid var(--border);">
    <div style="font-size:14px;font-weight:700;color:var(--text);margin-bottom:12px;">📢 微信公众号配置</div>
    ${_buildCharSelectorHtml()}
    <div style="background:rgba(7,193,96,0.08);border-radius:12px;padding:12px;margin-bottom:14px;font-size:12px;color:var(--text2);line-height:2;">
      <b style="color:var(--text);">① 注册公众号</b> → mp.weixin.qq.com（个人可免费注册订阅号）<br>
      <b style="color:var(--text);">② 注册Cloudflare</b> → cloudflare.com（完全免费）<br>
      <b style="color:var(--text);">③ 创建Worker</b> → 粘贴下方生成的代码并部署<br>
      <b style="color:var(--text);">④ 配置公众号</b> → 后台→设置→服务器配置→填入Worker地址和Token<br>
      <b style="color:var(--text);">⑤ 完成！</b> → 关注公众号后发消息，AI自动回复
    </div>
    <label style="font-size:12px;font-weight:700;color:var(--text);display:block;margin-bottom:6px;">微信Token（自定义，字母+数字）</label>
    <div style="display:flex;gap:8px;margin-bottom:10px;">
      <input id="wxmp-token" class="input-field" value="${defaultToken}" style="font-size:12px;flex:1;">
      <button onclick="document.getElementById('wxmp-token').value='tok'+Math.floor(Math.random()*99999)" style="padding:8px 12px;background:var(--border);border:none;border-radius:10px;font-size:12px;cursor:pointer;font-family:var(--font);color:var(--text);flex-shrink:0;">随机</button>
    </div>
    <label style="font-size:12px;font-weight:700;color:var(--text);display:block;margin-bottom:6px;">公众号名称/AI名称</label>
    <input id="wxmp-botname" class="input-field" value="${botName}" style="font-size:12px;margin-bottom:10px;">
    <label style="font-size:12px;font-weight:700;color:var(--text);display:block;margin-bottom:6px;">AI人设（System Prompt）</label>
    <textarea id="wxmp-sysprompt" class="input-field" rows="3" style="font-size:12px;resize:vertical;margin-bottom:10px;">${sysPrompt}</textarea>
    <label style="font-size:12px;font-weight:700;color:var(--text);display:block;margin-bottom:6px;">AI响应超时（秒，微信限制5秒内必须回复）</label>
    <input id="wxmp-timeout" class="input-field" type="number" value="4" min="1" max="5" style="font-size:12px;margin-bottom:12px;">
    <button onclick="generateMpWorkerCode()" style="width:100%;padding:12px;background:linear-gradient(135deg,#07c160,#09bb70);color:#fff;border:none;border-radius:12px;font-size:14px;font-weight:700;cursor:pointer;font-family:var(--font);">✨ 生成 Cloudflare Worker 代码</button>
    <div id="wxmp-code-output" style="display:none;margin-top:14px;"></div>
    <div style="margin-top:12px;padding:12px;background:rgba(255,193,7,0.08);border:1px solid rgba(255,193,7,0.3);border-radius:12px;font-size:12px;color:var(--text2);line-height:1.7;">
      ⚠️ 微信5秒超时限制已处理 · Cloudflare Workers每天10万次免费请求 · API Key建议存环境变量
    </div>
  </div>`;
}

function wxBridgeSelectMode(mode) {
  WX_BRIDGE.mode = mode;
  renderWxBridge();
}

function generateMpWorkerCode() {
  const token = document.getElementById('wxmp-token')?.value?.trim() || 'mytoken123';
  const botName = (document.getElementById('wxmp-botname')?.value?.trim() || 'AI助手').replace(/'/g,"\\'");
  const sysPrompt = (document.getElementById('wxmp-sysprompt')?.value?.trim() || '你是一个有帮助的AI助手。').replace(/`/g,'\\`').replace(/\$\{/g,'\\${');
  const timeoutSec = parseInt(document.getElementById('wxmp-timeout')?.value) || 4;
  const apiBase = (S.settings.apiUrl||'https://api.openai.com').replace(/\/+$/,'').replace(/\/v1$/,'');
  const apiKey = S.settings.apiKey||'';
  const model = S.settings.apiModel||'gpt-4o';
  const maxTok = S.settings.maxTokens||500;
  const temp = S.settings.temperature||0.8;

  const code = `// 云朵机 × 微信公众号 AI Worker  (${new Date().toLocaleDateString('zh-CN')})
// Cloudflare Worker = 免费中转服务器（接收微信消息）
// AI 调用 = 你在设置里配置的 OpenAI 兼容 API（支持 DeepSeek/通义/Ollama 等）
// 部署: cloudflare.com → Workers → 创建 → 粘贴 → 部署
// 环境变量: WX_TOKEN=${token}  AI_API_KEY=你的Key
// 公众号后台: 服务器URL=Worker地址  Token=${token}  明文模式

const CFG = {
  WX_TOKEN:'${token}',
  AI_API_KEY:'',          // 建议在Cloudflare环境变量设置
  AI_BASE:'${apiBase}',
  MODEL:'${model}',
  MAX_TOKENS:${maxTok},
  TEMP:${temp},
  TIMEOUT_MS:${(timeoutSec-0.5)*1000|0},
  SYS:\`${sysPrompt}\`,
};

export default {
  async fetch(req,env){
    const tok=env.WX_TOKEN||CFG.WX_TOKEN, key=env.AI_API_KEY||CFG.AI_API_KEY;
    const u=new URL(req.url);
    if(req.method==='GET'){
      const [sig,ts,nc,echo]=[u.searchParams.get('signature'),u.searchParams.get('timestamp'),u.searchParams.get('nonce'),u.searchParams.get('echostr')];
      return await verifySig(tok,ts,nc,sig)?new Response(echo):new Response('Forbidden',{status:403});
    }
    if(req.method!=='POST')return new Response('405',{status:405});
    const body=await req.text(), msg=parseXML(body);
    if(msg.MsgType!=='text')return reply(msg,'抱歉，暂只支持文字消息~');
    try{
      const ac=new AbortController();
      const t=setTimeout(()=>ac.abort(),CFG.TIMEOUT_MS);
      const r=await fetch(CFG.AI_BASE+'/v1/chat/completions',{
        method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},
        body:JSON.stringify({model:CFG.MODEL,max_tokens:CFG.MAX_TOKENS,temperature:CFG.TEMP,
          messages:[{role:'system',content:CFG.SYS},{role:'user',content:msg.Content}]}),
        signal:ac.signal});
      clearTimeout(t);
      const d=await r.json();
      return reply(msg,d.choices?.[0]?.message?.content?.trim()||'...');
    }catch(e){
      return reply(msg,e.name==='AbortError'?'思考中，稍后再问一次吧~':'出了点问题：'+e.message.substring(0,40));
    }
  }
};
async function verifySig(t,ts,nc,sig){
  const s=[t,ts,nc].sort().join('');
  const h=await crypto.subtle.digest('SHA-1',new TextEncoder().encode(s));
  return Array.from(new Uint8Array(h)).map(b=>b.toString(16).padStart(2,'0')).join('')===sig;
}
function parseXML(x){
  const g=t=>{const m=x.match(new RegExp('<'+t+'><!\\\\[CDATA\\\\[([\\\\s\\\\S]*?)\\\\]\\\\]></'+t+'>'));return m?m[1]:'';};
  return{ToUserName:g('ToUserName'),FromUserName:g('FromUserName'),MsgType:g('MsgType'),Content:g('Content')};
}
function reply(msg,txt){
  return new Response('<xml><ToUserName><![CDATA['+msg.FromUserName+']]></ToUserName><FromUserName><![CDATA['+msg.ToUserName+']]></FromUserName><CreateTime>'+Math.floor(Date.now()/1000)+'</CreateTime><MsgType><![CDATA[text]]></MsgType><Content><![CDATA['+txt+']]></Content></xml>',
    {headers:{'Content-Type':'application/xml;charset=utf-8'}});
}`;

  const out = document.getElementById('wxmp-code-output');
  if(!out) return;
  out.style.display='block';
  out.innerHTML=`
    <div style="border-radius:14px;overflow:hidden;border:1px solid var(--border);">
      <div style="background:#1a1a2e;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;">
        <span style="font-size:12px;font-weight:700;color:#fff;">Cloudflare Worker 代码</span>
        <button onclick="wxCopy('wxmp-pre')" style="font-size:11px;background:#07c160;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer;font-family:var(--font);">📋 复制</button>
      </div>
      <pre id="wxmp-pre" style="background:#0f1117;color:#a8e6cf;font-size:10.5px;line-height:1.7;padding:14px;margin:0;overflow-x:auto;max-height:260px;overflow-y:auto;white-space:pre;font-family:monospace;">${escHtml(code)}</pre>
    </div>
    <div style="margin-top:12px;background:rgba(7,193,96,0.08);border:1px solid rgba(7,193,96,0.3);border-radius:12px;padding:12px;font-size:12px;color:var(--text2);">
      <b style="color:#07c160;">📌 公众号后台填写：</b><br>
      服务器地址：<code style="background:rgba(0,0,0,0.08);padding:1px 5px;border-radius:4px;">https://你的worker.workers.dev</code><br>
      Token：<b style="color:#07c160;">${token}</b>
      <button onclick="navigator.clipboard?.writeText('${token}').then(()=>showToast('已复制'))" style="margin-left:6px;font-size:10px;background:var(--border);border:none;border-radius:6px;padding:1px 6px;cursor:pointer;font-family:var(--font);">复制</button><br>
      加解密：<b>明文模式</b>
    </div>`;
  out.scrollIntoView({behavior:'smooth',block:'start'});
}

function generateWorkWorkerCode() {
  const webhook = document.getElementById('wxwork-webhook')?.value?.trim();
  const botName = (document.getElementById('wxwork-botname')?.value?.trim()||'AI助手').replace(/'/g,"\\'");
  const sysPrompt = (document.getElementById('wxwork-sysprompt')?.value?.trim()||'你是一个有帮助的AI助手。').replace(/`/g,'\\`').replace(/\$\{/g,'\\${');
  if(!webhook){showToast('⚠️ 请填写企业微信Webhook地址');return;}
  const apiBase = (S.settings.apiUrl||'https://api.openai.com').replace(/\/+$/,'').replace(/\/v1$/,'');
  const apiKey = S.settings.apiKey||'';
  const model = S.settings.apiModel||'gpt-4o';
  const maxTok = S.settings.maxTokens||500;
  const temp = S.settings.temperature||0.8;

  const workerCode = `// 云朵机 × 企业微信群机器人 AI Worker  (${new Date().toLocaleDateString('zh-CN')})
// Cloudflare Worker = 免费中转服务器（接收微信消息，与 AI 无关）
// AI 调用 = 你配置的 OpenAI 兼容 API（DeepSeek / 通义 / Ollama 等均可）
// 部署: cloudflare.com → Workers → 创建 → 粘贴 → 部署
// 环境变量: AI_API_KEY=你的Key

const CFG={
  WEBHOOK:'${webhook}',
  AI_BASE:'${apiBase}',
  MODEL:'${model}',MAX_TOKENS:${maxTok},TEMP:${temp},
  BOT:'${botName}',
  SYS:\`${sysPrompt}\`,
  ORIGIN:'*',
};
export default{
  async fetch(req,env){
    const h={'Access-Control-Allow-Origin':CFG.ORIGIN,'Access-Control-Allow-Methods':'POST,OPTIONS','Content-Type':'application/json'};
    if(req.method==='OPTIONS')return new Response(null,{status:204,headers:h});
    if(req.method!=='POST')return new Response(JSON.stringify({ok:false,error:'POST only'}),{status:405,headers:h});
    const key=env.AI_API_KEY||CFG.AI_API_KEY||'';
    const{message=''}=await req.json().catch(()=>({}));
    if(!message.trim())return new Response(JSON.stringify({ok:false,error:'空消息'}),{status:400,headers:h});
    const ar=await fetch(CFG.AI_BASE+'/v1/chat/completions',{
      method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},
      body:JSON.stringify({model:CFG.MODEL,max_tokens:CFG.MAX_TOKENS,temperature:CFG.TEMP,
        messages:[{role:'system',content:CFG.SYS},{role:'user',content:message}]})});
    if(!ar.ok){const e=await ar.text();return new Response(JSON.stringify({ok:false,error:e.substring(0,100)}),{status:500,headers:h});}
    const ad=await ar.json();
    const reply=ad.choices?.[0]?.message?.content?.trim()||'（无回复）';
    const wr=await fetch(CFG.WEBHOOK,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({msgtype:'text',text:{content:'【'+CFG.BOT+'】\\n\\n🧑 你: '+message+'\\n\\n🤖 AI: '+reply}})});
    const wd=await wr.json();
    if(wd.errcode!==0)return new Response(JSON.stringify({ok:false,error:'企微发送失败:'+wd.errmsg}),{status:500,headers:h});
    return new Response(JSON.stringify({ok:true,reply}),{status:200,headers:h});
  }
};`;

  const htmlCode = `<!DOCTYPE html>
<html lang="zh-CN">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${botName} · AI对话</title>
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:-apple-system,'PingFang SC',sans-serif;background:#f5f5f5;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px}.c{background:#fff;border-radius:20px;padding:28px 24px;max-width:400px;width:100%;box-shadow:0 8px 30px rgba(0,0,0,.12)}h1{font-size:20px;color:#1a1a1a;margin-bottom:6px}p{font-size:13px;color:#888;margin-bottom:20px}textarea{width:100%;border:1.5px solid #e0e0e0;border-radius:12px;padding:12px;font-size:14px;resize:vertical;min-height:100px;font-family:inherit;outline:none;transition:border-color .2s}textarea:focus{border-color:#07c160}button{width:100%;padding:14px;background:#07c160;color:#fff;border:none;border-radius:12px;font-size:16px;font-weight:700;cursor:pointer;margin-top:12px}button:disabled{background:#ccc}.s{margin-top:12px;padding:10px 14px;border-radius:10px;font-size:13px;display:none}.ok{background:rgba(7,193,96,.1);color:#07c160;display:block}.err{background:rgba(255,59,48,.1);color:#ff3b30;display:block}.loading{background:rgba(24,144,255,.1);color:#1890ff;display:block}</style>
</head>
<body><div class="c">
<h1>💬 ${botName}</h1>
<p>发送消息，AI回复将出现在企业微信群</p>
<textarea id="m" placeholder="在这里输入消息..."></textarea>
<button id="b" onclick="send()">发送给 ${botName}</button>
<div id="s" class="s"></div>
</div>
<script>
const WORKER='YOUR_WORKER_URL_HERE';
async function send(){
  const m=document.getElementById('m').value.trim();if(!m)return;
  const b=document.getElementById('b'),s=document.getElementById('s');
  b.disabled=true;b.textContent='发送中...';s.className='s loading';s.textContent='AI思考中...';
  try{
    const r=await fetch(WORKER,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:m})});
    const d=await r.json();
    if(d.ok){s.className='s ok';s.textContent='✅ 已发送！AI: '+(d.reply||'').substring(0,80);document.getElementById('m').value='';}
    else throw new Error(d.error||'未知错误');
  }catch(e){s.className='s err';s.textContent='❌ '+e.message;}
  finally{b.disabled=false;b.textContent='发送给 ${botName}';}
}
document.getElementById('m').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))send();});
<\/script></body></html>`;

  const out = document.getElementById('wxwork-code-output');
  if(!out) return;
  out.style.display='block';
  out.innerHTML=`
    <div style="border-radius:14px;overflow:hidden;border:1px solid var(--border);margin-bottom:12px;">
      <div style="background:#1a1a2e;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;">
        <span style="font-size:12px;font-weight:700;color:#fff;">① Cloudflare Worker 代码</span>
        <button onclick="wxCopy('wxwork-pre')" style="font-size:11px;background:#1890ff;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer;font-family:var(--font);">📋 复制</button>
      </div>
      <pre id="wxwork-pre" style="background:#0f1117;color:#a8d8ff;font-size:10.5px;line-height:1.7;padding:14px;margin:0;overflow-x:auto;max-height:240px;overflow-y:auto;white-space:pre;font-family:monospace;">${escHtml(workerCode)}</pre>
    </div>
    <div style="border-radius:14px;overflow:hidden;border:1px solid var(--border);margin-bottom:12px;">
      <div style="background:#1a1a2e;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;">
        <span style="font-size:12px;font-weight:700;color:#fff;">② 触发网页（index.html）</span>
        <button onclick="wxCopy('wxwork-html-pre')" style="font-size:11px;background:#07c160;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer;font-family:var(--font);">📋 复制</button>
      </div>
      <pre id="wxwork-html-pre" style="background:#0f1117;color:#c8e6c9;font-size:10.5px;line-height:1.7;padding:14px;margin:0;overflow-x:auto;max-height:200px;overflow-y:auto;white-space:pre;font-family:monospace;">${escHtml(htmlCode)}</pre>
    </div>
    <div style="background:rgba(24,144,255,0.08);border:1px solid rgba(24,144,255,0.3);border-radius:12px;padding:12px;font-size:12px;color:var(--text2);line-height:1.9;">
      <b style="color:#1890ff;">🔧 部署步骤</b><br>
      ① 在 cloudflare.com → Workers 部署上方 Worker 代码<br>
      ② 在 Worker 设置 → 环境变量 添加 <code style="background:rgba(0,0,0,0.1);padding:1px 5px;border-radius:4px;">AI_API_KEY</code><br>
      ③ 复制 Worker 地址，替换 HTML 里的 <code style="background:rgba(0,0,0,0.1);padding:1px 5px;border-radius:4px;">YOUR_WORKER_URL_HERE</code><br>
      ④ 打开网页 → 输入消息 → 发送 → 查看企业微信群
    </div>`;
  out.scrollIntoView({behavior:'smooth',block:'start'});
}

function wxCopy(preId) {
  const el = document.getElementById(preId);
  if(!el) return;
  const text = el.textContent||'';
  if(navigator.clipboard){
    navigator.clipboard.writeText(text).then(()=>showToast('✅ 代码已复制'));
  } else {
    const ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;opacity:0';
    document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta);
    showToast('✅ 代码已复制');
  }
}
// ==================== END 真实微信接入助手 ====================

