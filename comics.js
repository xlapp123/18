// ==================== COMIC APP ====================

// ── State ──
const COMIC = (() => {
  const saved = JSON.parse(localStorage.getItem('comicState') || '{}');
  return {
    selectedNovelId: saved.selectedNovelId || null,
    style: saved.style || 'korean_female',
    bgEnabled: saved.bgEnabled || false,
    intervalSecs: Math.max(60, saved.intervalSecs || 60),
    gallery: saved.gallery || {},      // { novelId: [ { scene, prompt, img, chapterIdx, sceneIdx } ] }
    chapStatus: saved.chapStatus || {} // { `${novelId}_${chapIdx}`: 'pending'|'generating'|'done'|'stopped' }
  };
})();

let _comicRunning = false;
let _comicStopFlag = false;
let _comicBgTimer = null;
let _comicCurrentNovelId = null;
let _comicCurrentChapIdx = null;
let _comicSceneQueue = [];

function saveComicState() {
  localStorage.setItem('comicState', JSON.stringify({
    selectedNovelId: COMIC.selectedNovelId,
    style: COMIC.style,
    bgEnabled: COMIC.bgEnabled,
    intervalSecs: COMIC.intervalSecs,
    gallery: COMIC.gallery,
    chapStatus: COMIC.chapStatus
  }));
}

// ── Style prompts ──
const COMIC_STYLE_PROMPTS = {
  korean_female: 'korean manhwa style, webtoon, female oriented romance, soft pastel colors, delicate lineart, beautiful female protagonist, expressive eyes, flowing hair, elegant fashion, warm lighting, high quality illustration',
  korean_male: 'korean manhwa style, webtoon, male oriented action, bold lineart, dynamic poses, strong characters, vivid colors, dramatic shading, high quality illustration',
  japanese_shojo: 'shoujo manga style, delicate lines, sparkles, flowers, large expressive eyes, soft watercolor tones, romantic atmosphere, elegant character designs',
  japanese_shonen: 'shonen manga style, bold dynamic action lines, strong poses, expressive characters, high contrast black and white with color accents, energetic composition',
  chinese_xianxia: 'chinese xianxia manhua style, ancient cultivation fantasy, flowing robes, mystical energy effects, ink wash painting elements, elegant martial arts, ethereal atmosphere',
  chinese_modern: 'chinese modern manhua style, contemporary urban setting, stylish characters, clean modern design, vibrant colors, high quality digital art',
  western: 'western comic book style, bold outlines, strong shadows, dynamic action, superhero aesthetic, dramatic lighting, detailed backgrounds'
};

const COMIC_STYLE_NEGATIVE = 'lowres, bad anatomy, bad hands, text, error, missing fingers, extra digit, fewer digits, cropped, worst quality, low quality, normal quality, jpeg artifacts, signature, watermark, username, blurry, ugly, deformed';

// ── Render comic app main screen ──
function renderComicApp() {
  const listEl = document.getElementById('comic-novel-list');
  const noNovels = document.getElementById('comic-no-novels');
  if (!listEl) return;

  // Refresh settings UI
  _comicRefreshSettingsUI();

  if (!S.novels || S.novels.length === 0) {
    listEl.innerHTML = '';
    if (noNovels) noNovels.style.display = 'block';
    document.getElementById('comic-select-area').style.display = 'block';
    document.getElementById('comic-detail-area').style.display = 'none';
    return;
  }
  if (noNovels) noNovels.style.display = 'none';

  const gradients = [
    'linear-gradient(145deg,#e8c89a,#8b4513)',
    'linear-gradient(145deg,#c9a8e8,#6b2aa0)',
    'linear-gradient(145deg,#a8d8e8,#1a6b8b)',
    'linear-gradient(145deg,#a8e8b8,#1a7b3a)',
    'linear-gradient(145deg,#e8a8a8,#8b1a1a)',
    'linear-gradient(145deg,#e8d8a8,#7b5a10)',
  ];

  listEl.innerHTML = S.novels.map((n, ni) => {
    const chapCount = (n.chapters || []).length;
    const grad = gradients[ni % gradients.length];
    const coverHtml = (n.cover && (n.cover.startsWith('http') || n.cover.startsWith('data:')))
      ? `<img src="${n.cover}" style="width:100%;height:100%;object-fit:cover;">`
      : `<span style="font-size:20px;">${n.cover || '书'}</span>`;
    return `<div class="comic-novel-card" onclick="comicSelectNovel('${n.id}')">
      <div style="width:42px;height:56px;border-radius:8px;background:${grad};display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;">${coverHtml}</div>
      <div style="flex:1;min-width:0;">
        <div style="font-size:14px;font-weight:700;color:#222;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(n.title)}</div>
        <div style="font-size:11px;color:#e0336b;margin-top:2px;">${chapCount} 章节</div>
        <div style="font-size:10px;color:#aaa;margin-top:1px;">${escHtml(n.desc ? n.desc.slice(0,40) : '暂无简介')}</div>
      </div>
      <div style="font-size:18px;color:#ffb8d0;">›</div>
    </div>`;
  }).join('');

  document.getElementById('comic-select-area').style.display = 'block';
  document.getElementById('comic-detail-area').style.display = 'none';
}

function comicSelectNovel(novelId) {
  const novel = S.novels.find(n => n.id === novelId);
  if (!novel) return;
  COMIC.selectedNovelId = novelId;
  saveComicState();

  // Switch views
  document.getElementById('comic-select-area').style.display = 'none';
  document.getElementById('comic-detail-area').style.display = 'block';

  // Fill novel info
  const grad = 'linear-gradient(145deg,#e8c89a,#8b4513)';
  const coverEl = document.getElementById('comic-novel-cover');
  if (coverEl) {
    coverEl.style.background = grad;
    coverEl.innerHTML = (novel.cover && (novel.cover.startsWith('http') || novel.cover.startsWith('data:')))
      ? `<img src="${novel.cover}" style="width:100%;height:100%;object-fit:cover;">`
      : `<span style="font-size:24px;">${novel.cover || '书'}</span>`;
  }
  const titleEl = document.getElementById('comic-novel-title');
  if (titleEl) titleEl.textContent = novel.title;
  const countEl = document.getElementById('comic-novel-chapters-count');
  if (countEl) countEl.textContent = `共 ${(novel.chapters || []).length} 章节`;

  renderComicChapterList(novel);
  renderComicGallery(novelId);
}

function comicBackToSelect() {
  document.getElementById('comic-select-area').style.display = 'block';
  document.getElementById('comic-detail-area').style.display = 'none';
}

function renderComicChapterList(novel) {
  const el = document.getElementById('comic-chapter-list');
  if (!el) return;
  const chapters = novel.chapters || [];
  if (chapters.length === 0) {
    el.innerHTML = '<div style="text-align:center;color:#aaa;font-size:12px;padding:20px;">该小说暂无章节内容</div>';
    return;
  }
  el.innerHTML = chapters.map((ch, i) => {
    const key = `${novel.id}_${i}`;
    const status = COMIC.chapStatus[key] || 'pending';
    const chapGallery = (COMIC.gallery[novel.id] || []).filter(p => p.chapterIdx === i);
    let statusIcon = '画';
    let statusText = '点击漫改';
    let statusColor = '#e0336b';
    let cardClass = 'comic-chapter-card';
    if (status === 'generating') { statusIcon = '中'; statusText = '漫改中…'; statusColor = '#f59e0b'; cardClass += ' generating'; }
    else if (status === 'done') { statusIcon = '✓'; statusText = `已完成 (${chapGallery.length}图)`; statusColor = '#10b981'; cardClass += ' done'; }
    const preview = (ch.content || '').slice(0, 60).replace(/\n/g, ' ');
    return `<div class="${cardClass}" id="comic-chap-card-${i}" onclick="comicStartChapter(${i})">
      <div style="display:flex;align-items:center;gap:8px;">
        <div style="background:linear-gradient(135deg,#ff8fb0,#e0336b);color:#fff;font-size:9px;font-weight:700;padding:3px 8px;border-radius:10px;flex-shrink:0;">第${i+1}章</div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:13px;font-weight:700;color:#222;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(ch.title || `第${i+1}章`)}</div>
          <div style="font-size:10px;color:#aaa;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(preview)}</div>
        </div>
        <div style="font-size:11px;color:${statusColor};font-weight:600;flex-shrink:0;">${statusIcon} ${statusText}</div>
      </div>
    </div>`;
  }).join('');
}

function renderComicGallery(novelId) {
  const gallerySection = document.getElementById('comic-gallery-section');
  const galleryGrid = document.getElementById('comic-gallery-grid');
  const panels = COMIC.gallery[novelId] || [];
  if (!gallerySection || !galleryGrid) return;
  if (panels.length === 0) {
    gallerySection.style.display = 'none';
    return;
  }
  gallerySection.style.display = 'block';
  galleryGrid.innerHTML = panels.map((p, i) => `
    <div class="comic-panel-wrapper">
      <img class="comic-panel-thumb" src="${escHtml(p.img)}" onclick="openComicFullscreen('${novelId}',${i})" alt="${escHtml(p.scene||'')}">
      <div class="comic-panel-badge">第${(p.chapterIdx||0)+1}章·第${(p.sceneIdx||0)+1}格</div>
      <div class="comic-scene-label">场景${(p.sceneIdx||0)+1}</div>
    </div>`).join('');
}

function clearComicGallery() {
  if (!COMIC.selectedNovelId) return;
  if (!confirm('确认清空该小说的所有漫画图片？')) return;
  COMIC.gallery[COMIC.selectedNovelId] = [];
  // Reset chapter status
  const novel = S.novels.find(n => n.id === COMIC.selectedNovelId);
  if (novel) {
    (novel.chapters || []).forEach((_, i) => {
      delete COMIC.chapStatus[`${COMIC.selectedNovelId}_${i}`];
    });
    renderComicChapterList(novel);
  }
  saveComicState();
  renderComicGallery(COMIC.selectedNovelId);
  showToast('已清空漫画图片');
}

// ── Scene splitting ──
function splitNovelChapterIntoScenes(chapterContent, chapterTitle) {
  // Split chapter text into individual scenes/shots for comic panels
  // Strategy: split on double newline or sentence boundaries, aim for 4-8 scenes per chapter
  const text = (chapterContent || '').trim();
  if (!text) return [];

  // Remove leading indent, normalize
  const lines = text.split(/\n+/).map(l => l.trim()).filter(l => l.length > 10);

  let scenes = [];

  if (lines.length <= 6) {
    // If few lines, each line/paragraph is a scene
    scenes = lines.map(l => l.slice(0, 200));
  } else {
    // Group lines into scenes of roughly 100-200 chars each
    let buf = '';
    for (const line of lines) {
      buf += (buf ? ' ' : '') + line;
      if (buf.length >= 120) {
        scenes.push(buf.slice(0, 200));
        buf = '';
      }
    }
    if (buf.trim()) scenes.push(buf.slice(0, 200));
  }

  // Limit to max 8 scenes per chapter
  return scenes.slice(0, 8);
}

// ── Build NAI prompt from scene ──
function buildComicPrompt(sceneText, style) {
  const stylePrompt = COMIC_STYLE_PROMPTS[style] || COMIC_STYLE_PROMPTS['korean_female'];
  // Extract key nouns/actions from scene for prompt
  // We use scene text directly and prepend the style
  const sceneClean = sceneText.replace(/[^\u4e00-\u9fa5a-zA-Z0-9，。！？\s]/g, ' ').slice(0, 100);
  return `${stylePrompt}, ${sceneClean}, manga panel, comic page, sequential art, story illustration`;
}

// ── Start chapter comic generation ──
async function comicStartChapter(chapIdx) {
  if (_comicRunning) {
    showToast('已有漫改任务进行中，请等待或停止当前任务');
    return;
  }
  const novelId = COMIC.selectedNovelId;
  const novel = S.novels.find(n => n.id === novelId);
  if (!novel) return;
  const ch = novel.chapters[chapIdx];
  if (!ch) return;

  if (!S.settings.novelaiKey) {
    showModal(`
      <div class="modal-handle"></div>
      <div style="text-align:center;padding:10px 0;">
        <div style="font-size:32px;margin-bottom:10px;"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#c41455" stroke-width="1.5"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg></div>
        <div style="font-size:15px;font-weight:700;color:#c41455;margin-bottom:8px;">需要配置 NovelAI</div>
        <div style="font-size:12px;color:#888;line-height:1.6;margin-bottom:16px;">请先在设置中填写 NovelAI API Key 才能生成漫画图片</div>
        <button onclick="closeModal();openApp('settings');renderSettings();" style="background:linear-gradient(135deg,#ff8fb0,#e0336b);color:#fff;border:none;border-radius:14px;padding:11px 24px;font-size:13px;font-weight:700;cursor:pointer;font-family:var(--font);">前往设置</button>
        <button onclick="closeModal()" style="display:block;width:100%;background:none;border:none;color:#aaa;font-size:13px;cursor:pointer;margin-top:10px;font-family:var(--font);">取消</button>
      </div>
    `);
    return;
  }

  const scenes = splitNovelChapterIntoScenes(ch.content, ch.title);
  if (scenes.length === 0) {
    showToast('该章节内容为空，无法漫改');
    return;
  }

  // Confirm start
  showModal(`
    <div class="modal-handle"></div>
    <div style="text-align:center;padding:8px 0;">
      <div style="font-size:28px;margin-bottom:8px;"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#c41455" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></div>
      <div style="font-size:15px;font-weight:700;color:#c41455;margin-bottom:6px;">开始漫改「${escHtml(ch.title || `第${chapIdx+1}章`)}」</div>
      <div style="font-size:12px;color:#888;line-height:1.7;margin-bottom:16px;">
        AI将自动拆分为 <b>${scenes.length}</b> 个场景格<br>
        每格间隔 <b>${COMIC.intervalSecs}s</b>，预计 <b>${Math.ceil(scenes.length * COMIC.intervalSecs / 60)}</b> 分钟<br>
        画风：${_comicStyleLabel(COMIC.style)}
      </div>
      <button onclick="closeModal();_comicRun('${novelId}',${chapIdx});" style="background:linear-gradient(135deg,#ff8fb0,#e0336b);color:#fff;border:none;border-radius:14px;padding:11px 24px;font-size:13px;font-weight:700;cursor:pointer;font-family:var(--font);width:100%;">✨ 开始漫改</button>
      <button onclick="closeModal()" style="display:block;width:100%;background:none;border:none;color:#aaa;font-size:13px;cursor:pointer;margin-top:10px;font-family:var(--font);">取消</button>
    </div>
  `);
}

function _comicStyleLabel(key) {
  const map = {
    korean_female: '韩漫女性向', korean_male: '韩漫男性向',
    japanese_shojo: '日漫少女风', japanese_shonen: '日漫少年风',
    chinese_xianxia: '国漫仙侠风', chinese_modern: '国漫现代风',
    western: '欧美漫画风'
  };
  return map[key] || key;
}

async function _comicRun(novelId, chapIdx) {
  if (_comicRunning) return;
  _comicRunning = true;
  _comicStopFlag = false;
  _comicCurrentNovelId = novelId;
  _comicCurrentChapIdx = chapIdx;

  const novel = S.novels.find(n => n.id === novelId);
  if (!novel) { _comicRunning = false; return; }
  const ch = novel.chapters[chapIdx];
  if (!ch) { _comicRunning = false; return; }

  const scenes = splitNovelChapterIntoScenes(ch.content, ch.title);
  _comicSceneQueue = scenes.map((s, i) => ({ scene: s, sceneIdx: i }));

  const key = `${novelId}_${chapIdx}`;
  COMIC.chapStatus[key] = 'generating';
  saveComicState();

  // Update chapter card
  _comicUpdateChapCard(chapIdx, 'generating', '漫改中…', '#f59e0b');

  // Show progress
  const progArea = document.getElementById('comic-progress-area');
  if (progArea) progArea.style.display = 'block';

  let generated = 0;
  const total = scenes.length;

  for (let i = 0; i < scenes.length; i++) {
    if (_comicStopFlag) break;

    const scene = scenes[i];
    const prompt = buildComicPrompt(scene, COMIC.style);

    _comicUpdateProgress(`正在绘制第 ${i+1}/${total} 格`, `场景：${scene.slice(0, 40)}…`, i, total);

    try {
      const imgDataUrl = await _comicCallNovelAI(prompt);
      if (imgDataUrl) {
        if (!COMIC.gallery[novelId]) COMIC.gallery[novelId] = [];
        COMIC.gallery[novelId].push({
          scene: scene.slice(0, 80),
          prompt: prompt.slice(0, 200),
          img: imgDataUrl,
          chapterIdx: chapIdx,
          sceneIdx: i,
          ts: Date.now()
        });
        generated++;
        saveComicState();
        // Refresh gallery if we're on the comic screen
        if (S.currentScreen === 'screen-comic') renderComicGallery(novelId);
      }
    } catch (e) {
      clog('error', 'Comic NAI error: ' + e.message);
    }

    if (_comicStopFlag) break;

    // Wait interval between images (minimum 60s)
    if (i < scenes.length - 1) {
      const waitMs = Math.max(60000, COMIC.intervalSecs * 1000);
      _comicUpdateProgress(`等待中 (${COMIC.intervalSecs}s)…`, `下一格将在 ${COMIC.intervalSecs} 秒后开始`, i + 1, total);
      await _comicSleep(waitMs);
    }
  }

  // Done
  _comicRunning = false;
  const finalStatus = _comicStopFlag ? 'stopped' : 'done';
  COMIC.chapStatus[key] = finalStatus;
  saveComicState();

  _comicUpdateChapCard(chapIdx, finalStatus === 'done' ? 'done' : 'pending',
    finalStatus === 'done' ? `已完成 (${generated}图)` : '已停止',
    finalStatus === 'done' ? '#10b981' : '#e0336b');

  if (progArea) progArea.style.display = 'none';

  if (S.currentScreen === 'screen-comic') {
    renderComicGallery(novelId);
    const novel2 = S.novels.find(n => n.id === novelId);
    if (novel2) renderComicChapterList(novel2);
  }

  if (!_comicStopFlag) {
    showToast(`漫改完成！共生成 ${generated} 张图`);
    // If bg enabled, check if there are more chapters to process
    if (COMIC.bgEnabled) _comicBgCheckNext(novelId, chapIdx);
  }
}

function _comicBgCheckNext(novelId, fromChapIdx) {
  // Background mode: auto-proceed to next unprocessed chapter
  const novel = S.novels.find(n => n.id === novelId);
  if (!novel) return;
  for (let i = fromChapIdx + 1; i < novel.chapters.length; i++) {
    const key = `${novelId}_${i}`;
    if (!COMIC.chapStatus[key] || COMIC.chapStatus[key] === 'pending') {
      // Schedule next chapter
      _comicBgTimer = setTimeout(() => {
        _comicRun(novelId, i);
      }, 5000);
      _comicUpdateBgStatus(`后台自动漫改：准备处理第 ${i+1} 章…`);
      return;
    }
  }
  _comicUpdateBgStatus('所有章节已处理完毕');
}

function _comicUpdateBgStatus(msg) {
  const el = document.getElementById('comic-bg-status');
  if (el) { el.style.display = 'block'; el.textContent = msg; }
}

function stopComicGeneration() {
  _comicStopFlag = true;
  if (_comicBgTimer) { clearTimeout(_comicBgTimer); _comicBgTimer = null; }
  showToast('正在停止漫改…');
}

function _comicUpdateProgress(title, sub, done, total) {
  const titleEl = document.getElementById('comic-progress-title');
  const subEl = document.getElementById('comic-progress-sub');
  const barEl = document.getElementById('comic-progress-bar');
  const textEl = document.getElementById('comic-progress-text');
  if (titleEl) titleEl.textContent = title;
  if (subEl) subEl.textContent = sub;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  if (barEl) barEl.style.width = pct + '%';
  if (textEl) textEl.textContent = `${done} / ${total}`;
}

function _comicUpdateChapCard(chapIdx, status, statusText, color) {
  const card = document.getElementById(`comic-chap-card-${chapIdx}`);
  if (!card) return;
  card.className = 'comic-chapter-card' + (status === 'generating' ? ' generating' : status === 'done' ? ' done' : '');
  // Update status text in card
  const statusDiv = card.querySelector('[style*="flex-shrink:0"]');
  if (statusDiv) {
    const icon = status === 'generating' ? '⏳' : status === 'done' ? '✅' : '🎨';
    statusDiv.style.color = color;
    statusDiv.textContent = `${icon} ${statusText}`;
  }
}

async function _comicCallNovelAI(prompt) {
  const apiUrl = (S.settings.novelaiUrl || 'https://image.novelai.net').replace(/\/$/, '');
  const apiKey = S.settings.novelaiKey || '';
  const model = S.settings.novelaiModel || 'nai-diffusion-4-5-full';
  const width = S.settings.novelaiWidth || 832;
  const height = S.settings.novelaiHeight || 1216;
  const steps = S.settings.novelaiSteps || 28;
  const cfg = S.settings.novelaiCfg || 6;
  const sampler = S.settings.novelaiSampler || 'k_euler_ancestral';

  const body = {
    input: prompt,
    model: model,
    action: 'generate',
    parameters: {
      width, height, steps,
      scale: cfg,
      sampler,
      n_samples: 1,
      ucPreset: 0,
      qualityToggle: true,
      noise_schedule: S.settings.novelaiNoiseSchedule || 'native',
      negative_prompt: COMIC_STYLE_NEGATIVE,
      seed: Math.floor(Math.random() * 9999999999)
    }
  };

  const resp = await fetch(`${apiUrl}/ai/generate-image`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify(body)
  });

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`NAI API ${resp.status}: ${errText.slice(0, 100)}`);
  }

  // NAI returns a zip/binary. Try to extract the PNG.
  const arrBuf = await resp.arrayBuffer();
  const bytes = new Uint8Array(arrBuf);

  // Find PNG signature in the response (0x89 0x50 0x4E 0x47)
  const pngSig = [0x89, 0x50, 0x4E, 0x47];
  let pngStart = -1;
  for (let i = 0; i < bytes.length - 4; i++) {
    if (bytes[i] === pngSig[0] && bytes[i+1] === pngSig[1] && bytes[i+2] === pngSig[2] && bytes[i+3] === pngSig[3]) {
      pngStart = i;
      break;
    }
  }

  if (pngStart === -1) {
    // Try treating the whole response as the image
    const blob = new Blob([arrBuf], { type: 'image/png' });
    return await _blobToDataURL(blob);
  }

  const pngBytes = bytes.slice(pngStart);
  const blob = new Blob([pngBytes], { type: 'image/png' });
  return await _blobToDataURL(blob);
}

function _blobToDataURL(blob) {
  return new Promise((res, rej) => {
    const reader = new FileReader();
    reader.onload = () => res(reader.result);
    reader.onerror = () => rej(new Error('Failed to read blob'));
    reader.readAsDataURL(blob);
  });
}

function _comicSleep(ms) {
  return new Promise(resolve => {
    // Allow stop flag to interrupt
    const start = Date.now();
    const check = () => {
      if (_comicStopFlag || Date.now() - start >= ms) { resolve(); return; }
      setTimeout(check, 500);
    };
    check();
  });
}

// ── Settings ──
function openComicSettings() {
  const overlay = document.getElementById('comic-settings-overlay');
  if (overlay) {
    overlay.style.display = 'flex';
    _comicRefreshSettingsUI();
  }
}

function closeComicSettings() {
  const overlay = document.getElementById('comic-settings-overlay');
  if (overlay) overlay.style.display = 'none';
}

function _comicRefreshSettingsUI() {
  const styleSelect = document.getElementById('comic-style-select');
  if (styleSelect) styleSelect.value = COMIC.style;
  const intervalInput = document.getElementById('comic-interval-input');
  if (intervalInput) intervalInput.value = COMIC.intervalSecs;
  const toggle = document.getElementById('comic-bg-toggle');
  const knob = document.getElementById('comic-bg-knob');
  if (toggle) toggle.style.background = COMIC.bgEnabled ? '#e0336b' : '#ddd';
  if (knob) knob.style.left = COMIC.bgEnabled ? '20px' : '2px';
}

function toggleComicBackground() {
  COMIC.bgEnabled = !COMIC.bgEnabled;
  saveComicState();
  const toggle = document.getElementById('comic-bg-toggle');
  const knob = document.getElementById('comic-bg-knob');
  if (toggle) toggle.style.background = COMIC.bgEnabled ? '#e0336b' : '#ddd';
  if (knob) knob.style.left = COMIC.bgEnabled ? '20px' : '2px';
  showToast(COMIC.bgEnabled ? '后台漫改已启用' : '后台漫改已关闭');
}

function saveComicSettings() {
  const styleSelect = document.getElementById('comic-style-select');
  if (styleSelect) COMIC.style = styleSelect.value;
  const intervalInput = document.getElementById('comic-interval-input');
  if (intervalInput) COMIC.intervalSecs = Math.max(60, parseInt(intervalInput.value) || 60);
  saveComicState();
  closeComicSettings();
  showToast('设置已保存');
}

// ── Fullscreen viewer ──
function openComicFullscreen(novelId, panelIdx) {
  const panels = COMIC.gallery[novelId] || [];
  const panel = panels[panelIdx];
  if (!panel) return;
  const fs = document.getElementById('comic-fullscreen');
  const img = document.getElementById('comic-fullscreen-img');
  const caption = document.getElementById('comic-fullscreen-caption');
  if (fs) { fs.style.display = 'flex'; }
  if (img) img.src = panel.img;
  if (caption) caption.textContent = `第${(panel.chapterIdx||0)+1}章 · 第${(panel.sceneIdx||0)+1}格 · ${panel.scene ? panel.scene.slice(0,60) : ''}`;
}

function closeComicFullscreen() {
  const fs = document.getElementById('comic-fullscreen');
  if (fs) fs.style.display = 'none';
}

// ── Keyboard shortcut: close fullscreen on Escape ──
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeComicFullscreen();
});

// ── Background mode: if running and user navigates away, keep the _comicRun loop alive ──
// (The loop is just async JS and doesn't stop when the screen changes — this is intentional)


let xhsDMPeer = null;
function xhsInitDMPeer() {
  const myId = XHS.user.xiaohongshuId;
  if (!myId || typeof Peer === 'undefined') return;
  if (xhsDMPeer && !xhsDMPeer.destroyed) xhsDMPeer.destroy();
  try {
    xhsDMPeer = new Peer('xhs-dm-' + myId);
    xhsDMPeer.on('connection', conn => {
      conn.on('data', data => {
        if (data.type === 'xhs-dm') {
          XHS_DM.messages.push({from: data.fromId || conn.peer, text: data.text, ts: Date.now()});
          xhsRenderDMMessages();
          xhsShowNPCNotify('收到来自 ' + (data.fromId || '对方') + ' 的小红书私信');
        }
      });
    });
    xhsDMPeer.on('error', () => {}); // silent
  } catch(e) {}
}
if (XHS.user.xiaohongshuId) setTimeout(xhsInitDMPeer, 2000);

// ==================== 漫画大全 APP ====================

// Manga state
let MANGA = {
  selectedNovelId: null,
  chapFrom: 0,
  chapTo: 0,
  isConverting: false,
  bgMode: false,
  currentJobId: null,
  jobs: [], // { id, novelId, novelTitle, chapters:[{chapIdx,chapTitle,frames:[{scene,prompt,imgUrl,status}]}], status, ts }
  settings: {
    style: 'korean_webtoon',
    framesPerChap: 3,
    intervalSecs: 60,
    promptLang: 'en',
    bgMode: false
  }
};

// Style prompt maps
const MANGA_STYLE_PROMPTS = {
  korean_webtoon: 'korean webtoon style, manhwa, soft pastel colors, detailed eyes, romantic atmosphere, feminine aesthetic, high quality illustration',
  shoujo: 'shoujo manga style, big sparkly eyes, floral backgrounds, soft lines, delicate feminine art, pastel watercolor',
  manhwa_action: 'korean manhwa action style, dynamic poses, bold lines, vivid colors, dramatic lighting',
  anime_style: 'anime style illustration, vibrant colors, detailed backgrounds, expressive characters, high quality',
  chinese_manhua: 'chinese manhua style, ink brush details, dramatic composition, flowing robes, elegant aesthetic'
};

function loadMangaState() {
  try {
    const saved = localStorage.getItem('mangaApp');
    if (saved) {
      const d = JSON.parse(saved);
      MANGA.jobs = d.jobs || [];
      MANGA.settings = Object.assign(MANGA.settings, d.settings || {});
      MANGA.bgMode = MANGA.settings.bgMode || false;
    }
  } catch(e) {}
}
function saveMangaState() {
  try {
    localStorage.setItem('mangaApp', JSON.stringify({
      jobs: MANGA.jobs,
      settings: MANGA.settings
    }));
  } catch(e) {}
}

loadMangaState();

function renderMangaApp() {
  showScreen('screen-manga');
  switchMangaTab('create', document.getElementById('manga-tab-create'));
  loadMangaSettings();
  renderMangaNovelList();
  updateMangaBgIndicator();
  // If there's an active job, show progress
  const activeJob = MANGA.jobs.find(j => j.status === 'running');
  if (activeJob) {
    MANGA.currentJobId = activeJob.id;
    showMangaProgressView(activeJob);
  }
}

function switchMangaTab(tab, el) {
  document.querySelectorAll('.manga-tab').forEach(t => t.classList.remove('active'));
  if (el) el.classList.add('active');
  document.getElementById('manga-create-tab').style.display = tab === 'create' ? 'flex' : 'none';
  document.getElementById('manga-gallery-tab').style.display = tab === 'gallery' ? 'flex' : 'none';
  if (tab === 'gallery') renderMangaGallery();
}

function renderMangaNovelList() {
  const container = document.getElementById('manga-novel-list');
  if (!container) return;
  const novels = S.novels || [];
  if (novels.length === 0) {
    container.innerHTML = `<div style="text-align:center;padding:40px 20px;color:rgba(255,255,255,0.3);">
      <div style="font-size:40px;margin-bottom:10px;">📖</div>
      <div style="font-size:13px;">还没有小说，请先在<br>小说app中创建作品</div>
      <button onclick="openApp('novel')" style="margin-top:14px;padding:10px 20px;background:linear-gradient(135deg,#7b2fff,#cc88ff);border:none;border-radius:20px;color:#fff;font-size:13px;font-weight:700;cursor:pointer;font-family:var(--font);">去创作小说 →</button>
    </div>`;
    return;
  }
  const gradients = [
    'linear-gradient(145deg,#4a1870,#1a0a2e)',
    'linear-gradient(145deg,#1a1870,#0a0a2e)',
    'linear-gradient(145deg,#701a4a,#2e0a1a)',
    'linear-gradient(145deg,#1a4a1a,#0a2e0a)',
    'linear-gradient(145deg,#4a3a1a,#2e1a0a)',
  ];
  container.innerHTML = novels.map((n, i) => {
    const chapCount = (n.chapters||[]).length;
    const isSelected = MANGA.selectedNovelId === n.id;
    const grad = gradients[i % gradients.length];
    const coverHtml = (n.cover && (n.cover.startsWith('http') || n.cover.startsWith('data:')))
      ? `<img src="${n.cover}">`
      : `<span style="font-size:24px;">${n.cover||'📖'}</span>`;
    return `<div class="manga-novel-card ${isSelected?'selected':''}" onclick="selectMangaNovel('${n.id}')">
      <div class="manga-novel-cover" style="background:${grad};">${coverHtml}</div>
      <div class="manga-novel-info">
        <div class="manga-novel-name">${escHtml(n.title)}</div>
        <div class="manga-novel-meta">${n.genre||'小说'} · ${chapCount > 0 ? `共${chapCount}章` : '暂无章节'}</div>
        <div class="manga-novel-chaps">${chapCount > 0 ? `✦ 可漫改 ${chapCount} 章` : '⚠️ 请先添加章节'}</div>
      </div>
      ${isSelected ? '<div style="color:#cc88ff;font-size:20px;flex-shrink:0;">✓</div>' : ''}
    </div>`;
  }).join('');
}

function selectMangaNovel(novelId) {
  MANGA.selectedNovelId = novelId;
  renderMangaNovelList();
  const novel = S.novels.find(n => n.id === novelId);
  if (!novel || !novel.chapters || novel.chapters.length === 0) {
    document.getElementById('manga-chap-select-area').style.display = 'none';
    return;
  }
  // Populate chapter selects
  const fromSel = document.getElementById('manga-chap-from');
  const toSel = document.getElementById('manga-chap-to');
  const opts = novel.chapters.map((c, i) => `<option value="${i}">第${i+1}章 ${escHtml((c.title||'').substring(0,15))}</option>`).join('');
  fromSel.innerHTML = opts;
  toSel.innerHTML = opts;
  toSel.value = String(novel.chapters.length - 1);
  document.getElementById('manga-chap-select-area').style.display = 'block';
}

async function startMangaConversion() {
  const novel = S.novels.find(n => n.id === MANGA.selectedNovelId);
  if (!novel) { showToast('请先选择小说'); return; }
  if (!novel.chapters || novel.chapters.length === 0) { showToast('该小说暂无章节内容'); return; }
  if (!S.settings.novelaiKey) { showToast('请先在设置>API配置中填写NovelAI Key'); return; }

  const fromIdx = parseInt(document.getElementById('manga-chap-from').value)||0;
  const toIdx = parseInt(document.getElementById('manga-chap-to').value)||0;
  if (fromIdx > toIdx) { showToast('起始章节不能大于结束章节'); return; }

  const framesPerChap = parseInt(MANGA.settings.framesPerChap)||3;
  const selectedChaps = novel.chapters.slice(fromIdx, toIdx + 1);

  // Build job
  const jobId = 'manga_job_' + Date.now();
  const job = {
    id: jobId,
    novelId: novel.id,
    novelTitle: novel.title,
    status: 'running',
    ts: Date.now(),
    chapters: selectedChaps.map((c, i) => ({
      chapIdx: fromIdx + i,
      chapTitle: c.title || `第${fromIdx+i+1}章`,
      content: c.content || '',
      frames: Array.from({length: framesPerChap}, (_, fi) => ({
        frameIdx: fi,
        scene: '',
        prompt: '',
        imgUrl: null,
        status: 'waiting'
      }))
    }))
  };

  MANGA.jobs.push(job);
  MANGA.currentJobId = jobId;
  MANGA.isConverting = true;
  saveMangaState();
  showMangaProgressView(job);
  runMangaJob(jobId);
}

function showMangaProgressView(job) {
  document.getElementById('manga-step-pick').style.display = 'none';
  document.getElementById('manga-step-progress').style.display = 'flex';
  renderMangaPanelsList(job);
  updateMangaProgressBar(job);
}

function renderMangaPanelsList(job) {
  const container = document.getElementById('manga-panels-list');
  if (!container) return;
  container.innerHTML = job.chapters.map((chap, ci) => {
    const statusLabel = { waiting:'等待中', generating:'生成中', done:'完成', error:'失败' };
    const statusCls = { waiting:'waiting', generating:'generating', done:'done', error:'error' };
    // Determine chap status
    const chapDone = chap.frames.every(f => f.status === 'done');
    const chapGenerating = chap.frames.some(f => f.status === 'generating');
    const chapError = chap.frames.some(f => f.status === 'error') && !chapGenerating;
    const chapStatus = chapDone ? 'done' : chapGenerating ? 'generating' : chapError ? 'error' : 'waiting';

    const framesHtml = chap.frames.map((f, fi) => {
      if (f.imgUrl) {
        return `<div class="manga-frame">
          <img src="${f.imgUrl}" loading="lazy">
          <div class="manga-frame-num">${fi+1}</div>
          <div class="manga-frame-scene-label">${escHtml((f.scene||'').substring(0,30))}</div>
        </div>`;
      } else if (f.status === 'generating') {
        return `<div class="manga-frame">
          <div class="manga-frame-generating">
            <div style="font-size:24px;"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#c41455" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></div>
            <div>AI生成中…</div>
            <div class="loading-dots" style="justify-content:center;margin-top:4px;"><span></span><span></span><span></span></div>
          </div>
          <div class="manga-frame-num">${fi+1}</div>
        </div>`;
      } else if (f.status === 'error') {
        return `<div class="manga-frame">
          <div class="manga-frame-placeholder"><div class="placeholder-icon">×</div><div>生成失败</div></div>
          <div class="manga-frame-num">${fi+1}</div>
        </div>`;
      } else {
        return `<div class="manga-frame">
          <div class="manga-frame-placeholder"><div class="placeholder-icon">⏳</div><div>等待中</div></div>
          <div class="manga-frame-num">${fi+1}</div>
        </div>`;
      }
    }).join('');

    return `<div class="manga-panel-card" id="manga-chap-card-${ci}">
      <div class="manga-panel-header">
        <div class="manga-panel-chap">${escHtml(chap.chapTitle)}</div>
        <div class="manga-panel-status ${statusCls[chapStatus]}">${statusLabel[chapStatus]}</div>
      </div>
      <div class="manga-frames-grid">${framesHtml}</div>
    </div>`;
  }).join('');
}

function updateMangaProgressBar(job) {
  const totalFrames = job.chapters.reduce((s,c) => s + c.frames.length, 0);
  const doneFrames = job.chapters.reduce((s,c) => s + c.frames.filter(f=>f.status==='done'||f.status==='error').length, 0);
  const pct = totalFrames > 0 ? Math.round(doneFrames / totalFrames * 100) : 0;
  const fill = document.getElementById('manga-progress-fill');
  const title = document.getElementById('manga-progress-title');
  const sub = document.getElementById('manga-progress-sub');
  if (fill) fill.style.width = pct + '%';
  if (title) title.textContent = job.status === 'done' ? '漫改完成！' : job.status === 'stopped' ? '已停止' : `漫改进度 ${pct}%`;
  if (sub) sub.textContent = `${doneFrames}/${totalFrames} 张画面已生成`;
  // Update stop btn
  const stopBtn = document.getElementById('manga-stop-btn');
  if (stopBtn) {
    if (job.status === 'done' || job.status === 'stopped') {
      stopBtn.textContent = '重新选择小说';
      stopBtn.onclick = resetMangaToPickStep;
    }
  }
}

async function runMangaJob(jobId) {
  const job = MANGA.jobs.find(j => j.id === jobId);
  if (!job) return;
  const intervalSecs = Math.max(60, parseInt(MANGA.settings.intervalSecs)||60);
  let lastGenTime = 0;

  for (let ci = 0; ci < job.chapters.length; ci++) {
    const chap = job.chapters[ci];
    // First: ask AI to split chapter into scenes
    let scenes = [];
    try {
      scenes = await mangaSplitChapterIntoScenes(chap.content, chap.frames.length, chap.chapTitle);
    } catch(e) {
      scenes = chap.frames.map((_, i) => ({ scene: `场景${i+1}`, prompt: '' }));
    }

    for (let fi = 0; fi < chap.frames.length; fi++) {
      const currentJob = MANGA.jobs.find(j => j.id === jobId);
      if (!currentJob || currentJob.status === 'stopped') return;

      const frame = chap.frames[fi];
      frame.scene = scenes[fi]?.scene || `第${ci+1}章场景${fi+1}`;
      frame.prompt = scenes[fi]?.prompt || '';
      frame.status = 'generating';
      saveMangaState();
      renderMangaPanelsList(job);

      // Enforce minimum interval between generations
      const now = Date.now();
      const elapsed = now - lastGenTime;
      const waitMs = Math.max(0, intervalSecs * 1000 - elapsed);
      if (waitMs > 0 && lastGenTime > 0) {
        // Show countdown
        await mangaWaitWithCountdown(waitMs, ci, fi);
        const checkJob = MANGA.jobs.find(j => j.id === jobId);
        if (!checkJob || checkJob.status === 'stopped') return;
      }

      // Generate image
      try {
        const imgUrl = await generateMangaFrame(frame.prompt, frame.scene);
        frame.imgUrl = imgUrl;
        frame.status = 'done';
        lastGenTime = Date.now();
      } catch(err) {
        frame.status = 'error';
        frame.imgUrl = null;
        clog('warn', '漫画生图失败: ' + err.message);
      }

      saveMangaState();
      renderMangaPanelsList(job);
      updateMangaProgressBar(job);
    }
  }

  // Job complete
  job.status = 'done';
  MANGA.isConverting = false;
  saveMangaState();
  updateMangaProgressBar(job);
  showToast('漫改完成！可在「我的漫画」中查看');
  updateMangaBgIndicator();
}

async function mangaWaitWithCountdown(waitMs, ci, fi) {
  const endTime = Date.now() + waitMs;
  return new Promise(resolve => {
    function tick() {
      const remaining = Math.max(0, endTime - Date.now());
      // Update status display in the frame
      const job = MANGA.jobs.find(j => j.id === MANGA.currentJobId);
      if (job) {
        // Update the generating label to show countdown
        const chapCard = document.getElementById(`manga-chap-card-${ci}`);
        if (chapCard) {
          const genDivs = chapCard.querySelectorAll('.manga-frame-generating');
          if (genDivs[fi]) {
            const secs = Math.ceil(remaining/1000);
            genDivs[fi].querySelector('div:nth-child(2)').textContent = `等待间隔 ${secs}s…`;
          }
        }
      }
      if (remaining <= 0) { resolve(); return; }
      setTimeout(tick, 1000);
    }
    tick();
  });
}

async function mangaSplitChapterIntoScenes(content, frameCount, chapTitle) {
  if (!S.settings.apiUrl || !S.settings.apiKey) {
    // Fallback: split content evenly
    return fallbackSplitScenes(content, frameCount);
  }
  const lang = MANGA.settings.promptLang || 'en';
  const style = MANGA.settings.style || 'korean_webtoon';
  const styleDesc = MANGA_STYLE_PROMPTS[style] || MANGA_STYLE_PROMPTS.korean_webtoon;

  const sysPrompt = lang === 'en'
    ? `You are a manga storyboard artist. Split the given novel chapter into exactly ${frameCount} visual scenes for a ${style.replace(/_/g,' ')} manga. For each scene, provide a concise scene description in Chinese and a detailed NovelAI image prompt in English. Style keywords to always include: ${styleDesc}. Respond ONLY with a JSON array like: [{"scene":"场景描述","prompt":"English NovelAI prompt including style keywords"}]`
    : `你是漫画分镜师。将以下小说章节分成恰好${frameCount}个画面。每个画面给出简短的中文场景描述和英文NovelAI提示词（必须包含风格关键词：${styleDesc}）。只输出JSON数组：[{"scene":"场景描述","prompt":"English prompt with style keywords"}]`;

  try {
    const resp = await fetch((S.settings.apiUrl||'').replace(/\/$/,'') + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type':'application/json', 'Authorization':`Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o-mini',
        max_tokens: 1200,
        messages: [
          { role: 'system', content: sysPrompt },
          { role: 'user', content: `章节标题：${chapTitle}\n\n内容：${content.substring(0, 1200)}` }
        ]
      })
    });
    const data = await resp.json();
    let raw = data.choices?.[0]?.message?.content?.trim() || '';
    raw = raw.replace(/```json|```/g,'').trim();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.slice(0, frameCount);
  } catch(e) {
    clog('warn', '场景拆分失败，使用备用方案');
  }
  return fallbackSplitScenes(content, frameCount);
}

function fallbackSplitScenes(content, frameCount) {
  const style = MANGA.settings.style || 'korean_webtoon';
  const styleKw = MANGA_STYLE_PROMPTS[style] || MANGA_STYLE_PROMPTS.korean_webtoon;
  const chunkSize = Math.ceil(content.length / frameCount);
  return Array.from({ length: frameCount }, (_, i) => {
    const snippet = content.substring(i * chunkSize, (i+1) * chunkSize).replace(/\s+/g,' ').trim().substring(0, 50);
    return {
      scene: snippet || `场景${i+1}`,
      prompt: `${styleKw}, scene ${i+1}, manga panel, detailed illustration, high quality`
    };
  });
}

async function generateMangaFrame(prompt, scene) {
  const naiUrl = (S.settings.novelaiUrl || 'https://image.novelai.net').replace(/\/$/, '');
  const naiKey = S.settings.novelaiKey || '';
  if (!naiKey) throw new Error('NovelAI Key未配置');

  const style = MANGA.settings.style || 'korean_webtoon';
  const styleKw = MANGA_STYLE_PROMPTS[style] || MANGA_STYLE_PROMPTS.korean_webtoon;
  const fullPrompt = prompt
    ? `${prompt}, ${styleKw}`
    : `${styleKw}, manga panel, beautiful illustration, high quality`;

  const negPrompt = 'lowres, bad anatomy, bad hands, bad proportions, blurry, ugly, worst quality, low quality, normal quality, jpeg artifacts, signature, watermark, username';

  const model = S.settings.novelaiModel || 'nai-diffusion-4-5-full';
  const width = S.settings.novelaiWidth || 832;
  const height = S.settings.novelaiHeight || 1216;
  const steps = S.settings.novelaiSteps || 28;
  const cfg = S.settings.novelaiCfg || 6;
  const sampler = S.settings.novelaiSampler || 'k_euler_ancestral';

  const body = {
    input: fullPrompt,
    model,
    action: 'generate',
    parameters: {
      width, height, scale: cfg, steps,
      sampler,
      n_samples: 1,
      seed: Math.floor(Math.random() * 2147483647),
      ucPreset: 0,
      negative_prompt: negPrompt,
      qualityToggle: true,
      sm: false,
      sm_dyn: false,
      dynamic_thresholding: false,
      controlnet_strength: 1.0,
      legacy: false,
      add_original_image: false,
      cfg_rescale: 0,
      noise_schedule: S.settings.novelaiNoiseSchedule || 'native',
      legacy_v3_extend: false,
    }
  };

  const resp = await fetch(naiUrl + '/ai/generate-image', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${naiKey}`,
      'Accept': 'application/zip'
    },
    body: JSON.stringify(body)
  });

  if (!resp.ok) {
    const errText = await resp.text().catch(()=>'');
    throw new Error(`NovelAI错误 ${resp.status}: ${errText.substring(0,100)}`);
  }

  // Response is a zip containing the image
  const arrayBuf = await resp.arrayBuffer();
  const imgUrl = await extractImageFromNAIZip(arrayBuf);
  return imgUrl;
}

async function extractImageFromNAIZip(arrayBuf) {
  // NAI returns a ZIP with one PNG inside
  // Simple ZIP parser: find PK signature, locate the PNG data
  const bytes = new Uint8Array(arrayBuf);

  // Look for PNG signature within the zip local file entries
  // Each local file entry starts with: PK\x03\x04 (50 4B 03 04)
  let offset = 0;
  while (offset < bytes.length - 30) {
    // Local file header signature
    if (bytes[offset]===0x50 && bytes[offset+1]===0x4B && bytes[offset+2]===0x03 && bytes[offset+3]===0x04) {
      const comprMethod = bytes[offset+8] | (bytes[offset+9]<<8);
      const compressedSize = bytes[offset+18] | (bytes[offset+19]<<8) | (bytes[offset+20]<<16) | (bytes[offset+21]<<24);
      const filenameLen = bytes[offset+26] | (bytes[offset+27]<<8);
      const extraLen = bytes[offset+28] | (bytes[offset+29]<<8);
      const dataOffset = offset + 30 + filenameLen + extraLen;

      if (comprMethod === 0 && compressedSize > 100) {
        // Stored (no compression) - data is raw
        const pngBytes = bytes.slice(dataOffset, dataOffset + compressedSize);
        // Verify it starts with PNG magic
        if (pngBytes[0]===0x89 && pngBytes[1]===0x50 && pngBytes[2]===0x4E && pngBytes[3]===0x47) {
          const blob = new Blob([pngBytes], { type: 'image/png' });
          return URL.createObjectURL(blob);
        }
      } else if (comprMethod === 8 && compressedSize > 100) {
        // Deflate compressed
        try {
          const compressedBytes = bytes.slice(dataOffset, dataOffset + compressedSize);
          const ds = new DecompressionStream('deflate-raw');
          const writer = ds.writable.getWriter();
          const reader = ds.readable.getReader();
          writer.write(compressedBytes);
          writer.close();
          const chunks = [];
          let result;
          while (!(result = await reader.read()).done) chunks.push(result.value);
          const totalLen = chunks.reduce((a,c)=>a+c.length,0);
          const merged = new Uint8Array(totalLen);
          let off = 0;
          for (const c of chunks) { merged.set(c, off); off += c.length; }
          if (merged[0]===0x89 && merged[1]===0x50) {
            const blob = new Blob([merged], { type: 'image/png' });
            return URL.createObjectURL(blob);
          }
        } catch(e) {}
      }
      offset += 30 + filenameLen + extraLen + compressedSize;
    } else {
      offset++;
    }
  }
  throw new Error('无法从ZIP中提取图片');
}

function stopMangaConversion() {
  const job = MANGA.jobs.find(j => j.id === MANGA.currentJobId);
  if (job && job.status === 'running') {
    job.status = 'stopped';
    MANGA.isConverting = false;
    saveMangaState();
    updateMangaProgressBar(job);
    showToast('漫改已停止');
    updateMangaBgIndicator();
  }
}

function resetMangaToPickStep() {
  MANGA.currentJobId = null;
  MANGA.isConverting = false;
  MANGA.selectedNovelId = null;
  document.getElementById('manga-step-pick').style.display = 'flex';
  document.getElementById('manga-step-progress').style.display = 'none';
  document.getElementById('manga-chap-select-area').style.display = 'none';
  renderMangaNovelList();
}

// ── Gallery ──
function renderMangaGallery() {
  const grid = document.getElementById('manga-gallery-grid');
  if (!grid) return;
  const completedJobs = MANGA.jobs.filter(j => j.chapters && j.chapters.some(c => c.frames.some(f => f.imgUrl)));
  if (completedJobs.length === 0) {
    grid.style.display = 'flex';
    grid.style.flexDirection = 'column';
    grid.style.alignItems = 'center';
    grid.style.justifyContent = 'center';
    grid.innerHTML = `<div style="text-align:center;color:rgba(255,255,255,0.3);padding:60px 20px;">
      <div style="font-size:48px;margin-bottom:12px;"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></div>
      <div style="font-size:13px;">还没有漫画作品<br>去「漫改」选择小说开始创作吧</div>
    </div>`;
    return;
  }
  grid.style.display = 'grid';
  grid.style.flexDirection = '';
  grid.style.alignItems = '';
  grid.style.justifyContent = '';
  grid.innerHTML = completedJobs.map(job => {
    // Get first image as cover
    let coverImg = null;
    for (const chap of job.chapters) {
      for (const f of chap.frames) {
        if (f.imgUrl) { coverImg = f.imgUrl; break; }
      }
      if (coverImg) break;
    }
    const totalFrames = job.chapters.reduce((s,c)=>s+c.frames.filter(f=>f.imgUrl).length,0);
    const dateStr = new Date(job.ts).toLocaleDateString('zh-CN');
    return `<div class="manga-gallery-item" onclick="openMangaViewer('${job.id}')">
      <div class="manga-gallery-cover">
        ${coverImg ? `<img src="${coverImg}">` : '<span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg></span>'}
        <div style="position:absolute;top:6px;right:6px;background:rgba(123,47,255,0.8);color:#fff;font-size:9px;font-weight:700;padding:2px 6px;border-radius:8px;">${totalFrames}页</div>
      </div>
      <div class="manga-gallery-title">${escHtml(job.novelTitle||'漫画')}</div>
      <div class="manga-gallery-meta">${dateStr} · ${job.chapters.length}章</div>
    </div>`;
  }).reverse().join('');
}

function openMangaViewer(jobId) {
  const job = MANGA.jobs.find(j => j.id === jobId);
  if (!job) return;
  showScreen('screen-manga-viewer');
  document.getElementById('manga-viewer-title').textContent = job.novelTitle || '漫画';
  const pagesEl = document.getElementById('manga-viewer-pages');
  const allFrames = [];
  job.chapters.forEach(chap => {
    chap.frames.forEach(f => {
      if (f.imgUrl) allFrames.push({ scene: f.scene, imgUrl: f.imgUrl, chapTitle: chap.chapTitle });
    });
  });
  if (allFrames.length === 0) {
    pagesEl.innerHTML = '<div class="manga-viewer-empty"><div><svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></div><div>暂无生成的图片</div></div>';
    return;
  }
  pagesEl.innerHTML = allFrames.map((f, i) => `
    <div class="manga-viewer-page">
      <img src="${f.imgUrl}" loading="lazy">
      <div style="background:rgba(0,0,0,0.7);padding:6px 10px;font-size:10px;color:rgba(255,255,255,0.5);text-align:center;">${escHtml(f.chapTitle)} · 场景${i+1}：${escHtml((f.scene||'').substring(0,30))}</div>
    </div>`).join('');
}

function closeMangaViewer() {
  showScreen('screen-manga');
  renderMangaApp();
}

// ── Settings ──
function loadMangaSettings() {
  const s = MANGA.settings;
  const styleSel = document.getElementById('manga-style-select');
  const framesSel = document.getElementById('manga-frames-select');
  const intervalSel = document.getElementById('manga-interval-select');
  const langSel = document.getElementById('manga-lang-select');
  const bgToggle = document.getElementById('manga-bg-toggle');
  if (styleSel) styleSel.value = s.style || 'korean_webtoon';
  if (framesSel) framesSel.value = String(s.framesPerChap || 3);
  if (intervalSel) intervalSel.value = String(s.intervalSecs || 60);
  if (langSel) langSel.value = s.promptLang || 'en';
  if (bgToggle) bgToggle.classList.toggle('on', !!s.bgMode);
}

function saveMangaSettings() {
  MANGA.settings.style = document.getElementById('manga-style-select')?.value || 'korean_webtoon';
  MANGA.settings.framesPerChap = parseInt(document.getElementById('manga-frames-select')?.value)||3;
  MANGA.settings.intervalSecs = parseInt(document.getElementById('manga-interval-select')?.value)||60;
  MANGA.settings.promptLang = document.getElementById('manga-lang-select')?.value || 'en';
  saveMangaState();
}

function toggleMangaBgMode() {
  MANGA.settings.bgMode = !MANGA.settings.bgMode;
  MANGA.bgMode = MANGA.settings.bgMode;
  const btn = document.getElementById('manga-bg-toggle');
  if (btn) btn.classList.toggle('on', MANGA.settings.bgMode);
  saveMangaState();
  updateMangaBgIndicator();
  showToast(MANGA.settings.bgMode ? '后台漫改已启用' : '后台漫改已关闭');
}

function updateMangaBgIndicator() {
  let el = document.getElementById('manga-bg-status-badge');
  const inner = document.getElementById('phone-inner');
  if (!inner) return;
  if (MANGA.settings.bgMode && MANGA.isConverting) {
    if (!el) {
      el = document.createElement('div');
      el.id = 'manga-bg-status-badge';
      el.className = 'manga-bg-indicator';
      el.textContent = '漫改中';
      el.onclick = () => openApp('manga');
      inner.appendChild(el);
    }
  } else if (el) {
    el.remove();
  }
}

function openMangaSettings() {
  const overlay = document.getElementById('manga-settings-overlay');
  if (overlay) { overlay.style.display = 'flex'; loadMangaSettings(); }
}
function closeMangaSettings() {
  const overlay = document.getElementById('manga-settings-overlay');
  if (overlay) overlay.style.display = 'none';
  saveMangaSettings();
}
function closeMangaSettingsIfBg(e) {
  if (e.target === document.getElementById('manga-settings-overlay')) closeMangaSettings();
}

// ==================== TUTORIAL APP ====================
function renderTutorial() {
  const el = document.getElementById('tutorial-content');
  if (!el) return;
  const sections = [
    {
      title: '云朵机 · 完整使用指南',
      intro: '云朵机是一款模拟手机界面的 AI 互动应用，支持与 AI 角色深度聊天、AI 创作小说、逛 AI 社区、听音乐等丰富功能。<br><br>⚠️ <strong style="color:#ffd080;">使用前必读</strong>：所有 AI 功能都需要在「设置」中配置 API Key 才能正常使用。美化功能初次加载需要 VPN（壁纸图片托管于海外）。'
    },
    {
      icon: '🚀',
      color: '#3a7adf',
      name: '快速上手（新手必看）',
      items: [
        '第一步：打开「设置」应用，找到「API 配置」，填写你的 API 地址（Base URL）和 API Key，这是使用所有 AI 功能的前提',
        '第二步：打开「角色」应用，点击右上角「+」创建你的第一个 AI 角色，填写角色名字、性别和性格描述',
        '第三步：打开「微信」应用，你创建的角色会出现在联系人列表，点击即可开始与 AI 聊天',
        '锁屏密码默认为 1234，解锁后即可使用所有功能',
        '左右滑动桌面可切换到不同页面：第一页是主应用（微信/世界书/设置/美化），第二页有更多应用，第三页是日历和桌面小组件'
      ]
    },
    {
      icon: '⚙️',
      color: '#5a90c8',
      name: '设置 · API 配置详解',
      items: [
        'API 地址（Base URL）：填写你使用的 AI 服务商地址。OpenAI 官方为 https://api.openai.com，使用中转服务则填写中转地址（无需 VPN）',
        'API Key：在你使用的 AI 服务商官网申请，格式通常为 sk-xxxxx 或类似字符串',
        '模型名称：填写你想使用的模型，如 gpt-4o、gpt-4o-mini、claude-3-5-sonnet、deepseek-chat 等',
        '温度（Temperature）：控制 AI 回复的随机性，0.7~1.0 适合聊天，0.3~0.6 适合小说续写，默认推荐 0.8',
        '最大 Token：控制每次 AI 回复的最大长度，推荐设置 800~2000，太小会导致回复被截断',
        'NovelAI 配置（可选）：用于生成 AI 插图，需要单独的 NovelAI Key，支持 V3/V4/V4.5 模型',
        '锁屏密码设置：可在「设置」中的「锁屏密码」选项修改默认密码 1234'
      ]
    },
    {
      icon: '💬',
      color: '#3ab8e8',
      name: '微信 · AI 聊天功能',
      items: [
        '聊天主界面：点击联系人进入聊天，在底部输入框输入消息，按「发送」或点击 AI 图标让 AI 回复',
        '触发 AI 回复：直接点击输入框右侧的 AI 头像按钮（狗头图标），AI 会根据上下文自动生成回复，也可以先输入消息再发送',
        '消息操作：长按消息气泡，可以复制消息内容',
        '发送图片：点击输入框左侧「+」打开扩展菜单，选择「发图片」可上传本地图片发送给 AI',
        '视频通话：扩展菜单中有「视频通话」选项，AI 会以文字字幕形式模拟通话对话',
        '语音消息：扩展菜单中选择「语音」，AI 会生成一条语音风格的文字回复',
        '红包功能：扩展菜单中可以发送虚拟红包，输入金额和留言，增加互动趣味',
        '群聊功能：在微信主界面点击右上角「+」可创建群聊，选择多个角色，AI 角色会轮流参与对话',
        '聊天设置：点击聊天界面右上角「⋯」，可设置角色专属系统提示词、你的昵称和头像，以及角色当前状态',
        'AI 历史记录：扩展菜单中的「API历史」可查看最近的 AI 对话原始数据，方便排查问题'
      ]
    },
    {
      icon: '👤',
      color: '#4ab4e8',
      name: '角色 · 创建与管理',
      items: [
        '创建角色：点击角色应用右上角「+」，填写角色名字（必填）、性别、人设/性格描述（越详细 AI 越准确）',
        '角色头像：在创建或编辑角色时，点击头像区域可上传本地图片，或输入图片 URL',
        '角色人设（Persona）：这是最重要的字段，用自然语言描述角色的性格、背景故事、说话方式，例如："是一名温柔的大学生，喜欢看书，说话时常带点儿语气词，不善于表达感情但内心很细腻"',
        '开场白：设置角色与你第一次聊天时说的第一句话，让对话有一个好的开始',
        '角色手机：在角色详情页下方有「查看角色手机」按钮，可进入该角色的专属手机桌面界面',
        '导出角色：在角色编辑页点击「导出」可将角色保存为 JSON 文件备份或分享给他人',
        '导入角色：在角色主界面右上角有导入按钮，支持导入 JSON 格式的角色文件',
        '删除角色：长按角色卡片或进入编辑页面，可以删除角色（聊天记录会一并删除）'
      ]
    },
    {
      icon: '📖',
      color: '#f5c842',
      name: '小说 · AI 创作功能',
      items: [
        '新建小说：在小说应用底部点击「新建」，填写书名、类型标签（如"都市 甜宠"）和简介，AI 会自动生成第一章',
        '续写功能：进入小说后，在章节列表底部点击「续写下一章」，可以输入本章大纲提示，或直接点「自动续写」让 AI 自由发挥',
        '文风选择：在小说主界面顶部有文风选择栏，可切换温馨、虐心、轻松等不同写作风格，影响 AI 创作风格',
        '阅读章节：点击章节列表中的「阅读」按钮，进入沉浸阅读模式',
        'AI 修改章节：在阅读模式右上角有「AI 修改」选项，可以输入修改要求让 AI 对当前章节进行重写',
        '手动编辑：在阅读模式可直接手动修改章节文字内容，点击「保存」生效',
        '字数目标：在小说详情设置中可指定每章目标字数（建议 800~2000 字）',
        '导入 TXT：小说应用支持导入本地 .txt 格式小说，会自动识别章节结构',
        '小说书签：点击书名右侧菜单可设置简介、修改封面',
        '书名 AI 生成：在各分类下点击「AI 生成书名」按钮，AI 会为你推荐新书名'
      ]
    },
    {
      icon: '📢',
      color: '#38b0e8',
      name: '论坛 · AI 社区',
      items: [
        'AI 自动发帖：论坛会根据你绑定的 AI 角色自动生成帖子内容，模拟一个活跃的社区',
        '查看帖子：在帖子列表点击任意帖子查看全文，支持下拉刷新加载更多',
        '互动操作：进入帖子详情后可以点赞、发表评论，AI 会以其他用户身份进行回复',
        '发布新帖：点击右上角「+」按钮，输入标题和内容，发布后 AI 会自动生成其他用户的互动',
        '论坛设置：点击右上角「⚙️」可配置论坛的 AI 自动发帖功能和发帖频率'
      ]
    },
    {
      icon: '🎵',
      color: '#30c4b8',
      name: '云音乐 · 本地播放',
      items: [
        '添加音乐：点击右上角「+」，从设备中选择本地音频文件（支持 mp3、wav、m4a 等格式）添加到播放列表',
        '播放模式：在播放器界面可切换顺序播放（→）、随机播放（🔀）、单曲循环（🔁）三种模式',
        '动态岛：有歌曲正在播放时，桌面顶部黑色胶囊（动态岛）会显示歌曲信息和波形动画，点击即可展开查看完整控制面板',
        '锁屏歌词：在锁屏界面也会显示当前播放的歌曲和控制按钮',
        '专辑封面：导入的音频如果包含内嵌封面会自动显示，否则显示默认图案'
      ]
    },
    {
      icon: '🎨',
      color: '#b090e8',
      name: '美化 · 个性化界面',
      items: [
        '壁纸设置：在美化应用的「壁纸」标签页，点击「上传图片」可将本地图片设为桌面壁纸，也可以输入图片 URL',
        'VPN 提示：美化应用中默认壁纸图片来自海外图床，初次加载需要开启 VPN，否则图片可能无法显示',
        'CSS 编辑：进阶用户可使用「CSS编辑」标签页，直接输入自定义 CSS 代码修改界面样式',
        '导入/导出：可将当前美化配置（壁纸+CSS）导出为 JSON 文件，或导入他人分享的美化包',
        '桌面小挂件：桌面上的云朵挂件可长按拖动位置，点击可切换晴天/雨天模式，同时改变桌面背景和签名文字'
      ]
    },
    {
      icon: '🌍',
      color: '#6a9ce8',
      name: '世界书 · 全局背景设定',
      items: [
        '世界书的作用：世界书中的内容会自动注入到每次 AI 对话的上下文中，相当于给所有角色共享的"世界观背景"',
        '创建世界书：点击右上角「+」新建一本世界书，然后添加条目（每个条目是一段设定描述）',
        '条目格式：每个条目建议包含一个主题（如"魔法体系"）和详细描述，AI 在对话时会参考这些信息',
        '全局世界书：在世界书设置中可将某本世界书标记为「全局」，对所有角色对话生效',
        '角色专属世界书：在角色设置中也可以为单个角色指定专属世界书，只对该角色生效',
        '适用场景：如果你在创作一个特定世界观的故事（如玄幻、末世），可以在世界书中写入详细设定，让 AI 角色的回复更加符合世界观'
      ]
    },
    {
      icon: '📝',
      color: '#4aaae0',
      name: '预设 · 系统提示词管理',
      items: [
        '预设是什么：预设是发送给 AI 的「系统提示词」（System Prompt），用于设定 AI 的整体行为方式和扮演规则',
        '创建预设：点击右上角「+」，输入预设名称和系统提示词内容，保存后可在聊天中调用',
        '切换预设：在聊天设置（⋯）中可以为每个角色选择使用哪个预设模板',
        '推荐写法：预设中可以写"你是一个 AI 角色扮演助手，请以角色身份回复，不要出戏，不要说自己是 AI" 等指令',
        '高级用法：预设支持使用 {{char}} {{user}} 等占位符，会在发送时自动替换为角色名和用户名'
      ]
    },
    {
      icon: '🔤',
      color: '#38c0b0',
      name: '字体 · 自定义文字样式',
      items: [
        '添加字体：点击右上角「+」，输入 Google Fonts 或其他字体的 CSS 导入链接，保存后即可应用',
        '切换字体：点击字体列表中的某个字体名称，界面文字会立即切换为该字体',
        '恢复默认：在字体列表顶部有「恢复默认字体」按钮，可撤销自定义字体'
      ]
    },
    {
      icon: '📸',
      color: '#ff2442',
      name: '小红书 · AI 社交平台',
      items: [
        '小红书是模拟真实小红书风格的 AI 社交应用，你绑定的 AI 角色会在其中自动发布帖子',
        '绑定角色：进入小红书后，点击「设置」标签，在角色绑定区域选择哪些角色可以在小红书发帖',
        '自动发帖：在设置中开启「自动发帖」后，绑定的角色会按照设定的间隔时间自动生成并发布帖子',
        '查看帖子：在「发现」标签页可以浏览所有角色发布的帖子，点击进入详情可以查看、点赞和评论',
        '发帖方向：可以为每个角色设置发帖方向（如"分享日常美食""记录读书心得"），AI 会按照方向生成内容',
        '图片生成：如果配置了 NovelAI Key，角色发帖时会自动生成配套插图',
        '私信功能：支持与其他通过联机中心连接的好友在小红书中互发私信'
      ]
    },
    {
      icon: '🔗',
      color: '#5a78e8',
      name: '联机中心 · P2P 互联',
      items: [
        '联机中心用于与好友实时共享角色和小说内容，通过 P2P 直连，无需服务器',
        '获取身份码：进入「联机中心」，顶部会显示你的专属 8 位身份码（如 ABCD-EFGH）',
        '连接好友：在下方输入框填入好友的身份码，点击「连接」，连接成功后可查看好友的角色和小说',
        '导入角色：在好友主页中，点击角色卡片右侧的「导入」按钮，可将好友的角色添加到本地',
        '注意：联机功能需要双方都在线且开启应用，连接为实时 P2P，关闭页面后连接断开'
      ]
    },
    {
      icon: '❓',
      color: '#8878d8',
      name: '常见问题解答',
      items: [
        'Q：AI 不回复怎么办？A：检查「设置」中 API 地址和 Key 是否填写正确，API 地址末尾不要加斜杠；确认账户余额充足；检查是否需要 VPN',
        'Q：聊天记录丢失怎么办？A：聊天记录存储在浏览器本地（IndexedDB），清除浏览器缓存会导致数据丢失，建议定期在角色设置中导出备份',
        'Q：美化图片显示不出来？A：默认壁纸托管在海外图床，需要开启 VPN；或者在美化中上传本地图片作为壁纸',
        'Q：NovelAI 生图失败？A：确认 NovelAI Key 正确，且账户有余额；生图接口在国内需要 VPN；检查 NovelAI URL 配置是否正确',
        'Q：小说续写内容很短？A：在设置中增大最大 Token 数量（建议 2000 以上），并在小说设置中提高目标字数',
        'Q：如何备份所有数据？A：在「设置 - 导入/导出」中可以将所有设置、角色、小说等数据打包导出为 JSON 文件保存'
      ]
    }
  ];

  el.innerHTML = sections.map((s, i) => {
    if (i === 0) return `
      <div style="background:linear-gradient(135deg,rgba(50,80,150,0.5),rgba(30,50,100,0.4));border-radius:18px;padding:18px 16px;border:1px solid rgba(100,150,255,0.2);">
        <div style="font-size:16px;font-weight:800;color:#fff;margin-bottom:10px;letter-spacing:0.5px;">${s.title}</div>
        <div style="font-size:12px;color:rgba(180,210,255,0.85);line-height:1.9;">${s.intro}</div>
      </div>`;
    return `
      <div style="background:rgba(255,255,255,0.05);border-radius:16px;padding:14px 14px 12px;border:1px solid rgba(100,150,255,0.1);">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
          <div style="width:36px;height:36px;border-radius:12px;background:${s.color};display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;box-shadow:0 3px 10px rgba(0,0,0,0.3);">${s.icon}</div>
          <div style="font-size:14px;font-weight:700;color:#fff;">${s.name}</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:7px;">
          ${s.items.map(item => `<div style="display:flex;gap:8px;align-items:flex-start;"><div style="width:5px;height:5px;border-radius:50%;background:rgba(120,180,255,0.55);flex-shrink:0;margin-top:5px;"></div><div style="font-size:11.5px;color:rgba(190,220,255,0.88);line-height:1.75;">${item}</div></div>`).join('')}
        </div>
      </div>`;
  }).join('');
}



