(function applyBootSettings() {
  const s = S.settings;
  // 深色模式
  if (s.darkMode) applyDarkMode();
  // 字体风格
  if (s.fontStyle && s.fontStyle !== 'default') {
    const inner = document.getElementById('phone-inner');
    if (inner) inner.classList.add('font-' + s.fontStyle);
  }
  // 全局气泡主题 (after screen loads)
  if (s.bubbleThemeGlobal && s.bubbleThemeGlobal !== 'default') {
    document.addEventListener('DOMContentLoaded', () => {
      const msgEl = document.getElementById('chat-messages');
      if (msgEl) msgEl.setAttribute('data-bubble-theme', s.bubbleThemeGlobal);
    });
  }
  // 音乐来源按钮标签同步
  if (s.musicSource) {
    document.addEventListener('DOMContentLoaded', () => {
      const btn = document.getElementById('music-source-btn');
      if (btn) {
        const btnLabels = { jamendo:'来源', netease:'网易云', qq:'QQ乐', all:'全网' };
        btn.textContent = btnLabels[s.musicSource] || '来源';
      }
    });
  }
})();
