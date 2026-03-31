// ==================== CLOUD WIDGET ====================
// States: 0=white cloud (default), 1=dark cloud+rain, 2=sunny after rain
let cloudState = parseInt(localStorage.getItem('cloudState') || '0');
let cloudDragActive = false;
let cloudDragOffX = 0, cloudDragOffY = 0;
let cloudPos = JSON.parse(localStorage.getItem('cloudPos') || 'null') || { x: 210, y: 100 };

const CLOUD_SVGS = {
  // State 0: cute white cloud
  white: `<svg width="72" height="52" viewBox="0 0 72 52" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="36" cy="38" rx="30" ry="14" fill="rgba(255,255,255,0.15)"/>
    <path d="M12 34 Q12 22 22 22 Q23 13 32 11 Q41 9 46 17 Q54 15 57 23 Q64 23 64 31 Q64 39 56 39 L18 39 Q10 39 10 33 Q10 27 12 34Z" fill="rgba(255,255,255,0.92)" stroke="rgba(200,230,255,0.6)" stroke-width="1"/>
    <!-- cute face -->
    <circle cx="28" cy="29" r="2" fill="rgba(100,150,200,0.7)"/>
    <circle cx="40" cy="27" r="2" fill="rgba(100,150,200,0.7)"/>
    <path d="M30 33 Q34 36 38 33" stroke="rgba(100,150,200,0.7)" stroke-width="1.5" stroke-linecap="round" fill="none"/>
    <!-- rosy cheeks -->
    <circle cx="24" cy="32" r="3" fill="rgba(255,150,150,0.3)"/>
    <circle cx="44" cy="30" r="3" fill="rgba(255,150,150,0.3)"/>
    <!-- highlight -->
    <ellipse cx="22" cy="22" rx="5" ry="3" fill="rgba(255,255,255,0.5)" transform="rotate(-15,22,22)"/>
  </svg>`,

  // State 1: dark cloud + rain drops
  dark: `<svg width="72" height="68" viewBox="0 0 72 68" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="36" cy="36" rx="30" ry="13" fill="rgba(60,80,120,0.2)"/>
    <path d="M12 34 Q12 22 22 22 Q23 13 32 11 Q41 9 46 17 Q54 15 57 23 Q64 23 64 31 Q64 39 56 39 L18 39 Q10 39 10 33 Q10 27 12 34Z" fill="rgba(80,90,130,0.88)" stroke="rgba(100,120,180,0.4)" stroke-width="1"/>
    <!-- angry face -->
    <path d="M25 27 Q28 24 31 27" stroke="rgba(150,170,220,0.8)" stroke-width="1.5" stroke-linecap="round" fill="none"/>
    <path d="M38 25 Q41 22 44 25" stroke="rgba(150,170,220,0.8)" stroke-width="1.5" stroke-linecap="round" fill="none"/>
    <circle cx="28" cy="30" r="1.8" fill="rgba(150,170,230,0.9)"/>
    <circle cx="41" cy="28" r="1.8" fill="rgba(150,170,230,0.9)"/>
    <path d="M30 34 Q34 32 38 34" stroke="rgba(150,170,220,0.7)" stroke-width="1.5" stroke-linecap="round" fill="none"/>
    <!-- rain drops animated -->
    <line x1="20" y1="42" x2="17" y2="52" stroke="rgba(120,190,255,0.85)" stroke-width="2" stroke-linecap="round">
      <animate attributeName="y1" values="42;42;44" dur="0.6s" repeatCount="indefinite"/>
      <animate attributeName="y2" values="52;52;54" dur="0.6s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.85;0.5;0.85" dur="0.6s" repeatCount="indefinite"/>
    </line>
    <line x1="32" y1="43" x2="29" y2="55" stroke="rgba(120,190,255,0.8)" stroke-width="2" stroke-linecap="round">
      <animate attributeName="y1" values="43;45;43" dur="0.7s" repeatCount="indefinite"/>
      <animate attributeName="y2" values="55;57;55" dur="0.7s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.8;0.4;0.8" dur="0.7s" repeatCount="indefinite"/>
    </line>
    <line x1="44" y1="42" x2="41" y2="53" stroke="rgba(120,190,255,0.9)" stroke-width="2" stroke-linecap="round">
      <animate attributeName="y1" values="42;44;42" dur="0.5s" repeatCount="indefinite"/>
      <animate attributeName="y2" values="53;55;53" dur="0.5s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.9;0.45;0.9" dur="0.5s" repeatCount="indefinite"/>
    </line>
    <line x1="56" y1="43" x2="53" y2="54" stroke="rgba(120,190,255,0.75)" stroke-width="2" stroke-linecap="round">
      <animate attributeName="y1" values="44;42;44" dur="0.8s" repeatCount="indefinite"/>
      <animate attributeName="y2" values="55;53;55" dur="0.8s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.75;0.35;0.75" dur="0.8s" repeatCount="indefinite"/>
    </line>
  </svg>`,

  // State 2: white cloud + sun peeking above
  sunny: `<svg width="72" height="70" viewBox="0 0 72 70" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- sun rays -->
    <g transform="translate(52,16)">
      <circle cx="0" cy="0" r="10" fill="rgba(255,220,60,0.9)">
        <animate attributeName="r" values="9;11;9" dur="2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="0" cy="0" r="15" fill="rgba(255,220,60,0.2)">
        <animate attributeName="r" values="14;17;14" dur="2s" repeatCount="indefinite"/>
      </circle>
      <!-- sun rays lines -->
      <line x1="0" y1="-18" x2="0" y2="-22" stroke="rgba(255,210,50,0.8)" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="18" x2="0" y2="22" stroke="rgba(255,210,50,0.8)" stroke-width="2" stroke-linecap="round"/>
      <line x1="-18" y1="0" x2="-22" y2="0" stroke="rgba(255,210,50,0.8)" stroke-width="2" stroke-linecap="round"/>
      <line x1="18" y1="0" x2="22" y2="0" stroke="rgba(255,210,50,0.8)" stroke-width="2" stroke-linecap="round"/>
      <line x1="-13" y1="-13" x2="-16" y2="-16" stroke="rgba(255,210,50,0.6)" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="13" y1="-13" x2="16" y2="-16" stroke="rgba(255,210,50,0.6)" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="-13" y1="13" x2="-16" y2="16" stroke="rgba(255,210,50,0.6)" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="13" y1="13" x2="16" y2="16" stroke="rgba(255,210,50,0.6)" stroke-width="1.5" stroke-linecap="round"/>
    </g>
    <!-- cloud body -->
    <ellipse cx="32" cy="50" rx="28" ry="12" fill="rgba(255,255,255,0.12)"/>
    <path d="M8 46 Q8 36 18 36 Q19 27 28 25 Q37 23 42 30 Q49 28 52 35 Q58 35 58 42 Q58 49 51 49 L14 49 Q7 49 7 44 Q7 39 8 46Z" fill="rgba(255,255,255,0.93)" stroke="rgba(200,230,255,0.5)" stroke-width="1"/>
    <!-- happy face on cloud -->
    <circle cx="26" cy="40" r="1.8" fill="rgba(100,150,200,0.7)"/>
    <circle cx="37" cy="38" r="1.8" fill="rgba(100,150,200,0.7)"/>
    <path d="M28 44 Q32 47 36 44" stroke="rgba(100,150,200,0.7)" stroke-width="1.5" stroke-linecap="round" fill="none"/>
    <!-- rosy cheeks -->
    <circle cx="22" cy="43" r="2.5" fill="rgba(255,150,150,0.3)"/>
    <circle cx="40" cy="41" r="2.5" fill="rgba(255,150,150,0.3)"/>
    <!-- highlight -->
    <ellipse cx="18" cy="34" rx="4" ry="2.5" fill="rgba(255,255,255,0.55)" transform="rotate(-15,18,34)"/>
  </svg>`
};

// Backgrounds per state
const CLOUD_BG = {
  0: 'linear-gradient(180deg, #8fafc0 0%, #a8c2cc 20%, #bdd4da 55%, #4a6878 100%)',  // rainy default
  1: 'linear-gradient(180deg, #4a5568 0%, #6b7a8d 20%, #8fafc0 55%, #3a4a58 100%)',  // stormy
  2: 'linear-gradient(180deg, #87ceeb 0%, #b0dff5 20%, #e0f4ff 55%, #a8d8ea 80%, #7ec8e3 100%)' // sunny after rain
};

function cloudWidgetRender() {
  const cw = document.getElementById('cloud-widget');
  if (!cw) return;
  cw.innerHTML = CLOUD_SVGS[cloudState === 0 ? 'white' : cloudState === 1 ? 'dark' : 'sunny'];
  cw.style.left = cloudPos.x + 'px';
  cw.style.top = cloudPos.y + 'px';
  // Update width for hitbox
  cw.style.width = '72px';
  cw.style.height = cloudState === 1 ? '68px' : cloudState === 2 ? '70px' : '52px';
}

function cloudWidgetShow() {
  const cw = document.getElementById('cloud-widget');
  if (!cw) return;
  cw.style.display = 'block';
  cloudWidgetRender();
}

function cloudWidgetHide() {
  const cw = document.getElementById('cloud-widget');
  if (cw) cw.style.display = 'none';
}

function cloudApplyBackground() {
  const inner = document.getElementById('phone-inner');
  if (!inner) return;
  inner.style.background = CLOUD_BG[cloudState];
  // Also update homescreen rain overlay visibility
  const hs = document.getElementById('homescreen');
  if (hs) {
    if (cloudState === 2) {
      hs.dataset.weather = 'sunny';
    } else if (cloudState === 1) {
      hs.dataset.weather = 'rain';
    } else {
      hs.dataset.weather = 'cloudy';
    }
  }
  // Update rain signature widget on page 2
  updateWeatherSignature();
}

function updateWeatherSignature() {
  const sigEl = document.getElementById('rain-sig-display');
  const widgetEl = document.getElementById('rain-signature-widget');
  if (!sigEl || !widgetEl) return;
  if (cloudState === 2) {
    // Sunny signature
    const customSunny = localStorage.getItem('sunnySig') || '雨后初晴，所有的等待都值得';
    sigEl.textContent = customSunny;
    widgetEl.style.background = 'linear-gradient(145deg,rgba(255,200,60,0.18),rgba(255,240,180,0.22))';
    widgetEl.style.borderColor = 'rgba(255,200,60,0.3)';
    // Change label
    const label = widgetEl.querySelector('[style*="雨天签名"], .sig-label');
    const labelEl = widgetEl.querySelector('[style*="letter-spacing:1px"]');
    if (labelEl) labelEl.textContent = '晴天签名';
    // Change icon to sun
    const iconEl = widgetEl.querySelector('svg');
    if (iconEl) iconEl.outerHTML = `<svg viewBox="0 0 20 20" width="16" height="16" fill="none"><circle cx="10" cy="10" r="4" fill="rgba(255,200,60,0.9)"/><line x1="10" y1="1" x2="10" y2="3.5" stroke="rgba(255,200,60,0.8)" stroke-width="1.5" stroke-linecap="round"/><line x1="10" y1="16.5" x2="10" y2="19" stroke="rgba(255,200,60,0.8)" stroke-width="1.5" stroke-linecap="round"/><line x1="1" y1="10" x2="3.5" y2="10" stroke="rgba(255,200,60,0.8)" stroke-width="1.5" stroke-linecap="round"/><line x1="16.5" y1="10" x2="19" y2="10" stroke="rgba(255,200,60,0.8)" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  } else {
    // Rain signature — always read from localStorage, never from stale DOM content
    const customRain = localStorage.getItem('rainSig') || localStorage.getItem('rainSignature') || '总有人穿过大雨拥抱你';
    sigEl.textContent = customRain;
    widgetEl.style.background = 'linear-gradient(145deg,rgba(20,35,55,0.92),rgba(30,50,75,0.95))';
    widgetEl.style.borderColor = 'rgba(100,160,220,0.25)';
    const labelEl = widgetEl.querySelector('[style*="letter-spacing:1px"]');
    if (labelEl) labelEl.textContent = '雨天签名';
    const iconEl = widgetEl.querySelector('svg');
    if (iconEl) iconEl.outerHTML = `<svg viewBox="0 0 20 20" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17 9a7 7 0 10-3.29 5.94A4 4 0 1017 9z" fill="#4a90c8" fill-opacity="0.8"/><line x1="7" y1="13" x2="6" y2="17" stroke="#90c8ff" stroke-width="1.4" stroke-linecap="round"/><line x1="10" y1="13" x2="9" y2="18" stroke="#90c8ff" stroke-width="1.4" stroke-linecap="round"/><line x1="13" y1="13" x2="12" y2="17" stroke="#90c8ff" stroke-width="1.4" stroke-linecap="round"/></svg>`;
  }
}

function cloudWidgetClick() {
  if (cloudDragActive) return; // don't trigger click after drag
  // Cycle: 0(white) → 1(dark+rain) → 2(sunny) → 0(white)
  // But on click from white→dark, from dark→sunny, from sunny→white
  if (cloudState === 0) {
    cloudState = 1; // white → dark cloud + rain
  } else if (cloudState === 1) {
    cloudState = 2; // dark → sunny after rain
  } else {
    cloudState = 0; // sunny → back to white cloud (back to rainy background)
  }
  localStorage.setItem('cloudState', String(cloudState));
  cloudWidgetRender();
  cloudApplyBackground();
}

// Long-press drag for cloud widget
function initCloudWidgetDrag() {
  const cw = document.getElementById('cloud-widget');
  if (!cw) return;

  let longPressTimer = null;
  let isDragging = false;
  let pointerStartX = 0, pointerStartY = 0;
  let cloudStartX = 0, cloudStartY = 0;
  let hasMoved = false;

  function getPhoneRect() {
    return document.getElementById('phone-inner').getBoundingClientRect();
  }

  function clampCloudPos(x, y) {
    const phoneW = 355, phoneH = 730;
    const cwW = 72, cwH = cloudState === 1 ? 68 : cloudState === 2 ? 70 : 52;
    const dockH = 90; // dock height to avoid
    x = Math.max(0, Math.min(phoneW - cwW, x));
    y = Math.max(44, Math.min(phoneH - cwH - dockH, y));
    return { x, y };
  }

  cw.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    const rect = getPhoneRect();
    pointerStartX = t.clientX - rect.left;
    pointerStartY = t.clientY - rect.top;
    cloudStartX = cloudPos.x;
    cloudStartY = cloudPos.y;
    hasMoved = false;
    isDragging = false;
    longPressTimer = setTimeout(() => {
      isDragging = true;
      cloudDragActive = true;
      cw.style.opacity = '0.75';
      cw.style.transform = 'scale(1.15)';
      if (navigator.vibrate) navigator.vibrate(30);
    }, 400);
    e.preventDefault();
  }, { passive: false });

  cw.addEventListener('touchmove', (e) => {
    if (!isDragging) { clearTimeout(longPressTimer); return; }
    const t = e.touches[0];
    const rect = getPhoneRect();
    const curX = t.clientX - rect.left;
    const curY = t.clientY - rect.top;
    const dx = curX - pointerStartX;
    const dy = curY - pointerStartY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) hasMoved = true;
    const clamped = clampCloudPos(cloudStartX + dx, cloudStartY + dy);
    cloudPos = clamped;
    cw.style.left = cloudPos.x + 'px';
    cw.style.top = cloudPos.y + 'px';
    e.preventDefault();
  }, { passive: false });

  cw.addEventListener('touchend', () => {
    clearTimeout(longPressTimer);
    cw.style.opacity = '1';
    cw.style.transform = '';
    if (isDragging && hasMoved) {
      localStorage.setItem('cloudPos', JSON.stringify(cloudPos));
      setTimeout(() => { cloudDragActive = false; }, 200);
    } else {
      if (!isDragging) cloudWidgetClick();
      cloudDragActive = false;
    }
    isDragging = false;
  });

  // Mouse support for desktop testing
  let mouseDown = false, mouseLongTimer = null, mouseMoved = false;
  let mouseStartPX = 0, mouseStartPY = 0, mouseCloudX = 0, mouseCloudY = 0;
  cw.addEventListener('mousedown', (e) => {
    const rect = getPhoneRect();
    mouseStartPX = e.clientX - rect.left;
    mouseStartPY = e.clientY - rect.top;
    mouseCloudX = cloudPos.x;
    mouseCloudY = cloudPos.y;
    mouseDown = true; mouseMoved = false;
    mouseLongTimer = setTimeout(() => {
      cloudDragActive = true;
      cw.style.opacity = '0.75';
      cw.style.transform = 'scale(1.15)';
    }, 400);
    e.preventDefault();
  });
  document.addEventListener('mousemove', (e) => {
    if (!mouseDown || !cloudDragActive) return;
    const rect = getPhoneRect();
    const curX = e.clientX - rect.left;
    const curY = e.clientY - rect.top;
    const dx = curX - mouseStartPX;
    const dy = curY - mouseStartPY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) mouseMoved = true;
    const clamped = clampCloudPos(mouseCloudX + dx, mouseCloudY + dy);
    cloudPos = clamped;
    cw.style.left = cloudPos.x + 'px';
    cw.style.top = cloudPos.y + 'px';
  });
  document.addEventListener('mouseup', () => {
    if (!mouseDown) return;
    clearTimeout(mouseLongTimer);
    cw.style.opacity = '1';
    cw.style.transform = '';
    mouseDown = false;
    if (cloudDragActive && mouseMoved) {
      localStorage.setItem('cloudPos', JSON.stringify(cloudPos));
      setTimeout(() => { cloudDragActive = false; }, 200);
    } else if (!cloudDragActive) {
      cloudWidgetClick();
    } else {
      cloudDragActive = false;
    }
  });
}

// Apply saved cloud state on page load (for homescreen background)
(function() {
  cloudApplyBackground();
  // Wait for DOM then init drag
  document.addEventListener('DOMContentLoaded', () => { initCloudWidgetDrag(); });
  setTimeout(initCloudWidgetDrag, 200);
})();

// ==================== 深色模式 ====================
function toggleDarkMode(btn) {
  S.settings.darkMode = !S.settings.darkMode;
  btn.classList.toggle('on', S.settings.darkMode);
  applyDarkMode();
  saveSettings();
}

function applyDarkMode() {
  const inner = document.getElementById('phone-inner');
  if (!inner) return;
  inner.classList.toggle('dark-mode', !!S.settings.darkMode);
}

// ==================== 字体风格 ====================
function showFontPicker() {
  const fonts = [
    { key: 'default', label: '默认无衬线', preview: 'Noto Sans SC' },
    { key: 'serif',   label: '衬线体',    preview: 'Georgia, SimSun' },
    { key: 'mono',    label: '等宽',      preview: 'Courier New' },
    { key: 'round',   label: '手写圆体',  preview: 'cursive' },
  ];
  const cur = S.settings.fontStyle || 'default';
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">选择字体风格</div>
    <div style="display:flex;flex-direction:column;gap:8px;margin-top:4px;">
      ${fonts.map(f => `
        <div onclick="applyFontStyle('${f.key}');closeModal();renderSettings();"
          style="padding:12px 14px;background:${cur===f.key?'rgba(79,184,176,0.15)':'var(--card)'};border:${cur===f.key?'1.5px solid var(--primary)':'1px solid var(--border)'};border-radius:12px;cursor:pointer;display:flex;align-items:center;justify-content:space-between;">
          <div>
            <div style="font-size:14px;font-weight:600;color:var(--text);font-family:${f.preview};">${f.label}</div>
            <div style="font-size:12px;color:var(--text2);font-family:${f.preview};">云朵机 · 雨后初晴</div>
          </div>
          ${cur===f.key?'<span style="color:var(--primary);font-size:16px;">✓</span>':''}
        </div>`).join('')}
    </div>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
}

function applyFontStyle(key) {
  S.settings.fontStyle = key;
  saveSettings();
  const inner = document.getElementById('phone-inner');
  if (!inner) return;
  inner.classList.remove('font-serif','font-mono','font-round');
  if (key !== 'default') inner.classList.add('font-' + key);
  showToast('字体已切换');
}

// ==================== 气泡主题 (全局) ====================
function showBubbleThemePicker() {
  const themes = [
    { key: 'default',    label: '青绿默认', outColor: '#4fb8b0', inColor: '#fff' },
    { key: 'pink_blue',  label: '粉蓝',    outColor: '#ff85a1', inColor: '#eff7ff' },
    { key: 'dark_purple',label: '暗紫星空', outColor: '#6c5ce7', inColor: '#2a2040' },
    { key: 'warm_orange',label: '橙暖秋',  outColor: '#e17055', inColor: '#fff8f0' },
    { key: 'forest',     label: '墨绿极简', outColor: '#2d5a27', inColor: '#1e3320' },
    { key: 'monochrome', label: '黑白简约', outColor: '#1a1a1a', inColor: '#f5f5f5' },
  ];
  const cur = S.settings.bubbleThemeGlobal || 'default';
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">选择气泡主题</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px;">
      ${themes.map(t => `
        <div onclick="applyBubbleThemeGlobal('${t.key}');closeModal();renderSettings();"
          style="padding:10px;background:${cur===t.key?'rgba(79,184,176,0.1)':'var(--card)'};border:${cur===t.key?'1.5px solid var(--primary)':'1px solid var(--border)'};border-radius:12px;cursor:pointer;">
          <div style="display:flex;gap:5px;margin-bottom:6px;align-items:flex-end;">
            <div style="width:40px;height:24px;border-radius:12px 12px 3px 12px;background:${t.outColor};"></div>
            <div style="width:32px;height:20px;border-radius:12px 12px 12px 3px;background:${t.inColor};border:1px solid rgba(0,0,0,0.08);"></div>
          </div>
          <div style="font-size:12px;font-weight:600;color:var(--text);">${t.label}</div>
          ${cur===t.key?'<div style="font-size:10px;color:var(--primary);margin-top:2px;">✓ 当前</div>':''}
        </div>`).join('')}
    </div>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
}

function applyBubbleThemeGlobal(key) {
  S.settings.bubbleThemeGlobal = key;
  saveSettings();
  const msgEl = document.getElementById('chat-messages');
  if (msgEl) {
    msgEl.removeAttribute('data-bubble-theme');
    if (key !== 'default') msgEl.setAttribute('data-bubble-theme', key);
  }
  showToast('气泡主题已切换');
}

// ==================== 贴纸面板 ====================
function toggleStickerPanel() {
  const panel = document.getElementById('sticker-panel');
  if (!panel) return;
  const isVisible = panel.classList.contains('visible');
  if (isVisible) {
    closeStickerPanel();
  } else {
    renderStickerGrid();
    panel.classList.add('visible');
    // close extra menu if open
    S.extraMenuOpen = false;
    const em = document.getElementById('chat-extra-menu');
    if (em) em.style.display = 'none';
  }
}

function closeStickerPanel() {
  const panel = document.getElementById('sticker-panel');
  if (panel) panel.classList.remove('visible');
}

function renderStickerGrid() {
  const grid = document.getElementById('sticker-grid');
  if (!grid) return;
  if (!S.stickers || S.stickers.length === 0) {
    grid.innerHTML = `<div class="sticker-empty">暂无贴纸，点击上方 + 添加</div>`;
    return;
  }
  grid.innerHTML = S.stickers.map((s, i) => {
    const isImg = s.startsWith('data:') || s.startsWith('http');
    return `<div class="sticker-item" onclick="sendSticker(${i})">
      ${isImg ? `<img src="${s}" alt="贴纸">` : `<span style="font-size:32px;">${s}</span>`}
      <button class="sticker-del" onclick="event.stopPropagation();deleteSticker(${i})">✕</button>
    </div>`;
  }).join('');
}

function sendSticker(idx) {
  const sticker = S.stickers[idx];
  if (!sticker || !S.currentCharId) return;
  closeStickerPanel();
  const charId = S.currentCharId;
  if (!S.chats[charId]) S.chats[charId] = [];
  const isImg = sticker.startsWith('data:') || sticker.startsWith('http');
  if (isImg) {
    S.chats[charId].push({ role: 'user', type: 'img', content: sticker, ts: Date.now() });
  } else {
    S.chats[charId].push({ role: 'user', content: sticker, ts: Date.now() });
  }
  saveChats();
  renderChatMessages();
  // AI 自动回复
  setTimeout(() => { if (typeof getAIResponse === 'function') getAIResponse(); }, 300);
}

function addSticker() {
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">添加贴纸</div>
    <div style="font-size:12px;color:var(--text2);margin-bottom:12px;">选择添加方式</div>
    <div style="display:flex;flex-direction:column;gap:8px;">
      <button class="btn btn-secondary full-width" onclick="closeModal();addStickerFromEmoji()">🎭 输入 Emoji</button>
      <button class="btn btn-secondary full-width" onclick="closeModal();addStickerFromFile()">🖼️ 上传本地图片</button>
    </div>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
}

function addStickerFromEmoji() {
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">添加 Emoji 贴纸</div>
    <input id="emoji-sticker-input" class="input-field" placeholder="输入 Emoji，如 😂 🥺 ❤️" style="font-size:24px;text-align:center;" maxlength="4">
    <div style="display:flex;gap:8px;margin-top:10px;">
      <button class="btn btn-primary" style="flex:1;" onclick="confirmAddEmoji()">添加</button>
      <button class="btn btn-secondary" style="flex:1;" onclick="closeModal()">取消</button>
    </div>
  `);
}

function confirmAddEmoji() {
  const val = document.getElementById('emoji-sticker-input')?.value?.trim();
  if (!val) return;
  S.stickers.push(val);
  saveStickers(); // IndexedDB，无 5 MB 限制
  closeModal();
  renderStickerGrid();
  showToast('贴纸已添加');
}

function addStickerFromFile() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = 'image/*';
  input.onchange = e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      S.stickers.push(reader.result);
      saveStickers(); // IndexedDB，支持 base64 图片
      renderStickerGrid();
      showToast('贴纸图片已添加');
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

function deleteSticker(idx) {
  S.stickers.splice(idx, 1);
  saveStickers();
  renderStickerGrid();
}

// ==================== 消息收藏 ====================
function favoriteMsg(idx) {
  const charId = S.currentCharId;
  const char = typeof getChar === 'function' ? getChar(charId) : null;
  const msgs = S.chats[charId] || [];
  const msg = msgs[idx];
  if (!msg) return;
  const fav = {
    id: 'fav_' + Date.now(),
    charId,
    charName: char?.name || '未知角色',
    charAvatar: (S.chatSettings[charId]?.charAvatar) || char?.avatar || null,
    role: msg.role,
    content: msg.content || '',
    type: msg.type || 'text',
    ts: Date.now(),
    originalTs: msg.ts,
  };
  if (!S.favorites) S.favorites = [];
  S.favorites.unshift(fav);
  if (S.favorites.length > 500) S.favorites.pop();
  saveFavorites(); // IndexedDB，无 5 MB 限制
  showToast('⭐ 已收藏');
}

function openFavorites() {
  if (typeof showScreen === 'function') showScreen('screen-favorites');
  renderFavorites();
}

function renderFavorites() {
  const list = document.getElementById('fav-list');
  if (!list) return;
  if (!S.favorites || S.favorites.length === 0) {
    list.innerHTML = `<div style="text-align:center;padding:60px 20px;color:var(--text2);">
      <div style="font-size:48px;margin-bottom:12px;">⭐</div>
      <div style="font-size:14px;">暂无收藏</div>
      <div style="font-size:12px;margin-top:6px;opacity:0.7;">长按消息气泡 → 收藏</div>
    </div>`;
    return;
  }
  list.innerHTML = S.favorites.map((fav, i) => {
    const isOut = fav.role === 'user';
    const avatarHtml = fav.charAvatar
      ? `<img src="${fav.charAvatar}" alt="">`
      : `<span style="font-size:16px;">${typeof getEmojiAvatar==='function'?getEmojiAvatar(fav.charName||''):'😊'}</span>`;
    const timeStr = typeof formatTime === 'function' ? formatTime(fav.originalTs || fav.ts) : '';
    const isImg = fav.type === 'img';
    return `<div class="fav-card">
      <div class="fav-card-header">
        <div class="fav-card-avatar">${avatarHtml}</div>
        <div style="flex:1;">
          <div class="fav-card-name">${typeof escHtml==='function'?escHtml(isOut?(S.settings.userName||'我'):fav.charName||'AI'):(isOut?(S.settings.userName||'我'):fav.charName||'AI')}</div>
          <div class="fav-card-time">${timeStr}</div>
        </div>
        <button class="fav-card-del" onclick="deleteFavorite(${i})">✕</button>
      </div>
      ${isImg
        ? `<div class="fav-img-preview"><img src="${fav.content}" alt="图片"></div>`
        : `<div class="fav-card-content">${typeof escHtml==='function'?escHtml(fav.content||''):fav.content||''}</div>`
      }
    </div>`;
  }).join('');
}

function deleteFavorite(idx) {
  S.favorites.splice(idx, 1);
  saveFavorites();
  renderFavorites();
}

function clearAllFavorites() {
  if (!confirm('确认清空所有收藏？')) return;
  S.favorites = [];
  saveFavorites();
  renderFavorites();
}

