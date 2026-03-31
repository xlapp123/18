// ==================== MUSIC APP (Premium Redesign) ====================
let _musicCurrentView = 'list';
let _musicSearchTimer = null;

function switchMusicView(view) {
  _musicCurrentView = view;
  ['search','list','player'].forEach(v => {
    const el = document.getElementById('music-view-' + v);
    const tab = document.getElementById('mtab-' + v);
    if (el) el.style.display = 'none';
    if (tab) { tab.style.color = 'rgba(255,255,255,0.5)'; tab.style.borderBottomColor = 'transparent'; }
  });
  const active = document.getElementById('music-view-' + view);
  if (active) active.style.display = view === 'list' ? 'flex' : 'block';
  const activeTab = document.getElementById('mtab-' + view);
  if (activeTab) { activeTab.style.color = '#fff'; activeTab.style.borderBottomColor = 'var(--primary)'; }
  if (view === 'player') renderMusicPlayer();
  if (view === 'list') renderMusic();
}

function musicSearchDebounce() {
  const inp = document.getElementById('music-search-input');
  const clear = document.getElementById('music-search-clear');
  if (clear) clear.style.display = inp && inp.value ? 'block' : 'none';
  clearTimeout(_musicSearchTimer);
  if (inp && inp.value.trim().length > 0) {
    _musicSearchTimer = setTimeout(doMusicSearch, 600);
  }
}

function clearMusicSearch() {
  const inp = document.getElementById('music-search-input');
  if (inp) inp.value = '';
  const clear = document.getElementById('music-search-clear');
  if (clear) clear.style.display = 'none';
  const res = document.getElementById('music-search-results');
  if (res) res.innerHTML = '';
  const status = document.getElementById('music-search-status');
  if (status) { status.style.display = 'block'; status.textContent = '输入歌曲名或歌手名按回车搜索'; }
  switchMusicView('list');
}

// ======================================================
// 多引擎音乐搜索：支持 Jamendo / 网易云 / QQ音乐 / 全网资源
// ======================================================

// Jamendo 公开 client_id（官方开发者示例 key，免费无需注册）
const _JAMENDO_ID = '8b6a1536';

// 来源标签配置（用于结果徽章）
const _SOURCE_BADGE = {
  jamendo: { text: '完整', bg: 'rgba(79,184,176,0.2)',  color: 'rgba(79,184,176,0.95)' },
  itunes:  { text: '试听', bg: 'rgba(255,184,0,0.2)',   color: 'rgba(255,200,80,0.95)' },
  netease: { text: '网易云', bg: 'rgba(198,44,44,0.2)', color: 'rgba(220,80,80,0.95)'  },
  qq:      { text: 'QQ音乐', bg: 'rgba(50,120,230,0.2)',color: 'rgba(80,150,255,0.95)' },
  deezer:  { text: '试听', bg: 'rgba(160,80,220,0.2)',  color: 'rgba(190,130,255,0.95)'},
  gesong:  { text: '免费MP3', bg: 'rgba(40,180,100,0.2)', color: 'rgba(60,200,120,0.95)'},
  gequhai: { text: '歌曲海', bg: 'rgba(40,180,100,0.2)', color: 'rgba(60,200,120,0.95)'},
};

// --- Jamendo 搜索：返回完整 MP3 + 专辑封面 ---
async function _jamendoSearch(query, limit = 20) {
  const url = `https://api.jamendo.com/v3.0/tracks/?client_id=${_JAMENDO_ID}` +
    `&format=json&limit=${limit}` +
    `&search=${encodeURIComponent(query)}` +
    `&include=musicinfo&audioformat=mp31&imagesize=600`;
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!r.ok) return [];
    const data = await r.json();
    if (!data || !Array.isArray(data.results)) return [];
    return data.results
      .filter(t => t.audio)
      .map(t => ({
        title: t.name || '',
        artist: t.artist_name || '',
        album: t.album_name || '',
        cover: t.album_image || '',
        url: t.audio,
        duration: t.duration || 0,
        source: 'jamendo'
      }));
  } catch(e) {
    console.log('[Jamendo search error]', e);
    return [];
  }
}

// --- iTunes 搜索：30秒预览兜底 ---
async function _iTunesSearch(query, limit = 15) {
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&entity=song&limit=${limit}&country=US`;
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!r.ok) return [];
    const data = await r.json();
    if (!data || !Array.isArray(data.results)) return [];
    return data.results
      .filter(item => item.previewUrl)
      .map(item => ({
        title: item.trackName || '',
        artist: item.artistName || '',
        album: item.collectionName || '',
        cover: (item.artworkUrl100 || '').replace('100x100bb', '600x600bb').replace('100x100', '600x600'),
        url: item.previewUrl,
        duration: Math.round((item.trackTimeMillis || 30000) / 1000),
        source: 'itunes'
      }));
  } catch(e) {
    console.log('[iTunes search error]', e);
    return [];
  }
}

// --- Deezer 搜索：30秒预览，覆盖中文流行曲目 ---
async function _deezerSearch(query, limit = 15) {
  const url = `https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=${limit}&output=jsonp`;
  try {
    // Deezer 支持 JSONP，用 fetch + eval 解析
    const cbName = '_dz_' + Date.now();
    const cbUrl  = `https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=${limit}&output=jsonp&callback=${cbName}`;
    const data = await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const timer = setTimeout(() => { script.remove(); reject(new Error('timeout')); }, 10000);
      window[cbName] = (d) => { clearTimeout(timer); script.remove(); delete window[cbName]; resolve(d); };
      script.onerror = () => { clearTimeout(timer); script.remove(); reject(new Error('load error')); };
      script.src = cbUrl;
      document.head.appendChild(script);
    });
    if (!data || !Array.isArray(data.data)) return [];
    return data.data
      .filter(t => t.preview)
      .map(t => ({
        title: t.title || '',
        artist: t.artist?.name || '',
        album: t.album?.title || '',
        cover: t.album?.cover_medium || t.album?.cover || '',
        url: t.preview,
        duration: t.duration || 30,
        source: 'deezer'
      }));
  } catch(e) {
    console.log('[Deezer search error]', e);
    return [];
  }
}

// --- 网易云音乐搜索 ---
// 使用多个公开 NeteaseCloudMusicApi 实例，自动故障转移
const _NETEASE_APIS = [
  'https://netease-cloud-music-api-five-chi.vercel.app',
  'https://netease-cloud-music-api-ljc.vercel.app',
  'https://netease-cloud-music-api-pi-sage.vercel.app',
];

async function _neteaseSearch(query, limit = 20) {
  for (const base of _NETEASE_APIS) {
    try {
      const r = await fetch(
        `${base}/search?keywords=${encodeURIComponent(query)}&limit=${limit}&type=1`,
        { signal: AbortSignal.timeout(9000) }
      );
      if (!r.ok) continue;
      const data = await r.json();
      if (data.code !== 200 || !data.result?.songs?.length) continue;

      return data.result.songs.map(s => {
        // 封面：优先用 picUrl，再用 pic 数字 id 拼接
        const picUrl = s.album?.picUrl || '';
        const picId = s.album?.pic || s.album?.picId || '';
        const cover = picUrl || (picId ? `https://p2.music.126.net/${picId}_0.jpg` : '');
        const songId = String(s.id);
        // 使用公开第三方 API 节点获取真实播放链接（避免 music.163.com 直链 403）
        const url = `${base}/song/url?id=${songId}&br=128000`;
        return {
          title: s.name || '',
          artist: (s.artists || []).map(a => a.name).join(' / '),
          album: s.album?.name || '',
          cover,
          url,          // 将在播放时解析为真实 MP3 地址
          duration: Math.round((s.duration || 0) / 1000),
          source: 'netease',
          id: songId,
          _neteaseBase: base  // 记录来源 API 节点，播放时使用
        };
      });
    } catch(e) {
      console.log('[Netease API error]', base, e.message);
    }
  }
  // 所有 API 失败时返回空
  console.log('[Netease] 所有API节点均不可用');
  return [];
}

// --- QQ音乐搜索 ---
// 主力：vvhan 聚合接口（返回单首最匹配曲目）
// 备用：Deezer 兜底
async function _qqSearch(query, limit = 20) {
  const results = [];

  // 方案1：vvhan 单曲 API（精准匹配）
  try {
    const r = await fetch(
      `https://api.vvhan.com/api/music?type=qq&msg=${encodeURIComponent(query)}`,
      { signal: AbortSignal.timeout(8000) }
    );
    if (r.ok) {
      const d = await r.json();
      if (d.code === 200 && d.data?.url) {
        results.push({
          title: d.data.name || query,
          artist: d.data.author || '',
          cover: d.data.pic || '',
          url: d.data.url,
          duration: 0,
          source: 'qq'
        });
      }
    }
  } catch(e) { console.log('[QQ vvhan error]', e.message); }

  // 方案2：尝试另一个聚合搜索，返回多条结果
  if (results.length < 3) {
    try {
      const r2 = await fetch(
        `https://api.vvhan.com/api/music/search?keyword=${encodeURIComponent(query)}&type=qq&limit=${limit}`,
        { signal: AbortSignal.timeout(8000) }
      );
      if (r2.ok) {
        const d2 = await r2.json();
        const list = Array.isArray(d2.data) ? d2.data : [];
        for (const s of list) {
          if (!s.url) continue;
          const key = ((s.name || s.songname || '') + '|' + (s.author || s.singer || '')).toLowerCase();
          if (results.some(r => (r.title + '|' + r.artist).toLowerCase() === key)) continue;
          results.push({
            title: s.name || s.songname || '',
            artist: s.author || s.singer || '',
            album: s.album || '',
            cover: s.pic || s.cover || '',
            url: s.url,
            duration: 0,
            source: 'qq'
          });
        }
      }
    } catch(e) { console.log('[QQ search2 error]', e.message); }
  }

  // 方案3：Deezer 兜底，保证有结果可播放
  if (results.length === 0) {
    const dz = await _deezerSearch(query, 10);
    results.push(...dz);
  }

  return results.slice(0, limit);
}

// --- 合并去重，完整曲优先 ---
function _mergeMusicResults(...lists) {
  const seen = new Set();
  const out = [];
  for (const list of lists) {
    for (const s of list) {
      const key = (s.title + '|' + s.artist).toLowerCase();
      if (!seen.has(key)) { seen.add(key); out.push(s); }
    }
  }
  return out;
}

// ======================================================
// --- 歌曲海 (gequhai.com) 搜索 ---
// 接口流程（已通过 Python 爬虫验证）：
//   1. GET  https://www.gequhai.com/s/{keyword}
//      → HTML 表格，每行含 <a href="/play/{id}">歌名</a> 和 <td>歌手</td>
//   2. GET  https://www.gequhai.com/play/{id}
//      → 原始 HTML 中包含 JS 变量 play_id = '...' 和 cover img
//   3. POST https://www.gequhai.com/api/music  body: id={play_id}
//      → JSON 返回 { url: "...mp3..." } 即真实播放地址
// 浏览器跨域：通过多个 CORS 代理转发，POST 用 allorigins POST 接口。
// ======================================================

// CORS GET 代理列表（按优先级）
const _GH_GET_PROXIES = [
  'https://api.allorigins.win/raw?url=',
  'https://corsproxy.io/?',
  'https://api.codetabs.com/v1/proxy?quest='
];

// 通用代理 GET 请求
async function _ghGet(url, timeout = 12000) {
  for (const proxy of _GH_GET_PROXIES) {
    try {
      const r = await fetch(proxy + encodeURIComponent(url), {
        signal: AbortSignal.timeout(timeout),
        headers: { 'Accept': 'text/html,application/json,*/*' }
      });
      if (r.ok) {
        const text = await r.text();
        if (text && text.length > 100) return text; // 非空响应
      }
    } catch(e) { /* 继续尝试下一个代理 */ }
  }
  return null;
}

// 通过 allorigins POST 接口（唯一支持代理 POST 的方案）
async function _ghPost(url, bodyStr, timeout = 10000) {
  // allorigins 支持把整个请求（含 method/body）编码后转发
  // 方案：用 allorigins /post 端点 或 直接用 GET 把 body 放 query（不标准但有效）
  // 实测：gequhai /api/music 也接受 GET ?id=xxx（与 POST 等价）
  try {
    // 优先直接 GET 方式调用（等价于 POST params）
    const getUrl = url + (url.includes('?') ? '&' : '?') + bodyStr;
    const text = await _ghGet(getUrl, timeout);
    if (text) return text;
  } catch(e) {}

  // 备用：通过 allorigins /post 代理 POST
  try {
    const r = await fetch(
      `https://api.allorigins.win/post?url=${encodeURIComponent(url)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: bodyStr,
        signal: AbortSignal.timeout(timeout)
      }
    );
    if (r.ok) return await r.text();
  } catch(e) {}
  return null;
}

async function _gequhaiSearch(query, limit = 15) {
  // Step 1：获取搜索结果页 HTML
  const searchUrl = `https://www.gequhai.com/s/${encodeURIComponent(query)}`;
  const html = await _ghGet(searchUrl);
  if (!html) { console.log('[gequhai] 搜索页面获取失败'); return []; }

  // Step 2：解析歌曲列表
  // 搜索结果是 HTML 表格，结构：
  //   <tr><td>序号</td><td><a href="/play/553">青花瓷</a></td><td>周杰伦</td></tr>
  // 用宽松正则匹配 /play/数字 链接 + 后续 td 的文本
  const rows = [];
  // 先提取所有 /play/{id} href
  const linkReg = /href="\/play\/(\d+)"[^>]*>([^<]+)<\/a>/gi;
  // 提取每个 <tr> 行
  const trReg = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  let trMatch;
  while ((trMatch = trReg.exec(html)) !== null && rows.length < limit) {
    const row = trMatch[1];
    const linkM = /href="\/play\/(\d+)"[^>]*>\s*([^<]+?)\s*<\/a>/i.exec(row);
    if (!linkM) continue;
    const playId = linkM[1];
    const title = linkM[2].trim();
    // 第三个 td 是歌手
    const tds = row.match(/<td[^>]*>([\s\S]*?)<\/td>/gi) || [];
    let artist = '';
    if (tds.length >= 3) {
      artist = tds[2].replace(/<[^>]+>/g, '').trim();
    } else if (tds.length === 2) {
      artist = tds[1].replace(/<[^>]+>/g, '').trim();
    }
    if (title && playId) rows.push({ playId, title, artist });
  }

  if (rows.length === 0) {
    console.log('[gequhai] HTML 解析无结果，原始长度=', html.length, '，片段=', html.substring(0, 300));
    return [];
  }
  console.log('[gequhai] 找到', rows.length, '条结果');

  // Step 3：并发解析前 6 首的 MP3 地址
  const topRows = rows.slice(0, Math.min(6, rows.length));
  const songs = await Promise.all(topRows.map(row => _gequhaiResolveSong(row)));
  const valid = songs.filter(s => s && s.url);
  console.log('[gequhai] 成功解析', valid.length, '首可播放歌曲');
  return valid;
}

async function _gequhaiResolveSong(row) {
  try {
    // Step A：获取详情页，提取 play_id 和封面
    const detailUrl = `https://www.gequhai.com/play/${row.playId}`;
    const detailHtml = await _ghGet(detailUrl);
    if (!detailHtml) { console.log('[gequhai] 详情页失败 id=', row.playId); return null; }

    // play_id 在原始 HTML 的 <script> 块中：play_id = 'xxxxxx'
    // 多种可能的格式：play_id = '...', play_id="...", var play_id='...'
    const pidMatch = detailHtml.match(/play_id\s*=\s*['"]([^'"]{4,})['"]/);
    if (!pidMatch) {
      console.log('[gequhai] 未找到 play_id，id=', row.playId, '片段=', detailHtml.substring(0, 500));
      return null;
    }
    const play_id = pidMatch[1].trim();
    console.log('[gequhai] play_id=', play_id, ' for', row.title);

    // 提取封面：<img src="https://..." alt="cover">
    let cover = '';
    const covM = detailHtml.match(/<img[^>]+alt="cover"[^>]*src="([^"]+)"/i)
      || detailHtml.match(/<img[^>]+src="(https?:\/\/[^"]+)"[^>]*alt="cover"/i);
    if (covM) cover = covM[1];

    // Step B：POST /api/music id={play_id} → JSON { url: "...mp3" }
    const apiBaseUrl = 'https://www.gequhai.com/api/music';
    const bodyStr = `id=${encodeURIComponent(play_id)}`;
    const apiResp = await _ghPost(apiBaseUrl, bodyStr);
    if (!apiResp) { console.log('[gequhai] api/music 无响应，play_id=', play_id); return null; }

    // 解析响应：可能是 JSON 或直接是 URL
    let mp3Url = '';
    const cleanResp = apiResp.trim();
    // 尝试解析 JSON
    if (cleanResp.startsWith('{') || cleanResp.startsWith('[')) {
      try {
        const json = JSON.parse(cleanResp);
        mp3Url = json.url || json.mp3 || json.data?.url || json.data?.mp3
          || json.music_url || json.play_url || json.src || '';
        // 有时 url 字段是数组
        if (Array.isArray(mp3Url)) mp3Url = mp3Url[0] || '';
      } catch(_) {}
    }
    // 若 JSON 解析失败，从响应文本中用正则提取 MP3 URL
    if (!mp3Url) {
      const urlMatch = cleanResp.match(/https?:\/\/[^\s"'<>\\]+\.mp3(?:[^\s"'<>\\]*)?/i);
      if (urlMatch) mp3Url = urlMatch[0];
    }

    if (!mp3Url) {
      console.log('[gequhai] 解析 MP3 地址失败，响应=', cleanResp.substring(0, 200));
      return null;
    }

    return {
      title: row.title,
      artist: row.artist || '',
      cover,
      url: mp3Url,
      duration: 0,
      source: 'gequhai',
      _playId: row.playId
    };
  } catch(e) {
    console.log('[gequhai resolve error]', row.playId, e.message);
    return null;
  }
}

// --- 全网资源：专用歌曲海 (gequhai.com) ---
// 仅使用歌曲海作为来源，海量高品质 MP3 免费下载
async function _allSearch(query) {
  const songs = await _gequhaiSearch(query, 15);
  return songs;
}

// 构建搜索结果行 HTML
function _buildMusicResultItem(s, i) {
  const badge = _SOURCE_BADGE[s.source] || _SOURCE_BADGE.itunes;
  const dStr = s.duration > 0
    ? `${Math.floor(s.duration/60)}:${String(s.duration%60).padStart(2,'0')}`
    : '';
  return `
  <div onclick="musicPlaySearchResult(${i})" style="display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer;border-bottom:1px solid rgba(255,255,255,0.04);transition:background 0.15s;" onmouseover="this.style.background='rgba(255,255,255,0.06)'" onmouseout="this.style.background='none'" id="msong-${i}">
    <div style="width:46px;height:46px;border-radius:10px;overflow:hidden;flex-shrink:0;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;">
      ${s.cover ? `<img src="${escHtml(s.cover)}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'">` : `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`}
    </div>
    <div style="flex:1;min-width:0;">
      <div style="font-size:13px;font-weight:600;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(s.title)}</div>
      <div style="font-size:11px;color:rgba(255,255,255,0.4);margin-top:2px;display:flex;gap:6px;align-items:center;">
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100px;">${escHtml(s.artist || '')}</span>
        ${dStr ? `<span style="flex-shrink:0;color:rgba(255,255,255,0.25);font-size:10px;">${escHtml(dStr)}</span>` : ''}
        <span style="flex-shrink:0;font-size:9px;background:${badge.bg};color:${badge.color};border-radius:3px;padding:1px 5px;">${badge.text}</span>
      </div>
    </div>
    <button onclick="event.stopPropagation();musicSaveSearchResult(${i})" style="background:none;border:1px solid rgba(255,255,255,0.2);border-radius:6px;color:rgba(255,255,255,0.5);font-size:10px;padding:3px 8px;cursor:pointer;flex-shrink:0;font-family:var(--font);">+歌单</button>
  </div>`;
}

async function doMusicSearch() {
  const inp = document.getElementById('music-search-input');
  const q = inp ? inp.value.trim() : '';
  if (!q) return;
  switchMusicView('search');
  const status = document.getElementById('music-search-status');
  const res = document.getElementById('music-search-results');
  if (res) res.innerHTML = '';

  const source = S.settings.musicSource || 'jamendo';
  const sourceNames = { jamendo: 'Jamendo', netease: '网易云音乐', qq: 'QQ音乐', all: '全网资源' };
  if (status) {
    status.style.display = 'block';
    status.textContent = `正在从 ${sourceNames[source] || source} 搜索「${q}」…`;
  }

  let songs = [];

  try {
    switch (source) {
      case 'netease': {
        songs = await _neteaseSearch(q, 20);
        if (songs.length === 0) {
          // 网易云 API 全部超时时给出提示并降级到 Deezer
          if (status) {
            status.style.display = 'block';
            status.textContent = '网易云音乐 API 暂时不可用，正在切换到备用资源…';
          }
          songs = await _deezerSearch(q, 15);
        }
        break;
      }
      case 'qq': {
        songs = await _qqSearch(q, 20);
        break;
      }
      case 'all': {
        if (status) {
          status.style.display = 'block';
          status.textContent = `正在搜索歌曲海「${q}」，解析播放地址中（约10-20秒）…`;
        }
        songs = await _allSearch(q);
        if (songs.length === 0 && status) {
          status.style.display = 'block';
          status.textContent = '歌曲海暂时无法访问（网络代理限制），请稍后重试或切换其他来源';
        }
        break;
      }
      default: { // jamendo (原默认)
        const [j, it] = await Promise.all([
          _jamendoSearch(q, 20),
          _iTunesSearch(q, 15)
        ]);
        songs = _mergeMusicResults(j, it);
        break;
      }
    }
  } catch(e) {
    console.log('[doMusicSearch error]', e);
  }

  if (songs.length === 0) {
    if (status) {
      status.style.display = 'block';
      status.textContent = '未找到相关歌曲，请尝试其他关键词或切换搜索来源';
    }
    return;
  }

  if (status) status.style.display = 'none';
  _musicSearchResults = songs;
  if (res) res.innerHTML = songs.map((s, i) => _buildMusicResultItem(s, i)).join('');
}

// Store search results temporarily for playback
let _musicSearchResults = [];

async function musicPlaySearchResult(idx) {
  const s = _musicSearchResults[idx];
  if (!s) { showToast('暂无可播放链接'); return; }

  const srcPrefix = { jamendo:'jm_', itunes:'it_', netease:'ne_', qq:'qq_', deezer:'dz_', gesong:'gs_', gequhai:'gh_' };
  let realUrl = s.url;
  if (s.source === 'netease' && s.id) {
    showToast('正在解析播放地址…');
    const bases = s._neteaseBase
      ? [s._neteaseBase, ..._NETEASE_APIS.filter(b => b !== s._neteaseBase)]
      : _NETEASE_APIS;
    for (const base of bases) {
      try {
        const r = await fetch(`${base}/song/url?id=${s.id}&br=128000`, { signal: AbortSignal.timeout(8000) });
        if (!r.ok) continue;
        const data = await r.json();
        const songUrl = data?.data?.[0]?.url;
        if (songUrl) { realUrl = songUrl; break; }
      } catch(e) { console.log('[Netease url resolve error]', e.message); }
    }
    if (!realUrl || realUrl === s.url) {
      // 降级到外链直链
      realUrl = `https://music.163.com/song/media/outer/url?id=${s.id}.mp3`;
    }
  }

  if (!realUrl) { showToast('暂无可播放链接'); return; }

  // 检查歌单中是否已有（按 id 或 url 匹配）
  const existing = S.musicList.findIndex(m => (s.source === 'netease' && s.id && m.id === prefix + s.id) || m.url === realUrl);
  let playIdx;
  if (existing >= 0) {
    // 如果已有的 url 已过期（网易云链接有时效），更新为新解析的地址
    if (s.source === 'netease' && S.musicList[existing].url !== realUrl) {
      S.musicList[existing].url = realUrl;
    }
    playIdx = existing;
  } else {
    const entryId = (s.source === 'netease' && s.id) ? prefix + s.id : prefix + Date.now();
    S.musicList.unshift({
      id: entryId,
      url: realUrl, title: s.title, artist: s.artist || '', cover: s.cover || '',
      source: s.source
    });
    playIdx = 0;
    try { await DexieKV.set('musicList', S.musicList); } catch(e) {}
    try { localStorage.setItem('musicList', JSON.stringify(S.musicList)); } catch(e) {}
  }
  playMusic(playIdx);
  switchMusicView('player');
}

async function musicSaveSearchResult(idx) {
  const s = _musicSearchResults[idx];
  if (!s) return;
  const existing = S.musicList.some(m => m.url === s.url);
  if (existing) { showToast('已在歌单中'); return; }

  const srcPrefix = { jamendo:'jm_', itunes:'it_', netease:'ne_', qq:'qq_', deezer:'dz_', gesong:'gs_', gequhai:'gh_' };
  const prefix = srcPrefix[s.source] || 'un_';

  S.musicList.push({
    id: prefix + Date.now(),
    url: s.url, title: s.title, artist: s.artist || '', cover: s.cover || '',
    source: s.source
  });
  try { await DexieKV.set('musicList', S.musicList); } catch(e) {}
  try { localStorage.setItem('musicList', JSON.stringify(S.musicList)); } catch(e) {}
  showToast('已加入我的歌单');
  const btn = document.querySelector(`#msong-${idx} button`);
  if (btn) { btn.textContent = '已加入'; btn.style.color = 'var(--primary)'; btn.disabled = true; }
}

function musicShowAddDialog() {
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">添加音乐</div>
    <div class="tabs" style="margin:-8px -8px 16px;">
      <button class="tab-btn active" onclick="switchMusicAddTab('url',this)">URL链接</button>
      <button class="tab-btn" onclick="switchMusicAddTab('file',this)">本地文件</button>
    </div>
    <div id="music-add-url">
      <label class="text-sm">音乐URL</label>
      <input id="new-music-url" class="input-field" placeholder="https://...mp3">
      <label class="text-sm mt8">标题</label>
      <input id="new-music-title" class="input-field" placeholder="歌曲名称">
      <label class="text-sm mt8">艺术家</label>
      <input id="new-music-artist" class="input-field" placeholder="艺术家名称">
      <label class="text-sm mt8">封面URL（可选）</label>
      <input id="new-music-cover" class="input-field" placeholder="封面图片URL">
      <button class="btn btn-primary full-width mt8" onclick="addMusicUrl()">添加</button>
    </div>
    <div id="music-add-file" style="display:none;">
      <button class="btn btn-secondary full-width" onclick="importMusicFile()">选择音频文件</button>
    </div>
  `);
}

function renderMusic() {
  const list = document.getElementById('music-list');
  if (!list) return;
  if (S.musicList.length === 0) {
    list.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:50px 20px;gap:16px;">
        <div style="width:72px;height:72px;border-radius:50%;background:rgba(255,255,255,0.05);display:flex;align-items:center;justify-content:center;">
          <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
        </div>
        <div style="color:rgba(255,255,255,0.3);font-size:14px;font-weight:600;">歌单为空</div>
        <div style="color:rgba(255,255,255,0.2);font-size:12px;text-align:center;line-height:1.6;">在上方搜索框搜索歌曲<br>或点击右上角 + 手动添加</div>
      </div>`;
    return;
  }
  list.innerHTML = S.musicList.map((m, i) => `
    <div onclick="playMusicAndSwitch(${i})" style="display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer;border-bottom:1px solid rgba(255,255,255,0.04);transition:background 0.15s;${S.currentMusicIdx === i ? 'background:rgba(79,184,176,0.08);' : ''}" onmouseover="this.style.background='rgba(255,255,255,0.05)'" onmouseout="this.style.background='${S.currentMusicIdx === i ? 'rgba(79,184,176,0.08)' : 'none'}'">
      <div style="width:46px;height:46px;border-radius:10px;overflow:hidden;flex-shrink:0;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;position:relative;">
        ${m.cover ? `<img src="${escHtml(m.cover)}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'">` : `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`}
        ${S.currentMusicIdx === i ? `<div style="position:absolute;inset:0;background:rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;"><div style="width:8px;height:8px;border-radius:50%;background:var(--primary);${S.musicPlaying ? 'animation:musicDot 0.8s ease-in-out infinite alternate;' : ''}"></div></div>` : ''}
      </div>
      <div style="flex:1;min-width:0;">
        <div style="font-size:13px;font-weight:${S.currentMusicIdx === i ? '700' : '500'};color:${S.currentMusicIdx === i ? 'var(--primary)' : '#fff'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(m.title)}</div>
        <div style="font-size:11px;color:rgba(255,255,255,0.35);margin-top:3px;display:flex;align-items:center;gap:5px;">
          <span>${escHtml(m.artist||'未知艺术家')}</span>
          ${m.isLocal ? '<span style="font-size:9px;background:rgba(79,184,176,0.2);color:rgba(79,184,176,0.8);border-radius:3px;padding:1px 4px;">本地</span>' : ''}
        </div>
      </div>
      ${m.isLocal ? `<button onclick="event.stopPropagation();editMusicInfo(${i})" style="background:none;border:1px solid rgba(255,255,255,0.15);color:rgba(255,255,255,0.4);font-size:10px;padding:3px 7px;border-radius:6px;cursor:pointer;flex-shrink:0;font-family:var(--font);margin-right:4px;">编辑</button>` : ''}
      <button onclick="event.stopPropagation();removeMusicItem(${i})" style="background:none;border:none;color:rgba(255,255,255,0.2);font-size:16px;cursor:pointer;padding:4px 6px;flex-shrink:0;" title="删除">×</button>
    </div>
  `).join('');
}

function playMusicAndSwitch(idx) {
  playMusic(idx);
  switchMusicView('player');
}

function removeMusicItem(idx) {
  if (S.currentMusicIdx === idx) {
    const audio = document.getElementById('audio-player');
    if (audio) { audio.pause(); audio.src = ''; }
    S.musicPlaying = false;
    S.currentMusicIdx = -1;
  } else if (S.currentMusicIdx > idx) {
    S.currentMusicIdx--;
  }
  S.musicList.splice(idx, 1);
  localStorage.setItem('musicList', JSON.stringify(S.musicList));
  renderMusic();
}

function renderMusicPlayer() {
  const m = S.currentMusicIdx >= 0 ? S.musicList[S.currentMusicIdx] : null;
  const player = document.getElementById('music-player-content');
  if (!player) return;
  if (!m) {
    player.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 20px;gap:16px;">
        <div style="width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,0.04);border:2px solid rgba(255,255,255,0.06);display:flex;align-items:center;justify-content:center;">
          <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1.2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
        </div>
        <div style="color:rgba(255,255,255,0.25);font-size:14px;">选择一首歌开始播放</div>
        <button onclick="switchMusicView('search')" style="background:rgba(79,184,176,0.15);border:1px solid rgba(79,184,176,0.3);color:var(--primary);border-radius:20px;padding:8px 20px;font-size:12px;cursor:pointer;font-family:var(--font);">去搜索歌曲</button>
      </div>`;
    return;
  }

  const audio = document.getElementById('audio-player');
  const isPlaying = S.musicPlaying;

  player.innerHTML = `
    <div class="vinyl-player-screen">
      <div class="vinyl-player-header">
        <div class="vinyl-player-title-block">
          <div class="vinyl-player-song-name">${escHtml(m.title)}</div>
          <div class="vinyl-player-artist-name">${escHtml(m.artist||'未知歌手')}</div>
        </div>
      </div>
      <div class="vinyl-disc-container" onclick="openMusicLyrics()" style="cursor:pointer;" title="点击查看歌词">
        <div class="vinyl-headphone"></div>
        <div class="vinyl-disc-outer ${isPlaying ? 'spinning' : ''}">
          <div class="vinyl-grooves"></div>
          <div class="vinyl-disc-art">
            ${m.cover
              ? `<img src="${escHtml(m.cover)}" alt="${escHtml(m.title)}">`
              : `<div style="width:100%;height:100%;background:linear-gradient(135deg,#3a5060,#1a2535);display:flex;align-items:center;justify-content:center;"><svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></div>`
            }
          </div>
        </div>
      </div>
      <div class="vinyl-controls-area">
        <div class="vinyl-progress-row">
          <span class="vinyl-progress-times" id="prog-cur">0:00</span>
          <div class="vinyl-progress-track" id="music-progress-bar" onclick="seekMusic(event)" ontouchstart="seekMusicTouchStart(event)" ontouchmove="seekMusicTouchMove(event)" ontouchend="seekMusicTouchEnd(event)">
            <div class="vinyl-progress-fill" id="progress-fill" style="width:0%;">
              <div class="vinyl-progress-dot"></div>
            </div>
          </div>
          <span class="vinyl-progress-times" id="prog-total">0:00</span>
        </div>
        <div class="vinyl-main-controls">
          <button class="vinyl-ctrl-btn ${S.musicShuffle ? 'active' : ''}" onclick="toggleMusicShuffle()" title="随机">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/></svg>
          </button>
          <button class="vinyl-ctrl-btn active" onclick="musicPrev()" title="上一首">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/></svg>
          </button>
          <button class="vinyl-play-big" id="main-play-btn" onclick="musicToggle()">
            ${isPlaying
              ? `<svg viewBox="0 0 24 24" width="26" height="26" fill="#fff"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`
              : `<svg viewBox="0 0 24 24" width="26" height="26" fill="#fff"><polygon points="5 3 19 12 5 21 5 3"/></svg>`}
          </button>
          <button class="vinyl-ctrl-btn active" onclick="musicNext()" title="下一首">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>
          </button>
          <button class="vinyl-ctrl-btn ${S.musicRepeat ? 'active' : ''}" onclick="toggleMusicRepeat()" title="循环">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>
          </button>
        </div>
      </div>
      <div class="vinyl-extra-btns">
        <button class="vinyl-extra-btn" onclick="openMusicLyrics()">查看歌词</button>
        ${m.id && m.id.startsWith('music_') ? `<button class="vinyl-extra-btn" onclick="editMusicInfo(${S.currentMusicIdx})">编辑信息</button>` : ''}
        <button class="vinyl-extra-btn" onclick="shareMusic()">分享</button>
      </div>
      <div class="vinyl-waveform" style="margin-top:14px;">
        ${Array.from({length:16},(_,i)=>`<div class="vinyl-wave-bar" style="${isPlaying ? `animation:vinylWaveAnim ${0.5+Math.random()*0.6}s ease-in-out ${Math.random()*0.4}s infinite alternate;` : ''}opacity:${isPlaying ? 0.6 : 0.2};"></div>`).join('')}
      </div>
      <div style="height:20px;"></div>
    </div>
  `;
}

function addMusic() { musicShowAddDialog(); }

// ==================== MUSIC LYRICS & INFO FUNCTIONS ====================

async function saveImportedMusicInfo(musicId) {
  const title = document.getElementById('edit-import-title')?.value?.trim();
  const artist = document.getElementById('edit-import-artist')?.value?.trim();
  const idx = S.musicList.findIndex(m => m.id === musicId);
  if (idx < 0) { closeModal(); renderMusic(); return; }
  if (title) S.musicList[idx].title = title;
  if (artist) S.musicList[idx].artist = artist;
  // Auto-match cover & lyrics via iTunes API
  if (title || artist) {
    const query = encodeURIComponent((title || '') + ' ' + (artist || '')).trim();
    try {
      const r = await fetch(`https://itunes.apple.com/search?term=${query}&media=music&entity=song&limit=1&country=US`);
      if (r.ok) {
        const data = await r.json();
        const hit = data.results && data.results[0];
        if (hit) {
          if (!S.musicList[idx].cover && hit.artworkUrl100) {
            S.musicList[idx].cover = hit.artworkUrl100.replace('100x100bb','600x600bb');
          }
          if (!S.musicList[idx].artist && hit.artistName) {
            S.musicList[idx].artist = hit.artistName;
          }
        }
      }
    } catch(e) {}
  }
  // Save
  try { await DexieKV.set('musicList', S.musicList); } catch(e) {}
  try { localStorage.setItem('musicList', JSON.stringify(S.musicList)); } catch(e) {}
  closeModal();
  showToast(`已保存「${S.musicList[idx].title}」`);
  renderMusic();
  if (_musicCurrentView === 'player') renderMusicPlayer();
}

function editMusicInfo(idx) {
  const m = S.musicList[idx];
  if (!m) return;
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">编辑歌曲信息</div>
    <label class="text-sm">歌曲名称</label>
    <input id="edit-music-title" class="input-field" value="${escHtml(m.title||'')}">
    <label class="text-sm mt8">歌手名</label>
    <input id="edit-music-artist" class="input-field" value="${escHtml(m.artist||'')}" placeholder="填写后可自动匹配封面和歌词">
    <label class="text-sm mt8">封面图片URL（可选）</label>
    <input id="edit-music-cover" class="input-field" value="${escHtml(m.cover||'')}" placeholder="留空则自动匹配">
    <div style="display:flex;gap:8px;margin-top:12px;">
      <button class="btn btn-primary" style="flex:1.5;" onclick="saveMusicInfo(${idx},true)">保存并自动匹配封面/歌词</button>
      <button class="btn btn-secondary" style="flex:1;" onclick="saveMusicInfo(${idx},false)">仅保存</button>
    </div>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
  setTimeout(() => document.getElementById('edit-music-title')?.focus(), 100);
}

async function saveMusicInfo(idx, autoMatch) {
  const m = S.musicList[idx];
  if (!m) return;
  const newTitle = document.getElementById('edit-music-title')?.value?.trim();
  const newArtist = document.getElementById('edit-music-artist')?.value?.trim();
  const newCover = document.getElementById('edit-music-cover')?.value?.trim();
  if (newTitle) m.title = newTitle;
  if (newArtist !== undefined) m.artist = newArtist;
  if (newCover !== undefined) m.cover = newCover || m.cover;
  if (autoMatch && (newTitle || newArtist)) {
    const query = encodeURIComponent(((newTitle || m.title) + ' ' + (newArtist || m.artist)).trim());
    try {
      const r = await fetch(`https://itunes.apple.com/search?term=${query}&media=music&entity=song&limit=1&country=US`);
      if (r.ok) {
        const data = await r.json();
        const hit = data.results && data.results[0];
        if (hit) {
          if (!newCover && hit.artworkUrl100) m.cover = hit.artworkUrl100.replace('100x100bb','600x600bb');
          if (!newArtist && hit.artistName) m.artist = hit.artistName;
          showToast('已自动匹配封面信息');
        }
      }
    } catch(e) {}
  }
  try { await DexieKV.set('musicList', S.musicList); } catch(e) {}
  try { localStorage.setItem('musicList', JSON.stringify(S.musicList)); } catch(e) {}
  closeModal();
  showToast('歌曲信息已更新');
  renderMusic();
  if (_musicCurrentView === 'player') renderMusicPlayer();
}

// ── 歌词功能 ──
let _currentLyrics = null;
let _lyricsScrollTimer = null;

function openMusicLyrics() {
  const m = S.currentMusicIdx >= 0 ? S.musicList[S.currentMusicIdx] : null;
  const overlay = document.getElementById('music-lyrics-overlay');
  if (!overlay) return;
  overlay.style.display = 'flex';
  // Update header info
  const titleEl = document.getElementById('lyrics-song-title');
  const nameEl = document.getElementById('lyrics-song-name');
  const artistEl = document.getElementById('lyrics-artist-name');
  const coverEl = document.getElementById('lyrics-mini-cover');
  if (titleEl) titleEl.textContent = m ? m.title : '';
  if (nameEl) nameEl.textContent = m ? m.title : '';
  if (artistEl) artistEl.textContent = m ? (m.artist || '未知艺术家') : '';
  if (coverEl) coverEl.innerHTML = m && m.cover ? `<img src="${escHtml(m.cover)}" style="width:100%;height:100%;object-fit:cover;">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></div>`;
  // Load lyrics
  if (m) fetchAndShowLyrics(m);
}

function closeMusicLyrics() {
  const overlay = document.getElementById('music-lyrics-overlay');
  if (overlay) overlay.style.display = 'none';
}

async function fetchAndShowLyrics(m) {
  const container = document.getElementById('lyrics-lines-container');
  if (!container) return;
  container.innerHTML = '<div style="text-align:center;padding:40px 20px;color:rgba(255,255,255,0.3);font-size:13px;">正在加载歌词...</div>';

  // Try to fetch lyrics via lyrics.ovh API (free, no key needed)
  const title = encodeURIComponent(m.title || '');
  const artist = encodeURIComponent(m.artist || '');
  let lyricsText = null;

  if (m.title && m.artist) {
    try {
      const r = await fetch(`https://api.lyrics.ovh/v1/${artist}/${title}`, { signal: AbortSignal.timeout(8000) });
      if (r.ok) {
        const data = await r.json();
        if (data.lyrics) lyricsText = data.lyrics;
      }
    } catch(e) {}
  }

  if (!lyricsText && m.title) {
    // Fallback: try searching via iTunes for track info as context
    try {
      const query = encodeURIComponent((m.title + ' ' + (m.artist||'')).trim());
      const r = await fetch(`https://itunes.apple.com/search?term=${query}&media=music&entity=song&limit=1`, { signal: AbortSignal.timeout(6000) });
      if (r.ok) {
        const data = await r.json();
        const hit = data.results && data.results[0];
        if (hit && hit.artistName && !m.artist) {
          // Update artist in list
          const idx = S.musicList.indexOf(m);
          if (idx >= 0) { S.musicList[idx].artist = hit.artistName; }
        }
      }
    } catch(e) {}
  }

  if (lyricsText) {
    _currentLyrics = lyricsText;
    const lines = lyricsText.split('\n').filter(l => l.trim() !== '');
    container.innerHTML = lines.map((line, i) => `
      <div class="lyric-line" data-line="${i}" style="
        padding:12px 4px;
        font-size:16px;
        font-weight:500;
        color:rgba(255,255,255,0.35);
        line-height:1.5;
        transition:all 0.4s ease;
        text-align:center;
        cursor:default;
        border-radius:8px;
      ">${escHtml(line)}</div>
    `).join('');
    // Highlight first lyric line
    const firstLine = container.querySelector('.lyric-line');
    if (firstLine) {
      firstLine.style.color = '#fff';
      firstLine.style.fontSize = '18px';
      firstLine.style.fontWeight = '700';
    }
    // Start lyric auto-scroll if playing
    startLyricsAutoScroll();
  } else {
    container.innerHTML = `
      <div style="text-align:center;padding:40px 20px;display:flex;flex-direction:column;align-items:center;gap:14px;">
        <div style="color:rgba(255,255,255,0.25);font-size:13px;line-height:1.7;">
          暂无歌词<br>
          <span style="font-size:11px;">可在编辑信息中填写完整歌手名和歌曲名以匹配歌词</span>
        </div>
        ${(m.id||'').startsWith('music_') ? `<button onclick="closeMusicLyrics();editMusicInfo(${S.currentMusicIdx})" style="background:rgba(79,184,176,0.15);border:1px solid rgba(79,184,176,0.3);color:var(--primary);border-radius:20px;padding:8px 18px;font-size:12px;cursor:pointer;font-family:var(--font);">编辑歌曲信息</button>` : ''}
      </div>
    `;
  }
}

function startLyricsAutoScroll() {
  clearInterval(_lyricsScrollTimer);
  const audio = document.getElementById('audio-player');
  if (!audio || !audio.duration) return;
  _lyricsScrollTimer = setInterval(() => {
    if (!audio.duration) return;
    const container = document.getElementById('lyrics-lines-container');
    if (!container) { clearInterval(_lyricsScrollTimer); return; }
    const lines = container.querySelectorAll('.lyric-line');
    if (!lines.length) return;
    const progress = audio.currentTime / audio.duration;
    const activeIdx = Math.floor(progress * lines.length);
    lines.forEach((line, i) => {
      if (i === activeIdx) {
        line.style.color = '#fff';
        line.style.fontSize = '18px';
        line.style.fontWeight = '700';
        line.style.opacity = '1';
        // Scroll into view
        const lyricsContent = document.getElementById('music-lyrics-content');
        if (lyricsContent) {
          const lineTop = line.offsetTop - lyricsContent.offsetTop;
          const targetScroll = lineTop - lyricsContent.clientHeight / 2 + line.clientHeight / 2;
          lyricsContent.scrollTo({ top: Math.max(0, targetScroll), behavior: 'smooth' });
        }
      } else if (i < activeIdx) {
        line.style.color = 'rgba(255,255,255,0.25)';
        line.style.fontSize = '15px';
        line.style.fontWeight = '400';
        line.style.opacity = '0.7';
      } else {
        line.style.color = 'rgba(255,255,255,0.4)';
        line.style.fontSize = '16px';
        line.style.fontWeight = '500';
        line.style.opacity = '0.9';
      }
    });
  }, 500);
}

function switchMusicAddTab(tab, btn) {
  document.querySelectorAll('#music-add-url, #music-add-file').forEach(el => el.style.display = 'none');
  document.getElementById('music-add-' + tab).style.display = 'block';
  btn.closest('.tabs').querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function addMusicUrl() {
  const url = document.getElementById('new-music-url')?.value?.trim();
  const title = document.getElementById('new-music-title')?.value?.trim();
  if (!url || !title) { alert('请填写URL和标题'); return; }
  const m = { id: 'music_' + Date.now(), url, title, artist: document.getElementById('new-music-artist')?.value||'', cover: document.getElementById('new-music-cover')?.value||null };
  S.musicList.push(m);
  localStorage.setItem('musicList', JSON.stringify(S.musicList));
  closeModal();
  renderMusic();
}

function importMusicFile() {
  document.getElementById('file-music-import').click();
}

document.getElementById('file-music-import').onchange = function(e) {
  const file = e.target.files[0]; if (!file) return;
  this.value = '';
  // 无大小限制：所有文件均读取为 base64 Data URL，通过 IndexedDB 持久存储
  const sizeMB = (file.size / 1024 / 1024).toFixed(1);
  showToast(`正在导入 ${sizeMB} MB，请稍候…`);
  const reader = new FileReader();
  reader.onload = async () => {
    const rawTitle = file.name.replace(/\.[^.]+$/,'');
    const m = { id: 'music_' + Date.now(), url: reader.result, title: rawTitle, artist: '', cover: null, isLocal: true };
    S.musicList.push(m);
    // 优先存 IndexedDB（无大小限制），同步尝试 localStorage 作为备份
    try {
      await DexieKV.set('musicList', S.musicList);
    } catch(idbErr) {
      console.warn('[Music] IndexedDB 存储失败，尝试 localStorage', idbErr);
    }
    try { localStorage.setItem('musicList', JSON.stringify(S.musicList.map(x => x.url && x.url.startsWith('data:') ? {...x, url: x.url} : x))); } catch(e) {}
    closeModal();
    // Ask user if they want to edit the song info right away
    showModal(`
      <div class="modal-handle"></div>
      <div class="modal-title">导入成功</div>
      <div style="font-size:13px;color:var(--text2);margin-bottom:14px;line-height:1.6;">已导入「${escHtml(rawTitle)}」到我的歌单。<br>建议填写歌手名，系统将自动匹配封面和歌词。</div>
      <label class="text-sm">歌曲名称</label>
      <input id="edit-import-title" class="input-field" value="${escHtml(rawTitle)}" placeholder="歌曲名称">
      <label class="text-sm mt8">歌手名</label>
      <input id="edit-import-artist" class="input-field" placeholder="歌手名（填写后自动匹配封面和歌词）">
      <div style="display:flex;gap:8px;margin-top:12px;">
        <button class="btn btn-primary" style="flex:1;" onclick="saveImportedMusicInfo('${m.id}')">保存并匹配</button>
        <button class="btn btn-secondary" style="flex:1;" onclick="closeModal();renderMusic();">跳过</button>
      </div>
    `);
    setTimeout(() => document.getElementById('edit-import-title')?.focus(), 100);
  };
  reader.onerror = () => {
    showToast('读取文件失败，请重试');
  };
  reader.readAsDataURL(file);
};

function playMusic(idx) {
  S.currentMusicIdx = idx;
  const m = S.musicList[idx];
  if (!m || !m.url) { showToast('无法播放：歌曲地址无效'); return; }
  const audio = document.getElementById('audio-player');
  // Stop current playback state first
  S.musicPlaying = false;
  audio.pause();
  audio.src = m.url;
  audio.load();
  // If lyrics overlay is open, update it for the new song
  const lyricsOverlay = document.getElementById('music-lyrics-overlay');
  if (lyricsOverlay && lyricsOverlay.style.display !== 'none') {
    clearInterval(_lyricsScrollTimer);
    const container = document.getElementById('lyrics-lines-container');
    if (container) container.innerHTML = '<div style="text-align:center;padding:40px 20px;color:rgba(255,255,255,0.3);font-size:13px;">正在加载歌词...</div>';
  }
  audio.play().then(() => {
    S.musicPlaying = true;
    // Update dynamic island
    updateDI(m);
    // Update home vinyl widget
    const hdisc = document.getElementById('vinyl-home-disc');
    if (hdisc) hdisc.style.animationPlayState = 'running';
    document.querySelector('.vinyl-widget-wave')?.classList.add('playing');
    const hwSong = document.getElementById('vinyl-home-song');
    const hwArtist = document.getElementById('vinyl-home-artist');
    if (hwSong) hwSong.textContent = m.title || '播放中';
    if (hwArtist) hwArtist.textContent = m.artist || '';
    // Update player view if visible
    if (_musicCurrentView === 'player') renderMusicPlayer();
    else renderMusic();
    // If lyrics overlay is open, fetch lyrics for new song
    if (lyricsOverlay && lyricsOverlay.style.display !== 'none') {
      const titleEl = document.getElementById('lyrics-song-title');
      const nameEl = document.getElementById('lyrics-song-name');
      const artistEl = document.getElementById('lyrics-artist-name');
      const coverEl = document.getElementById('lyrics-mini-cover');
      if (titleEl) titleEl.textContent = m.title;
      if (nameEl) nameEl.textContent = m.title;
      if (artistEl) artistEl.textContent = m.artist || '未知艺术家';
      if (coverEl) coverEl.innerHTML = m.cover ? `<img src="${escHtml(m.cover)}" style="width:100%;height:100%;object-fit:cover;">` : '';
      fetchAndShowLyrics(m);
    }
  }).catch(err => {
    S.musicPlaying = false;
    clog('error', '音乐播放失败: ' + err.message);
    showToast('无法播放: ' + err.message);
    if (_musicCurrentView === 'player') renderMusicPlayer();
  });
}

function musicToggle(e) {
  if (e) e.stopPropagation();
  const audio = document.getElementById('audio-player');
  if (S.musicPlaying) {
    audio.pause(); S.musicPlaying = false;
    clearInterval(_lyricsScrollTimer);
    document.getElementById('di-vinyl-disc')?.classList.remove('spinning');
    document.getElementById('di-waveform')?.classList.add('paused');
    const hdisc = document.getElementById('vinyl-home-disc');
    if (hdisc) hdisc.style.animationPlayState = 'paused';
    document.querySelector('.vinyl-widget-wave')?.classList.remove('playing');
  } else {
    audio.play().then(() => {
      S.musicPlaying = true;
      document.getElementById('di-vinyl-disc')?.classList.add('spinning');
      document.getElementById('di-waveform')?.classList.remove('paused');
      const hdisc = document.getElementById('vinyl-home-disc');
      if (hdisc) hdisc.style.animationPlayState = 'running';
      document.querySelector('.vinyl-widget-wave')?.classList.add('playing');
      const diBtn = document.getElementById('di-play-btn');
      if (diBtn) diBtn.textContent = '⏸';
      if (_musicCurrentView === 'player') renderMusicPlayer();
      // Resume lyric scroll if lyrics overlay is open
      const lyricsOverlay = document.getElementById('music-lyrics-overlay');
      if (lyricsOverlay && lyricsOverlay.style.display !== 'none') startLyricsAutoScroll();
    }).catch(() => {});
    return; // early return, re-render happens in .then()
  }
  const diBtn = document.getElementById('di-play-btn');
  if (diBtn) diBtn.textContent = S.musicPlaying ? '⏸' : '▶';
  // Re-render player to update play/pause button
  if (_musicCurrentView === 'player') renderMusicPlayer();
}

function musicPrev(e) {
  if (e) e.stopPropagation();
  if (S.musicList.length === 0) return;
  S.currentMusicIdx = (S.currentMusicIdx - 1 + S.musicList.length) % S.musicList.length;
  playMusic(S.currentMusicIdx);
}

function musicNext(e) {
  if (e) e.stopPropagation();
  if (S.musicList.length === 0) return;
  if (S.musicRepeat) {
    // 单曲循环：停留在当前曲目重新播放
    playMusic(S.currentMusicIdx);
  } else if (S.musicShuffle) {
    // 随机播放：随机选一首（排除当前曲目，列表长度 > 1 时）
    let nextIdx = S.currentMusicIdx;
    if (S.musicList.length > 1) {
      do {
        nextIdx = Math.floor(Math.random() * S.musicList.length);
      } while (nextIdx === S.currentMusicIdx);
    }
    S.currentMusicIdx = nextIdx;
    playMusic(S.currentMusicIdx);
  } else {
    S.currentMusicIdx = (S.currentMusicIdx + 1) % S.musicList.length;
    playMusic(S.currentMusicIdx);
  }
}

function seekMusic(e) {
  const audio = document.getElementById('audio-player');
  if (!audio.duration) return;
  const bar = e.currentTarget;
  const rect = bar.getBoundingClientRect();
  const x = (e.clientX - rect.left) / bar.offsetWidth;
  audio.currentTime = Math.max(0, Math.min(1, x)) * audio.duration;
}

// ── 进度条触摸拖动支持 ──
let _seekDragging = false;
let _seekWasPlaying = false;

function seekMusicTouchStart(e) {
  e.preventDefault();
  const audio = document.getElementById('audio-player');
  if (!audio.duration) return;
  _seekDragging = true;
  _seekWasPlaying = S.musicPlaying;
  // 暂停动画过渡，使拖动更流畅
  const fill = document.getElementById('progress-fill');
  if (fill) fill.style.transition = 'none';
  const bar = e.currentTarget;
  bar.classList.add('dragging');
  _applySeekTouch(e, bar);
}

function seekMusicTouchMove(e) {
  if (!_seekDragging) return;
  e.preventDefault();
  const bar = document.getElementById('music-progress-bar');
  if (bar) _applySeekTouch(e, bar);
}

function seekMusicTouchEnd(e) {
  if (!_seekDragging) return;
  _seekDragging = false;
  const bar = document.getElementById('music-progress-bar');
  if (bar) bar.classList.remove('dragging');
  const fill = document.getElementById('progress-fill');
  if (fill) fill.style.transition = 'width 0.3s linear';
}

function _applySeekTouch(e, bar) {
  const audio = document.getElementById('audio-player');
  if (!audio.duration) return;
  const touch = e.touches[0] || e.changedTouches[0];
  if (!touch) return;
  const rect = bar.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (touch.clientX - rect.left) / rect.width));
  audio.currentTime = ratio * audio.duration;
  // 立即更新进度条显示
  const fill = document.getElementById('progress-fill');
  const cur = document.getElementById('prog-cur');
  if (fill) fill.style.width = (ratio * 100) + '%';
  if (cur) cur.textContent = formatDuration(audio.currentTime);
}

function switchMusicTab(tab, btn) {
  // Redirect old API to new view system
  if (tab === 'list') switchMusicView('list');
  else if (tab === 'player') switchMusicView('player');
}

function updateDI(m) {
  const di = document.getElementById('dynamic-island');
  if (di) di.classList.add('expanded');
  const diTitle = document.getElementById('di-vinyl-title');
  if (diTitle) diTitle.textContent = m.title;
  const diArtist = document.getElementById('di-vinyl-artist');
  if (diArtist) diArtist.textContent = m.artist || '';
  // Start vinyl spinning
  const disc = document.getElementById('di-vinyl-disc');
  if (disc) disc.classList.add('spinning');
  // Update waveform state
  const waveform = document.getElementById('di-waveform');
  if (waveform) waveform.classList.remove('paused');
  S.diExpanded = true;
  // Sync home vinyl widget
  const hw = document.getElementById('vinyl-home-widget');
  const hdisc = document.getElementById('vinyl-home-disc');
  const hsong = document.getElementById('vinyl-home-song');
  const hartist = document.getElementById('vinyl-home-artist');
  if (hsong) hsong.textContent = m.title;
  if (hartist) hartist.textContent = m.artist || '正在播放';
  if (hdisc) hdisc.style.animationPlayState = 'running';
  if (hw) hw.querySelector('.vinyl-widget-wave')?.classList.add('playing');
  // Sync lock screen music widget
  const lockTitle = document.getElementById('lock-music-title');
  if (lockTitle) lockTitle.textContent = m.title;
  setTimeout(() => {
    if (S.diExpanded && S.musicPlaying) {
      di.classList.remove('expanded');
      S.diExpanded = false;
    }
  }, 5000);
}

function toggleDI() {
  const di = document.getElementById('dynamic-island');
  S.diExpanded = !S.diExpanded;
  di.classList.toggle('expanded', S.diExpanded);
}

document.getElementById('audio-player').ontimeupdate = function() {
  const fill = document.getElementById('progress-fill');
  const cur = document.getElementById('prog-cur');
  const tot = document.getElementById('prog-total');
  if (fill && this.duration) {
    fill.style.width = (this.currentTime / this.duration * 100) + '%';
    if (cur) cur.textContent = formatDuration(this.currentTime);
    if (tot) tot.textContent = formatDuration(this.duration);
  }
  // 同步锁屏进度条
  const lockFill = document.getElementById('lock-progress-fill');
  if (lockFill && this.duration) {
    lockFill.style.width = (this.currentTime / this.duration * 100) + '%';
  }
};

document.getElementById('audio-player').onended = function() { musicNext(); };

// ── 锁屏音乐控件 ──
// 锁屏播放器的三个按钮调用了独立命名的函数，此处将它们委托给
// 音乐播放器的真实逻辑，避免点击无响应。
function prevMusicTrack() { musicPrev(); }
function toggleMusicPlay() { musicToggle(); }
function nextMusicTrack() { musicNext(); }

// ── 音乐：分享 / 随机 / 循环 ──

// musicSource: 'jamendo' | 'netease' | 'qq' | 'all'
if (!S.settings.musicSource) S.settings.musicSource = 'jamendo';

const MUSIC_SOURCE_LABELS = {
  jamendo: 'Jamendo（免费完整曲库）',
  netease: '网易云音乐',
  qq:      'QQ音乐',
  all:     '全网资源（歌曲海）'
};

const MUSIC_SOURCE_DESC = {
  jamendo: '开源音乐，可直接播放完整曲目',
  netease: '网易云热门曲库，免费曲目可直接播放',
  qq:      'QQ音乐热门曲库，免费曲目可直接播放',
  all:     '歌曲海（gequhai.com），海量高品质 MP3 免费下载'
};

const MUSIC_SOURCE_BTN = {
  jamendo: '来源', netease: '网易云', qq: 'QQ乐', all: '全网'
};

function openMusicSourceSettings() {
  const cur = S.settings.musicSource || 'jamendo';
  const options = Object.keys(MUSIC_SOURCE_LABELS).map(k => `
    <div onclick="setMusicSource('${k}')" style="display:flex;align-items:center;justify-content:space-between;padding:13px 16px;border-bottom:1px solid var(--border);cursor:pointer;${k===cur?'background:rgba(79,184,176,0.08);':''}">
      <div>
        <div style="font-size:14px;font-weight:${k===cur?'700':'400'};color:${k===cur?'var(--primary)':'var(--text)'};">${MUSIC_SOURCE_LABELS[k]}</div>
        <div style="font-size:11px;color:var(--text2);margin-top:2px;">${MUSIC_SOURCE_DESC[k]}</div>
      </div>
      ${k===cur?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--primary)" stroke-width="2.5" style="flex-shrink:0;margin-left:8px;"><polyline points="20 6 9 17 4 12"/></svg>':''}
    </div>`).join('');
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">切换搜索来源</div>
    <div style="font-size:12px;color:var(--text2);margin-bottom:12px;line-height:1.6;">选择搜索歌曲时使用的来源。切换后搜索会立即调用对应平台的接口。</div>
    <div style="border:1px solid var(--border);border-radius:12px;overflow:hidden;">${options}</div>
    <button class="btn btn-secondary full-width" style="margin-top:12px;" onclick="closeModal()">关闭</button>
  `);
}

function setMusicSource(src) {
  S.settings.musicSource = src;
  try { localStorage.setItem('settings', JSON.stringify(S.settings)); } catch(e) {}
  const btn = document.getElementById('music-source-btn');
  if (btn) btn.textContent = MUSIC_SOURCE_BTN[src] || '来源';
  closeModal();
  showToast('已切换到：' + MUSIC_SOURCE_LABELS[src]);
}

// WeChat share music to a contact
function shareMusic() {
  const m = S.currentMusicIdx >= 0 ? S.musicList[S.currentMusicIdx] : null;
  if (!m) { showToast('请先选择一首歌曲'); return; }

  // Build contact list from characters
  const chars = S.characters || [];
  if (!chars.length) {
    showToast('暂无联系人，请先添加角色');
    return;
  }

  const contactItems = chars.map(c => `
    <div onclick="doShareMusicToContact('${escHtml(c.id)}')" style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid var(--border);cursor:pointer;active:background:rgba(79,184,176,0.08);">
      <div style="width:40px;height:40px;border-radius:50%;overflow:hidden;background:var(--primary2);flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:18px;">
        ${c.avatar ? `<img src="${escHtml(c.avatar)}" style="width:100%;height:100%;object-fit:cover;" alt="">` : getEmojiAvatar(c.name)}
      </div>
      <span style="font-size:14px;color:var(--text);font-weight:500;">${escHtml(c.name)}</span>
    </div>`).join('');

  const musicLink = `https://music.cloudmachine.app/play?id=${encodeURIComponent(m.id||m.title)}&title=${encodeURIComponent(m.title)}&artist=${encodeURIComponent(m.artist||'')}`;

  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">分享到微信</div>
    <div style="background:rgba(79,184,176,0.08);border:1px solid var(--border);border-radius:10px;padding:10px 14px;margin-bottom:14px;display:flex;align-items:center;gap:10px;">
      <div style="width:44px;height:44px;border-radius:8px;overflow:hidden;background:var(--primary2);flex-shrink:0;">
        ${m.cover ? `<img src="${escHtml(m.cover)}" style="width:100%;height:100%;object-fit:cover;" alt="">` : ''}
      </div>
      <div>
        <div style="font-size:13px;font-weight:700;color:var(--text);">${escHtml(m.title)}</div>
        <div style="font-size:11px;color:var(--text2);margin-top:2px;">${escHtml(m.artist||'未知歌手')}</div>
        <div style="font-size:10px;color:var(--primary);margin-top:4px;word-break:break-all;">${musicLink}</div>
      </div>
    </div>
    <div style="font-size:12px;color:var(--text2);margin-bottom:10px;">选择要分享给的联系人：</div>
    <div style="border:1px solid var(--border);border-radius:12px;overflow:hidden;max-height:260px;overflow-y:auto;">${contactItems}</div>
    <button class="btn btn-secondary full-width" style="margin-top:12px;" onclick="closeModal()">取消</button>
  `);
  // store link for later
  window._pendingMusicShareLink = musicLink;
  window._pendingMusicShareTitle = m.title;
}

function doShareMusicToContact(charId) {
  const char = getChar(charId);
  if (!char) return;
  const link = window._pendingMusicShareLink || '';
  const title = window._pendingMusicShareTitle || '一首歌';
  closeModal();

  // Inject a message into the chat as "me" sending the link
  if (!S.chats[charId]) S.chats[charId] = [];
  const shareMsg = `[音乐分享] ${title}\n${link}`;
  S.chats[charId].push({ role: 'user', content: shareMsg, ts: Date.now() });
  saveChats();

  // Switch to WeChat and open this chat
  showToast(`已分享给 ${char.name}`);
  openApp('wechat');
  setTimeout(() => openChat(charId), 200);
}

// Issue 1: 随机播放与循环播放按钮原来无 onclick，点击无任何响应。
// 现在维护 S.musicShuffle / S.musicRepeat 状态，并在 musicNext 中读取。
function toggleMusicShuffle() {
  S.musicShuffle = !S.musicShuffle;
  if (S.musicShuffle) S.musicRepeat = false; // 随机与单曲循环互斥
  const btn = document.getElementById('music-shuffle-btn');
  if (btn) btn.style.color = S.musicShuffle ? 'var(--primary)' : '';
  const repeatBtn = document.getElementById('music-repeat-btn');
  if (repeatBtn) repeatBtn.style.color = S.musicRepeat ? 'var(--primary)' : '';
  showToast(S.musicShuffle ? '随机播放已开启' : '随机播放已关闭');
}

function toggleMusicRepeat() {
  S.musicRepeat = !S.musicRepeat;
  if (S.musicRepeat) S.musicShuffle = false; // 单曲循环与随机互斥
  const btn = document.getElementById('music-repeat-btn');
  if (btn) btn.style.color = S.musicRepeat ? 'var(--primary)' : '';
  const shuffleBtn = document.getElementById('music-shuffle-btn');
  if (shuffleBtn) shuffleBtn.style.color = S.musicShuffle ? 'var(--primary)' : '';
  showToast(S.musicRepeat ? '单曲循环已开启' : '单曲循环已关闭');
}

// ── 论坛：评论 / 分享 / 图片查看 ──

// Issue 1: 评论按钮原来无 onclick，现在弹出评论输入框，支持添加/查看评论。
function openForumComments(postId) {
  const p = S.forumPosts.find(x => x.id === postId);
  if (!p) return;
  const comments = p.comments || [];
  const commentItems = comments.length
    ? comments.map(c => `
        <div style="display:flex;gap:8px;padding:8px 0;border-bottom:1px solid var(--border);">
          <div style="font-size:12px;color:var(--primary);font-weight:600;flex-shrink:0;">${escHtml(c.name||'匿名')}</div>
          <div style="font-size:12px;color:var(--text);flex:1;">${escHtml(c.text||'')}</div>
          <div style="font-size:10px;color:var(--text2);flex-shrink:0;">${formatTime(c.ts)}</div>
        </div>`).join('')
    : `<div style="text-align:center;padding:16px 0;color:var(--text2);font-size:12px;">暂无评论，来说第一句话吧</div>`;

  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">评论</div>
    <div style="max-height:220px;overflow-y:auto;margin-bottom:12px;">${commentItems}</div>
    <textarea id="forum-comment-input" class="input-field" rows="3" placeholder="写下你的评论..." style="font-size:13px;resize:none;"></textarea>
    <div style="display:flex;gap:8px;margin-top:10px;">
      <button class="btn btn-secondary" style="flex:1;" onclick="closeModal()">取消</button>
      <button class="btn btn-primary" style="flex:1;" onclick="submitForumComment('${escHtml(postId)}')">发送</button>
    </div>
  `);
  setTimeout(() => {
    const ta = document.getElementById('forum-comment-input');
    if (ta) ta.focus();
  }, 120);
}

function submitForumComment(postId) {
  const ta = document.getElementById('forum-comment-input');
  const text = ta ? ta.value.trim() : '';
  if (!text) { showToast('评论不能为空'); return; }
  const p = S.forumPosts.find(x => x.id === postId);
  if (!p) return;
  if (!p.comments) p.comments = [];
  p.comments.push({ name: S.settings.userName || '我', text, ts: Date.now() });
  saveForumPosts();
  closeModal();
  renderForum();
  showToast('评论已发送');
}

// Issue 1: 分享按钮原来无 onclick，现在将帖子内容复制到剪贴板。
function shareForumPost(postId) {
  const p = S.forumPosts.find(x => x.id === postId);
  if (!p) return;
  const text = `${escHtml ? p.author : p.author}: ${p.content}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(`${p.author}: ${p.content}`).then(() => {
      showToast('帖子内容已复制到剪贴板');
    }).catch(() => showToast('复制失败'));
  } else {
    showToast('分享: ' + (p.content||'').substring(0, 40));
  }
}

// Issue 2: 论坛图片查看改为从 data-src 属性读取 URL，
// 不再依赖内联 onclick 中的字符串拼接，避免单引号注入。
function forumViewImg(imgEl) {
  const src = imgEl && imgEl.dataset && imgEl.dataset.src;
  if (src) viewImgDirect(src);
}

