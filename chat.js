// ==================== CHAT ====================
function openChat(charId) {
  S.currentCharId = charId;
  // Apply custom bubble CSS for this char
  const _cs = getCS(charId);
  if (_cs && _cs.bubbleCSS) applyBubbleCSSToChat(_cs.bubbleCSS);
  else applyBubbleCSSToChat('');
  // Apply global bubble theme
  const msgEl = document.getElementById('chat-messages');
  if (msgEl) {
    msgEl.removeAttribute('data-bubble-theme');
    const gt = S.settings.bubbleThemeGlobal;
    if (gt && gt !== 'default') msgEl.setAttribute('data-bubble-theme', gt);
  }
  const char = getChar(charId);
  if (!char) return;
  
  // Clear unread
  char.unread = 0;
  saveChars();
  
  document.getElementById('chat-char-name').textContent = char.name;
  document.getElementById('char-status').textContent = '';
  showScreen('screen-chat');
  S.extraMenuOpen = false;
  document.getElementById('chat-extra-menu').style.display = 'none';
  
  // Show/hide video call button based on feature toggle
  const cs = getCS(charId);
  const vcBtn = document.getElementById('chat-video-btn');
  if (vcBtn) vcBtn.style.display = cs.videoCall ? '' : 'none';

  // Show character state bar
  const stateBar = document.getElementById('char-state-bar');
  const stateText = document.getElementById('char-state-text');
  if (stateBar && stateText) {
    const currentState = S.chatSettings[charId]?.charState || '';
    stateBar.style.display = 'flex';
    stateText.textContent = currentState || '点击设置状态';
  }
  
  if (!S.chats[charId]) S.chats[charId] = [];
  
  // Add greeting if first time
  if (S.chats[charId].length === 0 && char.greeting) {
    S.chats[charId].push({ role: 'assistant', content: char.greeting, ts: Date.now() });
    saveChats();
  }
  
  // Restore blocked state UI
  const _blockedCs = getCS(charId);
  const inp2 = document.getElementById('chat-input');
  const sndBtn2 = document.getElementById('send-btn-main');
  const aiBtn2 = document.querySelector('.dog-btn');
  if (_blockedCs.blockedByChar) {
    if (inp2) { inp2.disabled = true; inp2.placeholder = '你已被对方拉黑'; inp2.style.opacity = '0.4'; }
    if (sndBtn2) { sndBtn2.disabled = true; sndBtn2.style.opacity = '0.35'; }
    if (aiBtn2) { aiBtn2.disabled = true; aiBtn2.style.opacity = '0.35'; }
  } else {
    if (inp2) { inp2.disabled = false; inp2.placeholder = '输入消息...'; inp2.style.opacity = ''; }
    if (sndBtn2) { sndBtn2.disabled = false; sndBtn2.style.opacity = ''; }
    if (aiBtn2) { aiBtn2.disabled = false; aiBtn2.style.opacity = ''; }
  }
  
  renderChatMessages();
}

function getChar(id) { return S.chars.find(c => c.id === id); }
function getCS(id) { return S.chatSettings[id] || {}; }

function renderChatMessages() {
  const charId = S.currentCharId;
  const char = getChar(charId);
  if (!char) return;
  const msgs = S.chats[charId] || [];
  const container = document.getElementById('chat-messages');
  const cs = getCS(charId);
  const myAvatar = cs.myAvatar || S.settings.globalMyAvatar || null;
  const charAvatar = cs.charAvatar || char.avatar || null;
  const myName = cs.myNickname || '我';
  
  container.innerHTML = msgs.map((msg, i) => {
    if (msg.type === 'sys') {
      return `<div class="sys-msg">${escHtml(msg.content)}</div>`;
    }
    if (msg.recalled) {
      const isOut = msg.role === 'user';
      return `<div class="message-row ${isOut ? 'outgoing' : 'incoming'} fade-in">
        <div class="msg-avatar"></div>
        <div><div class="sys-msg" style="opacity:0.6;">${isOut ? '你撤回了一条消息' : char.name + '撤回了一条消息'}</div></div>
      </div>`;
    }
    const isOut = msg.role === 'user';
    const avatarHtml = isOut 
      ? (myAvatar ? `<img src="${myAvatar}" alt="">` : '<svg viewBox="0 0 24 24" width="28" height="28"><circle cx="12" cy="12" r="12" fill="#4fb8b0"/><circle cx="12" cy="9" r="4" fill="#fff"/><ellipse cx="12" cy="21" rx="7" ry="4.5" fill="#fff"/></svg>')
      : (charAvatar ? `<img src="${charAvatar}" alt="">` : getEmojiAvatar(char.name));
    
    let bubbleContent = '';
    if (msg.type === 'img') {
      bubbleContent = `<div class="msg-img"><img src="${msg.content}" alt="图片" data-msg-idx="${i}" onclick="viewChatImg(this)" oncontextmenu="return false;" ontouchstart="imgLongPressStart(event,${i})" ontouchend="imgLongPressEnd()" ontouchmove="imgLongPressMove(event)"></div>`;
    } else if (msg.type === 'voice') {
      const voiceData = msg.content ? `'${msg.content}'` : "''";
      const voiceTextEsc = msg.voiceText ? escHtml(msg.voiceText).replace(/'/g, '&#39;') : '';
      const isOutgoing = msg.role === 'user';
      bubbleContent = `<div class="msg-voice" onclick="playVoice(${voiceData},'${msg.voiceId||''}')" oncontextmenu="return false;" ontouchstart="voiceLongPressStart(event,'${voiceTextEsc}')" ontouchend="voiceLongPressEnd()" title="${voiceTextEsc}" style="flex-direction:${isOutgoing?'row-reverse':'row'};">
        <div class="voice-wave" style="order:${isOutgoing?'2':'1'}"><span></span><span></span><span></span><span></span><span></span></div>
        <span class="voice-duration" style="order:${isOutgoing?'1':'2'}">${msg.duration||1}"</span>
      </div>`;
    } else {
      // Quoted message
      let quoteHtml = '';
      if (msg.quoteMsgIdx !== undefined && msgs[msg.quoteMsgIdx]) {
        const qm = msgs[msg.quoteMsgIdx];
        quoteHtml = `<div style="border-left:3px solid var(--primary2);padding:4px 8px;margin-bottom:6px;font-size:11px;color:var(--text2);background:rgba(0,0,0,0.04);border-radius:4px;">${escHtml((qm.content||'').substring(0,40))}</div>`;
      }
      // Forum notify: show go-to-forum button
      let forumBtnHtml = '';
      if (msg.isForumNotify && msg.forumPostId) {
        forumBtnHtml = `<div style="margin-top:8px;"><button onclick="goToForumPost('${msg.forumPostId}')" style="background:var(--primary);color:#fff;border:none;border-radius:12px;padding:5px 14px;font-size:12px;cursor:pointer;font-family:var(--font);">📰 去看帖子</button></div>`;
      }
      // Use markdown rendering for assistant messages, plain for user; both support HTML rendering
      const userContent = S.settings.htmlRender ? renderMarkdown(msg.content || '') : escHtml(msg.content || '').replace(/\n/g,'<br>');
      bubbleContent = quoteHtml + (msg.role === 'assistant' ? renderMarkdown(msg.content || '') : userContent) + forumBtnHtml;
    }
    
    const excluded = msg.excluded ? ' style="opacity:0.4;"' : '';
    
    return `<div class="message-row ${isOut ? 'outgoing' : 'incoming'} fade-in"${excluded}
      ontouchstart="msgLongPressStart(event,${i})" ontouchend="msgLongPressEnd()" ontouchmove="msgLongPressMove(event)" oncontextmenu="showMsgMenu(event,${i});return false;">
      <div class="msg-bubble-wrap"><div class="msg-avatar">${avatarHtml}</div>
      <div style="min-width:0;max-width:calc(100% - 50px);">
        <div class="msg-bubble">${bubbleContent}</div>
        ${msg.thought && cs.showThought ? `<div class="sys-msg" style="margin-top:4px;">💭 ${escHtml(msg.thought)}</div>` : ''}
      </div></div>
      <span class="msg-time">${formatTime(msg.ts)}</span>
    </div>`;
  }).join('');
  
  setTimeout(() => { container.scrollTop = container.scrollHeight; }, 50);
}

function toggleExtraMenu() {
  S.extraMenuOpen = !S.extraMenuOpen;
  document.getElementById('chat-extra-menu').style.display = S.extraMenuOpen ? 'block' : 'none';
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 100) + 'px';
}

function chatKeyDown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMsg();
  }
}

async function sendMsg() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text || !S.currentCharId) return;
  const cs = getCS(S.currentCharId);
  if (cs.blockedByChar) { showToast('你已被对方拉黑，无法发送消息'); return; }
  
  input.value = '';
  input.style.height = 'auto';
  input.placeholder = '输入消息...';
  
  const charId = S.currentCharId;
  if (!S.chats[charId]) S.chats[charId] = [];
  const msgObj = { role: 'user', content: text, ts: Date.now() };
  // Apply quote if set
  if (S._quoteIdx !== undefined) {
    msgObj.quoteMsgIdx = S._quoteIdx;
    S._quoteIdx = undefined;
  }
  S.chats[charId].push(msgObj);
  saveChats();
  renderChatMessages();
  
  // Close extra menu
  S.extraMenuOpen = false;
  document.getElementById('chat-extra-menu').style.display = 'none';
  
  // Detect forum post request — if user asks char to post, trigger immediately
  if (detectForumPostRequest(text)) {
    await triggerForumPostByUser(charId);
    return; // Don't also trigger normal AI response for this turn
  }
  
  // Detect XHS post request — if user asks char to post to 小红书
  if (detectXHSPostRequest(text)) {
    await triggerXHSPostByUser(charId, text);
    return;
  }
  
  // AI does NOT respond automatically — user must press the dog button 🐶
}

async function triggerAI() {
  if (!S.currentCharId) return;
  const cs = getCS(S.currentCharId);
  if (cs.blockedByChar) { showToast('你已被对方拉黑，无法发送消息'); return; }
  await getAIResponse(S.currentCharId);
}

async function resendLastUserMsg() {
  const charId = S.currentCharId;
  if (!charId) return;
  const msgs = S.chats[charId];
  if (!msgs || msgs.length === 0) { showToast('没有可重新发送的消息'); return; }

  // Close extra menu
  S.extraMenuOpen = false;
  document.getElementById('chat-extra-menu').style.display = 'none';

  // Find last user message index
  let lastUserIdx = -1;
  for (let i = msgs.length - 1; i >= 0; i--) {
    if (msgs[i].role === 'user') { lastUserIdx = i; break; }
  }
  if (lastUserIdx === -1) { showToast('没有找到用户消息'); return; }

  // Remove all messages after the last user message (i.e. remove assistant reply(ies) that followed)
  S.chats[charId] = msgs.slice(0, lastUserIdx + 1);
  saveChats();
  renderChatMessages();

  // Re-trigger AI response
  await getAIResponse(charId);
}

function editLastAiReply() {
  const charId = S.currentCharId;
  if (!charId) return;
  const msgs = S.chats[charId];
  if (!msgs || msgs.length === 0) { showToast('没有可编辑的消息'); return; }

  // Close extra menu
  S.extraMenuOpen = false;
  document.getElementById('chat-extra-menu').style.display = 'none';

  // Find last assistant message
  let lastAiIdx = -1;
  for (let i = msgs.length - 1; i >= 0; i--) {
    if (msgs[i].role === 'assistant' && msgs[i].content) { lastAiIdx = i; break; }
  }
  if (lastAiIdx === -1) { showToast('没有找到AI回复'); return; }

  const currentContent = msgs[lastAiIdx].content || '';
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">编辑最后一条AI回复</div>
    <textarea id="edit-ai-reply-text" class="input-field" rows="8" style="font-size:13px;line-height:1.7;">${escHtml(currentContent)}</textarea>
    <div style="display:flex;gap:8px;margin-top:10px;">
      <button class="btn btn-primary" style="flex:1;" onclick="saveEditedAiReply(${lastAiIdx})">保存</button>
      <button class="btn btn-secondary" style="flex:1;" onclick="closeModal()">取消</button>
    </div>
    <button class="btn full-width mt8" style="background:var(--primary2);color:var(--primary);" onclick="closeModal();regenLastAiReply()">重新生成（Regenerate）</button>
  `);
  setTimeout(() => {
    const ta = document.getElementById('edit-ai-reply-text');
    if (ta) { ta.value = currentContent; ta.setSelectionRange(ta.value.length, ta.value.length); }
  }, 50);
}

function saveEditedAiReply(idx) {
  const charId = S.currentCharId;
  if (!charId) return;
  const newContent = document.getElementById('edit-ai-reply-text')?.value;
  if (newContent === undefined || newContent === null) return;
  if (!S.chats[charId] || !S.chats[charId][idx]) return;
  S.chats[charId][idx].content = newContent;
  S.chats[charId][idx].editedTs = Date.now();
  saveChats();
  closeModal();
  renderChatMessages();
  showToast('回复已保存');
}

async function regenLastAiReply() {
  const charId = S.currentCharId;
  if (!charId) return;
  const msgs = S.chats[charId];
  if (!msgs) return;
  // Remove last assistant message and re-trigger AI
  for (let i = msgs.length - 1; i >= 0; i--) {
    if (msgs[i].role === 'assistant') {
      S.chats[charId].splice(i, 1);
      break;
    }
  }
  saveChats();
  renderChatMessages();
  await getAIResponse(charId);
}

async function getAIResponse(charId) {
  const char = getChar(charId);
  if (!char) return;

  if (!S.settings.apiUrl || !S.settings.apiKey) {
    addSysMsg(charId, '请先在设置中配置API');
    return;
  }

  // Disable send button to prevent spam
  const sendBtn = document.getElementById('send-btn-main');
  const inputEl = document.getElementById('chat-input');
  if (sendBtn) sendBtn.disabled = true;
  if (inputEl) inputEl.disabled = true;

  const statusEl = document.getElementById('char-status');
  // Show "正在输入" in the header status
  if (statusEl) statusEl.textContent = '正在输入…';

  const typingId = 'typing_' + Date.now(); // kept for error cleanup compatibility
  const container = document.getElementById('chat-messages');

  const cs = getCS(charId);
  const msgs = S.chats[charId] || [];

  // Build system prompt
  let sysPrompt = '';
  // Apply active preset base system prompt if set
  if (S.settings.baseSystemPrompt) sysPrompt += S.settings.baseSystemPrompt + '\n\n';
  if (char.persona) sysPrompt += `你的角色设定：\n${char.persona}\n\n`;
  // {{user}} placeholder — always map to the user's display name
  const _userNick = cs.myNickname || S.settings.userName || '用户';
  sysPrompt += `【重要】在这段对话中，"{{user}}"指代正在和你聊天的用户，即「${_userNick}」。你的角色设定或世界书中出现的 {{user}} 均指该用户本人，请始终将其识别为对方，不可将其当作第三方角色。\n\n`;
  if (cs.myPersona) sysPrompt += `对方（User）的人设：\n${cs.myPersona}\n\n`;
  const wbIds = cs.worldbookIds?.length ? cs.worldbookIds : (cs.worldbookId ? [cs.worldbookId] : (char.worldbook ? [char.worldbook] : []));
  // Also include global worldbooks
  const globalWbIds = S.worldbooks.filter(w => w.isGlobal).map(w => w.id);
  const allWbIds = [...new Set([...wbIds, ...globalWbIds])];
  if (allWbIds.length) {
    const wbTexts = allWbIds.map(id => S.worldbooks.find(w => w.id === id)).filter(Boolean).flatMap(wb => wb.entries?.filter(e => e.enabled !== false).map(e => e.content) || []).join('\n');
    if (wbTexts) sysPrompt += `【世界书设定——必须严格遵守，不得偏离】\n${wbTexts}\n以上世界书设定是绝对准则，AI在任何情况下的回复都必须与世界书保持一致，不得自行创造与世界书矛盾的内容。\n\n`;
  }
  if (cs.weather) {
    const weatherInfo = await fetchWeatherForChat();
    if (weatherInfo) sysPrompt += `\n[当前天气] ${weatherInfo}（你可以自然地提及天气话题）\n`;
  }
  if (cs.bilingual) {
    sysPrompt += '\n[双语模式] 每条回复结束后，另起一行输出 "---EN---" 并附上该回复的英文翻译。\n';
  }
  if (cs.emojiRecog) {
    sysPrompt += '\n[表情识别] 对话中若出现"[发送了一张表情包：xxx]"，请理解该表情包所传达的情绪/含义，并自然地在回复中回应该情绪，就像真实微信聊天一样。\n';
  }
  if (cs.emojiMatch) {
    const stickerCount = (S.stickerPack || []).length;
    if (stickerCount > 0) {
      sysPrompt += `\n[表情智能匹配] 你有${stickerCount}张表情包可以发送。当情绪强烈（如开心、生气、撒娇、惊讶、伤心等）时，在回复末尾另起一行输出：[SEND_STICKER:情绪关键词] 其中情绪关键词用一个词描述，如：开心/生气/撒娇/惊讶/伤心/害羞/无语/哈哈/可爱 等。只在情绪匹配时发送，不要每次都发。\n`;
    } else {
      sysPrompt += '\n[表情匹配] 在回复中适当插入表情符号（emoji）使对话更生动，但不要过度使用。\n';
    }
  }
  if (cs.todoSync) {
    sysPrompt += '\n[待办同步] 对话中如果出现约定事项（如"明天见面"、"下次记得带xxx"），请在回复末尾另起一行以 "[TODO]" 开头记录该事项。\n';
  }
  if (cs.videoCall && S.vcActive) {
    sysPrompt += '\n[视频通话中] 现在是视频通话模式，请用口语化、简短的方式回复（2-3句），像真正打视频一样自然交谈。\n';
  }
  if (cs.injectMood && msgs.length >= 2) {
    const prev = msgs[msgs.length - 2];
    if (prev?.thought) sysPrompt += `[上一轮内心独白]: ${prev.thought}\n`;
  }
  // 判断用户是否在请求发照片
  const lastUserMsg = msgs.filter(m => m.role === 'user').slice(-1)[0]?.content || '';
  const isPhotoRequest = S.settings.novelaiKey && /发.*照片|照片.*发|来.*张|拍.*照|自拍|发.*图|图.*发|给我看看|给我发|发(一下|一张|个|张)|照片|selfie|send.*photo|show.*pic|photo|picture/i.test(lastUserMsg);

  if (cs.offlineMode) {
    // 线下模式：允许独白、环境描写等自由发挥
    sysPrompt += `请以"${char.name}"的身份进行角色扮演，保持角色性格，用中文回复。可以包含内心独白、环境描写等内容。`;
    if (isPhotoRequest) {
      const charDesc = char.persona ? char.persona.substring(0, 400) : '';
      sysPrompt += `\n\n【重要】对方正在请求你发一张照片/自拍。请在回复文字结束后另起一行，输出如下JSON（不加任何markdown代码块、不加反引号）：\n{"type":"naiimag","prompt":"详细英文描述：角色外貌/发型/表情/姿势/服装/场景/光线"}\n角色设定参考（转化为英文prompt）：${charDesc}\n规则：JSON必须独占一行，prompt为纯英文tag，必须输出完整JSON不可截断，不可省略。`;
    }
  } else {
    // 普通聊天模式：严格只输出对话内容
    sysPrompt += `请以"${char.name}"的身份和对方用微信聊天。规则：
1. 只输出"${char.name}"说的话，即纯对话内容，就像真实发微信消息一样。
2. 禁止输出任何括号动作描写，如（微笑）、*走过来*、【抬起头】等。
3. 禁止输出旁白、环境描写、心理描写等非对话内容。
4. 语气自然口语化，符合角色性格，用中文。`;
    if (isPhotoRequest) {
      const charDesc = char.persona ? char.persona.substring(0, 400) : '';
      sysPrompt += `\n5. 【重要】对方正在请求你发一张照片/自拍。你必须在对话回复结束后另起一行，输出如下JSON（不加任何markdown代码块、不加反引号）：\n{"type":"naiimag","prompt":"详细英文描述：角色外貌/发型/表情/姿势/服装/场景/光线"}\n角色设定参考（转化为英文prompt）：${charDesc}\n规则：JSON必须独占一行，prompt为纯英文tag，必须输出完整JSON不可截断，不可省略。`;
    }
  }

  const limit = cs.shortMemory || 20;
  const history = msgs.slice(-limit)
    .filter(m => m.type !== 'sys' && !m.excluded)
    .map(m => {
      if (m.type === 'img') {
        if (m.isSticker && cs.emojiRecog) {
          // 表情识别：传递表情包含义描述给AI
          const stickerDesc = m.stickerDesc || m.stickerEmotion || '表情包';
          return { role: m.role === 'system' ? 'assistant' : m.role, content: `[发送了一张表情包：${stickerDesc}]` };
        }
        return { role: m.role === 'system' ? 'assistant' : m.role, content: '[发送了一张图片]' };
      }
      if (m.type === 'voice') {
        return { role: m.role === 'system' ? 'assistant' : m.role, content: m.voiceText ? `[语音消息：${m.voiceText}]` : '[发送了一条语音]' };
      }
      return { role: m.role === 'system' ? 'assistant' : m.role, content: m.content || '' };
    });

  // Get active preset parameters
  const activePreset = S.aiPresets?.find(p => p.id === S.activePresetId);
  
  const payload = {
    model: S.settings.apiModel || 'gpt-4o',
    messages: [{ role: 'system', content: sysPrompt }, ...history],
    max_tokens: (activePreset?.max_tokens || S.settings.maxTokens || 2000) + (isPhotoRequest ? 1200 : 0),
    temperature: activePreset?.temperature ?? S.settings.temperature ?? 0.8,
    top_p: activePreset?.top_p ?? 1,
    frequency_penalty: activePreset?.frequency_penalty ?? 0,
    presence_penalty: activePreset?.presence_penalty ?? 0,
    stream: true
  };

  const startTime = Date.now();
  let fullContent = '';

  try {
    const baseUrl = S.settings.apiUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify(payload)
    });

    if (!resp.ok) {
      const errText = await resp.text();
      throw new Error(`HTTP ${resp.status}: ${errText.substring(0, 300)}`);
    }

    // ── Streaming read (silent — no bubble shown during streaming) ──
    const reader = resp.body.getReader();
    const decoder = new TextDecoder();

    let buffer = '';
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop(); // keep incomplete line
      for (const line of lines) {
        if (!line.startsWith('data: ')) continue;
        const raw = line.slice(6).trim();
        if (raw === '[DONE]') break;
        try {
          const parsed = JSON.parse(raw);
          const delta = parsed.choices?.[0]?.delta?.content || '';
          if (delta) {
            fullContent += delta;
          }
        } catch {}
      }
    }

    // If streaming gave nothing (some endpoints don't support), re-try non-stream
    if (!fullContent) {
      payload.stream = false;
      const resp2 = await fetch(baseUrl + '/v1/chat/completions', {
        method: 'POST',
        mode: 'cors',
        credentials: 'omit',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
        body: JSON.stringify(payload)
      });
      const data2 = await resp2.json();
      fullContent = data2.choices?.[0]?.message?.content || '';
    }

    const elapsed = Date.now() - startTime;
    const logEntry = { ts: Date.now(), model: S.settings.apiModel, prompt: sysPrompt.substring(0,500), response: fullContent.substring(0,500), elapsed };
    S.apiHistory.unshift(logEntry);
    if (S.apiHistory.length > 50) S.apiHistory.pop();
    localStorage.setItem('apiHistory', JSON.stringify(S.apiHistory));
    clog('info', `AI响应 (${elapsed}ms): ${fullContent.substring(0,80)}…`);

    if (!S.chats[charId]) S.chats[charId] = [];
    
    // ── 拆分AI回复为多条消息（先清理表情智能匹配标记和生图标记）──
    // 先从原始内容中提取/移除 naiimag JSON，避免在气泡中显示
    const preStripped = fullContent
      .replace(/```[\w]*\n?[\s\S]*?```/g, '$1')
      .replace(/\{[\s\S]*?"naiimag"[\s\S]*?\}/gi, '')
      .replace(/\[SEND_IMAGE:[^\]]*\]/gi, '')
      .replace(/\n{3,}/g, '\n\n').trim();
    const cleanedContent = cs.emojiMatch ? preStripped.replace(/\[SEND_STICKER[：:][^\]]*\]/gi, '').trim() : preStripped;
    let segments = splitAIResponse(cleanedContent, cs.offlineMode);
    // 兜底：如果过滤后为空（全是动作描写），保留原始回复避免无响应
    if (segments.length === 0 && cleanedContent.trim()) segments = [cleanedContent.trim()];
    const baseTs = Date.now();
    if (statusEl) statusEl.textContent = '';

    // ── 逐条显示消息，每条之间有短暂延迟（模拟真实打字发消息）──
    for (let i = 0; i < segments.length; i++) {
      if (i > 0) {
        // 显示typing指示器
        const typingDelay = Math.min(400 + segments[i].length * 18, 2000);
        // 先显示typing
        const tempTypingId = 'typing_seq_' + Date.now();
        const charAvatar2 = (cs.charAvatar || getChar(charId)?.avatar) ? 
          `<img src="${cs.charAvatar || getChar(charId)?.avatar}" alt="">` : 
          getEmojiAvatar(getChar(charId)?.name || '');
        const typingDiv = document.createElement('div');
        typingDiv.id = tempTypingId;
        typingDiv.className = 'message-row incoming fade-in';
        typingDiv.innerHTML = `<div class="msg-bubble-wrap"><div class="msg-avatar">${charAvatar2}</div><div class="msg-bubble"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div></div>`;
        const msgContainer = document.getElementById('chat-messages');
        if (msgContainer) {
          msgContainer.appendChild(typingDiv);
          msgContainer.scrollTop = msgContainer.scrollHeight;
        }
        await new Promise(r => setTimeout(r, typingDelay));
        document.getElementById(tempTypingId)?.remove();
      }
      S.chats[charId].push({ role: 'assistant', content: segments[i], ts: baseTs + i * 100 });
      saveChats();
      renderChatMessages();
      renderWechatIfVisible();
    }

    // ── 检测角色是否提出拉黑 / 删除用户 ──
    const blockPhrases = ['拉黑你','把你拉黑','拉黑了你','不想再见到你','删除你','把你删了','再也不想和你说话','屏蔽你','我要屏蔽你','不想理你了，再见','不理你了','我拉黑你了','已拉黑','拉你黑名单'];
    const allNewText = segments.join('');
    const wantsToBlock = blockPhrases.some(p => allNewText.includes(p));
    if (wantsToBlock) {
      await new Promise(r => setTimeout(r, 1200));
      addSysMsg(charId, '对方已将你加入黑名单，无法发送消息');
      const inp = document.getElementById('chat-input');
      const sndBtn = document.getElementById('send-btn-main');
      const aiBtn = document.querySelector('.dog-btn');
      if (inp) { inp.disabled = true; inp.placeholder = '你已被对方拉黑'; inp.style.opacity = '0.4'; }
      if (sndBtn) { sndBtn.disabled = true; sndBtn.style.opacity = '0.35'; }
      if (aiBtn) { aiBtn.disabled = true; aiBtn.style.opacity = '0.35'; }
      if (!S.chatSettings[charId]) S.chatSettings[charId] = {};
      S.chatSettings[charId].blockedByChar = true;
      try { localStorage.setItem('chatSettings', JSON.stringify(S.chatSettings)); } catch(e) {}
      showToast('你已被 ' + (getChar(charId)?.name || '对方') + ' 拉黑');
    }

    if (cs.enableTTS && S.settings.minimaxApiKey && cs.voiceId) {
      generateTTS(charId, fullContent, cs.voiceId);
    }

    // ── 自动语音消息（无需TTS API，模拟语音气泡，概率≥50%） ──
    if (!cs.enableTTS) {
      // 每2轮对话至少发一条语音，使用计数器保证概率
      if (!S._voiceCounter) S._voiceCounter = {};
      if (!S._voiceCounter[charId]) S._voiceCounter[charId] = 0;
      S._voiceCounter[charId]++;
      const shouldSendVoice = S._voiceCounter[charId] % 2 === 0 || Math.random() < 0.55;
      if (shouldSendVoice) {
        const voiceText = segments[0] || fullContent;
        const duration = Math.max(1, Math.ceil(voiceText.replace(/[^\u4e00-\u9fa5a-zA-Z]/g, '').length / 4));
        S.chats[charId].push({
          role: 'assistant', type: 'voice',
          content: '', // 无真实音频文件，仅展示气泡
          voiceText,   // 保存文字内容供长按查看
          duration,
          ts: baseTs + segments.length * 100 + 50
        });
        saveChats();
        renderChatMessages();
      }
    }

    // ── 表情智能匹配：AI根据情绪自动发送合适的表情包 ──
    if (cs.emojiMatch && S.stickerPack && S.stickerPack.length > 0) {
      autoSendMatchingSticker(charId, fullContent, baseTs + segments.length * 100 + 200);
    }

    // ── 双语模式：分离英文翻译，用系统消息显示 ──
    if (cs.bilingual && fullContent.includes('---EN---')) {
      const parts = fullContent.split('---EN---');
      if (parts[1]?.trim()) {
        S.chats[charId].push({ role: 'system', type: 'sys', content: `EN: ${parts[1].trim()}`, ts: Date.now() + 200 });
        saveChats(); renderChatMessages();
      }
    }

    // ── 待办同步：提取[TODO]标记 ──
    if (cs.todoSync) {
      const todoMatches = fullContent.match(/\[TODO\]\s*(.+)/g);
      if (todoMatches) {
        if (!S.todos) S.todos = [];
        todoMatches.forEach(t => {
          S.todos.push({ text: t.replace(/\[TODO\]\s*/, ''), charId, ts: Date.now(), done: false });
        });
        localStorage.setItem('todos', JSON.stringify(S.todos));
      }
    }

    // ── 视频通话：更新字幕 ──
    if (cs.videoCall && S.vcActive) {
      const subtitlesEl = document.getElementById('vc-subtitles');
      if (subtitlesEl) subtitlesEl.textContent = fullContent.split('---EN---')[0].trim().substring(0, 100);
    }

    // ── 检测 naiimag JSON 标记 或旧版 [SEND_IMAGE] 标记，触发NovelAI生图 ──
    if (S.settings.novelaiKey) {
      let imgPrompt = null;

      // ① 剥除 markdown 代码块包装（```json ... ```）
      const stripped = fullContent.replace(/```[\w]*\n?([\s\S]*?)```/g, '$1');

      // ② 提取 naiimag JSON（[\\s\\S] 跨行匹配，处理格式不规范的情况）
      let naiRaw = stripped.match(/\{[\s\S]*?"type"\s*:\s*"naiimag"[\s\S]*?\}/)?.[0];

      // ③ 截断兜底：AI输出被max_tokens切断，JSON没有闭合 }
      if (!naiRaw && stripped.includes('"naiimag"')) {
        const openBrace = stripped.lastIndexOf('{');
        if (openBrace >= 0) naiRaw = stripped.slice(openBrace) + '"}'; // 补上截断的结尾
      }

      if (naiRaw) {
        try {
          const obj = JSON.parse(naiRaw);
          imgPrompt = obj.fullPrompt || obj.prompt || null;
        } catch(e) {
          // JSON解析失败：直接用正则提取 prompt 字段（处理截断/转义问题）
          const m = naiRaw.match(/"(?:full)?[Pp]rompt"\s*:\s*"([\s\S]{10,})(?:"|$)/);
          if (m) imgPrompt = m[1].replace(/\\n/g, ' ').replace(/"[\s\S]*$/, '').trim();
        }
      }

      // ④ 兼容旧版 [SEND_IMAGE: ...] 格式
      if (!imgPrompt) {
        const legacyM = fullContent.match(/\[SEND_IMAGE:\s*([^\]]+)\]/i);
        if (legacyM) imgPrompt = legacyM[1].trim();
      }

      // ⑤ 保底：用户明确要求照片但AI完全没有输出标记
      if (!imgPrompt && isPhotoRequest) {
        imgPrompt = ''; // 空字符串 → generateNovelAIImage 用对话上下文自动生成
      }

      if (imgPrompt !== null) {
        // 清除消息中的标记文本，只保留对话内容
        S.chats[charId] = S.chats[charId].map(m => {
          if (m.role === 'assistant' && m.content) {
            let c = m.content
              .replace(/```[\w]*\n?[\s\S]*?```/g, '')
              .replace(/\{[\s\S]*?"naiimag"[\s\S]*?\}/gi, '')
              .replace(/\[SEND_IMAGE:[^\]]*\]/gi, '')
              .replace(/\n{3,}/g, '\n\n').trim();
            return { ...m, content: c };
          }
          return m;
        }).filter(m => !(m.role === 'assistant' && m.content === ''));
        saveChats();
        renderChatMessages();

        if (statusEl) statusEl.textContent = '正在拍照…';
        clog('info', `NovelAI生图 prompt: "${(imgPrompt||'[自动]').substring(0,120)}…"`);

        const imgUrl = await generateNovelAIImage(charId, imgPrompt || undefined);
        if (imgUrl) {
          if (!S.chats[charId]) S.chats[charId] = [];
          // 将 prompt 存入消息，供长按编辑时回显
          S.chats[charId].push({ role: 'assistant', type: 'img', content: imgUrl, prompt: imgPrompt || '', ts: Date.now() + 500 });
          saveChats();
          renderChatMessages();
          renderWechatIfVisible();
          clog('info', 'NovelAI图片已发送');
        } else {
          addSysMsg(charId, '图片生成失败，请检查NovelAI配置');
        }
        if (statusEl) statusEl.textContent = '';
      }
    }

  } catch (err) {
    clog('error', `API错误: ${err.message}`);
    if (statusEl) statusEl.textContent = '';
    const typingEl = document.getElementById(typingId);
    if (typingEl) typingEl.remove();
    addChatError(charId, `API调用失败: ${err.message}`);
  } finally {
    if (sendBtn) sendBtn.disabled = false;
    if (inputEl) { inputEl.disabled = false; /* no focus - prevent keyboard popup */ }
    if (statusEl && statusEl.textContent && statusEl.textContent !== '') statusEl.textContent = '';
  }
}

// ── Markdown → safe HTML (bold, italic, inline code, line breaks) ──
function renderMarkdown(text) {
  if (!text) return '';
  // ── 界面渲染模式：检测并渲染 HTML 代码块 ──
  if (S.settings && S.settings.htmlRender) {
    // Helper: wrap HTML content in a sandboxed render block
    function _htmlBlock(htmlContent) {
      const encoded = htmlContent.trim().replace(/"/g, '&quot;');
      return `<div class="html-render-block" style="border:1px solid var(--border);border-radius:10px;overflow:hidden;margin:6px 0;background:#fff;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 10px;background:rgba(79,184,176,0.12);border-bottom:1px solid var(--border);">
          <span style="font-size:10px;color:var(--text2);font-family:monospace;">HTML 渲染</span>
          <button onclick="var b=this.closest('.html-render-block');var ifr=b.querySelector('iframe');ifr.style.display=ifr.style.display==='none'?'block':'none';this.textContent=this.textContent.trim()==='折叠'?'展开':'折叠';" style="font-size:10px;background:none;border:none;color:var(--primary);cursor:pointer;font-family:var(--font);">折叠</button>
        </div>
        <iframe srcdoc="${encoded}" style="width:100%;min-height:120px;border:none;display:block;" sandbox="allow-scripts allow-same-origin" onload="try{this.style.height=Math.min(this.contentDocument.body.scrollHeight+16,500)+'px'}catch(e){}"></iframe>
      </div>`;
    }

    // 1. 检测消息本身就是一段纯 HTML（整条消息以 HTML 标签开头或包含完整 HTML 结构）
    const trimmed = text.trim();
    const looksLikeFullHtml =
      /^<!DOCTYPE\s/i.test(trimmed) ||
      /^<html[\s>]/i.test(trimmed) ||
      (/^<[a-zA-Z]/.test(trimmed) && /<\/[a-zA-Z]+>\s*$/.test(trimmed) && trimmed.includes('</'));
    if (looksLikeFullHtml) {
      return _htmlBlock(trimmed);
    }

    // 2. 替换 ```html...``` 代码块
    let processed = text.replace(/```html\s*([\s\S]*?)```/gi, (_, htmlContent) => {
      return _htmlBlock(htmlContent);
    });

    // 3. 替换 ```...``` (不带 html 标注但内容以 < 开头，判断为 HTML)
    processed = processed.replace(/```\s*([\s\S]*?)```/gi, (match, content) => {
      const c = content.trim();
      if (/^<[a-zA-Z!]/.test(c) && c.includes('</')) {
        return _htmlBlock(c);
      }
      return match; // 非 HTML 代码块，保留原样
    });

    // 4. 检测独立行的 HTML 块（块级标签）
    const withRaw = processed.replace(
      /(^|\n)(<(?:!DOCTYPE|html|head|body|div|section|article|main|header|footer|nav|aside|table|thead|tbody|tr|td|th|ul|ol|li|form|fieldset|figure|figcaption|details|summary|dialog|template|canvas|video|audio|picture|p|h[1-6]|blockquote|pre|style|script)[^>]*>[\s\S]*?<\/(?:html|body|div|section|article|main|header|footer|nav|aside|table|thead|tbody|tr|td|th|ul|ol|li|form|fieldset|figure|figcaption|details|summary|p|h[1-6]|blockquote|pre|style|script)>)(\n|$)/gi,
      (_, pre, htmlBlock, post) => {
        // 避免重复处理已经是 html-render-block 的内容
        if (htmlBlock.includes('html-render-block')) return _ ;
        return (pre || '') + _htmlBlock(htmlBlock) + (post || '');
      }
    );

    // Now apply regular markdown to non-HTML-block parts
    return withRaw
      .split(/(<div class="html-render-block"[\s\S]*?<\/div>)/)
      .map(part => {
        if (part.startsWith('<div class="html-render-block"')) return part;
        return escHtml(part)
          .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
          .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.+?)\*/g, '<em>$1</em>')
          .replace(/`([^`]+)`/g, '<code style="background:rgba(0,0,0,0.09);padding:1px 5px;border-radius:4px;font-size:0.88em;font-family:monospace;">$1</code>')
          .replace(/\n/g, '<br>');
      }).join('');
  }
  // ── 默认 Markdown 渲染 ──
  return escHtml(text)
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code style="background:rgba(0,0,0,0.09);padding:1px 5px;border-radius:4px;font-size:0.88em;font-family:monospace;">$1</code>')
    .replace(/\n/g, '<br>');
}

// ── 将AI长文本拆分为多条消息（至少3条）──
// ── 清理非对话内容（动作描写、旁白等）──
function stripNonDialogue(text) {
  if (!text) return text;

  // 按行处理：去掉整行都是旁白/描写的行
  const lines = text.split('\n').map(line => {
    const t = line.trim();
    // 整行以 * 包裹（动作行）：*她微笑着走过来*
    if (/^\*[^*]+\*$/.test(t)) return '';
    // 整行以全角括号包裹
    if (/^（[^）]+）$/.test(t)) return '';
    // 整行以 【】 包裹
    if (/^【[^】]+】$/.test(t)) return '';
    return line;
  }).filter(l => l.trim() !== '').join('\n');

  return lines
    // 行内：去掉 *动作* 片段（不限长度）
    .replace(/\*[^*\n]+\*/g, '')
    // 行内：去掉 （动作） 全角括号
    .replace(/（[^）\n]+）/g, '')
    // 行内：去掉 (短动作) 半角括号 ≤40字
    .replace(/\([^\)\n]{1,40}\)/g, '')
    // 行内：去掉 【标签】
    .replace(/【[^】\n]+】/g, '')
    // 行内：去掉 [tag]
    .replace(/\[[^\]\n]+\]/g, '')
    // 清理多余空行和首尾空白
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function splitAIResponse(text, isOffline) {
  if (!text) return [];

  // ── 先剥离所有 XML/HTML 风格的状态块，如 <status>...</status>、<state>、<心声>等 ──
  // 匹配 <任意标签名>...内容...</任意标签名> 多行内容整体去除
  text = text.replace(/<[^>\/\n]{1,30}>[\s\S]*?<\/[^>\n]{1,30}>/g, '');
  // 匹配单独的 <status> 或 </status> 残留标签
  text = text.replace(/<\/?[a-zA-Z\u4e00-\u9fa5_][a-zA-Z0-9\u4e00-\u9fa5_\-]*>/g, '');
  // 匹配 [status]...[/status] 方括号风格
  text = text.replace(/\[[^\]\/\n]{1,30}\][\s\S]*?\[\/[^\]\n]{1,30}\]/g, '');
  text = text.trim();

  // 非线下模式：过滤动作描写/旁白等非对话内容
  // 无论何种模式，都过滤非对话内容（状态栏、描写等）
  text = stripNonDialogue(text);
  if (!text.trim()) return [];

  // 按句子终结符分割（句号、感叹号、问号、省略号）
  // 兼容不支持 lookbehind 的浏览器：用 match 代替 split+lookbehind
  let parts = (text.match(/[^。！？…]*[。！？…]+|[^。！？…]+$/g) || [text])
    .map(s => s.trim()).filter(Boolean);

  // 如果只有1条且较长，按逗号/换行进一步拆分（模拟发多条消息的感觉）
  if (parts.length === 1 && text.length > 30) {
    const sub = (text.match(/[^，、\n]*[，、\n]+|[^，、\n]+$/g) || [text])
      .map(s => s.trim()).filter(Boolean);
    if (sub.length > 1) parts = sub;
  }

  // 过滤掉空的或纯标点的片段，直接返回，不强制补齐数量
  return parts.filter(p => p && p.replace(/[，。！？…、\s]/g, '').length > 0);
}

// ── Fix: handleFloatingBack was referenced but never defined ──
function handleFloatingBack() {
  if (S.screenStack && S.screenStack.length > 0) {
    const prev = S.screenStack.pop();
    showScreen(prev);
  } else {
    goHome();
  }
}

function addChatError(charId, msg) {
  const el = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'sys-msg fade-in';
  div.style.color = 'var(--red)';
  div.textContent = '! ' + msg;
  if (el) el.appendChild(div);
}

function addSysMsg(charId, content) {
  if (!S.chats[charId]) S.chats[charId] = [];
  S.chats[charId].push({ role: 'system', type: 'sys', content, ts: Date.now() });
  saveChats();
  renderChatMessages();
}

// ── Message long-press / context menu ──
let _msgLongPressTimer = null;
let _imgLongPressTimer = null;
let _msgLongPressStartPos = null;

function msgLongPressStart(e, idx) {
  // Record start position to cancel on scroll/move
  const touch = e.touches ? e.touches[0] : e;
  _msgLongPressStartPos = { x: touch.clientX, y: touch.clientY };
  _msgLongPressTimer = setTimeout(() => {
    _msgLongPressTimer = null;
    showMsgMenu(e, idx);
  }, 600);
}
function msgLongPressEnd() {
  clearTimeout(_msgLongPressTimer);
  _msgLongPressTimer = null;
}
function msgLongPressMove(e) {
  if (_msgLongPressTimer && _msgLongPressStartPos) {
    const touch = e.touches ? e.touches[0] : e;
    const dx = Math.abs(touch.clientX - _msgLongPressStartPos.x);
    const dy = Math.abs(touch.clientY - _msgLongPressStartPos.y);
    if (dx > 10 || dy > 10) {
      clearTimeout(_msgLongPressTimer);
      _msgLongPressTimer = null;
    }
  }
}
let _imgLongPressPos = null;
function imgLongPressStart(e, idx) {
  e.preventDefault();
  const t = e.touches ? e.touches[0] : e;
  _imgLongPressPos = { x: t.clientX, y: t.clientY };
  clearTimeout(_imgLongPressTimer);
  _imgLongPressTimer = setTimeout(() => { _imgLongPressTimer = null; showImgMenu(idx); }, 600);
}
function imgLongPressEnd() {
  clearTimeout(_imgLongPressTimer);
  _imgLongPressTimer = null;
}
function imgLongPressMove(e) {
  if (!_imgLongPressTimer || !_imgLongPressPos) return;
  const t = e.touches ? e.touches[0] : e;
  if (Math.abs(t.clientX - _imgLongPressPos.x) > 8 || Math.abs(t.clientY - _imgLongPressPos.y) > 8) {
    clearTimeout(_imgLongPressTimer);
    _imgLongPressTimer = null;
  }
}

function showMsgMenu(e, idx) {
  if (e && e.preventDefault) e.preventDefault();
  const charId = S.currentCharId;
  const msgs = S.chats[charId] || [];
  const msg = msgs[idx];
  if (!msg || msg.type === 'sys') return;
  const isMyMsg = msg.role === 'user';
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">消息操作</div>
    <div style="display:flex;flex-direction:column;gap:8px;">
      <button class="btn btn-secondary full-width" onclick="copyMessage(${idx});closeModal()">复制</button>
      <button class="btn btn-secondary full-width" onclick="quoteMsg(${idx});closeModal()">引用</button>
      <button class="btn btn-secondary full-width" onclick="favoriteMsg(${idx});closeModal()">⭐ 收藏</button>
      <button class="btn btn-secondary full-width" onclick="recallMsg(${idx});closeModal()">撤回</button>
      <button class="btn btn-danger full-width" onclick="deleteMsg(${idx});closeModal()">删除</button>
    </div>
  `);
}

function quoteMsg(idx) {
  const charId = S.currentCharId;
  S._quoteIdx = idx;
  const msg = (S.chats[charId] || [])[idx];
  if (!msg) return;
  const input = document.getElementById('chat-input');
  if (input) {
    input.placeholder = `引用: ${(msg.content||'').substring(0,20)}... (发送后将引用此条)`;
    input.focus();
  }
}

function recallMsg(idx) {
  const charId = S.currentCharId;
  const msgs = S.chats[charId] || [];
  if (msgs[idx]) { msgs[idx].recalled = true; saveChats(); renderChatMessages(); }
}

function deleteMsg(idx) {
  const charId = S.currentCharId;
  if (S.chats[charId]) { S.chats[charId].splice(idx, 1); saveChats(); renderChatMessages(); }
}

function copyMessage(idx) {
  const charId = S.currentCharId;
  const msg = (S.chats[charId] || [])[idx];
  if (!msg) return;
  const text = msg.content || '';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast('已复制')).catch(() => {
      prompt('复制以下内容：', text);
    });
  } else {
    prompt('复制以下内容：', text);
  }
}

function showImgMenu(idx) {
  const charId = S.currentCharId;
  const msg = (S.chats[charId] || [])[idx];
  if (!msg) return;
  const existingPrompt = msg.prompt || '';
  const posHint = (S.settings.novelaiPositive || '').substring(0, 70);
  const negHint = (S.settings.novelaiNegative || '').substring(0, 50);

  const el = document.createElement('div');
  el.className = 'modal-overlay';
  el.onclick = e => { if (e.target === el) closeModal(); };
  el.innerHTML = `
    <div class="modal-sheet" style="max-height:88vh;overflow-y:auto;padding-bottom:20px;">
      <div class="modal-handle"></div>
      <div class="modal-title">编辑并重新生图</div>

      <label class="text-sm" style="margin-top:12px;display:block;">场景描述 Tag（英文）</label>
      <textarea id="img-tag-input" class="input-field" rows="6"
        placeholder="例如：1boy, school uniform, smiling at camera, park background..."
        style="font-size:12px;line-height:1.6;">${escHtml(existingPrompt)}</textarea>

      ${posHint ? `<div style="font-size:11px;color:var(--text2);margin-top:4px;padding:4px 6px;background:rgba(0,0,0,0.04);border-radius:6px;">
        设置正面词（自动追加）：${escHtml(posHint)}${posHint.length>=70?'…':''}
      </div>` : '<div style="font-size:11px;color:var(--text2);margin-top:4px;">可在设置→API→NovelAI中填写固定正面提示词</div>'}
      ${negHint ? `<div style="font-size:11px;color:var(--text2);margin-top:3px;padding:4px 6px;background:rgba(0,0,0,0.04);border-radius:6px;">
        设置负面词（自动应用）：${escHtml(negHint)}${negHint.length>=50?'…':''}
      </div>` : ''}

      <div style="display:flex;gap:8px;margin-top:14px;">
        <button class="btn btn-primary" style="flex:2;" onclick="regenImgWithTag(${idx})">重新生成</button>
        <button class="btn btn-secondary" style="flex:1;" onclick="saveImgTag(${idx})">存Tag</button>
      </div>
      <button class="btn btn-danger full-width" style="margin-top:8px;" onclick="deleteMsg(${idx});closeModal()">删除图片</button>
      <button class="btn full-width" style="margin-top:6px;background:var(--border);color:var(--text);" onclick="closeModal()">取消</button>
    </div>
  `;
  document.getElementById('phone-inner').appendChild(el);
  modalEl = el;
}

// 仅保存 Tag 不重新生图
function saveImgTag(idx) {
  const tag = document.getElementById('img-tag-input')?.value?.trim() || '';
  closeModal();
  const msgs = S.chats[S.currentCharId] || [];
  if (msgs[idx]) { msgs[idx].prompt = tag; saveChats(); }
}

async function regenImgWithTag(idx) {
  const tag = document.getElementById('img-tag-input')?.value?.trim();
  closeModal();
  if (!tag) { alert('请输入场景描述 Tag'); return; }

  const charId = S.currentCharId;
  // 更新消息中存储的 prompt
  const msgs = S.chats[charId] || [];
  if (msgs[idx]) msgs[idx].prompt = tag;

  const statusEl = document.getElementById('char-status');
  if (statusEl) statusEl.textContent = '正在拍照…';

  // tag 作为 customPrompt 传入，generateNovelAIImage 内部自动叠加用户正负面词
  const imgUrl = await generateNovelAIImage(charId, tag);
  if (statusEl) statusEl.textContent = '';

  if (imgUrl) {
    S.chats[charId].push({ role: 'assistant', type: 'img', content: imgUrl, prompt: tag, ts: Date.now() });
    saveChats();
    renderChatMessages();
    renderWechatIfVisible();
  } else {
    addSysMsg(charId, '重新生图失败，请检查NovelAI配置');
  }
}

function editCharState() {
  const charId = S.currentCharId;
  const char = getChar(charId);
  if (!char) return;
  const currentState = S.chatSettings[charId]?.charState || '';
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">设置角色状态</div>
    <textarea id="char-state-input" class="input-field" rows="3" placeholder="例如：正在喝咖啡、心情不好、在等你…">${currentState}</textarea>
    <button class="btn btn-primary full-width mt8" onclick="saveCharState()">保存状态</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
}

function saveCharState() {
  const charId = S.currentCharId;
  const state = document.getElementById('char-state-input')?.value?.trim() || '';
  if (!S.chatSettings[charId]) S.chatSettings[charId] = {};
  S.chatSettings[charId].charState = state;
  localStorage.setItem('chatSettings', JSON.stringify(S.chatSettings));
  const stateText = document.getElementById('char-state-text');
  if (stateText) stateText.textContent = state || '点击设置状态';
  closeModal();
}

// ── Blob → DataURL（用 FileReader，比 btoa 更可靠，支持大文件）──
function blobToDataURL(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('图片读取失败'));
    reader.readAsDataURL(blob);
  });
}

// ── ZIP 解压：提取第一个文件，优先用 pako，回退 DecompressionStream ──
// 支持 data descriptor（cSize/uSize=0）的情况（流式ZIP）
async function extractFirstFromZip(bytes) {
  let offset = 0;
  while (offset < bytes.length - 30) {
    if (bytes[offset]===0x50 && bytes[offset+1]===0x4B &&
        bytes[offset+2]===0x03 && bytes[offset+3]===0x04) {
      const method  = bytes[offset+8]  | (bytes[offset+9]<<8);
      const flags   = bytes[offset+6]  | (bytes[offset+7]<<8);
      const fnLen   = bytes[offset+26] | (bytes[offset+27]<<8);
      const exLen   = bytes[offset+28] | (bytes[offset+29]<<8);
      let cSize   = (bytes[offset+18]|(bytes[offset+19]<<8)|(bytes[offset+20]<<16)|(bytes[offset+21]<<24))>>>0;
      let uSize   = (bytes[offset+22]|(bytes[offset+23]<<8)|(bytes[offset+24]<<16)|(bytes[offset+25]<<24))>>>0;
      const dStart  = offset + 30 + fnLen + exLen;

      // 如果 bit3 置位（data descriptor），cSize/uSize 在头部为0，需要搜索数据描述符或中央目录
      const hasDataDescriptor = (flags & 0x08) !== 0;

      if (method === 0) {
        // 存储（无压缩）
        if (uSize === 0 && hasDataDescriptor) {
          // 搜索下一个 PK local file header 或 Central Directory 来确定数据范围
          let endPos = dStart;
          while (endPos < bytes.length - 4) {
            if ((bytes[endPos]===0x50 && bytes[endPos+1]===0x4B && bytes[endPos+2]===0x07 && bytes[endPos+3]===0x08) ||
                (bytes[endPos]===0x50 && bytes[endPos+1]===0x4B && bytes[endPos+2]===0x03 && bytes[endPos+3]===0x04) ||
                (bytes[endPos]===0x50 && bytes[endPos+1]===0x4B && bytes[endPos+2]===0x01 && bytes[endPos+3]===0x02)) {
              uSize = endPos - dStart;
              break;
            }
            endPos++;
          }
        }
        if (uSize > 0) return bytes.slice(dStart, dStart + uSize);
      }
      if (method === 8) {
        // Deflate 压缩
        let compressed;
        if (cSize === 0 && hasDataDescriptor) {
          // 需要找到数据描述符来确定压缩数据的大小
          // 搜索数据描述符签名 PK\x07\x08
          let ddOffset = dStart;
          while (ddOffset < bytes.length - 16) {
            if (bytes[ddOffset]===0x50 && bytes[ddOffset+1]===0x4B &&
                bytes[ddOffset+2]===0x07 && bytes[ddOffset+3]===0x08) {
              cSize = (bytes[ddOffset+8]|(bytes[ddOffset+9]<<8)|(bytes[ddOffset+10]<<16)|(bytes[ddOffset+11]<<24))>>>0;
              break;
            }
            // 如果遇到下一个 Local File Header 或 Central Directory
            if ((bytes[ddOffset]===0x50 && bytes[ddOffset+1]===0x4B && bytes[ddOffset+2]===0x03 && bytes[ddOffset+3]===0x04) ||
                (bytes[ddOffset]===0x50 && bytes[ddOffset+1]===0x4B && bytes[ddOffset+2]===0x01 && bytes[ddOffset+3]===0x02)) {
              cSize = ddOffset - dStart;
              break;
            }
            ddOffset++;
          }
          if (cSize === 0) {
            // 最后尝试：用整个剩余数据作为压缩数据
            cSize = bytes.length - dStart - 50;
          }
        }

        compressed = bytes.slice(dStart, dStart + cSize);

        // 优先：pako（纯JS，兼容性最好）
        if (typeof pako !== 'undefined') {
          try { 
            const result = pako.inflateRaw(compressed);
            if (result && result.length > 0) return result;
          } catch(e) { clog('warn','pako解压失败:'+e.message); }
        }

        // 回退：DecompressionStream（现代浏览器原生）
        if (typeof DecompressionStream !== 'undefined') {
          try {
            const ds = new DecompressionStream('deflate-raw');
            const w  = ds.writable.getWriter();
            const r  = ds.readable.getReader();
            w.write(compressed); w.close();
            const chunks = [];
            for (;;) { const {done, value} = await r.read(); if (done) break; chunks.push(value); }
            const total = chunks.reduce((s,c) => s+c.length, 0);
            const out   = new Uint8Array(total);
            let pos = 0;
            for (const c of chunks) { out.set(c, pos); pos += c.length; }
            if (out.length > 0) return out;
          } catch(e) { clog('warn','DecompressionStream解压失败:'+e.message); }
        }

        // 最后尝试用 pako 带 windowBits=15（zlib wrapped）
        if (typeof pako !== 'undefined') {
          try {
            const result = pako.inflate(compressed);
            if (result && result.length > 0) return result;
          } catch(e) {}
        }

        throw new Error('无法解压ZIP内容（环境不支持pako或DecompressionStream）');
      }
      offset++;
    } else {
      offset++;
    }
  }
  // 最后兜底：如果输入本身就是PNG（没有ZIP包装），直接返回
  if (bytes[0]===0x89 && bytes[1]===0x50 && bytes[2]===0x4E && bytes[3]===0x47) {
    return bytes;
  }
  throw new Error('ZIP中未找到有效图片文件');
}

// ── NovelAI 响应解析增强版：更可靠地处理各种返回格式 ──
async function parseNovelAIResponseRobust(resp) {
  if (!resp.ok) {
    const errText = await resp.text().catch(() => 'unknown');
    throw new Error(`NovelAI HTTP ${resp.status}: ${errText.substring(0, 200)}`);
  }
  const contentType = resp.headers.get('content-type') || '';
  const ab = await resp.arrayBuffer();
  const bytes = new Uint8Array(ab);

  if (bytes.length === 0) throw new Error('NovelAI返回了空响应');

  clog('info', `[NAI] 响应: ${bytes.length} 字节, content-type: ${contentType}`);

  // 直接是 PNG/JPEG 图片
  if ((bytes[0]===0x89 && bytes[1]===0x50) || contentType.includes('image/')) {
    const mime = contentType.includes('jpeg') ? 'image/jpeg' : 'image/png';
    const blob = new Blob([bytes], { type: mime });
    return await blobToDataURL(blob);
  }

  // ZIP 格式
  if (bytes[0] === 0x50 && bytes[1] === 0x4B) {
    const imgBytes = await extractFirstFromZip(bytes);
    if (!imgBytes || imgBytes.length === 0) throw new Error('解析后图片数据为空');
    // 检测实际图片类型
    const isJpeg = imgBytes[0]===0xFF && imgBytes[1]===0xD8;
    const mime = isJpeg ? 'image/jpeg' : 'image/png';
    const blob = new Blob([imgBytes], { type: mime });
    return await blobToDataURL(blob);
  }

  // 尝试作为图片处理（兜底）
  const blob = new Blob([bytes], { type: 'image/png' });
  const dataUrl = await blobToDataURL(blob);
  if (dataUrl && dataUrl.length > 100) return dataUrl;

  throw new Error(`无法解析NovelAI响应 (${bytes.length} bytes, ${contentType})`);
}

// ── NovelAI 响应解析（保留旧函数名，调用增强版）──
async function parseNovelAIResponse(resp) {
  return parseNovelAIResponseRobust(resp);
}

// NovelAI image generation
async function generateNovelAIImage(charId, customPrompt) {
  if (!S.settings.novelaiKey) return null;
  const nai = S.settings;
  const char = getChar(charId);
  const msgs = S.chats[charId] || [];

  // ── 内置质量模板（无质量词时兜底追加）──
  const defaultQuality = 'best quality, amazing quality, very aesthetic, absurdres, no watermark';

  // ── 用户在设置里填写的正面提示词（始终追加）──
  const userPositive = (nai.novelaiPositive || '').trim();

  // ── 构建最终正面提示词 ──
  // 顺序：[用户正面词（最高权重）] + [AI场景描述] + [内置质量词]
  // 用户精心填写的正面词放在最前面，确保角色特征和风格得到最高优先级
  let positivePrompt;
  if (customPrompt) {
    const parts = [];
    // 用户正面词永远放第一位（最高权重）
    if (userPositive) parts.push(userPositive);
    // 过滤掉纯中文场景描述（中文对NAI效果不好），仅保留已有英文tag的内容
    const hasEnglishTags = /[a-zA-Z]/.test(customPrompt);
    if (hasEnglishTags) parts.push(customPrompt.trim());
    if (!/masterpiece|best quality|amazing quality|very aesthetic/i.test(parts.join(',')))
      parts.push(defaultQuality);
    positivePrompt = parts.join(', ');
  } else {
    // 无自定义prompt：只用用户正面词 + 质量词，不塞中文聊天内容
    const parts = [];
    if (userPositive) parts.push(userPositive);
    parts.push(defaultQuality);
    positivePrompt = parts.join(', ');
  }

  // ── 负面提示词：优先用用户设置，无设置则用默认 ──
  const negativePrompt = (nai.novelaiNegative || '').trim() ||
    'lowres, {bad}, error, fewer, extra, missing, worst quality, jpeg artifacts, bad quality, watermark, unfinished, displeasing, chromatic aberration, signature, extra digits, artistic error, username, scan, [abstract]';

  clog('info', `[NAI] 正面词: ${positivePrompt.substring(0,120)}…`);
  clog('info', `[NAI] 负面词: ${negativePrompt.substring(0,80)}…`);

  const model = nai.novelaiModel || 'nai-diffusion-4-5-full';
  const apiBase = (nai.novelaiUrl || 'https://image.novelai.net').replace(/\/$/, '');

  // ── 判断是否为 V4/V4.5 模型 ──
  const isV4 = /nai-diffusion-4/.test(model);

  // ── 构建参数（V4/V4.5 与 V3 结构不同）──
  let params;
  if (isV4) {
    // ━━━ NAI V4 / V4.5 参数结构 ━━━
    // V4.5 必须：params_version:3、v4_prompt、v4_negative_prompt
    // V4.5 不支持：sm/sm_dyn(SMEA)、controlnet_strength、add_original_image、legacy、extra_noise_seed
    // noise_schedule 必须为 'native'（karras 会导致 500）
    params = {
      params_version: 3,
      width:    parseInt(nai.novelaiWidth)  || 832,
      height:   parseInt(nai.novelaiHeight) || 1216,
      steps:    parseInt(nai.novelaiSteps)  || 28,
      scale:    parseFloat(nai.novelaiCfg)  || 6.0,
      sampler:  'k_euler_ancestral',
      noise_schedule: 'native',              // V4.5 必须用 native，不能用 karras
      negative_prompt: negativePrompt,
      n_samples: 1,
      ucPreset:  3,                          // 3=None，完全使用用户自填负面词
      qualityToggle: nai.novelaiQuality !== false,
      dynamic_thresholding: false,           // V4.5 不支持，必须 false
      seed: nai.novelaiSeed > 0 ? parseInt(nai.novelaiSeed) : Math.floor(Math.random() * 4294967295),
      // V4/V4.5 新增：结构化提示词对象（必填，否则 500）
      v4_prompt: {
        caption: {
          base_caption: positivePrompt,
          char_captions: []
        },
        use_coords: false,
        use_order: true
      },
      v4_negative_prompt: {
        caption: {
          base_caption: negativePrompt,
          char_captions: []
        },
        use_coords: false,
        use_order: true
      }
    };
  } else {
    // ━━━ NAI V3 及更旧版本参数结构 ━━━
    params = {
      width:    parseInt(nai.novelaiWidth)  || 832,
      height:   parseInt(nai.novelaiHeight) || 1216,
      steps:    parseInt(nai.novelaiSteps)  || 28,
      scale:    parseFloat(nai.novelaiCfg)  || 6.0,
      sampler:  nai.novelaiSampler || 'k_euler_ancestral',
      noise_schedule: nai.novelaiNoiseSchedule || 'karras',
      negative_prompt: negativePrompt,
      n_samples: 1,
      ucPreset:  3,
      qualityToggle: nai.novelaiQuality !== false,
      dynamic_thresholding: nai.novelaiDynThresh || false,
      controlnet_strength: 1,
      legacy: false,
      add_original_image: false,
      seed: nai.novelaiSeed > 0 ? parseInt(nai.novelaiSeed) : Math.floor(Math.random() * 4294967295),
      extra_noise_seed: Math.floor(Math.random() * 4294967295),
      sm:     nai.novelaiSmea || false,
      sm_dyn: nai.novelaiSmeaDyn || false,
    };
  }

  clog('info', `NovelAI生图 | 模型:${model} | API版本:${isV4?'V4/V4.5':'V3'} | 步数:${params.steps} | 尺寸:${params.width}x${params.height} | CFG:${params.scale}`);

  try {
    const resp = await fetch(`${apiBase}/ai/generate-image`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${nai.novelaiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        input: positivePrompt,
        model,
        action: 'generate',
        parameters: params
      })
    });

    const imgDataURL = await parseNovelAIResponse(resp);
    clog('info', 'NovelAI生图成功');
    return imgDataURL;
  } catch (err) {
    clog('error', 'NovelAI生图失败: ' + err.message);
    return null;
  }
}

// Auto image sending every 5 mins (only when in chat and novelai configured)
function setupAutoImage(charId) {
  if (S.novelaiTimer) clearInterval(S.novelaiTimer);
  if (!S.settings.novelaiKey) return;
  S.novelaiTimer = setInterval(async () => {
    // 只在当前聊天界面才自动发图
    if (S.currentCharId !== charId || S.currentScreen !== 'screen-chat') return;
    clog('info', `自动生图触发 for ${charId}`);
    const imgUrl = await generateNovelAIImage(charId);
    if (imgUrl) {
      if (!S.chats[charId]) S.chats[charId] = [];
      S.chats[charId].push({ role: 'assistant', type: 'img', content: imgUrl, ts: Date.now() });
      saveChats();
      renderChatMessages();
    }
  }, 5 * 60 * 1000); // 5分钟
}

async function sendChatImg() {
  document.getElementById('file-chat-img').click();
}

document.getElementById('file-chat-img').onchange = function(e) {
  const file = e.target.files[0];
  if (!file) return;
  this.value = '';
  const reader = new FileReader();
  reader.onload = () => {
    const charId = S.currentCharId;
    if (!charId) return;
    if (!S.chats[charId]) S.chats[charId] = [];
    S.chats[charId].push({ role: 'user', type: 'img', content: reader.result, ts: Date.now() });
    saveChats();
    renderChatMessages();
  };
  reader.readAsDataURL(file);
};

async function sendVoice() {
  const charId = S.currentCharId;
  const cs = getCS(charId);
  if (!S.settings.minimaxApiKey || !cs.voiceId) {
    // 即使没有TTS API，也可以模拟发一条语音气泡
    const chatInput = document.getElementById('chat-input');
    const text = chatInput?.value?.trim();
    if (!text) { showToast('请先输入文字再发语音'); return; }
    if (!S.chats[charId]) S.chats[charId] = [];
    const duration = Math.max(1, Math.ceil(text.replace(/[^\u4e00-\u9fa5a-zA-Z]/g, '').length / 4));
    S.chats[charId].push({ role: 'user', type: 'voice', content: '', voiceText: text, duration, ts: Date.now() });
    chatInput.value = '';
    saveChats();
    renderChatMessages();
    sendMessage(charId);
    return;
  }
  alert('语音功能需要配置MiniMax API和VoiceID');
}

// ── 表情智能匹配：根据AI回复情绪自动选择并发送合适的表情包 ──
async function autoSendMatchingSticker(charId, aiContent, ts) {
  const stickers = S.stickerPack || [];
  if (!stickers.length) return;

  // 解析AI回复中的 [SEND_STICKER:情绪] 标记
  const stickerMatch = aiContent.match(/\[SEND_STICKER[：:]\s*([^\]]+)\]/i);
  if (!stickerMatch) return;

  const emotion = stickerMatch[1].trim();

  // 从表情包中挑选最匹配情绪的（按标签匹配，否则随机）
  let chosenIdx = -1;
  for (let i = 0; i < stickers.length; i++) {
    const s = stickers[i];
    if (s.tags && s.tags.some(t => emotion.includes(t) || t.includes(emotion))) {
      chosenIdx = i; break;
    }
    if (s.desc && (emotion.includes(s.desc) || s.desc.includes(emotion))) {
      chosenIdx = i; break;
    }
  }
  // 若无标签匹配，随机选一个
  if (chosenIdx < 0) chosenIdx = Math.floor(Math.random() * stickers.length);

  const chosen = stickers[chosenIdx];
  if (!chosen) return;

  // 延迟发送表情包，模拟真实感
  setTimeout(() => {
    if (!S.chats[charId]) S.chats[charId] = [];
    S.chats[charId].push({
      role: 'assistant', type: 'img', content: chosen.src,
      isSticker: true, stickerEmotion: emotion,
      ts: ts
    });
    saveChats();
    renderChatMessages();
  }, 700);
}

async function generateTTS(charId, text, voiceId) {
  if (!S.settings.minimaxApiKey) return;
  try {
    const resp = await fetch('https://api.minimax.chat/v1/t2a_v2', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${S.settings.minimaxApiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'speech-01', text, voice_setting: { voice_id: voiceId, speed: 1.0, vol: 1.0, pitch: 0 }, audio_setting: { sample_rate: 32000, bitrate: 128000, format: 'mp3' } })
    });
    const data = await resp.json();
    if (data.audio_file) {
      S.chats[charId].push({ role: 'assistant', type: 'voice', content: data.audio_file, voiceId, duration: Math.ceil(text.length / 10), ts: Date.now() });
      saveChats();
      renderChatMessages();
    }
  } catch (err) { clog('error', 'TTS: ' + err.message); }
}

function playVoice(url, voiceId) {
  if (url && url.startsWith('http')) {
    const audio = new Audio(url);
    audio.play().catch(() => showToast('无法播放语音'));
  } else {
    // 模拟播放动画
    showToast('🔊 正在播放语音...');
  }
}

let _voiceLPTimer = null;
function voiceLongPressStart(e, text) {
  _voiceLPTimer = setTimeout(() => {
    if (text) showModal(`
      <div class="modal-handle"></div>
      <div class="modal-title" style="font-size:14px;">语音转文字</div>
      <div style="font-size:14px;color:var(--text);line-height:1.8;padding:8px 0;">${text}</div>
      <button class="btn btn-primary full-width mt8" onclick="closeModal()">关闭</button>
    `);
  }, 600);
}
function voiceLongPressEnd() {
  clearTimeout(_voiceLPTimer);
}

function sendRedEnv() {
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">发红包</div>
    <label class="text-sm">金额（元）</label>
    <input id="red-env-amount" class="input-field" type="number" step="0.01" min="0.01" max="200" value="88.88" placeholder="输入金额">
    <label class="text-sm mt8">留言（可选）</label>
    <input id="red-env-msg" class="input-field" value="恭喜发财" placeholder="红包留言">
    <button class="btn btn-primary full-width mt8" style="background:#e74c3c;" onclick="confirmRedEnv()">确认发送</button>
  `);
}
function confirmRedEnv() {
  const amount = parseFloat(document.getElementById('red-env-amount')?.value) || 88.88;
  const msg = document.getElementById('red-env-msg')?.value || '恭喜发财';
  closeModal();
  addSysMsg(S.currentCharId, `发送了一个红包 ¥${amount.toFixed(2)} —「${msg}」`);
}
function sendLocation() {
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">发送位置</div>
    <label class="text-sm">地点名称</label>
    <input id="loc-name" class="input-field" placeholder="例如：上海外滩" value="">
    <label class="text-sm mt8">详细地址</label>
    <input id="loc-addr" class="input-field" placeholder="例如：上海市黄浦区中山东一路" value="">
    <div class="flex-row mt8">
      <button class="btn btn-secondary" style="flex:1;" onclick="useCurrentLocation()">使用当前位置</button>
    </div>
    <button class="btn btn-primary full-width mt8" onclick="confirmLocation()">发送位置</button>
  `);
}
function useCurrentLocation() {
  navigator.geolocation?.getCurrentPosition(pos => {
    document.getElementById('loc-addr').value = `纬度 ${pos.coords.latitude.toFixed(4)}, 经度 ${pos.coords.longitude.toFixed(4)}`;
  }, () => {
    alert('无法获取位置，请手动输入');
  });
}
function confirmLocation() {
  const name = document.getElementById('loc-name')?.value?.trim() || '位置';
  const addr = document.getElementById('loc-addr')?.value?.trim() || '';
  closeModal();
  addSysMsg(S.currentCharId, `发送了位置：${name}${addr ? ' — ' + addr : ''}`);
}
function clearChat() {
  if (confirm('确定清空聊天记录？')) {
    S.chats[S.currentCharId] = [];
    saveChats();
    renderChatMessages();
  }
}
function exportChat() {
  const data = { charId: S.currentCharId, messages: S.chats[S.currentCharId] || [] };
  downloadJSON(data, 'chat_' + S.currentCharId + '.json');
}

// ══════════════════════════════════════════
// 微信底部导航 Tab 切换
// ══════════════════════════════════════════
function switchWxTab(tab) {
  // moments tab removed, redirect to home
  if (tab === 'moments') tab = 'home';
  ['home', 'contacts', 'discover', 'profile'].forEach(t => {
    const panel = document.getElementById(`wx-tab-${t}`);
    const nav = document.getElementById(`wx-nav-${t}`);
    if (panel) panel.style.display = t === tab ? 'flex' : 'none';
    if (nav) nav.classList.toggle('active', t === tab);
  });
  if (tab === 'profile') renderWxProfile();
  if (tab === 'contacts') renderWxContacts();
  // Update total unread badge on home tab
  const totalUnread = S.chars.reduce((s, c) => s + (c.unread || 0), 0);
  const badge = document.getElementById('wx-home-badge');
  if (badge) { badge.textContent = totalUnread || ''; badge.style.display = totalUnread > 0 ? '' : 'none'; }
}

function renderWxContacts() {
  const list = document.getElementById('wx-contacts-char-list');
  if (!list) return;
  if (!S.chars || S.chars.length === 0) {
    list.innerHTML = '<div style="text-align:center;padding:40px 20px;color:#aaa;font-size:14px;">暂无联系人</div>';
    return;
  }
  list.innerHTML = S.chars.map(c => {
    const avatarHtml = c.avatar ? `<img src="${c.avatar}" style="width:100%;height:100%;object-fit:cover;">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:20px;">${getEmojiAvatar(c.name)}</div>`;
    return `<div style="display:flex;align-items:center;padding:12px 16px;border-bottom:1px solid #f5f5f5;gap:12px;cursor:pointer;" onclick="openChat('${c.id}')">
      <div style="width:44px;height:44px;border-radius:8px;overflow:hidden;background:var(--primary2);flex-shrink:0;">${avatarHtml}</div>
      <span style="font-size:16px;color:#1a1a1a;">${escHtml(c.name)}</span>
    </div>`;
  }).join('');
}

function renderWxContacts() {
  const list = document.getElementById('wx-contacts-char-list');
  if (!list) return;
  if (!S.chars || S.chars.length === 0) {
    list.innerHTML = '<div style="text-align:center;padding:40px 20px;color:#aaa;font-size:14px;">暂无联系人，请先添加角色</div>';
    return;
  }
  list.innerHTML = S.chars.map(c => {
    const avatarHtml = c.avatar ? `<img src="${c.avatar}" style="width:100%;height:100%;object-fit:cover;">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:var(--primary2);font-size:20px;">${escHtml((c.name||'?')[0])}</div>`;
    return `<div style="display:flex;align-items:center;padding:12px 16px;border-bottom:1px solid #f5f5f5;gap:12px;cursor:pointer;" onclick="openChat('${c.id}')">
      <div style="width:44px;height:44px;border-radius:8px;overflow:hidden;flex-shrink:0;">${avatarHtml}</div>
      <span style="font-size:16px;color:#1a1a1a;">${escHtml(c.name)}</span>
    </div>`;
  }).join('');
}

// ══════════════════════════════════════════
// 动态（朋友圈）
// ══════════════════════════════════════════
function renderMoments() {
  if (!S.moments) S.moments = JSON.parse(localStorage.getItem('moments') || '[]');
  const container = document.getElementById('wx-posts-container');
  if (!container) return;
  if (S.moments.length === 0) {
    container.innerHTML = `<div style="text-align:center;padding:60px 20px;color:#aaa;">
      <div style="font-size:40px;margin-bottom:12px;"><svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="#888" stroke-width="1.5"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg></div>
      <div style="font-size:14px;">还没有动态，点右上角发布第一条</div>
    </div>`;
    return;
  }
  container.innerHTML = S.moments.map((post, i) => {
    const char = post.charId ? getChar(post.charId) : null;
    const avatarHtml = char?.avatar ? `<img src="${char.avatar}">` : (char ? getEmojiAvatar(char.name) : '<svg viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="12" fill="#4fb8b0"/><circle cx="12" cy="9" r="4" fill="#fff"/><ellipse cx="12" cy="21" rx="7" ry="4.5" fill="#fff"/></svg>');
    const name = post.isMe ? (S.chatSettings[S.currentCharId]?.myNickname || '我') : (char?.name || post.name || '用户');
    const likesHtml = post.likes?.length > 0
      ? `<div class="wx-post-likes">赞 ${post.likes.map(l=>`<span style="color:#576b95;">${l}</span>`).join('、')}</div>` : '';
    const commentsHtml = post.comments?.length > 0
      ? `<div class="wx-post-comments">${post.comments.map(c=>`<div class="wx-post-comment-item"><span>${c.name}</span>：${escHtml(c.text)}</div>`).join('')}</div>` : '';
    const imgHtml = post.img ? `<img src="${post.img}" class="wx-post-img" onclick="showFullImg('${post.img}')">` : '';
    return `<div class="wx-post">
      <div class="wx-post-header">
        <div class="wx-post-avatar">${avatarHtml}</div>
        <div class="wx-post-meta">
          <div class="wx-post-name">${escHtml(name)}</div>
          <div class="wx-post-text">${escHtml(post.text)}</div>
          ${imgHtml}
        </div>
      </div>
      <div class="wx-post-footer">
        <span class="wx-post-time">${formatTime(post.ts)}</span>
        <div class="wx-post-actions">
          <span class="wx-post-action" onclick="likeMoment(${i})">赞 ${post.likes?.length||0}</span>
          <span class="wx-post-action" onclick="commentMoment(${i})">评论</span>
        </div>
      </div>
      ${likesHtml}${commentsHtml}
    </div>`;
  }).reverse().join('');
}

function addMomentPost() {
  const bar = document.getElementById('wx-moments-bar');
  if (bar) { bar.style.display = bar.style.display === 'none' ? 'flex' : 'none'; }
  setTimeout(() => document.getElementById('wx-moment-text')?.focus(), 100);
}

function submitMomentPost() {
  const text = document.getElementById('wx-moment-text')?.value?.trim();
  if (!text) { alert('请输入内容'); return; }
  if (!S.moments) S.moments = [];
  S.moments.push({ text, ts: Date.now(), isMe: true, likes: [], comments: [] });
  localStorage.setItem('moments', JSON.stringify(S.moments));
  document.getElementById('wx-moment-text').value = '';
  const bar = document.getElementById('wx-moments-bar');
  if (bar) bar.style.display = 'none';
  renderMoments();
}

function likeMoment(idx) {
  if (!S.moments) return;
  const post = S.moments[S.moments.length - 1 - idx];
  if (!post) return;
  if (!post.likes) post.likes = [];
  const myName = S.chatSettings[S.currentCharId]?.myNickname || '我';
  const alreadyIdx = post.likes.indexOf(myName);
  if (alreadyIdx >= 0) post.likes.splice(alreadyIdx, 1);
  else post.likes.push(myName);
  localStorage.setItem('moments', JSON.stringify(S.moments));
  renderMoments();
}

function commentMoment(idx) {
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">发表评论</div>
    <textarea id="moment-comment-input" class="input-field" rows="3" placeholder="说点什么…"></textarea>
    <button class="btn btn-primary full-width mt8" onclick="submitMomentComment(${idx})">发送</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
}

function submitMomentComment(idx) {
  const text = document.getElementById('moment-comment-input')?.value?.trim();
  if (!text) return;
  const post = S.moments[S.moments.length - 1 - idx];
  if (!post) return;
  if (!post.comments) post.comments = [];
  const myName = S.chatSettings[S.currentCharId]?.myNickname || '我';
  post.comments.push({ name: myName, text });
  localStorage.setItem('moments', JSON.stringify(S.moments));
  closeModal();
  renderMoments();
}

function renderWxProfile() {
  const myName = S.chatSettings[S.currentCharId]?.myNickname || S.settings.userName || '用户';
  const myAvatar = S.chatSettings[S.currentCharId]?.myAvatar || S.settings.globalMyAvatar;
  const nameEl = document.getElementById('wx-my-name-disp');
  const avatarEl = document.getElementById('wx-my-avatar-disp');
  if (nameEl) nameEl.textContent = myName;
  if (avatarEl) avatarEl.innerHTML = myAvatar ? `<img src="${myAvatar}" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">` : '<svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="20" fill="#4fb8b0"/><circle cx="20" cy="15" r="7" fill="#fff"/><ellipse cx="20" cy="35" rx="12" ry="8" fill="#fff"/></svg>';
  // Also update moments header
  const mName = document.getElementById('wx-moments-myname');
  const mAvatar = document.getElementById('wx-moments-myavatar');
  if (mName) mName.textContent = myName;
  if (mAvatar) mAvatar.innerHTML = myAvatar ? `<img src="${myAvatar}" style="width:100%;height:100%;object-fit:cover;">` : '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#4fb8b0;"><svg viewBox="0 0 24 24" width="26" height="26"><circle cx="12" cy="12" r="12" fill="rgba(255,255,255,0.2)"/><circle cx="12" cy="9" r="4" fill="#fff"/><ellipse cx="12" cy="21" rx="7" ry="4.5" fill="#fff"/></svg></div>';
  // Todos display
  S.todos = JSON.parse(localStorage.getItem('todos') || '[]');
}

// ── 在"我的"页面更换自己的头像 ──
function changeMyAvatarFromProfile() {
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">更换我的头像</div>
    <button class="btn btn-secondary full-width" style="margin-bottom:8px;" onclick="closeModal();_doChangeMyAvatar()">从相册选择</button>
    <button class="btn btn-secondary full-width" style="margin-bottom:8px;" onclick="closeModal();_doChangeMyAvatarUrl()">输入图片链接</button>
    <button class="btn full-width" style="background:var(--border);color:var(--text);" onclick="closeModal()">取消</button>
  `);
}

function _doChangeMyAvatar() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = 'image/*';
  input.onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const compressed = await compressAvatar(reader.result, 200);
      _applyGlobalMyAvatar(compressed || reader.result);
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

function _doChangeMyAvatarUrl() {
  const url = prompt('请输入头像图片链接：');
  if (url && url.trim()) _applyGlobalMyAvatar(url.trim());
}

function _applyGlobalMyAvatar(src) {
  if (!S.settings) S.settings = {};
  S.settings.globalMyAvatar = src;
  saveSettings();
  // Also update all chatSettings
  for (const id of Object.keys(S.chatSettings || {})) {
    S.chatSettings[id].myAvatar = src;
  }
  localStorage.setItem('chatSettings', JSON.stringify(S.chatSettings));
  renderWxProfile();
  showToast('头像已更换');
}

// ── 表情包面板 ──
// S.stickerPack loaded in init()

function saveStickerPack() {
  try { localStorage.setItem('stickerPack', JSON.stringify(S.stickerPack)); } catch(e) {}
}

function openEmojiSticker() {
  renderStickerPanel();
}

function renderStickerPanel() {
  const charId = S.currentCharId;
  const cs = getCS(charId);
  const stickers = S.stickerPack || [];
  const stickerGrid = stickers.length > 0
    ? `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;max-height:220px;overflow-y:auto;margin-bottom:12px;">
        ${stickers.map((s, i) => `
          <div style="position:relative;cursor:pointer;">
            <img src="${s.src}" style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px;border:1px solid var(--border);" onclick="sendSticker(${i})">
            ${s.tags?.length || s.desc ? `<div style="position:absolute;bottom:2px;left:2px;right:2px;background:rgba(0,0,0,0.55);color:#fff;font-size:8px;border-radius:4px;text-align:center;padding:1px 2px;pointer-events:none;">${(s.tags||[s.desc||'']).slice(0,2).join('/')}</div>` : ''}
            <div style="position:absolute;top:2px;right:2px;background:rgba(0,0,0,0.45);color:#fff;font-size:9px;border-radius:50%;width:16px;height:16px;display:flex;align-items:center;justify-content:center;cursor:pointer;" onclick="event.stopPropagation();editStickerTag(${i})" title="编辑标签">✏</div>
          </div>`).join('')}
      </div>`
    : `<div style="text-align:center;padding:20px;color:var(--text2);font-size:13px;">还没有表情包，快来添加吧~</div>`;

  showModal(`
    <div class="modal-handle"></div>
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
      <div class="modal-title" style="margin:0;">我的表情包</div>
      <button onclick="closeModal();addStickerOptions()" style="background:var(--primary);color:#fff;border:none;border-radius:14px;padding:4px 12px;font-size:12px;cursor:pointer;font-family:var(--font);">+ 添加</button>
    </div>
    ${cs.emojiRecog || cs.emojiMatch ? `<div style="font-size:11px;color:var(--primary);background:rgba(79,184,176,0.1);padding:6px 10px;border-radius:8px;margin-bottom:8px;">💡 点击 ✏ 图标为表情包添加情绪标签，角色会更准确地识别和发送表情</div>` : ''}
    ${stickerGrid}
    ${stickers.length > 0 ? `<button class="btn btn-danger full-width" onclick="clearAllStickers()">清空全部</button>` : ''}
    <button class="btn full-width mt8" style="background:var(--border);color:var(--text);" onclick="closeModal()">取消</button>
  `);
}

function sendSticker(idx) {
  const s = (S.stickerPack || [])[idx];
  if (!s || !S.currentCharId) return;
  const charId = S.currentCharId;
  const cs = getCS(charId);
  closeModal();
  if (!S.chats[charId]) S.chats[charId] = [];
  // 如果启用表情识别，附加描述；使用已有标签或提示用户输入
  const desc = s.tags?.join(',') || s.desc || '';
  S.chats[charId].push({ role: 'user', type: 'img', content: s.src, ts: Date.now(), isSticker: true, stickerDesc: desc || '表情包' });
  saveChats();
  renderChatMessages();
  // 如果开启了表情识别，触发AI回复
  if (cs.emojiRecog) {
    sendMessage(charId);
  }
}

function editStickerTag(idx) {
  const s = (S.stickerPack || [])[idx];
  if (!s) return;
  const tag = prompt('为这张表情包添加情绪标签（如：开心、生气、撒娇、伤心、惊讶）：', s.tags?.join(',') || s.desc || '');
  if (tag !== null) {
    s.tags = tag.split(/[,，、\s]+/).map(t => t.trim()).filter(Boolean);
    s.desc = tag;
    saveStickerPack();
    showToast('标签已保存');
  }
}

function clearAllStickers() {
  if (!confirm('确定清空全部表情包？')) return;
  S.stickerPack = [];
  saveStickerPack();
  closeModal();
  showToast('已清空表情包');
}

function addStickerOptions() {
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">添加表情包</div>
    <button class="btn btn-secondary full-width" style="margin-bottom:8px;" onclick="closeModal();addStickerFromLocal()">从本地图片导入</button>
    <button class="btn btn-secondary full-width" style="margin-bottom:8px;" onclick="closeModal();addStickerFromFile()">从文件导入链接 (TXT/JSON/DOCX)</button>
    <button class="btn btn-secondary full-width" style="margin-bottom:8px;" onclick="closeModal();addStickerFromUrl()">输入图片链接</button>
    <button class="btn full-width" style="background:var(--border);color:var(--text);" onclick="closeModal()">取消</button>
  `);
}

function addStickerFromLocal() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = 'image/*'; input.multiple = true;
  input.onchange = async e => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    let added = 0;
    for (const file of files) {
      const src = await new Promise(res => {
        const reader = new FileReader();
        reader.onload = () => res(reader.result);
        reader.readAsDataURL(file);
      });
      if (!S.stickerPack) S.stickerPack = [];
      S.stickerPack.push({ type: 'img', src });
      added++;
    }
    saveStickerPack();
    showToast(`已添加 ${added} 张表情包`);
    renderStickerPanel();
  };
  input.click();
}

function addStickerFromUrl() {
  const url = prompt('请输入图片链接：');
  if (url && url.trim()) {
    if (!S.stickerPack) S.stickerPack = [];
    S.stickerPack.push({ type: 'img', src: url.trim() });
    saveStickerPack();
    showToast('已添加表情包');
    renderStickerPanel();
  }
}

async function addStickerFromFile() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = '.txt,.json,.docx';
  input.onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    const name = file.name.toLowerCase();
    let urls = [];
    try {
      if (name.endsWith('.json')) {
        const text = await file.text();
        const data = JSON.parse(text);
        if (Array.isArray(data)) {
          urls = data.map(item => (typeof item === 'string' ? item : (item.url || item.src || item.link || ''))).filter(u => u && u.startsWith('http'));
        } else if (data.stickers || data.urls || data.images) {
          const arr = data.stickers || data.urls || data.images;
          urls = arr.map(item => (typeof item === 'string' ? item : (item.url || item.src || ''))).filter(u => u && u.startsWith('http'));
        }
      } else if (name.endsWith('.txt')) {
        const text = await file.text();
        // Extract all http(s) URLs
        const matches = text.match(/https?:\/\/[^\s"',\]\)>]+/g) || [];
        urls = matches.filter(u => /\.(jpg|jpeg|png|gif|webp|bmp|svg)/i.test(u) || u.includes('img') || u.includes('sticker') || u.includes('emoji') || u.includes('image'));
        if (urls.length === 0) urls = matches; // fallback: all URLs
      } else if (name.endsWith('.docx')) {
        // Read as arrayBuffer and extract URLs from XML
        const ab = await file.arrayBuffer();
        // DOCX is a ZIP; use a simple text extraction from binary
        const decoder = new TextDecoder('utf-8');
        const text = decoder.decode(new Uint8Array(ab));
        const matches = text.match(/https?:\/\/[^\s"',<>]+/g) || [];
        urls = matches.filter(u => /\.(jpg|jpeg|png|gif|webp|bmp|svg)/i.test(u));
        if (urls.length === 0) urls = matches;
      }
    } catch(err) {
      showToast('文件解析失败: ' + err.message);
      return;
    }
    if (urls.length === 0) { showToast('未找到有效的图片链接'); return; }
    if (!S.stickerPack) S.stickerPack = [];
    urls.forEach(u => S.stickerPack.push({ type: 'img', src: u }));
    saveStickerPack();
    showToast(`已从文件导入 ${urls.length} 条表情包链接`);
    renderStickerPanel();
  };
  input.click();
}

// Allow forum post to also post to moments
function postToMoments(charId, text, img) {
  if (!S.moments) S.moments = JSON.parse(localStorage.getItem('moments') || '[]');
  S.moments.push({ charId, text: text.substring(0, 200), img: img || null, ts: Date.now(), likes: [], comments: [] });
  localStorage.setItem('moments', JSON.stringify(S.moments));
}

// ══════════════════════════════════════════
// 视频通话
// ══════════════════════════════════════════
let vcTimerInterval = null;
let vcSeconds = 0;

function startVideoCall() {
  const charId = S.currentCharId;
  const char = getChar(charId);
  if (!char) return;
  const cs = getCS(charId);
  if (!S.settings.apiKey) { alert('请先配置API才能使用视频通话'); return; }

  S.vcActive = true;
  const overlay = document.getElementById('video-call-overlay');
  if (!overlay) return;
  overlay.style.display = 'flex';

  // Set character info
  const avatarEl = document.getElementById('vc-avatar-lg');
  const nameEl = document.getElementById('vc-name');
  const statusEl = document.getElementById('vc-status');
  const timerEl = document.getElementById('vc-timer');
  if (avatarEl) avatarEl.innerHTML = char.avatar ? `<img src="${char.avatar}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">` : getEmojiAvatar(char.name);
  if (nameEl) nameEl.textContent = char.name;
  if (statusEl) statusEl.textContent = '正在连接...';
  if (timerEl) timerEl.style.display = 'none';
  document.getElementById('vc-subtitles').textContent = '';

  // Simulate connecting
  setTimeout(() => {
    if (!S.vcActive) return;
    if (statusEl) statusEl.style.display = 'none';
    if (timerEl) timerEl.style.display = '';
    vcSeconds = 0;
    vcTimerInterval = setInterval(() => {
      vcSeconds++;
      const m = String(Math.floor(vcSeconds/60)).padStart(2,'0');
      const s = String(vcSeconds%60).padStart(2,'0');
      if (timerEl) timerEl.textContent = `${m}:${s}`;
    }, 1000);
    // Send a "视频通话开始" system trigger to AI
    addSysMsg(charId, '视频通话已接通');
    const vcPrompt = `（现在开始视频通话，请用口语化的方式打招呼，2-3句即可）`;
    S.chats[charId].push({ role: 'user', content: vcPrompt, ts: Date.now(), hidden: true });
    getAIResponse(charId);
  }, 1500);

  // Close extra menu
  document.getElementById('chat-extra-menu').style.display = 'none';
  S.extraMenuOpen = false;
}

function endVideoCall() {
  S.vcActive = false;
  clearInterval(vcTimerInterval);
  vcTimerInterval = null;
  const overlay = document.getElementById('video-call-overlay');
  if (overlay) overlay.style.display = 'none';
  addSysMsg(S.currentCharId, `视频通话已结束（${formatVcTime(vcSeconds)}）`);
}

function formatVcTime(secs) {
  const m = Math.floor(secs/60), s = secs%60;
  return m > 0 ? `${m}分${s}秒` : `${s}秒`;
}

function toggleVcMute() {
  const btn = document.getElementById('vc-mute-btn');
  if (btn) btn.textContent = btn.textContent === '静音' ? '取消静音' : '静音';
}
function toggleVcCamera() {
  const btn = document.getElementById('vc-cam-btn');
  if (btn) btn.textContent = btn.textContent === '关闭摄像头' ? '开启摄像头' : '关闭摄像头';
}

// ══════════════════════════════════════════
// 天气获取（注入AI提示词）
// ══════════════════════════════════════════
async function fetchWeatherForChat() {
  try {
    // Try to get location
    const pos = await new Promise((res, rej) => {
      if (!navigator.geolocation) return rej(new Error('no geo'));
      navigator.geolocation.getCurrentPosition(res, rej, { timeout: 3000 });
    }).catch(() => null);
    const lat = pos?.coords?.latitude?.toFixed(2) || '31.23';
    const lon = pos?.coords?.longitude?.toFixed(2) || '121.47';
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`);
    const d = await r.json();
    const cw = d.current_weather;
    if (!cw) return null;
    const code = cw.weathercode;
    const desc = code <= 3 ? '晴/多云' : code <= 49 ? '有雾' : code <= 67 ? '雨天' : code <= 77 ? '雪天' : '雷暴';
    return `${desc}，${cw.temperature}°C，风速${cw.windspeed}km/h`;
  } catch { return null; }
}
function viewApiHistory() {
  showScreen('screen-api-history');
  renderApiHistory();
}
function renderApiHistory() {
  const list = document.getElementById('api-history-list');
  if (S.apiHistory.length === 0) { list.innerHTML = '<div class="empty-state"><div class="empty-icon"><svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg></div><div class="empty-text">暂无调用记录</div></div>'; return; }
  list.innerHTML = S.apiHistory.map(h => `
    <div class="api-log">
      <div class="api-log-title">${new Date(h.ts).toLocaleString()} - ${h.model} (${h.elapsed}ms)</div>
      <div class="api-log-content"><b>Prompt:</b> ${escHtml(h.prompt)}\n\n<b>Response:</b> ${escHtml(h.response)}</div>
    </div>
  `).join('');
}
function clearApiHistory() { S.apiHistory = []; localStorage.removeItem('apiHistory'); renderApiHistory(); }

// ==================== CHAT SETTINGS ====================
function openChatSettings() {
  const charId = S.currentCharId;
  const char = getChar(charId);
  if (!char) return;
  const cs = getCS(charId);
  
  const selectedWbIds = cs.worldbookIds || (cs.worldbookId ? [cs.worldbookId] : []);
  const wbCheckboxes = S.worldbooks.map(w => `<label style="display:flex;align-items:center;gap:8px;padding:6px 0;cursor:pointer;"><input type="checkbox" class="cs-wb-check" value="${w.id}" ${selectedWbIds.includes(w.id)?'checked':''}> <span style="font-size:13px;">${escHtml(w.name)}</span></label>`).join('');
  const charOptions = S.chars.filter(c => c.id !== charId).map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  
  const content = document.getElementById('chat-settings-content');
  content.innerHTML = `
    <div class="settings-section"><div class="settings-section-title">基本信息</div>
      <div class="content-pad">
        <label class="text-sm">备注名</label>
        <input id="cs-remark" class="input-field" value="${cs.remark || char.name}" placeholder="备注名">
        <label class="text-sm">对方本名</label>
        <input id="cs-realname" class="input-field" value="${cs.realName || char.name}" placeholder="本名">
        <label class="text-sm">我的昵称</label>
        <input id="cs-mynick" class="input-field" value="${cs.myNickname || '用户'}" placeholder="我的昵称">
        <label class="text-sm">角色国籍</label>
        <input id="cs-nationality" class="input-field" value="${cs.nationality || ''}" placeholder="国籍">
      </div>
    </div>
    <div class="settings-section"><div class="settings-section-title">人设</div>
      <div class="content-pad">
        <label class="text-sm">角色人设</label>
        <textarea id="cs-persona" class="input-field">${cs.persona || char.persona || ''}</textarea>
        <label class="text-sm">我的人设</label>
        <textarea id="cs-mypersona" class="input-field">${cs.myPersona || ''}</textarea>
        <label class="text-sm">开场白</label>
        <textarea id="cs-greeting" class="input-field">${cs.greeting || char.greeting || ''}</textarea>
      </div>
    </div>
    <div class="settings-section"><div class="settings-section-title">世界书与记忆</div>
      <div class="content-pad">
        <label class="text-sm">关联世界书（可多选）</label>
        <div id="cs-worldbook-list" style="padding:8px;background:var(--bg);border-radius:10px;border:1px solid var(--border);max-height:160px;overflow-y:auto;">${wbCheckboxes || '<span style="font-size:12px;color:var(--text2);">暂无世界书</span>'}</div>
        <label class="text-sm">短期记忆条数</label>
        <input id="cs-shortmem" class="input-field" type="number" value="${cs.shortMemory || 20}" min="5" max="100">
        <label class="text-sm">自动总结间隔条数</label>
        <input id="cs-autosumm" class="input-field" type="number" value="${cs.autoSummary || 50}">
      </div>
    </div>
    <div class="settings-section"><div class="settings-section-title">功能开关</div>
      ${renderCsToggle('cs-injectmood', '注入最新心声', cs.injectMood)}
      ${renderCsToggle('cs-background', '启用独立后台活动', cs.backgroundActive)}
      ${renderCsToggle('cs-showthought', '显示内心独白', cs.showThought)}
      ${renderCsToggle('cs-enabletts', '启用语音合成(TTS)', cs.enableTTS)}
      ${renderCsToggle('cs-enablexhs', '启用小红书功能', cs.enableXHS)}
      ${renderCsToggle('cs-forumpost', '允许后台自动发帖到论坛', cs.forumPost)}
      ${renderCsToggle('cs-forumnotify', '发帖后在聊天中告知User', cs.forumNotify)}
      ${renderCsToggle('cs-viewphone', '角色可以查看User手机', cs.viewPhone)}
      ${renderCsToggle('cs-crosschat', '跨聊天消息', cs.crossChat)}
      ${renderCsToggle('cs-weather', '启用实时天气同步', cs.weather)}
      ${renderCsToggle('cs-videocall', '视频通话优化', cs.videoCall)}
      ${renderCsToggle('cs-notation', '启用乐谱合成', cs.notation)}
      ${renderCsToggle('cs-bilingual', '启用双语模式', cs.bilingual)}
      ${renderCsToggle('cs-todo', '启用待办同步', cs.todoSync)}
      ${renderCsToggle('cs-emoji', '启用表情识别', cs.emojiRecog)}
      ${renderCsToggle('cs-emojiMatch', '启用表情智能匹配', cs.emojiMatch)}
      ${renderCsToggle('cs-offlinemode', '线下模式（独白模式）', cs.offlineMode)}
    </div>
    <div class="settings-section"><div class="settings-section-title">语音设置</div>
      <div class="content-pad">
        <label class="text-sm">语音VoiceID (MiniMax)</label>
        <input id="cs-voiceid" class="input-field" value="${cs.voiceId || ''}" placeholder="voice_id">
        <label class="text-sm">语音语言</label>
        <select id="cs-voicelang" class="input-field">
          <option value="auto" ${(cs.voiceLang||'auto')==='auto'?'selected':''}>自动识别</option>
          <option value="zh" ${cs.voiceLang==='zh'?'selected':''}>中文</option>
          <option value="en" ${cs.voiceLang==='en'?'selected':''}>English</option>
          <option value="jp" ${cs.voiceLang==='jp'?'selected':''}>日本語</option>
        </select>
        <label class="text-sm">语音速度</label>
        <input id="cs-voicespeed" class="input-field" type="number" step="0.1" min="0.5" max="2" value="${cs.voiceSpeed || 1.0}">
      </div>
    </div>
    <div class="settings-section"><div class="settings-section-title">时间与消息</div>
      <div class="content-pad">
        <label class="text-sm">时区</label>
        <input id="cs-timezone" class="input-field" value="${cs.timezone || 'Asia/Shanghai'}" placeholder="Asia/Shanghai">
        ${renderCsToggle('cs-showsecs', '显示秒数', cs.showSecs)}
        <label class="text-sm">独立行动冷却（分钟）</label>
        <input id="cs-cooldown" class="input-field" type="number" value="${cs.cooldown || 30}" min="1">
      </div>
    </div>
    <div class="settings-section"><div class="settings-section-title">背景与主题</div>
      <div class="content-pad">
        <label class="text-sm">聊天背景色</label>
        <input id="cs-bgColor" class="input-field" type="color" value="${cs.bgColor || '#fff0f5'}" style="height:40px;">
        <label class="text-sm">气泡主题</label>
        <select id="cs-bubbleTheme" class="input-field">
          <option value="default">默认粉色</option>
          <option value="blue">蓝色</option>
          <option value="green">绿色</option>
          <option value="dark">深色</option>
        </select>
        <div style="margin-top:14px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
            <label class="text-sm" style="margin:0;">自定义气泡CSS</label>
            <button onclick="showBubbleCssHelp()" style="font-size:11px;color:var(--primary);background:none;border:none;cursor:pointer;">查看示例</button>
          </div>
          <textarea id="cs-bubbleCSS" class="input-field" rows="4" style="font-family:monospace;font-size:11px;resize:vertical;" placeholder=".msg-bubble { border-radius: 8px; }
.message-row.outgoing .msg-bubble { background: #ff85a1; }
.message-row.incoming .msg-bubble { background: #e8f4ff; }">${cs.bubbleCSS || ''}</textarea>
          <div style="display:flex;gap:8px;margin-top:6px;">
            <button class="btn btn-secondary" style="flex:1;font-size:12px;" onclick="importBubbleCSSFile()">导入CSS文件</button>
            <button class="btn btn-primary" style="flex:1;font-size:12px;" onclick="previewBubbleCSS()">预览</button>
          </div>
        </div>
      </div>
    </div>
    <div class="settings-section"><div class="settings-section-title">记忆操作</div>
      <div class="content-pad">
        <button class="btn btn-secondary full-width mt8" onclick="viewMemoryBank()">记忆库</button>
        <button class="btn btn-secondary full-width mt8" onclick="manualSummary()">手动总结</button>
        <button class="btn btn-secondary full-width mt8" onclick="excludeMessages()">批量排除消息（省Token）</button>
        <p class="text-sm mt8">当前对话条数：${(S.chats[charId]||[]).length}条</p>
        <p class="text-sm">预估Token：约${Math.ceil((S.chats[charId]||[]).filter(m=>m.content).reduce((a,m)=>a+m.content.length,0)/1.5)} Tokens</p>
      </div>
    </div>
    <div style="padding:16px;">
      <button class="btn btn-danger full-width" onclick="deleteChar()">删除角色</button>
    </div>
  `;
  showScreen('screen-chat-settings');
}

const CS_TOGGLE_DESC = {
  'cs-injectmood':    ['注入最新心声', '开启后，AI每次回复时会参考角色上一轮的内心独白，让对话更具情绪连贯性和代入感。'],
  'cs-background':    ['启用独立后台活动', '开启后角色会在你不发消息时自主行动，并可能主动给你发消息（需配合cooldown设置）。'],
  'cs-showthought':   ['显示内心独白', '开启后，AI生成的角色内心想法会以灰色气泡显示在消息下方，帮助你了解角色内心状态。'],
  'cs-enabletts':     ['启用语音合成(TTS)', '开启后，角色的每条文字回复都会自动转化为语音播放。需要在API设置中填写MiniMax API密钥和voice_id。'],
  'cs-enablexhs':    ['启用小红书功能', '开启后，你可以要求该角色在小红书发帖，角色会以符合其性格风格的方式发布小红书笔记（图文并茂）。'],
  'cs-forumpost':     ['允许后台自动发帖到论坛', '开启后角色会定期在论坛发布符合其性格的帖子，增加世界真实感。'],
  'cs-forumnotify':   ['发帖后在聊天中告知User', '发布论坛帖子后，角色会在聊天窗口主动通知你，并附上帖子链接。'],
  'cs-viewphone':     ['角色可以查看User手机', '开启后，角色的系统提示中会包含你手机上的最新消息摘要，使角色更了解你的近况。'],
  'cs-crosschat':     ['跨聊天消息', '开启后，其他角色之间的消息摘要会注入到本角色的上下文中，实现多角色互动效果。'],
  'cs-weather':       ['启用实时天气同步', '开启后，每次发消息时会自动获取当前天气，并注入到角色提示词中，角色可以聊到天气话题。'],
  'cs-videocall':     ['视频通话优化', '开启后，视频通话时AI会以更自然的口语风格回复，并支持实时字幕显示，让通话体验更真实。'],
  'cs-notation':      ['启用乐谱合成', '开启后，当角色提到歌曲或哼唱时，聊天中会生成简单的五线谱/吉他谱图示。'],
  'cs-bilingual':     ['启用双语模式', '开启后，角色的每条回复下方会自动附上对应的英文翻译，适合英语学习或阅读外文设定。'],
  'cs-todo':          ['启用待办同步', '开启后，聊天中提到的待办/约定事项会自动记录，并可在"我的"页面查看待办清单。'],
  'cs-emoji':         ['启用表情识别', '开启后，你发送的表情包会被AI理解（需为表情包添加情绪标签），AI会自然回应表情包所表达的情绪，让沟通更真实。发送表情包后AI会自动回复。'],
  'cs-emojiMatch':    ['启用表情智能匹配', '开启后，角色在情绪强烈时（如生气、开心、撒娇等）会从你的表情包中自动选择匹配情绪的表情发送。建议先为表情包添加标签以提高匹配准确度。'],
  'cs-offlinemode':   ['线下模式（独白模式）', '开启后进入小说风格对话，AI可以包含动作描写、环境描写、心理独白等内容，不限于纯对话。'],
  'cs-showsecs':      ['显示秒数', '开启后，消息时间戳会精确到秒，而不只是显示"几分钟前"。'],
};

function renderCsToggle(id, label, val) {
  const hasDesc = CS_TOGGLE_DESC[id];
  return `<div class="settings-item">
    <span class="item-label" style="cursor:${hasDesc?'help':'default'}" ${hasDesc?`onclick="showToggleDesc('${id}')" title="点击查看说明"`:''}>${label}${hasDesc ? ' <span style="font-size:10px;color:var(--primary);">ⓘ</span>' : ''}</span>
    <button class="toggle-switch ${val ? 'on' : ''}" id="${id}" onclick="onCsToggleClick(this, '${id}')"></button>
  </div>`;
}

function onCsToggleClick(btn, id) {
  const wasOff = !btn.classList.contains('on');
  btn.classList.toggle('on');
  if (wasOff && CS_TOGGLE_DESC[id]) {
    const [title, desc] = CS_TOGGLE_DESC[id];
    showToastInfo(`已开启：${title}`, desc);
  }
}

function showToggleDesc(id) {
  if (!CS_TOGGLE_DESC[id]) return;
  const [title, desc] = CS_TOGGLE_DESC[id];
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title" style="font-size:15px;">${title}</div>
    <div style="font-size:13px;color:#555;line-height:1.7;margin-bottom:16px;">${desc}</div>
    <button class="btn btn-primary full-width" onclick="closeModal()">知道了</button>
  `);
}

function showToastInfo(title, desc) {
  let toast = document.getElementById('feature-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'feature-toast';
    toast.style.cssText = `position:absolute;bottom:80px;left:12px;right:12px;z-index:600;
      background:rgba(7,193,96,0.95);color:#fff;padding:10px 14px;border-radius:12px;
      font-size:13px;font-family:var(--font);box-shadow:0 4px 20px rgba(0,0,0,0.25);
      transition:opacity 0.3s;opacity:0;pointer-events:none;`;
    document.getElementById('phone-inner').appendChild(toast);
  }
  toast.innerHTML = `<div style="font-weight:700;margin-bottom:3px;">${title}</div><div style="font-size:12px;opacity:0.9;">${desc}</div>`;
  toast.style.opacity = '1';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.opacity = '0'; }, 3500);
}

function showToast(msg) {
  let toast = document.getElementById('simple-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'simple-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.setAttribute('aria-atomic', 'true');
    toast.style.cssText = `position:absolute;bottom:100px;left:50%;transform:translateX(-50%);z-index:9999;
      background:rgba(0,0,0,0.75);color:#fff;padding:8px 18px;border-radius:20px;
      font-size:13px;font-family:var(--font);white-space:nowrap;
      transition:opacity 0.3s;opacity:0;pointer-events:none;`;
    document.getElementById('phone-inner').appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.opacity = '0'; }, 2000);
}

function saveChatSettings() {
  const charId = S.currentCharId;
  const get = id => document.getElementById(id);
  const tog = id => document.getElementById(id)?.classList.contains('on');
  
  S.chatSettings[charId] = {
    remark: get('cs-remark')?.value,
    realName: get('cs-realname')?.value,
    myNickname: get('cs-mynick')?.value,
    nationality: get('cs-nationality')?.value,
    persona: get('cs-persona')?.value,
    myPersona: get('cs-mypersona')?.value,
    greeting: get('cs-greeting')?.value,
    worldbookIds: Array.from(document.querySelectorAll('.cs-wb-check:checked')).map(el => el.value),
    worldbookId: Array.from(document.querySelectorAll('.cs-wb-check:checked')).map(el => el.value)[0] || null,
    shortMemory: parseInt(get('cs-shortmem')?.value) || 20,
    autoSummary: parseInt(get('cs-autosumm')?.value) || 50,
    injectMood: tog('cs-injectmood'),
    backgroundActive: tog('cs-background'),
    showThought: tog('cs-showthought'),
    enableTTS: tog('cs-enabletts'),
    enableXHS: tog('cs-enablexhs'),
    forumPost: tog('cs-forumpost'),
    forumNotify: tog('cs-forumnotify'),
    viewPhone: tog('cs-viewphone'),
    crossChat: tog('cs-crosschat'),
    weather: tog('cs-weather'),
    videoCall: tog('cs-videocall'),
    notation: tog('cs-notation'),
    bilingual: tog('cs-bilingual'),
    todoSync: tog('cs-todo'),
    emojiRecog: tog('cs-emoji'),
    emojiMatch: tog('cs-emojiMatch'),
    offlineMode: tog('cs-offlinemode'),
    showSecs: tog('cs-showsecs'),
    voiceId: get('cs-voiceid')?.value,
    voiceLang: get('cs-voicelang')?.value,
    voiceSpeed: parseFloat(get('cs-voicespeed')?.value) || 1.0,
    timezone: get('cs-timezone')?.value,
    cooldown: parseInt(get('cs-cooldown')?.value) || 30,
    bgColor: get('cs-bgColor')?.value,
    bubbleTheme: get('cs-bubbleTheme')?.value,
    bubbleCSS: get('cs-bubbleCSS')?.value || '',
    charAvatar: S.chatSettings[charId]?.charAvatar,
    myAvatar: S.chatSettings[charId]?.myAvatar,
    charState: S.chatSettings[charId]?.charState,
  };
  
  localStorage.setItem('chatSettings', JSON.stringify(S.chatSettings));
  clog('info', '聊天设置已保存');
  // Sync video call button visibility
  const vcBtn = document.getElementById('chat-video-btn');
  if (vcBtn) vcBtn.style.display = S.chatSettings[charId]?.videoCall ? '' : 'none';
  goBack('screen-chat');
}

function changeCharAvatar() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = 'image/*';
  input.onchange = e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (!S.chatSettings[S.currentCharId]) S.chatSettings[S.currentCharId] = {};
      S.chatSettings[S.currentCharId].charAvatar = reader.result;
      const el = document.getElementById('cs-char-avatar-preview');
      if (el) el.innerHTML = `<img src="${reader.result}" style="width:100%;height:100%;object-fit:cover;">`;
    };
    reader.readAsDataURL(file);
  };
  input.click();
}
function changeMyAvatar() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = 'image/*';
  input.onchange = e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (!S.chatSettings[S.currentCharId]) S.chatSettings[S.currentCharId] = {};
      S.chatSettings[S.currentCharId].myAvatar = reader.result;
      const el = document.getElementById('cs-my-avatar-preview');
      if (el) el.innerHTML = `<img src="${reader.result}" style="width:100%;height:100%;object-fit:cover;">`;
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

function excludeMessages() {
  const charId = S.currentCharId;
  const msgs = S.chats[charId] || [];
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">批量排除消息</div>
    <div style="max-height:300px;overflow-y:auto;">
      ${msgs.map((m,i) => `<div style="display:flex;align-items:flex-start;gap:8px;padding:8px;border-bottom:1px solid var(--border);">
        <input type="checkbox" id="excl_${i}" ${m.excluded?'checked':''} style="margin-top:4px;">
        <label for="excl_${i}" style="font-size:13px;color:var(--text);cursor:pointer;">${m.role==='user'?'我':'AI'}: ${escHtml((m.content||'').substring(0,50))}</label>
      </div>`).join('')}
    </div>
    <button class="btn btn-primary full-width mt8" onclick="applyExclusions()">应用</button>
  `);
}
function applyExclusions() {
  const charId = S.currentCharId;
  const msgs = S.chats[charId] || [];
  msgs.forEach((m,i) => { m.excluded = document.getElementById('excl_'+i)?.checked; });
  saveChats();
  renderChatMessages();
  closeModal();
}

function viewMemoryBank() { alert('记忆库：可将当前聊天所有记录保存为独立路线，暂未实现多路线界面'); }
function manualSummary() {
  const charId = S.currentCharId;
  const msgs = S.chats[charId] || [];
  if (msgs.length < 5) { alert('消息太少，无需总结'); return; }
  // Use AI to summarize
  if (!S.settings.apiKey) { alert('请先配置API'); return; }
  alert('手动总结功能：将使用AI总结聊天记录并压缩为记忆（需要API配置）');
}
function deleteChar() {
  if (!confirm('确认删除该角色？')) return;
  const charId = S.currentCharId;
  S.chars = S.chars.filter(c => c.id !== charId);
  delete S.chats[charId];
  saveChars(); saveChats();
  goBack('screen-wechat');
  renderWechat();
}

