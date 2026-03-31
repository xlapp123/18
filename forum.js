// ==================== FORUM ====================
function renderForum() {
  const list = document.getElementById('forum-list');
  if (S.forumPosts.length === 0) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon"><svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg></div><div class="empty-text">暂无帖子，点右上角+发帖<br><span style="font-size:12px;">或开启论坛设置中的后台AI发帖</span></div></div>`;
    return;
  }
  list.innerHTML = S.forumPosts.map(p => {
    // Issue 2: p.authorAvatar 和 p.authorEmoji 都是用户/AI 生成的字段，必须经过
    // escHtml 转义后才能写入 innerHTML。p.authorEmoji 之前缺少转义，直接作为 HTML
    // 插入，存在注入风险，改为显式转义的 <span> 包裹。
    const avatarHtml = p.authorAvatar
      ? `<img src="${escHtml(p.authorAvatar)}" alt="" style="width:100%;height:100%;object-fit:cover;">`
      : (p.authorEmoji
          ? `<span style="font-size:18px;">${escHtml(p.authorEmoji)}</span>`
          : '<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="12" r="12" fill="#ddd"/><circle cx="12" cy="9" r="4" fill="#fff"/><ellipse cx="12" cy="21" rx="7" ry="4.5" fill="#fff"/></svg>');
    const isAiPost = !!p.charId;
    // Issue 2: p.img 不能直接拼入 onclick="viewImg('...')" 的单引号上下文——
    // escHtml 不转义单引号，含 ' 的 URL 会提前闭合属性，形成脚本注入。
    // 改为 data 属性传值，由 forumViewImg(this) 从 dataset 读取，完全隔离。
    const imgHtml = p.img
      ? `<div class="forum-post-img"><img src="${escHtml(p.img)}" alt="" loading="lazy" data-src="${escHtml(p.img)}" onclick="forumViewImg(this)"></div>`
      : '';
    return `<div class="forum-post fade-in" id="fpost-${escHtml(p.id)}">
      <div class="forum-post-header">
        <div class="forum-avatar">${avatarHtml}</div>
        <div style="flex:1;">
          <div class="forum-author">${escHtml(p.author)}${isAiPost ? ' <span style="font-size:10px;color:var(--primary);background:rgba(255,133,161,0.12);padding:1px 6px;border-radius:8px;">AI</span>' : ''}</div>
          <div class="forum-post-time">${formatTime(p.ts)}</div>
        </div>
      </div>
      <div class="forum-post-content">${escHtml(p.content).replace(/\n/g,'<br>')}</div>
      ${imgHtml}
      <div class="forum-actions">
        <div class="forum-action" onclick="likePost('${escHtml(p.id)}')">赞 ${p.likes||0}</div>
        <div class="forum-action" onclick="openForumComments('${escHtml(p.id)}')">评论 ${(p.comments||[]).length}</div>
        <div class="forum-action" onclick="shareForumPost('${escHtml(p.id)}')">分享</div>
      </div>
    </div>`;
  }).join('');
}

function likePost(id) {
  const p = S.forumPosts.find(p => p.id === id);
  if (p) { p.likes = (p.likes||0)+1; saveForumPosts(); renderForum(); }
}

// ── 论坛设置：管理哪些角色可以后台发帖 ──
function openForumSettings() {
  const rows = S.chars.map(c => {
    const cs = getCS(c.id);
    return `<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--border);">
      <div style="width:36px;height:36px;border-radius:50%;overflow:hidden;flex-shrink:0;background:var(--primary2);display:flex;align-items:center;justify-content:center;">
        ${c.avatar ? `<img src="${c.avatar}" style="width:100%;height:100%;object-fit:cover;">` : getEmojiAvatar(c.name)}
      </div>
      <div style="flex:1;">
        <div style="font-size:14px;font-weight:600;color:var(--text);">${escHtml(c.name)}</div>
        <div style="font-size:11px;color:var(--text2);">后台发帖: ${cs.forumPost?'✅ 开启':'❌ 关闭'} | 通知user: ${cs.forumNotify?'✅':'❌'}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end;">
        <label style="display:flex;align-items:center;gap:4px;font-size:11px;cursor:pointer;">
          <input type="checkbox" id="fp-${c.id}" ${cs.forumPost?'checked':''} onchange="toggleCharForumPost('${c.id}',this.checked)">
          允许发帖
        </label>
        <label style="display:flex;align-items:center;gap:4px;font-size:11px;cursor:pointer;">
          <input type="checkbox" id="fn-${c.id}" ${cs.forumNotify?'checked':''} onchange="toggleCharForumNotify('${c.id}',this.checked)">
          告知User
        </label>
      </div>
    </div>`;
  }).join('');

  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">论坛设置</div>
    <div style="font-size:12px;color:var(--text2);margin-bottom:10px;">选择哪些角色可以后台自动发帖到论坛，以及是否在聊天中告知User。<br>※ 发帖后是否通知User也可在各角色的聊天设置中单独配置。</div>
    ${S.chars.length === 0 ? '<div style="text-align:center;color:var(--text2);padding:20px;">暂无角色</div>' : rows}
    <div style="margin-top:14px;padding-top:10px;border-top:1px solid var(--border);">
      <div style="font-size:12px;color:var(--text2);margin-bottom:8px;">全局后台发帖开关</div>
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <span style="font-size:14px;color:var(--text);">启用后台AI自动发帖</span>
        <button class="toggle-switch ${S.settings.forumAiPost?'on':''}" id="forum-global-toggle" onclick="this.classList.toggle('on');S.settings.forumAiPost=this.classList.contains('on');saveSettings();if(S.settings.forumAiPost)startAIPosting();"></button>
      </div>
    </div>
    <button class="btn btn-primary full-width mt16" onclick="closeModal()">完成</button>
  `);
}

function toggleCharForumPost(charId, val) {
  if (!S.chatSettings[charId]) S.chatSettings[charId] = {};
  S.chatSettings[charId].forumPost = val;
  localStorage.setItem('chatSettings', JSON.stringify(S.chatSettings));
}

function toggleCharForumNotify(charId, val) {
  if (!S.chatSettings[charId]) S.chatSettings[charId] = {};
  S.chatSettings[charId].forumNotify = val;
  localStorage.setItem('chatSettings', JSON.stringify(S.chatSettings));
}

function createPost() {
  const charCheckboxes = S.chars.map(c => `
    <label style="display:flex;align-items:center;gap:8px;padding:6px 0;cursor:pointer;">
      <input type="checkbox" value="${c.id}" id="forum-char-${c.id}" checked>
      <div style="width:28px;height:28px;border-radius:50%;overflow:hidden;flex-shrink:0;background:var(--primary2);display:flex;align-items:center;justify-content:center;">
        ${c.avatar ? `<img src="${c.avatar}" style="width:100%;height:100%;object-fit:cover;">` : getEmojiAvatar(c.name)}
      </div>
      <span style="font-size:13px;">${escHtml(c.name)}</span>
    </label>`).join('');
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">发布帖子</div>
    <label class="text-sm">帖子内容</label>
    <textarea id="new-post-content" class="input-field" rows="4" placeholder="说点什么..."></textarea>
    <div class="flex-row mt8">
      <button class="btn btn-secondary" style="flex:1;font-size:12px;" onclick="addPostImg()">📷 本地图片</button>
      ${S.settings.novelaiKey ? `<button class="btn btn-secondary" style="flex:1;font-size:12px;" onclick="addPostNAIImg()">AI生图</button>` : ''}
    </div>
    <div id="post-img-preview" style="margin-top:8px;"></div>
    ${S.chars.length > 0 ? `
    <div style="margin-top:12px;">
      <div style="font-size:12px;color:var(--text2);margin-bottom:6px;">允许哪些角色在此帖子后回复：</div>
      ${charCheckboxes}
    </div>` : ''}
    <button class="btn btn-primary full-width mt8" onclick="submitPost()">发布</button>
  `);
  S._postImg = null;
}

function addPostNAIImg() {
  const content = document.getElementById('new-post-content')?.value?.trim();
  const prompt = content ? content.substring(0, 150) : '';
  const customPrompt = prompt || 'anime style, beautiful scene, detailed';
  
  const preview = document.getElementById('post-img-preview');
  if (preview) preview.innerHTML = `<div style="text-align:center;padding:10px;color:var(--text2);font-size:12px;">AI生图中...</div>`;
  
  // Use a dummy charId or null
  const charId = S.currentCharId || (S.chars[0]?.id);
  generateNovelAIImage(charId, customPrompt).then(imgUrl => {
    if (imgUrl) {
      S._postImg = imgUrl;
      if (preview) preview.innerHTML = `<img src="${imgUrl}" style="width:100%;border-radius:8px;max-height:120px;object-fit:cover;">`;
    } else {
      if (preview) preview.innerHTML = `<div style="text-align:center;padding:10px;color:var(--red);font-size:12px;">生图失败，请检查NovelAI配置</div>`;
    }
  });
}

function addPostImg() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = 'image/*';
  input.onchange = e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      S._postImg = reader.result;
      const preview = document.getElementById('post-img-preview');
      if (preview) preview.innerHTML = `<img src="${reader.result}" style="width:100%;border-radius:8px;max-height:120px;object-fit:cover;">`;
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

function submitPost() {
  const content = document.getElementById('new-post-content')?.value?.trim();
  if (!content) { alert('请输入内容'); return; }
  const allowedChars = S.chars.filter(c => document.getElementById('forum-char-' + c.id)?.checked).map(c => c.id);
  const post = {
    id: 'post_' + Date.now(),
    author: '我', authorEmoji: '',
    content, img: S._postImg || null,
    ts: Date.now(), likes: 0, comments: [],
    allowedChars: allowedChars.length > 0 ? allowedChars : S.chars.map(c => c.id)
  };
  S.forumPosts.unshift(post);
  saveForumPosts();
  closeModal();
  renderForum();
  if (S.settings.forumAiPost) startAIPosting();
}

// ── 核心：AI角色发帖（含NovelAI生图 + 文字）──
async function charMakeForumPost(char, triggeredByUser) {
  if (!S.settings.apiUrl || !S.settings.apiKey) return null;
  const cs = getCS(char.id);

  // 1. 生成帖子文字
  const baseUrl = S.settings.apiUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
  let postContent = '';
  let postImgPrompt = '';

  // 构建角色描述用于图片prompt
  const charDesc = (char.persona || '').substring(0, 300);
  const charLooks = charDesc.match(/[\w\s]*(hair|eyes|tall|short|beautiful|cute|girl|boy|woman|man)[^。.！!]*[。.！!]/gi)?.join(' ') || charDesc.substring(0, 100);

  try {
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: `你是${char.name}。${char.persona || ''}\n你正在类似微博/朋友圈的论坛上发帖。\n\n请严格按以下格式输出，中间不要添加任何其他内容：\n\n[帖子内容]\n此处写帖子正文。要求：第一人称；100-200字；有生活感、情感和故事性；符合角色性格；语句完整，必须以句号、感叹号或问号结尾，绝对不能在词语中途截断。\n\n[配图描述]\n此处用英文写NovelAI关键词：anime style为基础，描述画面场景和人物，15-20个英文单词，用逗号分隔。`
          },
          { role: 'user', content: '请发一条帖子。' }
        ],
        max_tokens: 10000,
        temperature: S.settings.temperature ?? 0.9,
        stream: false
      })
    });
    const data = await resp.json();
    const raw = data.choices?.[0]?.message?.content?.trim() || '';

    // Robust extraction: try tag-based first, then fallback strategies
    const contentTagMatch = raw.match(/\[帖子内容\]\s*([\s\S]+?)(?=\s*\[配图描述\]|$)/);
    const imgTagMatch = raw.match(/\[配图描述\]\s*([\s\S]+?)$/);

    if (contentTagMatch && contentTagMatch[1].trim()) {
      postContent = contentTagMatch[1].trim();
      // Remove any trailing tag that leaked in
      postContent = postContent.replace(/\[配图描述\][\s\S]*$/, '').trim();
    } else {
      // Fallback: take everything before [配图描述] or the whole text if no tag
      const parts = raw.split(/\[配图描述\]/);
      postContent = parts[0].replace(/\[帖子内容\]/g, '').trim();
      if (!postContent) postContent = raw.replace(/\[.*?\][\s\S]*?(?=\[|$)/g, '').trim() || raw.split('\n\n')[0].trim();
    }

    if (imgTagMatch && imgTagMatch[1].trim()) {
      postImgPrompt = imgTagMatch[1].trim().replace(/\n/g, ' ');
    }

    // Ensure content ends with proper punctuation
    if (postContent && !/[。！？.!?…」』]$/.test(postContent)) {
      postContent = postContent + '。';
    }

  } catch (err) {
    clog('error', `${char.name} 生成帖子文字失败: ${err.message}`);
    return null;
  }

  if (!postContent) return null;

  // 2. 构建完整图片prompt（结合角色描述+场景描述）
  const charAppearance = (S.settings.novelaiPositive || '') + (charLooks ? `, ${charLooks}` : '');
  const scenePrompt = postImgPrompt || `daily life, ${char.name}, slice of life scene`;
  const fullImgPrompt = `anime style, best quality, detailed, ${charAppearance}, ${scenePrompt}`.replace(/,\s*,/g, ',');

  // 3. NovelAI生图
  let postImg = null;
  if (S.settings.novelaiKey) {
    try {
      postImg = await generateNovelAIImage(char.id, fullImgPrompt);
    } catch (err) {
      clog('warn', `${char.name} 论坛生图失败（跳过图片）: ${err.message}`);
    }
  }

  // 4. 保存帖子
  const post = {
    id: 'post_' + Date.now(),
    author: char.name,
    authorAvatar: (S.chatSettings[char.id]?.charAvatar) || char.avatar || null,
    authorEmoji: getEmojiAvatar(char.name),
    content: postContent,
    img: postImg || null,
    imgPrompt: fullImgPrompt,
    ts: Date.now(), likes: 0, comments: [],
    charId: char.id
  };
  S.forumPosts.unshift(post);
  if (S.forumPosts.length > 200) S.forumPosts.pop();
  saveForumPosts();
  if (S.currentScreen === 'screen-forum') renderForum();
  clog('info', `${char.name} 发布了论坛帖子`);
  // 同步到动态页面（如果角色开启了enableDynamic）
  if (cs.enableDynamic) {
    postToMoments(char.id, postContent, postImg || null);
  }

  // 4. 决定是否在聊天中通知User
  // 如果是User触发的，一定通知；否则看角色设置（forumNotify）和随机概率
  const shouldNotify = triggeredByUser || cs.forumNotify;
  // 即使 forumNotify=true，也有20%概率悄悄发（保持角色的"神秘感"）
  const silentChance = !triggeredByUser && Math.random() < 0.2;
  
  if (shouldNotify && !silentChance && S.chats[char.id] !== undefined) {
    // 生成通知消息
    let notifyMsg = '';
    try {
      const resp2 = await fetch(baseUrl + '/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
        body: JSON.stringify({
          model: S.settings.apiModel || 'gpt-4o',
          messages: [
            { role: 'system', content: `你是${char.name}。${char.persona || ''}\n你刚在论坛上发了一条帖子，内容是："${postContent.substring(0,60)}"。用符合你角色性格的方式，用一句简短的话告诉User你发帖了，引导他去看。不要超过30字。` },
            { role: 'user', content: '通知User你刚发帖了。' }
          ],
          max_tokens: 80,
          temperature: S.settings.temperature ?? 0.9,
          stream: false
        })
      });
      const d2 = await resp2.json();
      notifyMsg = d2.choices?.[0]?.message?.content?.trim() || `我刚在论坛发了个帖子，去看看？`;
    } catch {
      notifyMsg = `我刚在论坛发了个帖子，去看看？`;
    }
    
    // Push notification to chat
    if (!S.chats[char.id]) S.chats[char.id] = [];
    S.chats[char.id].push({
      role: 'assistant',
      content: notifyMsg,
      ts: Date.now(),
      isForumNotify: true,
      forumPostId: post.id
    });
    
    // Unread badge
    const c = getChar(char.id);
    if (c) { c.unread = (c.unread || 0) + 1; saveChars(); }
    saveChats();
    
    // If currently in that chat, render immediately
    if (S.currentScreen === 'screen-chat' && S.currentCharId === char.id) {
      renderChatMessages();
    }
    renderWechatIfVisible();
  }

  return post;
}

// ── 后台自动发帖定时器 ──
let aiPostInterval = null;
function startAIPosting() {
  if (aiPostInterval) clearInterval(aiPostInterval);
  // Random interval 8-15 minutes
  const randomDelay = () => (8 + Math.random() * 7) * 60 * 1000;
  
  const runPost = async () => {
    if (!S.settings.forumAiPost || !S.settings.apiUrl) return;
    // Get chars with forumPost enabled
    const eligibleChars = S.chars.filter(c => {
      const cs = getCS(c.id);
      return cs.forumPost || cs.enableDynamic;
    });
    if (!eligibleChars.length) return;
    
    // Pick a random char
    const char = eligibleChars[Math.floor(Math.random() * eligibleChars.length)];
    await charMakeForumPost(char, false);
    
    // Schedule next post with random delay
    aiPostInterval = setTimeout(runPost, randomDelay());
  };
  
  // Start after initial delay
  aiPostInterval = setTimeout(runPost, randomDelay());
}

// ── User在聊天中要求角色发帖 ──
// 检测用户消息中的"发帖"指令，在getAIResponse之前拦截
function detectForumPostRequest(text) {
  const keywords = ['发帖', '发个帖子', '发帖子', '发一条帖子', '去论坛发', '发布帖子', '发朋友圈', '发个圈'];
  return keywords.some(kw => text.includes(kw));
}

function detectXHSPostRequest(text) {
  const keywords = ['发小红书', '发个小红书', '发一篇小红书', '发条小红书', '小红书发一下', '小红书发个', '发小红书帖', '去小红书发'];
  return keywords.some(kw => text.includes(kw));
}

async function triggerXHSPostByUser(charId, userRequestText) {
  const char = getChar(charId);
  if (!char) return;
  const cs = getCS(charId);
  if (!cs.enableXHS) {
    addSysMsg(charId, '请先在聊天设置中为该角色启用小红书功能');
    return;
  }
  const container = document.getElementById('chat-messages');
  const charAvatar = cs.charAvatar || char.avatar || null;
  const avatarHtml = charAvatar ? `<img src="${charAvatar}" alt="">` : getEmojiAvatar(char.name);
  const typingId = 'typing_xhs_' + Date.now();
  if (container) {
    const d = document.createElement('div');
    d.id = typingId;
    d.className = 'message-row incoming fade-in';
    d.innerHTML = `<div class="msg-bubble-wrap"><div class="msg-avatar">${avatarHtml}</div><div class="msg-bubble"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div></div>`;
    container.appendChild(d);
    container.scrollTop = container.scrollHeight;
  }
  const statusEl = document.getElementById('char-status');
  if (statusEl) statusEl.textContent = '正在创作小红书笔记…';

  try {
    const wbIds = cs.worldbookIds?.length ? cs.worldbookIds : (cs.worldbookId ? [cs.worldbookId] : (char.worldbook ? [char.worldbook] : []));
    const wbTexts = wbIds.map(id => S.worldbooks.find(w => w.id === id)).filter(Boolean).flatMap(wb => wb.entries?.filter(e => e.enabled !== false).map(e => e.content) || []).join('\n');
    const postDir = XHS.charPostDirections?.[charId] || '';
    const baseUrl = S.settings.apiUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o',
        max_tokens: 1000,
        temperature: S.settings.temperature ?? 0.92,
        messages: [{
          role: 'system',
          content: `你是小红书博主「${char.name}」。角色设定：${(char.persona || '').substring(0, 400)}${wbTexts ? '\n世界书背景：' + wbTexts.substring(0, 300) : ''}${postDir ? '\n【发帖方向/风格要求】：' + postDir : ''}
请根据角色性格和用户要求，生成一篇小红书笔记。格式严格如下（JSON）：
{"title":"笔记标题（15字以内，吸引眼球）","content":"正文内容（100-200字，符合小红书风格，可以用换行和emoji，自然口语化，有个人感受，不要模板化）","tags":["标签1","标签2","标签3","标签4","标签5"]}
只输出JSON，不要输出其他任何内容。`
        }, {
          role: 'user',
          content: `用户要求：${userRequestText}\n请以「${char.name}」的身份发一篇小红书笔记。`
        }]
      })
    });
    const data = await resp.json();
    if (data.error) throw new Error(data.error.message);
    let raw = data.choices?.[0]?.message?.content?.trim() || '';
    raw = raw.replace(/```json|```/g, '').trim();
    let postData;
    try { postData = JSON.parse(raw); } catch { postData = { title: `${char.name}的日常`, content: raw, tags: [char.name, '日常'] }; }

    // Post to XHS
    const newPost = {
      id: 'xhs_' + Date.now(),
      charId,
      userId: charId,
      userName: char.name,
      userAvatar: charAvatar || '',
      title: postData.title || `${char.name}的分享`,
      content: postData.content || '',
      tags: postData.tags || [],
      images: [],
      likes: Math.floor(Math.random() * 300) + 20,
      comments: [],
      collects: Math.floor(Math.random() * 100) + 5,
      ts: Date.now(),
      fromChat: true
    };
    XHS.posts = XHS.posts || [];
    XHS.posts.unshift(newPost);
    try { const db = await openXHSDB(); const tx = db.transaction('posts','readwrite'); tx.objectStore('posts').put(newPost); } catch(e) {}

    // Notify in chat
    const typing = document.getElementById(typingId);
    if (typing) typing.remove();
    const notifyText = `我在小红书发了一篇笔记《${newPost.title}》，去小红书看看吧~`;
    if (!S.chats[charId]) S.chats[charId] = [];
    S.chats[charId].push({ role: 'assistant', content: notifyText, ts: Date.now(), isXHSNotify: true, xhsPostId: newPost.id });
    saveChats();
    renderChatMessages();
    showToast(`${char.name} 发布了小红书笔记`);
  } catch(err) {
    const typing = document.getElementById(typingId);
    if (typing) typing.remove();
    addChatError(charId, '小红书发帖失败：' + err.message);
  } finally {
    if (statusEl) statusEl.textContent = '';
  }
}

async function triggerForumPostByUser(charId) {
  const char = getChar(charId);
  if (!char) return;
  // Show typing
  const container = document.getElementById('chat-messages');
  const charAvatar = S.chatSettings[charId]?.charAvatar || char.avatar || null;
  const avatarHtml = charAvatar ? `<img src="${charAvatar}" alt="">` : getEmojiAvatar(char.name);
  const typingId = 'typing_forum_' + Date.now();
  if (container) {
    const d = document.createElement('div');
    d.id = typingId;
    d.className = 'message-row incoming fade-in';
    d.innerHTML = `<div class="msg-avatar">${avatarHtml}</div><div class="msg-bubble"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>`;
    container.appendChild(d);
    container.scrollTop = container.scrollHeight;
  }
  const statusEl = document.getElementById('char-status');
  if (statusEl) statusEl.textContent = '正在准备发帖…';
  
  const post = await charMakeForumPost(char, true);
  
  const typing = document.getElementById(typingId);
  if (typing) typing.remove();
  if (statusEl) statusEl.textContent = '';
  
  if (!post) {
    addChatError(charId, '发帖失败，请检查API配置');
  }
}

// ==================== MUSIC ====================
