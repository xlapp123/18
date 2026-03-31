// ==================== XHS STATE ====================
const XHS = {
  posts: [], // loaded async from IndexedDB in init(); fallback via localStorage
  user: (() => {
    const stored = JSON.parse(localStorage.getItem('xhsUser') || 'null') || { name: '我', avatar: '' };
    // Auto-sync xiaohongshuId from identity code if not set or matches old format
    const idCode = localStorage.getItem('userIdentityCode');
    if (idCode && (!stored.xiaohongshuId || stored.xiaohongshuId === '')) {
      stored.xiaohongshuId = idCode.substring(0,4) + '-' + idCode.substring(4);
    }
    return stored;
  })(),
  boundChars: JSON.parse(localStorage.getItem('xhsBoundChars') || '[]'), // char ids
  autoPost: JSON.parse(localStorage.getItem('xhsAutoPost') || 'false'),
  autoPostChars: JSON.parse(localStorage.getItem('xhsAutoPostChars') || '[]'),
  npcEnabled: JSON.parse(localStorage.getItem('xhsNpcEnabled') || 'false'),
  charPostDirections: JSON.parse(localStorage.getItem('xhsCharPostDirections') || '{}'), // charId -> post direction hint
  tab: 'discover',
  selectedPostChars: [],
  pendingPostImg: null,
};

function saveXHS() {
  XhsIDB.save(XHS.posts);  // IndexedDB for large image posts
  localStorage.setItem('xhsUser', JSON.stringify(XHS.user));
  localStorage.setItem('xhsBoundChars', JSON.stringify(XHS.boundChars));
  localStorage.setItem('xhsAutoPost', JSON.stringify(XHS.autoPost||false));
  localStorage.setItem('xhsAutoPostChars', JSON.stringify(XHS.autoPostChars||[]));
  localStorage.setItem('xhsNpcEnabled', JSON.stringify(XHS.npcEnabled||false));
  localStorage.setItem('xhsCharPostDirections', JSON.stringify(XHS.charPostDirections||{}));
}

// ── Render ──
function renderXHS() {
  xhsSwitchTab(XHS.tab || 'discover');
}

function xhsSwitchTab(tab) {
  XHS.tab = tab;
  // Update nav
  ['home','shop','msg','me'].forEach(id => {
    const el = document.getElementById('xhs-nav-' + id);
    if (el) el.classList.remove('active');
  });
  ['discover','follow'].forEach(id => {
    const el = document.getElementById('xhs-tab-' + id);
    if (el) el.classList.remove('active');
  });

  // Update topbar: show tabs+search on home/follow, show settings on profile
  const tabs = document.getElementById('xhs-topbar-tabs');
  const right = document.getElementById('xhs-topbar-right');
  if (tab === 'profile') {
    if (tabs) tabs.style.display = 'none';
    if (right) right.innerHTML = `<button onclick="xhsOpenSettings()" style="background:none;border:none;color:#666;cursor:pointer;font-size:13px;padding:4px 8px;">⚙️ 设置</button>`;
  } else {
    if (tabs) tabs.style.display = 'flex';
    if (right) right.innerHTML = `<button onclick="xhsOpenSearch()" style="background:#ff2442;border:none;color:#fff;cursor:pointer;padding:4px 10px;border-radius:14px;font-size:12px;font-weight:600;font-family:var(--font);">搜索</button>`;
  }

  const body = document.getElementById('xhs-body');
  if (tab === 'discover') {
    document.getElementById('xhs-nav-home')?.classList.add('active');
    document.getElementById('xhs-tab-discover')?.classList.add('active');
    body.innerHTML = '<div class="xhs-feed-grid" id="xhs-feed-grid"></div>';
    xhsRenderFeed('discover');
  } else if (tab === 'follow') {
    document.getElementById('xhs-tab-follow')?.classList.add('active');
    body.innerHTML = '<div class="xhs-feed-grid" id="xhs-feed-grid"></div>';
    xhsRenderFeed('follow');
  } else if (tab === 'profile') {
    document.getElementById('xhs-nav-me')?.classList.add('active');
    xhsRenderProfile();
  }
}

function xhsRenderFeed(mode) {
  const grid = document.getElementById('xhs-feed-grid');
  if (!grid) return;
  let posts = mode === 'follow'
    ? XHS.posts.filter(p => XHS.boundChars.includes(p.charId) || p.isUser)
    : XHS.posts;
  posts = [...posts].reverse();
  if (posts.length === 0) {
    grid.innerHTML = `<div style="text-align:center;padding:60px 20px;color:#aaa;grid-column:1/-1;columns:unset;">
      <div style="font-size:48px;margin-bottom:12px;"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="#888" stroke-width="1.5"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
      <div style="font-size:14px;font-weight:600;color:#888;margin-bottom:6px;">还没有帖子</div>
      <div style="font-size:12px;color:#aaa;">点击下方 + 发布笔记，或让角色自动发帖</div>
    </div>`;
    return;
  }
  grid.innerHTML = posts.map((p, i) => {
    const char = p.charId ? S.chars.find(c => c.id === p.charId) : null;
    const avatar = p.isUser ? XHS.user.avatar : (char?.avatar || '');
    const name = p.isUser ? (XHS.user.name || '我') : (char?.name || '用户');
    const actualIdx = XHS.posts.indexOf(p);
    return `<div class="xhs-card" onclick="xhsOpenDetail(${actualIdx})">
      ${p.img 
        ? `<img class="xhs-card-img" src="${escHtml(p.img)}" alt="" loading="lazy">`
        : `<div class="xhs-card-img loading"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#ccc" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></div>`}
      <div class="xhs-card-body">
        <div class="xhs-card-title">${escHtml((p.text||'').substring(0,50))}</div>
        <div class="xhs-card-footer">
          <div class="xhs-card-avatar">${avatar ? `<img src="${escHtml(avatar)}" alt="">` : `<div style="width:100%;height:100%;background:linear-gradient(135deg,#ff8fa3,#ff2442);display:flex;align-items:center;justify-content:center;font-size:10px;color:#fff;">${escHtml(name[0]||'?')}</div>`}</div>
          <span class="xhs-card-name">${escHtml(name)}</span>
          <span class="xhs-card-likes">赞 ${p.likes||0}</span>
        </div>
      </div>
    </div>`;
  }).join('');
}

function xhsRenderProfile() {
  const body = document.getElementById('xhs-body');
  const myPosts = XHS.posts.filter(p => p.isUser).length;
  const avatar = XHS.user.avatar;
  body.innerHTML = `
  <div style="background:#fff;padding:20px 16px;">
    <div class="xhs-profile-header">
      <div class="xhs-profile-av" onclick="xhsChangeAvatar()">
        ${avatar ? `<img src="${avatar}">` : `<span>${XHS.user.name[0]||'人'}</span>`}
        <div class="xhs-profile-av-edit">换头像</div>
      </div>
      <div style="flex:1;">
        <div style="font-size:16px;font-weight:700;color:#222;margin-bottom:3px;">${escHtml(XHS.user.name||'我')}</div>
        <div style="font-size:11px;color:#aaa;">小红书号：${XHS.user.xiaohongshuId || (()=>{ const c=localStorage.getItem('userIdentityCode'); return c?(c.substring(0,4)+'-'+c.substring(4)):'未设置'; })()}</div>
      </div>
    </div>
    <div class="xhs-stats">
      <div class="xhs-stat"><div class="xhs-stat-num">0</div><div class="xhs-stat-label">关注</div></div>
      <div class="xhs-stat"><div class="xhs-stat-num">0</div><div class="xhs-stat-label">粉丝</div></div>
      <div class="xhs-stat"><div class="xhs-stat-num">${XHS.posts.reduce((s,p)=>s+(p.likes||0),0)}</div><div class="xhs-stat-label">获赞</div></div>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
      <div style="font-size:12px;color:#888;font-weight:600;">个人信息</div>
      <input id="xhs-profile-name" placeholder="昵称" value="${escHtml(XHS.user.name||'')}" class="input-field" style="margin:0;">
      <div style="display:flex;align-items:center;gap:8px;padding:8px 12px;border:1px solid var(--border,#e8e8e8);border-radius:10px;background:#f9f9f9;margin:4px 0;">
        <span style="font-size:12px;color:#888;flex-shrink:0;">小红书号（身份码）：</span>
        <span style="font-size:13px;font-weight:700;color:#ff2442;font-family:monospace;letter-spacing:1px;flex:1;">${escHtml(XHS.user.xiaohongshuId || (()=>{ const c=localStorage.getItem('userIdentityCode'); return c?(c.substring(0,4)+'-'+c.substring(4)):'未设置'; })())}</span>
        <button onclick="xhsCopyXhsId()" style="background:none;border:1px solid #ffb3bf;border-radius:8px;color:#ff2442;font-size:11px;padding:2px 8px;cursor:pointer;">复制</button>
      </div>
      <textarea id="xhs-profile-bio" placeholder="个人简介…" class="input-field" rows="2" style="margin:0;min-height:auto;">${escHtml(XHS.user.bio||'')}</textarea>
      <button onclick="xhsSaveProfile()" style="background:#ff2442;color:#fff;border:none;border-radius:10px;padding:9px;font-size:13px;font-weight:600;cursor:pointer;font-family:var(--font);">保存资料</button>
    </div>
    <div style="font-size:12px;color:#888;font-weight:600;margin-bottom:8px;">我的笔记 (${myPosts})</div>
  </div>
  <div class="xhs-feed-grid" id="xhs-feed-grid"></div>`;
  const myPostsArr = XHS.posts.filter(p => p.isUser).reverse();
  const grid = document.getElementById('xhs-feed-grid');
  if (grid && myPostsArr.length > 0) {
    grid.innerHTML = myPostsArr.map(p => {
      const actualIdx = XHS.posts.indexOf(p);
      return `<div class="xhs-card" onclick="xhsOpenDetail(${actualIdx})">
        ${p.img ? `<img class="xhs-card-img" src="${escHtml(p.img)}" alt="" loading="lazy">` : ''}
        <div class="xhs-card-body">
          <div class="xhs-card-title">${escHtml((p.text||'').substring(0,40))}</div>
          <div class="xhs-card-footer">
            <span class="xhs-card-likes">赞 ${p.likes||0}</span>
            <span class="xhs-card-likes" style="margin-left:6px;">评论 ${(p.comments||[]).length}</span>
          </div>
        </div>
      </div>`;
    }).join('');
  }
}

function xhsToggleBindChar(charId, el) {
  const idx = XHS.boundChars.indexOf(charId);
  if (idx === -1) {
    XHS.boundChars.push(charId);
    el.style.borderColor = '#ff2442';
    el.style.color = '#ff2442';
    el.style.background = '#fff0f2';
    const c = S.chars.find(c=>c.id===charId);
    el.innerHTML = (el.innerHTML.replace(' ✓', '')) + ' ✓';
  } else {
    XHS.boundChars.splice(idx, 1);
    el.style.borderColor = '#ddd';
    el.style.color = '#666';
    el.style.background = '#fff';
    el.innerHTML = el.innerHTML.replace(' ✓', '');
  }
  saveXHS();
}

function xhsSaveProfile() {
  XHS.user.name = document.getElementById('xhs-profile-name')?.value?.trim() || '我';
  // 小红书号直接使用身份码
  const idCode = localStorage.getItem('userIdentityCode');
  XHS.user.xiaohongshuId = idCode ? (idCode.substring(0,4) + '-' + idCode.substring(4)) : (XHS.user.xiaohongshuId || '');
  XHS.user.bio = document.getElementById('xhs-profile-bio')?.value?.trim() || '';
  saveXHS();
  showToast('资料已保存');
  if (XHS.user.xiaohongshuId) setTimeout(xhsInitDMPeer, 300);
}

function xhsCopyXhsId() {
  const id = XHS.user.xiaohongshuId || (()=>{ const c=localStorage.getItem('userIdentityCode'); return c?(c.substring(0,4)+'-'+c.substring(4)):''; })();
  if (!id) { showToast('未设置身份码'); return; }
  if (navigator.clipboard) {
    navigator.clipboard.writeText(id).then(() => showToast('小红书号已复制')).catch(() => prompt('复制：', id));
  } else { prompt('复制：', id); }
}

function xhsChangeAvatar() {
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = 'image/*';
  inp.onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const compressed = await compressAvatar(reader.result, 200).catch(() => reader.result);
      XHS.user.avatar = compressed;
      saveXHS();
      xhsRenderProfile();
    };
    reader.readAsDataURL(file);
  };
  inp.click();
}

// ── Post detail ──
function xhsOpenDetail(idx) {
  const p = XHS.posts[idx];
  if (!p) return;
  XHS._currentDetailIdx = idx;
  const overlay = document.getElementById('xhs-detail-overlay');
  const body = document.getElementById('xhs-detail-body');
  // Show delete button for all posts (user and character)
  const deleteBtn = document.getElementById('xhs-detail-delete-btn');
  if (deleteBtn) deleteBtn.style.display = 'block';
  const char = p.charId ? S.chars.find(c => c.id === p.charId) : null;
  const avatar = p.isUser ? XHS.user.avatar : (char?.avatar || '');
  const name = p.isUser ? (XHS.user.name || '我') : (char?.name || '用户');
  const avatarHtml = avatar
    ? `<img src="${avatar}">`
    : `<div style="width:100%;height:100%;background:linear-gradient(135deg,#ff8fa3,#ff2442);display:flex;align-items:center;justify-content:center;font-size:18px;color:#fff;">${name[0]||'?'}</div>`;

  const commentsHtml = (p.comments||[]).map(c => {
    const cav = c.avatar
      ? `<img src="${c.avatar}">`
      : `<div style="width:100%;height:100%;background:${c.isNPC?'linear-gradient(135deg,#ffb3c1,#ff2442)':'#eee'};display:flex;align-items:center;justify-content:center;font-size:${c.avatarEmoji?'16':'12'}px;">${c.avatarEmoji || (c.name||'?')[0]}</div>`;
    return `<div class="xhs-comment-item">
      <div class="xhs-comment-av">${cav}</div>
      <div class="xhs-comment-right">
        <div class="xhs-comment-name">${escHtml(c.name)}${c.isNPC?'<span style="font-size:10px;color:#aaa;margin-left:4px;">路人</span>':''}</div>
        <div class="xhs-comment-text">${escHtml(c.text)}</div>
        <div class="xhs-comment-meta">${formatTime(c.ts)||''}</div>
      </div>
    </div>`;
  }).join('');

  const videoModes = ['video-mode', 'video-mode-2', 'video-mode-3'];
  const videoModeIdx = Math.floor(Math.random() * videoModes.length);
  const imgHtml = p.img ? `
    <div class="xhs-detail-img-wrap" id="xhs-detail-img-wrap-${idx}">
      <img src="${escHtml(p.img)}" alt="" data-src="${escHtml(p.img)}" onclick="xhsOpenImgViewerFromEl(this)">
      <div class="xhs-video-badge" id="xhs-video-badge-${idx}" style="display:none;">动态</div>
      <div style="position:absolute;bottom:8px;right:8px;">
        <button class="xhs-video-btn" id="xhs-video-btn-${idx}" onclick="xhsToggleVideoMode(${idx},'${videoModes[videoModeIdx]}')">动态视频</button>
      </div>
    </div>` : '';

  body.innerHTML = `
    ${imgHtml}
    <div class="xhs-detail-content">
      <div class="xhs-detail-author">
        <div class="xhs-detail-author-av">${avatarHtml}</div>
        <div>
          <div class="xhs-detail-author-name">${escHtml(name)}</div>
          <div style="font-size:11px;color:#aaa;">${formatTime(p.ts)||''}</div>
        </div>
      </div>
      <div class="xhs-detail-text">${escHtml(p.text||'').replace(/\n/g,'<br>')}</div>
    </div>
    <div class="xhs-detail-actions">
      <button class="xhs-action-btn ${p.likedByUser?'liked':''}" onclick="xhsLikePost(${idx},this)">赞 ${p.likes||0}</button>
      <button class="xhs-action-btn" onclick="document.getElementById('xhs-comment-input').focus()">评论 ${(p.comments||[]).length}</button>
      <button class="xhs-action-btn" onclick="xhsSharePost(${idx})">分享</button>
    </div>
    <div class="xhs-comments-section">
      <div class="xhs-comments-title">评论 ${(p.comments||[]).length}</div>
      ${commentsHtml || '<div style="font-size:12px;color:#aaa;text-align:center;padding:20px;">暂无评论，来第一个发言吧</div>'}
    </div>
    <div style="height:80px;"></div>
    <div class="xhs-comment-input-bar">
      <input id="xhs-comment-input" placeholder="说点什么…" style="">
      <button class="xhs-comment-send-btn" onclick="xhsSubmitComment(${idx})">发送</button>
    </div>
  `;
  overlay.classList.add('open');
}

function xhsCloseDetail() {
  document.getElementById('xhs-detail-overlay')?.classList.remove('open');
}

function xhsDeleteCurrentPost() {
  const idx = XHS._currentDetailIdx;
  if (idx === undefined || idx === null) return;
  if (!confirm('确认删除这篇笔记？')) return;
  XHS.posts.splice(idx, 1);
  saveXhsState();
  xhsCloseDetail();
  renderXhsDiscover();
}

// ── 动态视频模式：Ken Burns 镜头运动让静图"动起来" ──
function xhsToggleVideoMode(idx, mode) {
  const wrap = document.getElementById('xhs-detail-img-wrap-' + idx);
  const btn  = document.getElementById('xhs-video-btn-' + idx);
  const badge = document.getElementById('xhs-video-badge-' + idx);
  if (!wrap || !btn) return;
  const allModes = ['video-mode','video-mode-2','video-mode-3'];
  const isOn = allModes.some(m => wrap.classList.contains(m));
  if (isOn) {
    allModes.forEach(m => wrap.classList.remove(m));
    btn.classList.remove('active');
    btn.textContent = '动态视频';
    if (badge) badge.style.display = 'none';
  } else {
    wrap.classList.add(mode);
    btn.classList.add('active');
    btn.textContent = '停止动态';
    if (badge) badge.style.display = 'flex';
    showToast('动态视频已开启（镜头运动模拟）');
  }
}

function xhsOpenImgViewer(src) {
  const viewer = document.getElementById('xhs-img-viewer');
  const img = document.getElementById('xhs-img-viewer-img');
  if (!viewer || !img) return;
  img.src = src;
  viewer.classList.add('open');
}

// Issue 2: 从 data-src 属性读取 URL，代替之前内联 onclick 字符串拼接的方式，
// 避免含单引号的 URL 破坏 onclick 属性值并注入脚本。
function xhsOpenImgViewerFromEl(imgEl) {
  const src = imgEl && imgEl.dataset && imgEl.dataset.src;
  if (src) xhsOpenImgViewer(src);
}

function xhsCloseImgViewer() {
  const viewer = document.getElementById('xhs-img-viewer');
  if (viewer) viewer.classList.remove('open');
}

function xhsLikePost(idx, btn) {
  const p = XHS.posts[idx];
  if (!p) return;
  if (p.likedByUser) {
    p.likes = Math.max(0, (p.likes||1) - 1);
    p.likedByUser = false;
    if (btn) { btn.classList.remove('liked'); btn.innerHTML = `赞 ${p.likes}`; }
  } else {
    p.likes = (p.likes||0) + 1;
    p.likedByUser = true;
    if (btn) { btn.classList.add('liked'); btn.innerHTML = `赞 ${p.likes}`; }
  }
  saveXHS();
}

function xhsSharePost(idx) {
  showToast('已转发');
}

function xhsSubmitComment(idx) {
  const input = document.getElementById('xhs-comment-input');
  const text = input?.value?.trim();
  if (!text) return;
  if (!XHS.posts[idx].comments) XHS.posts[idx].comments = [];
  const userComment = {
    name: XHS.user.name || '我',
    avatar: XHS.user.avatar || '',
    text,
    ts: Date.now(),
    isUser: true,
    id: 'user_' + Date.now()
  };
  XHS.posts[idx].comments.push(userComment);
  saveXHS();
  input.value = '';
  xhsOpenDetail(idx); // refresh

  const p = XHS.posts[idx];
  // 如果帖子是角色发的，角色一定回复用户评论
  if (p && !p.isUser && p.charId) {
    const char = S.chars.find(c => c.id === p.charId);
    if (char) {
      setTimeout(() => xhsCharReplyToUser(idx, userComment, char), 1200 + Math.random() * 1500);
    }
  } else {
    // 用户自己的帖子，触发NPC评论
    setTimeout(() => xhsTriggerNPCComment(idx), 1500 + Math.random() * 2000);
  }
}

// 角色回复用户评论（必定触发）
async function xhsCharReplyToUser(postIdx, userComment, char) {
  if (!S.settings.apiKey || !S.settings.apiUrl) return;
  const p = XHS.posts[postIdx];
  if (!p) return;
  try {
    const baseUrl = S.settings.apiUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST', mode: 'cors', credentials: 'omit',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o',
        max_tokens: 1000,
        messages: [{
          role: 'system',
          content: `你是「${char.name}」。角色设定：${(char.persona||'').substring(0,200)}。你在小红书发了帖子，用户评论了你，你必须回复。用符合角色性格的方式回复，自然口语化，15~50字，像博主回复粉丝，可用emoji。必须用中文回复。只输出回复内容，不要输出任何其他内容。`
        }, {
          role: 'user',
          content: `我的帖子：${(p.text||'').substring(0,200)}\n用户评论：${userComment.text}\n请用中文回复ta。`
        }]
      })
    });
    const data = await resp.json();
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) return;
    if (!XHS.posts[postIdx]) return;
    if (!XHS.posts[postIdx].comments) XHS.posts[postIdx].comments = [];
    XHS.posts[postIdx].comments.push({
      name: char.name, avatar: char.avatar || '', avatarEmoji: '',
      text: reply, ts: Date.now(), isChar: true, id: 'charuser_' + Date.now()
    });
    saveXHS();
    if (document.getElementById('xhs-detail-overlay')?.classList.contains('open')) {
      xhsOpenDetail(postIdx);
    }
    xhsShowNPCNotify(`${char.name} 回复了你的评论`);
  } catch(e) { /* silent */ }
}

// ── NPC AI comments — AI创造路人NPC对帖子评论 ──
// NPC名字/性格池（每次随机生成真实感路人）
const XHS_NPC_PERSONAS = [
  {name:'小鱼儿爱吃糖',gender:'女',age:19,trait:'喜欢分享日常，爱用颜文字，活泼可爱'},
  {name:'深夜码字人',gender:'男',age:25,trait:'略显丧气但真实，喜欢发表犀利点评'},
  {name:'佛系生活家',gender:'女',age:28,trait:'佛系躺平风，评论简短随意'},
  {name:'认真工作ing',gender:'男',age:30,trait:'理性务实，喜欢分析和给建议'},
  {name:'猫咪铲屎官',gender:'女',age:22,trait:'爱猫如命，看什么都联想到猫'},
  {name:'旅行见闻录',gender:'男',age:27,trait:'爱旅行，喜欢分享见闻和攻略'},
  {name:'颜值打卡达人',gender:'女',age:21,trait:'爱美食颜值，喜欢种草拔草'},
  {name:'精致生活控',gender:'女',age:26,trait:'追求精致，爱推荐好物'},
  {name:'摸鱼冠军',gender:'男',age:24,trait:'上班摸鱼刷手机，评论随性'},
  {name:'暴躁但真诚',gender:'男',age:29,trait:'说话直白，真实不做作'},
  {name:'学姐碎碎念',gender:'女',age:23,trait:'爱分享学习生活，偶尔感慨'},
  {name:'吃货本货',gender:'女',age:20,trait:'对所有内容都能联系到吃'},
  {name:'午夜失眠症',gender:'男',age:26,trait:'深夜刷手机，感性多愁'},
  {name:'养生小达人',gender:'女',age:32,trait:'注重健康，爱推荐养生方法'},
  {name:'二次元出没',gender:'男',age:18,trait:'ACG爱好者，评论带二次元梗'},
];

async function xhsTriggerNPCComment(postIdx) {
  if (!XHS.npcEnabled) return;
  const p = XHS.posts[postIdx];
  if (!p) return;
  // 每个帖子只在发布时触发一次NPC评论，之后不再重复
  if (p.npcCommented) return;
  if (!S.settings.apiKey || !S.settings.apiUrl) return;

  // 随机生成3~6条NPC评论
  const commentCount = 3 + Math.floor(Math.random() * 4);
  const shuffled = [...XHS_NPC_PERSONAS].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, commentCount);
  const authorName = p.isUser ? (XHS.user.name || '用户') : (S.chars.find(c=>c.id===p.charId)?.name || '用户');
  const postChar = p.isUser ? null : S.chars.find(c => c.id === p.charId);

  const npcListStr = selected.map((n,i) => `${i+1}. 昵称：${n.name}，${n.gender}，${n.age}岁，性格：${n.trait}`).join('\n');

  try {
    const baseUrl = S.settings.apiUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST', mode: 'cors', credentials: 'omit',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o',
        max_tokens: 1000,
        messages: [{
          role: 'system',
          content: `你是小红书真实用户评论生成器。根据帖子内容，让${commentCount}位路人NPC各发一条评论。\n\n路人NPC：\n${npcListStr}\n\n要求：\n1. 每条评论必须紧扣帖子的具体内容，不能泛泛而谈\n2. 评论短而自然，10~30字，像随手刷到的感觉\n3. 可用emoji、网络用语增加真实感\n4. 格式（每行一条）：昵称||评论内容\n5. 只输出${commentCount}行，不要编号不要其他内容`
        }, {
          role: 'user',
          content: `帖子作者：「${authorName}」\n帖子内容：${(p.text||'').substring(0,400)}`
        }]
      })
    });
    const data = await resp.json();
    const raw = data.choices?.[0]?.message?.content?.trim();
    if (!raw) return;
    const lines = raw.split('\n').filter(l => l.includes('||'));
    if (!XHS.posts[postIdx].comments) XHS.posts[postIdx].comments = [];
    const npcAvatarEmojis = ['🌸','🌙','⭐','🐱','🍀','🎀','💫','🌈','🦋','🍓'];
    const addedComments = [];
    lines.forEach((line, i) => {
      const parts = line.split('||');
      const npcName = parts[0]?.trim() || selected[i]?.name || '路人甲';
      const npcText = parts[1]?.trim();
      if (!npcText) return;
      const comment = {
        name: npcName, avatar: '',
        avatarEmoji: npcAvatarEmojis[Math.floor(Math.random()*npcAvatarEmojis.length)],
        text: npcText, ts: Date.now() + i * 1000,
        isNPC: true, id: 'npc_' + Date.now() + '_' + i
      };
      XHS.posts[postIdx].comments.push(comment);
      addedComments.push({ comment, commentIdx: XHS.posts[postIdx].comments.length - 1 });
    });
    // 标记该帖子已完成NPC评论，之后不再重复触发
    XHS.posts[postIdx].npcCommented = true;
    saveXHS();
    // 角色有时回复NPC评论（约50%概率）
    if (postChar && addedComments.length > 0) {
      for (const { comment, commentIdx } of addedComments) {
        if (Math.random() < 0.5) {
          xhsCharReplyToNPC(postIdx, comment, postChar);
        }
      }
    }
    if (document.getElementById('xhs-detail-overlay')?.classList.contains('open')) {
      xhsOpenDetail(postIdx);
    }
    if (lines.length > 0) xhsShowNPCNotify(`${lines.length} 位路人评论了这条帖子`);
  } catch(e) { /* silent */ }
}

// 角色回复NPC评论
async function xhsCharReplyToNPC(postIdx, npcComment, char) {
  if (!S.settings.apiKey || !S.settings.apiUrl) return;
  const p = XHS.posts[postIdx];
  if (!p) return;
  await new Promise(r => setTimeout(r, 1500 + Math.random() * 2000));
  try {
    const baseUrl = S.settings.apiUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST', mode: 'cors', credentials: 'omit',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o',
        max_tokens: 1000,
        messages: [{
          role: 'system',
          content: `你是「${char.name}」。角色设定：${(char.persona||'').substring(0,200)}。你在小红书发了一篇帖子，有路人评论了你的帖子，请用符合角色性格的方式简短回复。回复自然口语化，15~40字，像博主回复评论，可用emoji。必须用中文回复。只输出回复内容，不要输出任何其他内容。`
        }, {
          role: 'user',
          content: `我的帖子：${(p.text||'').substring(0,200)}\n路人「${npcComment.name}」说：${npcComment.text}\n请用中文回复ta。`
        }]
      })
    });
    const data = await resp.json();
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) return;
    if (!XHS.posts[postIdx]) return;
    if (!XHS.posts[postIdx].comments) XHS.posts[postIdx].comments = [];
    XHS.posts[postIdx].comments.push({
      name: char.name, avatar: char.avatar || '', avatarEmoji: '',
      text: `@${npcComment.name} ${reply}`,
      ts: Date.now(), isChar: true, id: 'charreply_' + Date.now()
    });
    saveXHS();
    if (document.getElementById('xhs-detail-overlay')?.classList.contains('open')) {
      xhsOpenDetail(postIdx);
    }
  } catch(e) { /* silent */ }
}

// ── Post creation ──
function xhsOpenPost() {
  const wrap = document.getElementById('xhs-post-modal-wrap');
  if (wrap) wrap.style.display = 'flex';
  // Populate char selector
  const sel = document.getElementById('xhs-char-select-wrap');
  if (sel) {
    sel.innerHTML = S.chars.filter(c => XHS.boundChars.includes(c.id)).map(c =>
      `<div class="xhs-char-tag" id="xhs-sel-${c.id}" onclick="xhsTogglePostChar('${c.id}',this)">
        ${c.avatar?`<img src="${c.avatar}" style="width:16px;height:16px;border-radius:50%;object-fit:cover;">`:''}${escHtml(c.name)}</div>`
    ).join('') || '<div style="font-size:12px;color:#aaa;">未绑定角色，请先在"我的"页面绑定</div>';
  }
  XHS.selectedPostChars = [];
  XHS.pendingPostImg = null;
  document.getElementById('xhs-post-text').value = '';
  const prev = document.getElementById('xhs-post-img-preview');
  if (prev) prev.innerHTML = '<span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#aaa" stroke-width="1.5"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg></span>';
}

function xhsClosePost() {
  const wrap = document.getElementById('xhs-post-modal-wrap');
  if (wrap) wrap.style.display = 'none';
}

function xhsTogglePostChar(charId, el) {
  const idx = XHS.selectedPostChars.indexOf(charId);
  if (idx === -1) { XHS.selectedPostChars.push(charId); el.classList.add('selected'); }
  else { XHS.selectedPostChars.splice(idx, 1); el.classList.remove('selected'); }
}

function xhsPickPostImage() {
  document.getElementById('xhs-post-img-input')?.click();
}

function xhsOnImagePicked(input) {
  const file = input.files?.[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    XHS.pendingPostImg = e.target.result;
    const prev = document.getElementById('xhs-post-img-preview');
    if (prev) prev.innerHTML = `<img src="${e.target.result}" style="width:80px;height:80px;object-fit:cover;border-radius:8px;">`;
  };
  reader.readAsDataURL(file);
}

function xhsSubmitUserPost() {
  const text = document.getElementById('xhs-post-text')?.value?.trim();
  if (!text) { showToast('请输入正文'); return; }
  if (!XHS.pendingPostImg) { showToast('请选择配图'); return; }
  XHS.posts.push({
    id: 'xhs_' + Date.now(),
    isUser: true,
    text,
    img: XHS.pendingPostImg,
    likes: 0,
    comments: [],
    ts: Date.now()
  });
  saveXHS();
  xhsClosePost();
  xhsSwitchTab('discover');
  showToast('发布成功');
  // Trigger NPC comment on the new user post
  const newPostIdx = XHS.posts.length - 1;
  setTimeout(() => xhsTriggerNPCComment(newPostIdx), 2000 + Math.random() * 2000);
}

// ── NPC auto post ──
async function xhsTriggerCharPost() {
  if (XHS.selectedPostChars.length === 0) { showToast('请先选择角色'); return; }
  xhsClosePost();
  for (const charId of XHS.selectedPostChars) {
    await xhsDoCharPost(charId);
  }
}

async function xhsDoCharPost(charId) {
  const char = S.chars.find(c => c.id === charId);
  if (!char) return;
  if (!S.settings.apiKey || !S.settings.apiUrl) { showToast('请先配置API'); return; }
  const wbCtx = xhsGetWbContext(char);
  const postDir = (XHS.charPostDirections||{})[charId] || '';
  xhsShowNPCNotify(`${char.name} 正在发帖…`);
  try {
    const baseUrl = S.settings.apiUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
    // Step 1: Generate post text
    // max_tokens 提高到 700：英文 IMG_PROMPT 约占 100 token，正文需要 200+ token，留足余量
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST', mode: 'cors', credentials: 'omit',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o',
        max_tokens: 10000,
        messages: [{
          role: 'system',
          content: `你是小红书用户"${char.name}"。角色设定：${(char.persona||'').substring(0,400)}${wbCtx?'\n世界书背景：'+wbCtx:''}${postDir?'\n【发帖方向/风格要求】：'+postDir:''}
请根据角色设定写一条小红书帖子。严格按以下格式输出，不得添加任何其他内容：
[IMG_PROMPT] 英文NovelAI生图提示词（描述配图：人物外貌/服装/场景/光线等，纯英文tag）
（空一行）
帖子正文（150字以内，符合角色性格，自然口语化，可带emoji，必须是完整的句子结尾）`
        }, {
          role: 'user', content: '请发一条符合你角色性格的小红书帖子。'
        }]
      })
    });
    const data = await resp.json();
    if (data.error) throw new Error(data.error.message || 'API错误');
    const raw = data.choices?.[0]?.message?.content?.trim() || '';
    if (!raw) {
      const reason = data.choices?.[0]?.finish_reason;
      throw new Error(reason ? 'AI未返回内容（finish_reason: ' + reason + '）' : 'AI未返回内容，请检查API配置');
    }

    // 逐行提取 [IMG_PROMPT] 行与正文，兼容 \r\n 和各种空行
    let imgPrompt = '';
    let postText = '';
    const rawLines = raw.split(/\r?\n/);
    const imgLineIdx = rawLines.findIndex(l => /\[IMG_PROMPT\]/i.test(l));
    if (imgLineIdx !== -1) {
      imgPrompt = rawLines[imgLineIdx].replace(/\[IMG_PROMPT\]\s*/i, '').trim();
      // 取 IMG_PROMPT 行之外的所有行，去掉开头空行后合并
      postText = rawLines
        .filter((_, i) => i !== imgLineIdx)
        .join('\n')
        .replace(/^\s*\n+/, '')   // 去掉开头多余空行
        .trim();
    }
    // 兜底：如果正文为空则用完整原始内容（去掉 IMG_PROMPT 行）
    if (!postText) postText = raw.replace(/^\[IMG_PROMPT\][^\n]*\n?/i, '').trim() || raw;

    // Step 2: 用与聊天模块相同的 generateNovelAIImage 生成图片
    // 该函数支持 V4/V4.5/V3 模型、正确解析 ZIP 和原始 PNG 响应
    let imgUrl = null;
    if (imgPrompt && S.settings.novelaiKey) {
      try {
        imgUrl = await generateNovelAIImage(char.id, imgPrompt);
      } catch(imgErr) {
        clog('warn', 'XHS 生图失败（不影响发帖）: ' + imgErr.message);
      }
    }

    XHS.posts.push({
      id: 'xhs_' + Date.now(),
      charId,
      text: postText,
      img: imgUrl || null,
      likes: Math.floor(Math.random()*80)+3,
      comments: [],
      ts: Date.now()
    });
    saveXHS();
    xhsSwitchTab('discover');
    xhsShowNPCNotify(`${char.name} 发布了新帖子`);
    // Trigger NPC comment from another bound char on the new char post
    const newPostIdx = XHS.posts.length - 1;
    setTimeout(() => xhsTriggerNPCComment(newPostIdx), 3000 + Math.random() * 3000);
  } catch(e) {
    clog('error', 'XHS char post error: ' + e.message);
    showToast('发帖失败：' + e.message);
  }
}

function xhsGetWbContext(char) {
  if (!char) return '';
  const wbIds = char.worldbook ? [char.worldbook] : [];
  const wbs = wbIds.map(id => S.worldbooks.find(w => w.id === id)).filter(Boolean);
  const texts = wbs.flatMap(wb => (wb.entries||[]).filter(e=>e.enabled!==false).map(e=>e.content)).join('\n');
  return texts.substring(0, 600);
}

function xhsShowNPCNotify(msg) {
  const el = document.getElementById('xhs-npc-notify');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('show'), 2500);
}

function xhsOpenSearch() {
  const overlay = document.getElementById('xhs-search-overlay');
  if (overlay) { overlay.style.display = 'flex'; setTimeout(() => document.getElementById('xhs-search-input')?.focus(), 100); }
}
function xhsCloseSearch() {
  const overlay = document.getElementById('xhs-search-overlay');
  if (overlay) overlay.style.display = 'none';
}
function xhsDoSearch() {
  const q = document.getElementById('xhs-search-input')?.value?.trim().toLowerCase();
  const grid = document.getElementById('xhs-search-grid');
  if (!grid) return;
  const results = q ? XHS.posts.filter(p => (p.text||'').toLowerCase().includes(q)) : XHS.posts;
  if (results.length === 0) {
    grid.innerHTML = `<div style="text-align:center;padding:40px;color:#aaa;grid-column:1/-1;">无搜索结果</div>`;
    return;
  }
  grid.innerHTML = results.map(p => {
    const idx = XHS.posts.indexOf(p);
    const char = p.charId ? S.chars.find(c => c.id === p.charId) : null;
    const name = p.isUser ? (XHS.user.name||'我') : (char?.name||'用户');
    return `<div class="xhs-card" onclick="xhsCloseSearch();xhsOpenDetail(${idx})">
      ${p.img ? `<img class="xhs-card-img" src="${escHtml(p.img)}" alt="" loading="lazy">` : `<div class="xhs-card-img loading"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#ccc" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></div>`}
      <div class="xhs-card-body">
        <div class="xhs-card-title">${escHtml((p.text||'').substring(0,50))}</div>
        <div class="xhs-card-footer"><span class="xhs-card-name">${escHtml(name)}</span><span class="xhs-card-likes">赞 ${p.likes||0}</span></div>
      </div>
    </div>`;
  }).join('');
}

function xhsShowShop() {
  const overlay = document.getElementById('xhs-shop-overlay');
  if (overlay) {
    overlay.style.display = 'flex';
    xhsRefreshShop();
    xhsRenderShopChars();
    // Ensure mode buttons are correctly styled on open
    xhsSetShopMode(xhsShopMode || 'to_char');
  }
}
function xhsCloseShop() {
  const overlay = document.getElementById('xhs-shop-overlay');
  if (overlay) overlay.style.display = 'none';
}

// ── AI商城：每次刷新由AI生成商品 ──
let xhsShopItems = [];
let xhsShopLoading = false;

async function xhsRefreshShop(searchQuery) {
  if (xhsShopLoading) return;
  if (!S.settings.apiKey || !S.settings.apiUrl) {
    // fallback static products
    xhsShopItems = [
      {id:'sp_f1',name:'❤️ 爱心糖果',desc:'甜甜的，送给Ta',price:10,emoji:'🍬',category:'零食'},
      {id:'sp_f2',name:'🌸 春日花束',desc:'满满心意的鲜花',price:28,emoji:'💐',category:'鲜花'},
      {id:'sp_f3',name:'☕ 手冲咖啡',desc:'充满咖啡香的早晨',price:18,emoji:'☕',category:'饮品'},
      {id:'sp_f4',name:'🧸 小熊玩偶',desc:'超可爱的陪伴',price:45,emoji:'🧸',category:'玩具'},
      {id:'sp_f5',name:'🍰 生日蛋糕',desc:'庆祝特别的日子',price:58,emoji:'🎂',category:'美食'},
      {id:'sp_f6',name:'🎮 游戏皮肤',desc:'超稀有限定',price:68,emoji:'🎮',category:'数码'},
    ];
    xhsRenderShopGrid(searchQuery);
    return;
  }
  const grid = document.getElementById('xhs-shop-grid');
  if (grid) grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:30px;color:#aaa;font-size:13px;">🛍️ ${searchQuery ? `正在搜索"${searchQuery}"相关商品…` : 'AI正在为你生成商品…'}</div>`;
  try {
    const baseUrl = S.settings.apiUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
    // Build user message: when searching, explicitly tell the model what to search for
    const userMsg = searchQuery
      ? `请在小红书商城帮我搜索并生成6个与"${searchQuery}"直接相关的商品，商品名称和描述必须紧扣"${searchQuery}"这个主题，不要生成无关商品。`
      : '请随机生成6个适合送给朋友的小红书商城商品，风格多样（食物、饰品、日用品、数码、文具、体验券等都可以）。';
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method:'POST', mode:'cors', credentials:'omit',
      headers:{'Content-Type':'application/json','Authorization':`Bearer ${S.settings.apiKey}`},
      body: JSON.stringify({
        model: S.settings.apiModel||'gpt-4o', max_tokens: 1000,
        messages:[{
          role:'system',
          content:`你是小红书商城的商品生成器。严格按照用户指定的主题生成商品，不得偏离主题。\n每个商品用一行输出，格式：emoji||商品名||简短描述（15字以内）||价格（数字，人民币）||分类\n例如：🧣||珊瑚绒围巾||冬日温暖必备||39||服饰\n只输出6行，不要编号、不要解释、不要其他任何内容。`
        },{role:'user',content: userMsg}]
      })
    });
    const data = await resp.json();
    const raw = data.choices?.[0]?.message?.content?.trim() || '';
    const lines = raw.split('\n').filter(l => l.includes('||'));
    xhsShopItems = lines.slice(0,6).map((line, i) => {
      const parts = line.split('||');
      return {
        id: 'ai_sp_' + Date.now() + '_' + i,
        emoji: parts[0]?.trim() || '🎁',
        name: parts[1]?.trim() || '神秘礼物',
        desc: parts[2]?.trim() || '精心挑选',
        price: parseInt(parts[3]?.trim()) || Math.floor(Math.random()*80)+10,
        category: parts[4]?.trim() || '好物'
      };
    });
    if (xhsShopItems.length === 0) throw new Error('no items');
  } catch(e) {
    xhsShopItems = [
      {id:'sp_fb1',name:'🌸 春日花束',desc:'满满心意的鲜花',price:28,emoji:'💐',category:'鲜花'},
      {id:'sp_fb2',name:'☕ 手冲咖啡',desc:'咖啡香的早晨',price:18,emoji:'☕',category:'饮品'},
      {id:'sp_fb3',name:'🧸 玩偶公仔',desc:'超可爱的陪伴',price:45,emoji:'🧸',category:'玩具'},
      {id:'sp_fb4',name:'🍫 手工巧克力',desc:'甜蜜的秘密',price:22,emoji:'🍫',category:'零食'},
      {id:'sp_fb5',name:'🌙 星空灯',desc:'浪漫满屋',price:39,emoji:'🌙',category:'家居'},
      {id:'sp_fb6',name:'📚 精美书签',desc:'读书人的礼物',price:8,emoji:'🔖',category:'文具'},
    ];
  }
  xhsShopLoading = false;
  xhsRenderShopGrid(searchQuery);
}

function xhsRenderShopGrid(searchQuery) {
  const grid = document.getElementById('xhs-shop-grid');
  if (!grid) return;
  const titleHtml = searchQuery
    ? `<div style="grid-column:1/-1;font-size:13px;color:#ff2442;font-weight:600;padding:2px 0 6px;">"${searchQuery}" 的相关商品</div>`
    : '';
  grid.innerHTML = titleHtml + xhsShopItems.map(item => `
    <div style="background:#fff;border-radius:14px;padding:14px;text-align:center;cursor:pointer;transition:transform 0.15s;box-shadow:0 1px 6px rgba(0,0,0,0.06);" onclick="xhsBuyItem('${item.id}')" onmousedown="this.style.transform='scale(0.95)'" onmouseup="this.style.transform=''">
      <div style="font-size:36px;margin-bottom:6px;">${item.emoji}</div>
      <div style="font-size:13px;font-weight:700;color:#222;margin-bottom:3px;">${escHtml(item.name)}</div>
      <div style="font-size:11px;color:#888;margin-bottom:4px;">${escHtml(item.desc)}</div>
      <div style="font-size:10px;color:#ff2442;background:#fff0f2;border-radius:10px;padding:2px 6px;display:inline-block;margin-bottom:6px;">${escHtml(item.category||'好物')}</div>
      <div style="background:linear-gradient(135deg,#ff2442,#ff6b6b);color:#fff;border-radius:16px;padding:5px 12px;font-size:12px;font-weight:600;">¥${item.price} 购买</div>
    </div>`).join('');
}

function xhsShopSearch() {
  const q = document.getElementById('xhs-shop-search-input')?.value?.trim();
  if (!q) { showToast('请输入搜索关键词'); return; }
  xhsRefreshShop(q);
}

let xhsShopTargetChar = null;
let xhsShopMode = 'to_char'; // 'to_char' or 'to_user'

function xhsRenderShopChars() {
  const wrap = document.getElementById('xhs-shop-char-sel');
  if (!wrap) return;
  const chars = S.chars.filter(c => XHS.boundChars.includes(c.id));
  if (chars.length === 0) { wrap.innerHTML = '<div style="font-size:12px;color:#aaa;">请先在设置中绑定角色</div>'; return; }
  wrap.innerHTML = chars.map(c => `
    <div id="xhs-shop-char-${c.id}" onclick="xhsSelectShopChar('${c.id}')" style="display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:20px;border:1.5px solid #ddd;background:#fff;cursor:pointer;font-size:12px;color:#666;transition:all 0.2s;">
      ${c.avatar?`<img src="${c.avatar}" style="width:16px;height:16px;border-radius:50%;object-fit:cover;">`:''}${escHtml(c.name)}
    </div>`).join('');
  if (chars.length > 0 && !xhsShopTargetChar) xhsSelectShopChar(chars[0].id);
}

function xhsSelectShopChar(charId) {
  xhsShopTargetChar = charId;
  document.querySelectorAll('[id^="xhs-shop-char-"]').forEach(el => {
    el.style.borderColor = el.id === 'xhs-shop-char-'+charId ? '#ff2442' : '#ddd';
    el.style.color = el.id === 'xhs-shop-char-'+charId ? '#ff2442' : '#666';
    el.style.background = el.id === 'xhs-shop-char-'+charId ? '#fff0f2' : '#fff';
  });
}

function xhsSetShopMode(mode) {
  xhsShopMode = mode;
  const toCharBtn = document.getElementById('xhs-shop-mode-tochar');
  const toUserBtn = document.getElementById('xhs-shop-mode-touser');
  const charSelWrap = document.getElementById('xhs-shop-char-sel-wrap');
  if (toCharBtn) { toCharBtn.style.background = mode==='to_char'?'#ff2442':'#eee'; toCharBtn.style.color = mode==='to_char'?'#fff':'#666'; }
  if (toUserBtn) { toUserBtn.style.background = mode==='to_user'?'#ff2442':'#eee'; toUserBtn.style.color = mode==='to_user'?'#fff':'#666'; }
  if (charSelWrap) charSelWrap.style.display = mode==='to_char'?'block':'none';
}

async function xhsBuyItem(itemId) {
  const item = xhsShopItems.find(i => i.id === itemId);
  if (!item) { showToast('商品不存在，请刷新重试'); return; }

  // 如果没有API Key，仍然允许"购买"，只是不触发角色反应
  const hasApi = S.settings.apiKey && S.settings.apiUrl;

  // 确保角色对话存在的辅助函数
  function ensureConv(charId) {
    let conv = S.convs.find(cv => cv.charId === charId);
    if (!conv) {
      conv = { charId, messages: [], ts: Date.now() };
      if (!S.convs) S.convs = [];
      S.convs.push(conv);
    }
    return conv;
  }

  if (xhsShopMode === 'to_user') {
    // 让角色送礼物给用户
    const chars = S.chars.filter(c => XHS.boundChars.includes(c.id));
    if (chars.length === 0) {
      // 没有绑定角色时直接提示购买成功
      showToast(`已购买 ${item.emoji} ${item.name}！`);
      return;
    }
    const char = chars[Math.floor(Math.random()*chars.length)];
    showToast(`${char.name} 正在给你送礼物…`);
    if (!hasApi) {
      const conv = ensureConv(char.id);
      conv.messages.push({role:'assistant',content:`[小红书商城 ${item.emoji} ${item.name}] 送给你啦！`,ts:Date.now()});
      saveState();
      showToast(`${char.name} 送了你 ${item.emoji}！去微信查看`);
      return;
    }
    try {
      const baseUrl = S.settings.apiUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
      const resp = await fetch(baseUrl + '/v1/chat/completions', {
        method:'POST', mode:'cors', credentials:'omit',
        headers:{'Content-Type':'application/json','Authorization':`Bearer ${S.settings.apiKey}`},
        body: JSON.stringify({
          model: S.settings.apiModel||'gpt-4o', max_tokens: 200,
          messages:[
            {role:'system',content:`你是「${char.name}」。角色设定：${(char.persona||'').substring(0,300)}。你在小红书商城给对方（用户）买了「${item.name}」（${item.desc}）作为礼物，用符合角色性格的方式表达送礼心情，自然口语化，60字以内。只输出内容。`},
            {role:'user',content:`请给我送这份礼物：${item.emoji} ${item.name}`}
          ]
        })
      });
      const data = await resp.json();
      const reaction = data.choices?.[0]?.message?.content?.trim() || `送给你啦！${item.emoji}`;
      const conv = ensureConv(char.id);
      conv.messages.push({role:'assistant',content:`[小红书商城 ${item.emoji} ${item.name}] ${reaction}`,ts:Date.now()});
      saveState();
      showToast(`${char.name} 送了你 ${item.emoji}！去微信查看`);
    } catch(e) {
      const conv = ensureConv(char.id);
      conv.messages.push({role:'assistant',content:`[小红书商城 ${item.emoji} ${item.name}] 送给你啦！`,ts:Date.now()});
      saveState();
      showToast(`${char.name} 送了你 ${item.emoji}！去微信查看`);
    }
    return;
  }

  // to_char mode: 用户购买商品送给角色
  const chars = S.chars.filter(c => XHS.boundChars.includes(c.id));
  // 如果没选角色但有绑定角色，自动选第一个
  if (!xhsShopTargetChar && chars.length > 0) {
    xhsSelectShopChar(chars[0].id);
  }
  if (!xhsShopTargetChar) {
    showToast('请先绑定并选择一个角色');
    return;
  }
  const char = S.chars.find(c => c.id === xhsShopTargetChar);
  if (!char) { showToast('角色不存在'); return; }
  showToast(`已购买 ${item.emoji} ${item.name}，正在送给 ${char.name}…`);
  if (!hasApi) {
    const conv = ensureConv(char.id);
    conv.messages.push({role:'assistant',content:`[收到礼物 ${item.emoji} ${item.name}] 谢谢你送我礼物！`,ts:Date.now()});
    saveState();
    showToast(`${char.name} 收到了 ${item.emoji}！去微信查看`);
    return;
  }
  try {
    const baseUrl = S.settings.apiUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method:'POST', mode:'cors', credentials:'omit',
      headers:{'Content-Type':'application/json','Authorization':`Bearer ${S.settings.apiKey}`},
      body: JSON.stringify({
        model: S.settings.apiModel||'gpt-4o', max_tokens: 200,
        messages:[
          {role:'system',content:`你是「${char.name}」。角色设定：${(char.persona||'').substring(0,300)}。有人在小红书商城给你买了礼物「${item.name}」（${item.desc}），用符合角色性格的方式回应，60字以内，自然口语化。只输出内容。`},
          {role:'user',content:`我在小红书商城给你送了一份礼物：${item.emoji} ${item.name}！`}
        ]
      })
    });
    const data = await resp.json();
    const reaction = data.choices?.[0]?.message?.content?.trim() || `谢谢你送我 ${item.emoji}！`;
    const conv = ensureConv(char.id);
    conv.messages.push({role:'assistant',content:`[收到礼物 ${item.emoji} ${item.name}] ${reaction}`,ts:Date.now()});
    saveState();
    showToast(`${char.name} 收到了礼物！去微信查看`);
  } catch(e) {
    const conv = ensureConv(char.id);
    conv.messages.push({role:'assistant',content:`[收到礼物 ${item.emoji} ${item.name}] 谢谢你送我礼物！`,ts:Date.now()});
    saveState();
    showToast(`${char.name} 收到了 ${item.emoji}！去微信查看`);
  }
}

function xhsShowMessages() {
  const overlay = document.getElementById('xhs-msg-overlay');
  if (overlay) {
    overlay.style.display = 'flex';
    const myId = document.getElementById('xhs-my-id-display');
    if (myId) myId.textContent = XHS.user.xiaohongshuId || '（请先在我的页面设置小红书号）';
  }
}
function xhsCloseMessages() {
  const overlay = document.getElementById('xhs-msg-overlay');
  if (overlay) overlay.style.display = 'none';
  xhsCloseDM();
}
const XHS_DM = { peerId: null, messages: [] };
function xhsStartChat() {
  const targetId = document.getElementById('xhs-msg-target-id')?.value?.trim();
  if (!targetId) { showToast('请输入对方小红书号'); return; }
  if (!XHS.user.xiaohongshuId) { showToast('请先在"我的"页面设置你的小红书号'); return; }
  XHS_DM.peerId = targetId;
  XHS_DM.messages = [];
  const dmView = document.getElementById('xhs-dm-view');
  const msgList = document.getElementById('xhs-msg-list');
  if (dmView) { dmView.style.display = 'flex'; }
  if (msgList) { msgList.style.display = 'none'; }
  const title = document.getElementById('xhs-dm-title');
  if (title) title.textContent = `与 ${targetId} 的私信`;
  xhsRenderDMMessages();
  // Try to connect via PeerJS using the xiaohongshuId as peer ID
  if (typeof myPeer !== 'undefined' && myPeer && !myPeer.destroyed) {
    try {
      // Peer ID is the xiaohongshuId directly
      const conn = myPeer.connect('xhs-dm-' + targetId);
      conn.on('open', () => {
        XHS_DM.conn = conn;
        showToast('已与对方建立连接');
      });
      conn.on('data', data => {
        if (data.type === 'xhs-dm') {
          XHS_DM.messages.push({from: targetId, text: data.text, ts: Date.now()});
          xhsRenderDMMessages();
        }
      });
      conn.on('error', () => { showToast('连接失败，请确认对方小红书号正确且在线'); });
    } catch(e) { showToast('连接失败：' + e.message); }
  } else {
    showToast('离线模式：消息仅本地显示');
  }
}
function xhsCloseDM() {
  const dmView = document.getElementById('xhs-dm-view');
  const msgList = document.getElementById('xhs-msg-list');
  if (dmView) dmView.style.display = 'none';
  if (msgList) msgList.style.display = 'block';
  XHS_DM.conn = null;
}
function xhsSendDM() {
  const input = document.getElementById('xhs-dm-input');
  const text = input?.value?.trim();
  if (!text) return;
  XHS_DM.messages.push({from:'me', text, ts:Date.now()});
  if (input) input.value = '';
  // Send via PeerJS if connected
  if (XHS_DM.conn) {
    try { XHS_DM.conn.send({type:'xhs-dm', text, fromId: XHS.user.xiaohongshuId}); }
    catch(e) {}
  }
  xhsRenderDMMessages();
}
function xhsRenderDMMessages() {
  const container = document.getElementById('xhs-dm-messages');
  if (!container) return;
  if (XHS_DM.messages.length === 0) {
    container.innerHTML = '<div style="text-align:center;color:#aaa;font-size:12px;padding:20px;">还没有消息，发送第一条吧！</div>';
    return;
  }
  container.innerHTML = XHS_DM.messages.map(m => `
    <div style="display:flex;justify-content:${m.from==='me'?'flex-end':'flex-start'};">
      <div style="max-width:75%;padding:8px 12px;border-radius:${m.from==='me'?'16px 4px 16px 16px':'4px 16px 16px 16px'};background:${m.from==='me'?'#ff2442':'#fff'};color:${m.from==='me'?'#fff':'#222'};font-size:13px;line-height:1.5;box-shadow:0 1px 4px rgba(0,0,0,0.1);">
        ${escHtml(m.text)}
      </div>
    </div>`).join('');
  container.scrollTop = container.scrollHeight;
}

// Settings
function xhsOpenSettings() {
  const overlay = document.getElementById('xhs-settings-overlay');
  if (overlay) { overlay.style.display = 'flex'; xhsRenderSettings(); }
}
function xhsCloseSettings() {
  const overlay = document.getElementById('xhs-settings-overlay');
  if (overlay) overlay.style.display = 'none';
}
function xhsRenderSettings() {
  // Bind chars
  const bindList = document.getElementById('xhs-settings-bind-list');
  if (bindList) {
    if (S.chars.length === 0) {
      bindList.innerHTML = '<div style="font-size:12px;color:#aaa;">暂无角色，请先在微信中创建角色</div>';
    } else {
      bindList.innerHTML = S.chars.map(c => {
        const bound = XHS.boundChars.includes(c.id);
        return `<div id="xhs-sbind-${c.id}" onclick="xhsToggleBindChar('${c.id}',this)" style="display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:20px;border:1.5px solid ${bound?'#ff2442':'#ddd'};background:${bound?'#fff0f2':'#fff'};cursor:pointer;font-size:12px;color:${bound?'#ff2442':'#666'};">
          ${c.avatar?`<img src="${c.avatar}" style="width:18px;height:18px;border-radius:50%;object-fit:cover;">`:''}
          ${escHtml(c.name)}${bound?' ✓':''}
        </div>`;
      }).join('');
    }
  }
  // Auto post toggle
  const toggle = document.getElementById('xhs-auto-toggle');
  const knob = document.getElementById('xhs-auto-knob');
  const on = XHS.autoPost || false;
  if (toggle) toggle.style.background = on ? '#ff2442' : '#ddd';
  if (knob) knob.style.left = on ? '20px' : '2px';
  // Auto post chars
  const autoList = document.getElementById('xhs-auto-chars-list');
  if (autoList) {
    const bound = S.chars.filter(c => XHS.boundChars.includes(c.id));
    if (bound.length === 0) { autoList.innerHTML = '<div style="font-size:12px;color:#aaa;">请先绑定角色</div>'; }
    else {
      autoList.innerHTML = bound.map(c => {
        const sel = (XHS.autoPostChars||[]).includes(c.id);
        return `<div id="xhs-auto-char-${c.id}" onclick="xhsToggleAutoChar('${c.id}')" style="display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:20px;border:1.5px solid ${sel?'#ff2442':'#ddd'};background:${sel?'#fff0f2':'#fff'};cursor:pointer;font-size:12px;color:${sel?'#ff2442':'#666'};">
          ${c.avatar?`<img src="${c.avatar}" style="width:16px;height:16px;border-radius:50%;object-fit:cover;">`:''}
          ${escHtml(c.name)}${sel?' ✓':''}
        </div>`;
      }).join('');
    }
  }
  // NPC toggle
  const npcToggle = document.getElementById('xhs-npc-toggle');
  const npcKnob = document.getElementById('xhs-npc-knob');
  const npcOn = XHS.npcEnabled || false;
  if (npcToggle) npcToggle.style.background = npcOn ? '#ff2442' : '#ddd';
  if (npcKnob) npcKnob.style.left = npcOn ? '20px' : '2px';

  // Char post directions
  const dirList = document.getElementById('xhs-char-directions-list');
  if (dirList) {
    const bound = S.chars.filter(c => XHS.boundChars.includes(c.id));
    if (bound.length === 0) {
      dirList.innerHTML = '<div style="font-size:12px;color:#aaa;">请先绑定角色</div>';
    } else {
      dirList.innerHTML = bound.map(c => {
        const dir = (XHS.charPostDirections||{})[c.id] || '';
        return `<div style="border:1px solid #f0f0f0;border-radius:10px;padding:10px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:7px;">
            ${c.avatar?`<img src="${c.avatar}" style="width:26px;height:26px;border-radius:50%;object-fit:cover;">`:`<div style="width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,#ff8fa3,#ff2442);display:flex;align-items:center;justify-content:center;font-size:12px;color:#fff;">${(c.name||'?')[0]}</div>`}
            <span style="font-size:13px;font-weight:700;color:#222;">${escHtml(c.name)}</span>
          </div>
          <textarea id="xhs-dir-${c.id}" placeholder="例如：分享日常生活、美食探店、心情感悟…（留空则角色自由发挥）" style="width:100%;border:1px solid #e8e8e8;border-radius:8px;padding:8px;font-size:12px;font-family:var(--font);resize:none;outline:none;min-height:56px;background:#fafafa;" rows="2">${escHtml(dir)}</textarea>
          <button onclick="xhsSaveCharDirection('${c.id}')" style="margin-top:6px;padding:5px 14px;background:#ff2442;color:#fff;border:none;border-radius:8px;font-size:12px;cursor:pointer;font-family:var(--font);">保存</button>
        </div>`;
      }).join('');
    }
  }
}
function xhsToggleAutoPost() {
  XHS.autoPost = !XHS.autoPost;
  const toggle = document.getElementById('xhs-auto-toggle');
  const knob = document.getElementById('xhs-auto-knob');
  if (toggle) toggle.style.background = XHS.autoPost ? '#ff2442' : '#ddd';
  if (knob) knob.style.left = XHS.autoPost ? '20px' : '2px';
  saveXHS();
  if (XHS.autoPost) xhsStartAutoPost();
  showToast(XHS.autoPost ? '自动发帖已启用' : '自动发帖已关闭');
}
function xhsToggleAutoChar(charId) {
  if (!XHS.autoPostChars) XHS.autoPostChars = [];
  const idx = XHS.autoPostChars.indexOf(charId);
  if (idx === -1) XHS.autoPostChars.push(charId);
  else XHS.autoPostChars.splice(idx, 1);
  saveXHS();
  const sel = XHS.autoPostChars.includes(charId);
  const el = document.getElementById('xhs-auto-char-'+charId);
  if (el) {
    el.style.borderColor = sel ? '#ff2442' : '#ddd';
    el.style.color = sel ? '#ff2442' : '#666';
    el.style.background = sel ? '#fff0f2' : '#fff';
    el.innerHTML = el.innerHTML.replace(' ✓','') + (sel?' ✓':'');
  }
}
function xhsToggleNPC() {
  XHS.npcEnabled = !XHS.npcEnabled;
  const toggle = document.getElementById('xhs-npc-toggle');
  const knob = document.getElementById('xhs-npc-knob');
  if (toggle) toggle.style.background = XHS.npcEnabled ? '#ff2442' : '#ddd';
  if (knob) knob.style.left = XHS.npcEnabled ? '20px' : '2px';
  saveXHS();
  showToast(XHS.npcEnabled ? 'NPC评论已启用' : 'NPC评论已关闭');
}

function xhsSaveCharDirection(charId) {
  if (!XHS.charPostDirections) XHS.charPostDirections = {};
  const val = document.getElementById('xhs-dir-' + charId)?.value?.trim() || '';
  XHS.charPostDirections[charId] = val;
  saveXHS();
  showToast('已保存');
}

// Auto-post timer for bound chars (if enabled in settings)
// Enforces minimum 2-minute gap between posts
let xhsLastAutoPostTime = 0;
function xhsStartAutoPost() {
  if (XHS._autoTimer) clearInterval(XHS._autoTimer);
  XHS._autoTimer = setInterval(async () => {
    if (!XHS.autoPost) return;
    const eligibleChars = (XHS.autoPostChars||[]).filter(id => XHS.boundChars.includes(id));
    if (eligibleChars.length === 0) return;
    const now = Date.now();
    if (now - xhsLastAutoPostTime < 2 * 60 * 1000) return; // enforce 2 min gap
    xhsLastAutoPostTime = now;
    const charId = eligibleChars[Math.floor(Math.random() * eligibleChars.length)];
    await xhsDoCharPost(charId);
  }, 30 * 1000); // check every 30s, post at most every 2min
}
// Start auto-post if previously enabled
if (XHS.autoPost) xhsStartAutoPost();

