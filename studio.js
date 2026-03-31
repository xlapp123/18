// ==================== MUSIC STUDIO APP ====================

const MSTUDIO_GENRES = [
  '流行','摇滚','R&B','说唱/嘻哈','电子舞曲','乡村音乐','爵士','民谣','古典',
  '蓝调','朋克','金属','另类/独立','新世纪','拉丁','灵魂乐','放克','雷鬼',
  '嘻哈陷阱','City Pop','Lo-Fi','氛围音乐','K-Pop','J-Pop'
];
const MSTUDIO_MOODS = [
  '快乐','悲伤','浪漫','激励','怀旧','孤独','愤怒','平静','神秘','梦幻',
  '热血','温柔','压抑','释放','希望','绝望','甜蜜','苦涩','史诗','慵懒'
];
const MSTUDIO_INSTRUMENTS = [
  '吉他','电吉他','钢琴','电子琴','贝斯','鼓','小提琴','大提琴','萨克斯',
  '长笛','合成器','808鼓机','弦乐组','铜管组','口琴','钢琴弦','尤克里里',
  '电子管风琴','人声和声','打击乐'
];

// State
let _mstudio = {
  currentTab: 'create',
  selectedGenres: new Set(),
  selectedMoods: new Set(),
  selectedInstruments: new Set(),
  songs: [],        // saved songs
  currentSongIdx: -1,
  audioCtx: null,
  sourceNode: null,
  analyserNode: null,
  audioBuffer: null,
  isPlaying: false,
  startTime: 0,
  pauseOffset: 0,
  animFrame: null,
  recorderChunks: [],
  mediaRecorder: null,
  aiChatHistory: [],
};

function renderMusicStudio() {
  // Load saved songs
  try {
    const saved = localStorage.getItem('mstudio_songs');
    if (saved) _mstudio.songs = JSON.parse(saved);
  } catch(e) {}

  // Render selectors
  _mstudioRenderChips('mstudio-genres', MSTUDIO_GENRES, _mstudio.selectedGenres, 'genre');
  _mstudioRenderChips('mstudio-moods', MSTUDIO_MOODS, _mstudio.selectedMoods, 'mood');
  _mstudioRenderChips('mstudio-instruments', MSTUDIO_INSTRUMENTS, _mstudio.selectedInstruments, 'instrument');

  mstudioSwitchTab(_mstudio.currentTab);
  _mstudioRenderLibrary();
}

function _mstudioRenderChips(containerId, items, selectedSet, type) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = items.map(item => {
    const sel = selectedSet.has(item);
    return `<span onclick="_mstudioToggleChip(this,'${type}','${item.replace(/'/g,"\\'")}')"
      style="display:inline-block;padding:5px 11px;border-radius:20px;font-size:11px;font-weight:600;cursor:pointer;transition:all 0.15s;
             background:${sel ? 'linear-gradient(135deg,#a060e8,#7030c8)' : 'rgba(160,96,232,0.1)'};
             color:${sel ? '#fff' : 'rgba(200,160,255,0.75)'};
             border:1px solid ${sel ? '#a060e8' : 'rgba(160,96,232,0.25)'};"
    >${item}</span>`;
  }).join('');
}

function _mstudioToggleChip(el, type, value) {
  const map = { genre: _mstudio.selectedGenres, mood: _mstudio.selectedMoods, instrument: _mstudio.selectedInstruments };
  const set = map[type];
  if (!set) return;
  if (set.has(value)) { set.delete(value); }
  else { set.add(value); }
  const containerMap = { genre: 'mstudio-genres', mood: 'mstudio-moods', instrument: 'mstudio-instruments' };
  const itemsMap = { genre: MSTUDIO_GENRES, mood: MSTUDIO_MOODS, instrument: MSTUDIO_INSTRUMENTS };
  _mstudioRenderChips(containerMap[type], itemsMap[type], set, type);
}

function mstudioSwitchTab(tab) {
  _mstudio.currentTab = tab;
  ['create','library','player'].forEach(t => {
    const tabEl = document.getElementById('mstudio-tab-' + t);
    const btnEl = document.getElementById('mstab-' + t);
    if (tabEl) tabEl.style.display = t === tab ? 'flex' : 'none';
    if (btnEl) {
      btnEl.style.borderBottomColor = t === tab ? '#a060e8' : 'transparent';
      btnEl.style.color = t === tab ? '#d0a0ff' : 'rgba(200,160,255,0.5)';
    }
  });
  if (tab === 'library') _mstudioRenderLibrary();
}

function mstudioNewSong() {
  document.getElementById('mstudio-title').value = '';
  document.getElementById('mstudio-lyrics').value = '';
  document.getElementById('mstudio-story').value = '';
  document.getElementById('mstudio-bpm').value = '120';
  _mstudio.selectedGenres.clear();
  _mstudio.selectedMoods.clear();
  _mstudio.selectedInstruments.clear();
  _mstudio.aiChatHistory = [];
  document.getElementById('mstudio-ai-chat').innerHTML = '';
  _mstudioRenderChips('mstudio-genres', MSTUDIO_GENRES, _mstudio.selectedGenres, 'genre');
  _mstudioRenderChips('mstudio-moods', MSTUDIO_MOODS, _mstudio.selectedMoods, 'mood');
  _mstudioRenderChips('mstudio-instruments', MSTUDIO_INSTRUMENTS, _mstudio.selectedInstruments, 'instrument');
  mstudioSwitchTab('create');
  document.getElementById('mstudio-compose-status').textContent = '';
  showToast('已新建空白歌曲');
}

function mstudioClearLyrics() {
  if (!confirm('确认清空歌词？')) return;
  document.getElementById('mstudio-lyrics').value = '';
}

// ── AI Generation ──
async function mstudioAIGenerate(mode) {
  if (!S.settings.apiUrl || !S.settings.apiKey) {
    alert('请先在设置中配置 API 才能使用 AI 创作功能');
    return;
  }
  const title = document.getElementById('mstudio-title').value.trim() || '未命名';
  const story = document.getElementById('mstudio-story').value.trim();
  const genres = [..._mstudio.selectedGenres].join('、') || '流行';
  const moods = [..._mstudio.selectedMoods].join('、') || '抒情';
  const instruments = [..._mstudio.selectedInstruments].join('、') || '钢琴、吉他';
  const bpm = document.getElementById('mstudio-bpm').value || '120';
  const key = document.getElementById('mstudio-key').value || 'C 大调';
  const existingLyrics = document.getElementById('mstudio-lyrics').value.trim();

  const statusEl = document.getElementById('mstudio-compose-status');
  statusEl.textContent = 'AI 创作中...';

  // Disable all AI buttons during generation
  const aiBtns = document.querySelectorAll('#mstudio-tab-create button');
  aiBtns.forEach(b => b.disabled = true);

  let systemPrompt = '';
  let userPrompt = '';

  if (mode === 'lyrics') {
    systemPrompt = `你是一位专业的歌词创作人，擅长各种风格的音乐创作。你的歌词富有诗意、情感真挚、节奏感强，符合音乐的韵律要求。请直接输出歌词内容，使用[主歌][副歌][桥段][间奏]等段落标记。不要任何额外说明。`;
    userPrompt = `请为以下设定创作完整歌词：
歌曲名：${title}
音乐风格：${genres}
情绪氛围：${moods}
主要乐器：${instruments}
速度：${bpm} BPM，调性：${key}
${story ? '故事/主题：' + story : ''}
${existingLyrics ? '已有歌词（请在此基础上修改或续写）：\n' + existingLyrics : ''}

请创作有[主歌][副歌]结构的完整歌词，语言优美，情感真实，押韵自然。`;
  } else if (mode === 'melody') {
    systemPrompt = `你是一位专业的作曲人和编曲师。请根据给定信息，用文字详细描述这首歌的旋律特征、编曲思路、和声走向，以及各段落的音乐情绪变化。同时给出具体的和弦进行（如 C-Am-F-G）、节奏型和编曲建议。`;
    userPrompt = `请为以下歌曲制作详细的作曲/编曲方案：
歌曲名：${title}
音乐风格：${genres}
情绪氛围：${moods}
主要乐器：${instruments}
速度：${bpm} BPM，调性：${key}
${story ? '故事/主题：' + story : ''}
${existingLyrics ? '歌词：\n' + existingLyrics.substring(0, 500) : ''}

请输出：1.整体旋律风格描述 2.和弦进行方案 3.各段落编曲建议 4.节奏型 5.动态起伏建议`;
  } else {
    systemPrompt = `你是一位全能的音乐制作人，同时精通作词和作曲。请为用户创作完整的歌词，并给出详细的音乐制作方案。歌词部分用[主歌][副歌][桥段]标记，然后输出作曲/编曲方案。`;
    userPrompt = `请完整创作以下歌曲的词曲：
歌曲名：${title}
音乐风格：${genres}
情绪氛围：${moods}
主要乐器：${instruments}
速度：${bpm} BPM，调性：${key}
${story ? '故事/主题：' + story : ''}

请先输出完整歌词（含段落标记），然后输出编曲方案（和弦进行、节奏型、各乐器安排）。`;
  }

  try {
    const baseUrl = (S.settings.apiUrl || '').replace(/\/+$/, '').replace(/\/v1$/, '');
    if (!baseUrl) throw new Error('API 地址未配置');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        max_tokens: 2000,
        temperature: 0.88,
        stream: false
      })
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      throw new Error(`API错误 ${resp.status}：${errText.substring(0, 100)}`);
    }
    const data = await resp.json();
    if (data.error) throw new Error(data.error.message || 'API返回错误');
    const result = data.choices?.[0]?.message?.content?.trim() || '';
    if (!result) throw new Error('AI 返回内容为空，请检查API配置或余额');

    if (mode === 'lyrics') {
      document.getElementById('mstudio-lyrics').value = result;
      statusEl.textContent = '✅ AI 歌词已生成，可在上方编辑框修改';
    } else if (mode === 'melody') {
      showModal(`
        <div class="modal-handle"></div>
        <div class="modal-title" style="color:#a060e8;">AI 编曲方案</div>
        <div style="font-size:13px;color:var(--text);line-height:1.8;white-space:pre-wrap;max-height:60vh;overflow-y:auto;padding:4px 0;">${escHtml(result)}</div>
        <button class="btn btn-primary full-width mt8" onclick="closeModal()">知道了</button>
      `);
      statusEl.textContent = '✅ AI 编曲方案已生成';
    } else {
      const lyricsMatch = result.match(/(\[主歌\][\s\S]+)/);
      if (lyricsMatch) {
        document.getElementById('mstudio-lyrics').value = lyricsMatch[1].trim();
      } else {
        document.getElementById('mstudio-lyrics').value = result;
      }
      statusEl.textContent = '✅ AI 完整词曲已生成';
    }
    _mstudio.aiChatHistory.push({ role: 'assistant', content: result });
    _mstudioAddAIMessage('AI', result.substring(0, 80) + (result.length > 80 ? '...' : ''));
  } catch(err) {
    statusEl.textContent = '❌ 创作失败：' + err.message;
    clog('error', 'mstudio AI generate: ' + err.message);
  } finally {
    // Re-enable all buttons
    const aiBtns2 = document.querySelectorAll('#mstudio-tab-create button');
    aiBtns2.forEach(b => b.disabled = false);
  }
}

function _mstudioAddAIMessage(sender, text) {
  const chat = document.getElementById('mstudio-ai-chat');
  if (!chat) return;
  const isAI = sender === 'AI';
  const div = document.createElement('div');
  div.style.cssText = `padding:7px 10px;border-radius:10px;font-size:12px;line-height:1.5;max-width:90%;
    background:${isAI ? 'rgba(160,96,232,0.18)' : 'rgba(96,64,200,0.25)'};
    color:${isAI ? '#d0a0ff' : '#c0b0ff'};
    align-self:${isAI ? 'flex-start' : 'flex-end'};`;
  div.textContent = (isAI ? 'AI: ' : '我: ') + text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

async function mstudioSendRevision() {
  const input = document.getElementById('mstudio-ai-input');
  const text = input.value.trim();
  if (!text) return;
  if (!S.settings.apiUrl || !S.settings.apiKey) { alert('请先配置 API'); return; }
  input.value = '';
  _mstudioAddAIMessage('user', text);

  const currentLyrics = document.getElementById('mstudio-lyrics').value.trim();
  const statusEl = document.getElementById('mstudio-compose-status');
  statusEl.textContent = 'AI 修改中...';

  const messages = [
    { role: 'system', content: '你是一位专业的歌词创作人。用户会告诉你如何修改现有的歌词或提出新的创作要求。请根据要求直接输出修改后的完整歌词（保留[主歌][副歌]等段落标记），不要说明或解释，直接给歌词。' },
    ..._mstudio.aiChatHistory.slice(-6),
    { role: 'user', content: `当前歌词：\n${currentLyrics}\n\n修改要求：${text}\n\n请直接输出修改后的完整歌词。` }
  ];

  try {
    const baseUrl = (S.settings.apiUrl || '').replace(/\/+$/, '').replace(/\/v1$/, '');
    if (!baseUrl) throw new Error('API 地址未配置');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o',
        messages,
        max_tokens: 1500,
        temperature: 0.85,
        stream: false
      })
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      throw new Error(`API错误 ${resp.status}：${errText.substring(0, 100)}`);
    }
    const data = await resp.json();
    if (data.error) throw new Error(data.error.message || 'API返回错误');
    const result = data.choices?.[0]?.message?.content?.trim() || '';
    if (!result) throw new Error('AI 返回为空');
    document.getElementById('mstudio-lyrics').value = result;
    _mstudio.aiChatHistory.push({ role: 'user', content: text }, { role: 'assistant', content: result });
    _mstudioAddAIMessage('AI', '歌词已修改完成');
    statusEl.textContent = '✅ AI 修改完成';
  } catch(err) {
    _mstudioAddAIMessage('AI', '修改失败：' + err.message);
    statusEl.textContent = '❌ 修改失败：' + err.message;
  }
}

// ── Audio Synthesis using Web Audio API ──
function _mstudioGetAudioCtx() {
  if (!_mstudio.audioCtx || _mstudio.audioCtx.state === 'closed') {
    _mstudio.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return _mstudio.audioCtx;
}

// Build a simple musical sequence based on genre/mood/BPM
async function mstudioCompose() {
  const statusEl = document.getElementById('mstudio-compose-status');
  statusEl.textContent = '正在生成音乐...';

  try {
    // Stop any current playback
    mstudioStopPlayback();

    const bpm = parseInt(document.getElementById('mstudio-bpm').value) || 120;
    const keyStr = document.getElementById('mstudio-key').value || 'C 大调';
    const genres = [..._mstudio.selectedGenres];
    const moods = [..._mstudio.selectedMoods];
    const instruments = [..._mstudio.selectedInstruments];

    // Determine chord progression based on genre/mood
    const isMinor = keyStr.includes('小调') || moods.some(m => ['悲伤','孤独','压抑','绝望','苦涩'].includes(m));
    const isEnergetic = genres.some(g => ['摇滚','电子舞曲','金属','朋克','说唱/嘻哈'].includes(g)) || moods.some(m => ['激励','热血','愤怒'].includes(m));

    // Root frequency mapping
    const ROOT_FREQS = {
      'C 大调': 261.63, 'G 大调': 392.00, 'D 大调': 293.66, 'A 大调': 220.00,
      'E 大调': 329.63, 'F 大调': 349.23, 'A 小调': 220.00, 'E 小调': 329.63,
      'D 小调': 293.66, 'B 小调': 246.94
    };
    const rootFreq = ROOT_FREQS[keyStr] || 261.63;

    // Chord intervals (semitones from root)
    let chordProgression;
    if (isMinor) {
      chordProgression = [[0,3,7], [5,8,12], [7,10,14], [3,7,10]]; // Am-Dm-Em-C
    } else {
      chordProgression = [[0,4,7], [5,9,12], [7,11,14], [4,7,11]]; // C-F-G-Em
    }

    const secPerBeat = 60 / bpm;
    const beatsPerChord = 4;
    const chordsCount = 8; // 8 chord changes = 2 loops
    const totalDuration = secPerBeat * beatsPerChord * chordsCount;

    const ctx = _mstudioGetAudioCtx();
    const sampleRate = ctx.sampleRate;
    const bufLength = Math.ceil(sampleRate * totalDuration);
    const buffer = ctx.createBuffer(2, bufLength, sampleRate);
    const dataL = buffer.getChannelData(0);
    const dataR = buffer.getChannelData(1);

    // Helper: frequency from semitone offset
    function freqFromSemitone(base, semitones) {
      return base * Math.pow(2, semitones / 12);
    }

    // Helper: render a tone into buffer
    function addTone(freq, startSec, durSec, amp, waveType, pan) {
      const start = Math.floor(startSec * sampleRate);
      const dur = Math.floor(durSec * sampleRate);
      const attackSamples = Math.floor(0.02 * sampleRate);
      const releaseSamples = Math.floor(Math.min(0.1, durSec * 0.3) * sampleRate);

      for (let i = 0; i < dur && (start + i) < bufLength; i++) {
        const t = i / sampleRate;
        let sample;
        if (waveType === 'sine') {
          sample = Math.sin(2 * Math.PI * freq * t);
        } else if (waveType === 'square') {
          sample = Math.sin(2 * Math.PI * freq * t) > 0 ? 1 : -1;
          sample *= 0.4;
        } else if (waveType === 'sawtooth') {
          sample = 2 * ((freq * t) % 1) - 1;
          sample *= 0.3;
        } else if (waveType === 'triangle') {
          const phase = (freq * t) % 1;
          sample = phase < 0.5 ? 4 * phase - 1 : 3 - 4 * phase;
          sample *= 0.6;
        } else {
          sample = Math.sin(2 * Math.PI * freq * t);
        }

        // Envelope
        let env = amp;
        if (i < attackSamples) env *= i / attackSamples;
        if (i > dur - releaseSamples) env *= (dur - i) / releaseSamples;

        const panL = Math.cos((pan + 1) * Math.PI / 4);
        const panR = Math.sin((pan + 1) * Math.PI / 4);
        dataL[start + i] = (dataL[start + i] || 0) + sample * env * panL;
        dataR[start + i] = (dataR[start + i] || 0) + sample * env * panR;
      }
    }

    // Render chords (piano-like)
    const useGuitar = instruments.some(i => ['吉他','电吉他'].includes(i));
    const usePiano = instruments.some(i => ['钢琴','电子琴'].includes(i)) || instruments.size === 0;
    const useStrings = instruments.some(i => ['小提琴','大提琴','弦乐组'].includes(i));
    const hasSynth = instruments.some(i => ['合成器','电子管风琴'].includes(i)) || genres.some(g => ['电子舞曲','Lo-Fi','氛围音乐'].includes(g));

    for (let ci = 0; ci < chordsCount; ci++) {
      const chord = chordProgression[ci % chordProgression.length];
      const chordStart = ci * beatsPerChord * secPerBeat;
      const chordDur = beatsPerChord * secPerBeat * 0.95;

      chord.forEach((semitones, ni) => {
        const freq = freqFromSemitone(rootFreq, semitones);
        const octaveFreq = freq * (ni === 2 ? 1 : ni === 0 ? 0.5 : 1);
        if (usePiano) {
          addTone(octaveFreq, chordStart, chordDur * 0.8, 0.18, 'triangle', -0.3 + ni * 0.3);
        }
        if (useStrings) {
          addTone(octaveFreq * 2, chordStart, chordDur, 0.08, 'sine', -0.2 + ni * 0.2);
        }
        if (hasSynth) {
          addTone(octaveFreq, chordStart, chordDur, 0.06, 'sawtooth', 0.1);
        }
      });

      // Bass note
      addTone(freqFromSemitone(rootFreq / 2, chord[0]), chordStart, chordDur, 0.25, 'sine', 0);

      // Melody line (pentatonic arpeggio)
      const pentatonic = isMinor ? [0,3,5,7,10] : [0,2,4,7,9];
      for (let b = 0; b < beatsPerChord; b++) {
        const noteIdx = (ci * beatsPerChord + b) % pentatonic.length;
        const melFreq = freqFromSemitone(rootFreq * 2, pentatonic[noteIdx] + chord[0]);
        addTone(melFreq, chordStart + b * secPerBeat, secPerBeat * 0.8, 0.15, 'sine', 0.4);
      }

      // Rhythm/percussion (drum-like clicks using noise bursts)
      if (isEnergetic || genres.some(g => ['说唱/嘻哈','电子舞曲','摇滚'].includes(g))) {
        // Kick on beats 1 and 3
        [0, 2].forEach(beat => {
          const kickStart = chordStart + beat * secPerBeat;
          const kickDur = 0.15;
          const kickSamples = Math.floor(kickDur * sampleRate);
          const kickFreq = 60;
          for (let i = 0; i < kickSamples && Math.floor(kickStart * sampleRate) + i < bufLength; i++) {
            const t = i / sampleRate;
            const decay = Math.exp(-t * 20);
            const s = Math.sin(2 * Math.PI * kickFreq * t * (1 + 8 * decay)) * decay * 0.5;
            dataL[Math.floor(kickStart * sampleRate) + i] += s;
            dataR[Math.floor(kickStart * sampleRate) + i] += s;
          }
        });
        // Snare on beats 2 and 4
        [1, 3].forEach(beat => {
          const snareStart = chordStart + beat * secPerBeat;
          const snareDur = 0.1;
          const snareSamples = Math.floor(snareDur * sampleRate);
          for (let i = 0; i < snareSamples && Math.floor(snareStart * sampleRate) + i < bufLength; i++) {
            const t = i / sampleRate;
            const noise = (Math.random() * 2 - 1) * Math.exp(-t * 25) * 0.25;
            const tone = Math.sin(2 * Math.PI * 200 * t) * Math.exp(-t * 30) * 0.1;
            dataL[Math.floor(snareStart * sampleRate) + i] += noise + tone;
            dataR[Math.floor(snareStart * sampleRate) + i] += noise + tone;
          }
        });
        // Hi-hat on every beat
        for (let b = 0; b < beatsPerChord * 2; b++) {
          const hhStart = chordStart + b * secPerBeat * 0.5;
          const hhSamples = Math.floor(0.04 * sampleRate);
          for (let i = 0; i < hhSamples && Math.floor(hhStart * sampleRate) + i < bufLength; i++) {
            const t = i / sampleRate;
            const s = (Math.random() * 2 - 1) * Math.exp(-t * 80) * 0.08;
            dataL[Math.floor(hhStart * sampleRate) + i] += s;
            dataR[Math.floor(hhStart * sampleRate) + i] += s;
          }
        }
      } else {
        // Soft brush rhythm for ballad/jazz/folk
        for (let b = 0; b < beatsPerChord; b++) {
          const bStart = chordStart + b * secPerBeat;
          const bSamples = Math.floor(0.06 * sampleRate);
          for (let i = 0; i < bSamples && Math.floor(bStart * sampleRate) + i < bufLength; i++) {
            const t = i / sampleRate;
            const s = (Math.random() * 2 - 1) * Math.exp(-t * 50) * 0.05;
            dataL[Math.floor(bStart * sampleRate) + i] += s;
            dataR[Math.floor(bStart * sampleRate) + i] += s;
          }
        }
      }
    }

    // Normalize
    let maxAmp = 0;
    for (let i = 0; i < bufLength; i++) {
      maxAmp = Math.max(maxAmp, Math.abs(dataL[i]), Math.abs(dataR[i]));
    }
    if (maxAmp > 0.95) {
      const scale = 0.92 / maxAmp;
      for (let i = 0; i < bufLength; i++) { dataL[i] *= scale; dataR[i] *= scale; }
    }

    _mstudio.audioBuffer = buffer;
    statusEl.textContent = '音乐已生成，点击播放按钮试听';
    showToast('音乐已生成，可以播放了');

    // Auto-start playback
    mstudioStartPlayback();
  } catch(err) {
    document.getElementById('mstudio-compose-status').textContent = '❌ 生成失败：' + err.message;
    clog('error', 'mstudio compose: ' + err.message);
  }
}

function mstudioStartPlayback() {
  if (!_mstudio.audioBuffer) { showToast('请先点击「生成音乐并播放」'); return; }
  const ctx = _mstudioGetAudioCtx();
  if (ctx.state === 'suspended') ctx.resume();

  if (_mstudio.sourceNode) {
    try { _mstudio.sourceNode.stop(); } catch(e) {}
    _mstudio.sourceNode = null;
  }

  const analyser = ctx.createAnalyser();
  analyser.fftSize = 256;
  _mstudio.analyserNode = analyser;

  const source = ctx.createBufferSource();
  source.buffer = _mstudio.audioBuffer;
  source.connect(analyser);
  analyser.connect(ctx.destination);
  source.start(0, _mstudio.pauseOffset);
  _mstudio.sourceNode = source;
  _mstudio.startTime = ctx.currentTime - _mstudio.pauseOffset;
  _mstudio.isPlaying = true;

  source.onended = () => {
    if (_mstudio.isPlaying) {
      _mstudio.isPlaying = false;
      _mstudio.pauseOffset = 0;
      _mstudioUpdatePlayBtn(false);
    }
  };

  _mstudioUpdatePlayBtn(true);
  _mstudioStartVizLoop();
}

function mstudioStopPlayback() {
  if (_mstudio.sourceNode) {
    try { _mstudio.sourceNode.stop(); } catch(e) {}
    _mstudio.sourceNode = null;
  }
  _mstudio.isPlaying = false;
  _mstudio.pauseOffset = 0;
  if (_mstudio.animFrame) { cancelAnimationFrame(_mstudio.animFrame); _mstudio.animFrame = null; }
}

function mstudioTogglePlay() {
  if (_mstudio.isPlaying) {
    // Pause
    const ctx = _mstudio.audioCtx;
    if (ctx) _mstudio.pauseOffset = ctx.currentTime - _mstudio.startTime;
    if (_mstudio.sourceNode) { try { _mstudio.sourceNode.stop(); } catch(e) {} _mstudio.sourceNode = null; }
    _mstudio.isPlaying = false;
    _mstudioUpdatePlayBtn(false);
    if (_mstudio.animFrame) { cancelAnimationFrame(_mstudio.animFrame); _mstudio.animFrame = null; }
  } else {
    if (_mstudio.audioBuffer) {
      mstudioStartPlayback();
    } else {
      showToast('请先点击「生成音乐并播放」');
    }
  }
}

function mstudioSeek(e, variant) {
  if (!_mstudio.audioBuffer) return;
  const bar = e.currentTarget;
  const rect = bar.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  _mstudio.pauseOffset = ratio * _mstudio.audioBuffer.duration;
  if (_mstudio.isPlaying) {
    if (_mstudio.sourceNode) { try { _mstudio.sourceNode.stop(); } catch(e2) {} _mstudio.sourceNode = null; }
    _mstudio.isPlaying = false;
    mstudioStartPlayback();
  }
}

function _mstudioUpdatePlayBtn(playing) {
  ['mstudio-play-btn','mstudio-p2-play'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.innerHTML = playing ? '&#9646;&#9646;' : '&#9654;';
  });
}

function _mstudioFmtTime(sec) {
  if (!isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return m + ':' + (s < 10 ? '0' : '') + s;
}

function _mstudioStartVizLoop() {
  const canvas = document.getElementById('mstudio-wave-canvas');
  if (!canvas) return;
  const canvasCtx = canvas.getContext('2d');
  const analyser = _mstudio.analyserNode;
  const dataArray = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;

  function draw() {
    _mstudio.animFrame = requestAnimationFrame(draw);
    const ctx = _mstudio.audioCtx;
    if (!ctx || !_mstudio.isPlaying || !_mstudio.audioBuffer) return;

    const elapsed = ctx.currentTime - _mstudio.startTime;
    const dur = _mstudio.audioBuffer.duration;
    const prog = Math.min(1, elapsed / dur);

    // Update progress bars
    ['mstudio-progress-fill','mstudio-p2-fill'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.width = (prog * 100) + '%';
    });
    ['mstudio-time-cur','mstudio-p2-cur'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = _mstudioFmtTime(elapsed);
    });
    ['mstudio-time-tot','mstudio-p2-tot'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = _mstudioFmtTime(dur);
    });

    // Draw waveform
    const W = canvas.width, H = canvas.height;
    canvasCtx.clearRect(0, 0, W, H);
    if (analyser && dataArray) {
      analyser.getByteFrequencyData(dataArray);
      const barW = W / dataArray.length * 2.5;
      let x = 0;
      for (let i = 0; i < dataArray.length; i++) {
        const barH = (dataArray[i] / 255) * H;
        const alpha = 0.4 + (dataArray[i] / 255) * 0.6;
        canvasCtx.fillStyle = `rgba(160,96,232,${alpha})`;
        canvasCtx.fillRect(x, H - barH, barW - 1, barH);
        x += barW;
      }
    } else {
      // Fallback: simple sine wave
      canvasCtx.beginPath();
      canvasCtx.strokeStyle = 'rgba(160,96,232,0.6)';
      canvasCtx.lineWidth = 2;
      const t = elapsed * 3;
      for (let x2 = 0; x2 < W; x2++) {
        const y = H / 2 + Math.sin((x2 / W) * Math.PI * 8 + t) * (H * 0.3);
        x2 === 0 ? canvasCtx.moveTo(x2, y) : canvasCtx.lineTo(x2, y);
      }
      canvasCtx.stroke();
    }
  }
  draw();
}

function mstudioPrevSong() {
  if (_mstudio.songs.length === 0) return;
  _mstudio.currentSongIdx = Math.max(0, _mstudio.currentSongIdx - 1);
  _mstudioLoadSongToPlayer(_mstudio.currentSongIdx);
}
function mstudioNextSong() {
  if (_mstudio.songs.length === 0) return;
  _mstudio.currentSongIdx = Math.min(_mstudio.songs.length - 1, _mstudio.currentSongIdx + 1);
  _mstudioLoadSongToPlayer(_mstudio.currentSongIdx);
}

// ── Save to Cloud Music ──
function mstudioSaveToCloudMusic() {
  if (!_mstudio.audioBuffer) { showToast('请先生成音乐才能保存'); return; }
  const title = document.getElementById('mstudio-title')?.value?.trim() || '我的创作';
  const genres = [..._mstudio.selectedGenres].join('/') || '原创';

  // Save current song to studio library
  const song = {
    id: 'msong_' + Date.now(),
    title,
    genres,
    moods: [..._mstudio.selectedMoods].join('/'),
    instruments: [..._mstudio.selectedInstruments].join('/'),
    lyrics: document.getElementById('mstudio-lyrics')?.value?.trim() || '',
    story: document.getElementById('mstudio-story')?.value?.trim() || '',
    bpm: document.getElementById('mstudio-bpm')?.value || '120',
    key: document.getElementById('mstudio-key')?.value || 'C 大调',
    createdAt: Date.now(),
  };
  _mstudio.songs.unshift(song);
  _mstudioSaveSongs();
  _mstudioRenderLibrary();

  // Also add to music app list (as a virtual track)
  if (!S.musicList) S.musicList = [];
  const existing = S.musicList.find(m => m.id === song.id);
  if (!existing) {
    S.musicList.unshift({
      id: song.id,
      title: song.title,
      artist: genres + ' - 原创',
      album: '音乐创作工作室',
      duration: Math.round(_mstudio.audioBuffer.duration),
      isStudio: true,
    });
    try { localStorage.setItem('musicList', JSON.stringify(S.musicList)); } catch(e) {}
  }
  showToast('已保存到云音乐：' + song.title);
}

function _mstudioSaveSongs() {
  try { localStorage.setItem('mstudio_songs', JSON.stringify(_mstudio.songs)); } catch(e) {}
}

function _mstudioRenderLibrary() {
  const el = document.getElementById('mstudio-library-list');
  if (!el) return;
  if (_mstudio.songs.length === 0) {
    el.innerHTML = '<div style="text-align:center;padding:40px 20px;color:rgba(200,160,255,0.4);font-size:13px;">还没有创作任何作品，点击右上角「+」开始创作</div>';
    return;
  }
  el.innerHTML = _mstudio.songs.map((song, i) => `
    <div style="background:rgba(160,96,232,0.1);border:1px solid rgba(160,96,232,0.25);border-radius:14px;padding:12px 14px;cursor:pointer;transition:all 0.15s;" onclick="_mstudioLoadSongToPlayer(${i})">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div style="flex:1;min-width:0;">
          <div style="font-size:14px;font-weight:700;color:#e0c8ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(song.title)}</div>
          <div style="font-size:11px;color:rgba(200,160,255,0.6);margin-top:2px;">${escHtml(song.genres)} · ${escHtml(song.moods || '')} · ${song.bpm} BPM</div>
        </div>
        <div style="display:flex;gap:8px;margin-left:10px;flex-shrink:0;">
          <button onclick="event.stopPropagation();_mstudioEditSong(${i})" style="background:rgba(160,96,232,0.2);border:1px solid rgba(160,96,232,0.35);color:#d0a0ff;border-radius:8px;padding:4px 10px;font-size:11px;cursor:pointer;font-family:var(--font);">编辑</button>
          <button onclick="event.stopPropagation();_mstudioDeleteSong(${i})" style="background:rgba(200,50,50,0.15);border:1px solid rgba(200,50,50,0.3);color:rgba(255,120,120,0.8);border-radius:8px;padding:4px 10px;font-size:11px;cursor:pointer;font-family:var(--font);">删除</button>
        </div>
      </div>
      ${song.lyrics ? `<div style="font-size:11px;color:rgba(200,160,255,0.45);margin-top:8px;line-height:1.6;max-height:36px;overflow:hidden;">${escHtml(song.lyrics.substring(0,100))}${song.lyrics.length>100?'...':''}</div>` : ''}
    </div>
  `).join('');
}

function _mstudioLoadSongToPlayer(idx) {
  const song = _mstudio.songs[idx];
  if (!song) return;
  _mstudio.currentSongIdx = idx;
  document.getElementById('mstudio-player-title').textContent = song.title;
  document.getElementById('mstudio-player-meta').textContent = song.genres + ' · ' + song.bpm + ' BPM · ' + song.key;
  // Load into editor for re-composing
  document.getElementById('mstudio-title').value = song.title;
  document.getElementById('mstudio-lyrics').value = song.lyrics || '';
  document.getElementById('mstudio-story').value = song.story || '';
  document.getElementById('mstudio-bpm').value = song.bpm || '120';
  document.getElementById('mstudio-key').value = song.key || 'C 大调';
  _mstudio.selectedGenres = new Set((song.genres || '').split('/').filter(Boolean));
  _mstudio.selectedMoods = new Set((song.moods || '').split('/').filter(Boolean));
  _mstudio.selectedInstruments = new Set((song.instruments || '').split('/').filter(Boolean));
  _mstudioRenderChips('mstudio-genres', MSTUDIO_GENRES, _mstudio.selectedGenres, 'genre');
  _mstudioRenderChips('mstudio-moods', MSTUDIO_MOODS, _mstudio.selectedMoods, 'mood');
  _mstudioRenderChips('mstudio-instruments', MSTUDIO_INSTRUMENTS, _mstudio.selectedInstruments, 'instrument');
  mstudioSwitchTab('player');
  showToast('已加载：' + song.title + '，点击「生成音乐并播放」重新生成');
}

function _mstudioEditSong(idx) {
  _mstudioLoadSongToPlayer(idx);
  mstudioSwitchTab('create');
}

function _mstudioDeleteSong(idx) {
  if (!confirm('确认删除此作品？')) return;
  _mstudio.songs.splice(idx, 1);
  _mstudioSaveSongs();
  _mstudioRenderLibrary();
  showToast('作品已删除');
}

// ── Export MP3 (via MediaRecorder recording Web Audio output) ──
async function mstudioExportMp3() {
  if (!_mstudio.audioBuffer) { showToast('请先生成音乐才能导出'); return; }
  showToast('开始录制导出，请稍候...');

  try {
    const ctx = _mstudioGetAudioCtx();
    if (ctx.state === 'suspended') await ctx.resume();

    // Use an OfflineAudioContext to render the full buffer without needing real-time playback
    const offCtx = new OfflineAudioContext(
      _mstudio.audioBuffer.numberOfChannels,
      _mstudio.audioBuffer.length,
      _mstudio.audioBuffer.sampleRate
    );
    const offSource = offCtx.createBufferSource();
    offSource.buffer = _mstudio.audioBuffer;
    offSource.connect(offCtx.destination);
    offSource.start(0);
    const renderedBuffer = await offCtx.startRendering();

    // Convert AudioBuffer to WAV blob
    const wavBlob = _audioBufferToWav(renderedBuffer);
    const title = document.getElementById('mstudio-title')?.value?.trim() || '我的创作';
    const url = URL.createObjectURL(wavBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (title || '我的创作') + '.wav';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    showToast('已导出：' + a.download);
  } catch(err) {
    showToast('导出失败：' + err.message);
    clog('error', 'mstudio export: ' + err.message);
  }
}

function _audioBufferToWav(buffer) {
  const numCh = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const numFrames = buffer.length;
  const bitDepth = 16;
  const bytesPerSample = bitDepth / 8;
  const blockAlign = numCh * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const dataSize = numFrames * blockAlign;
  const ab = new ArrayBuffer(44 + dataSize);
  const view = new DataView(ab);

  function writeStr(off, str) { for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i)); }
  function writeU32(off, val) { view.setUint32(off, val, true); }
  function writeU16(off, val) { view.setUint16(off, val, true); }

  writeStr(0, 'RIFF');
  writeU32(4, 36 + dataSize);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  writeU32(16, 16);
  writeU16(20, 1); // PCM
  writeU16(22, numCh);
  writeU32(24, sampleRate);
  writeU32(28, byteRate);
  writeU16(32, blockAlign);
  writeU16(34, bitDepth);
  writeStr(36, 'data');
  writeU32(40, dataSize);

  let offset = 44;
  for (let i = 0; i < numFrames; i++) {
    for (let ch = 0; ch < numCh; ch++) {
      const sample = Math.max(-1, Math.min(1, buffer.getChannelData(ch)[i]));
      const int16 = sample < 0 ? sample * 0x8000 : sample * 0x7FFF;
      view.setInt16(offset, int16, true);
      offset += 2;
    }
  }
  return new Blob([ab], { type: 'audio/wav' });
}

// ==================== END MUSIC STUDIO ====================


// 1. 同步 toggleExtraMenu 的 aria-expanded 状态
const _origToggleExtraMenu = window.toggleExtraMenu;
window.toggleExtraMenu = function() {
  if (typeof _origToggleExtraMenu === 'function') _origToggleExtraMenu();
  const btn = document.getElementById('chat-extra-toggle');
  if (btn) btn.setAttribute('aria-expanded', S.extraMenuOpen ? 'true' : 'false');
};

// 2. 同步 switchWxTab 的 aria-selected 状态
const _origSwitchWxTab = window.switchWxTab;
window.switchWxTab = function(tab) {
  if (typeof _origSwitchWxTab === 'function') _origSwitchWxTab(tab);
  ['home','contacts','discover','profile'].forEach(t => {
    const nav = document.getElementById('wx-nav-' + t);
    if (nav) nav.setAttribute('aria-selected', tab === t ? 'true' : 'false');
  });
};

// 3. 动态注入可访问性属性到聊天列表项（renderWechat 渲染后调用）
const _origRenderWechat = window.renderWechat;
window.renderWechat = function() {
  if (typeof _origRenderWechat === 'function') _origRenderWechat();
  _patchChatListA11y();
};
function _patchChatListA11y() {
  const list = document.getElementById('wechat-chat-list');
  if (!list) return;
  list.querySelectorAll('.chat-item').forEach(item => {
    if (item.getAttribute('role')) return; // 已经处理过
    item.setAttribute('role', 'listitem');
    item.setAttribute('tabindex', '0');
    // 从点击事件取出角色id并添加键盘支持
    const origClick = item.getAttribute('onclick');
    if (origClick) {
      item.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); item.click(); }
      });
    }
    // 为头像图片补充 alt
    item.querySelectorAll('.chat-avatar img[alt=""]').forEach(img => {
      const nameEl = item.querySelector('.chat-name');
      if (nameEl) img.alt = nameEl.textContent.trim();
    });
  });
}

// 4. 动态注入 aria 到聊天消息气泡（renderChatMessages 渲染后调用）
const _origRenderChatMessages = renderChatMessages;
renderChatMessages = function() {
  _origRenderChatMessages();
  _patchMessageBubblesA11y();
};
function _patchMessageBubblesA11y() {
  const container = document.getElementById('chat-messages');
  if (!container) return;
  container.querySelectorAll('.message-row').forEach((row, i) => {
    if (row.getAttribute('data-a11y')) return;
    row.setAttribute('data-a11y', '1');
    const isOut = row.classList.contains('outgoing');
    row.setAttribute('aria-label', (isOut ? '我发送的消息' : 'AI消息') + (i + 1));
    // Make bubble focusable for keyboard long-press (shows menu on Enter)
    const bubble = row.querySelector('.msg-bubble');
    if (bubble) {
      bubble.setAttribute('tabindex', '0');
      bubble.setAttribute('role', 'article');
      bubble.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          // Find the message index from the row's onclick context
          const match = row.getAttribute('ontouchstart')?.match(/msgLongPressStart\(event,(\d+)\)/);
          if (match) {
            const idx = parseInt(match[1]);
            if (typeof showMsgMenu === 'function') showMsgMenu(e, idx);
          }
        }
      });
    }
  });
}

// 5. 收藏列表键盘支持
const _origRenderFavorites = renderFavorites;
renderFavorites = function() {
  _origRenderFavorites();
  const list = document.getElementById('fav-list');
  if (!list) return;
  list.querySelectorAll('.fav-card').forEach(card => {
    if (!card.getAttribute('tabindex')) {
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'article');
    }
  });
};

// 6. 贴纸网格键盘支持
const _origRenderStickerGrid = renderStickerGrid;
renderStickerGrid = function() {
  _origRenderStickerGrid();
  const grid = document.getElementById('sticker-grid');
  if (!grid) return;
  grid.querySelectorAll('.sticker-item').forEach((item, i) => {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'gridcell');
    item.setAttribute('aria-label', `贴纸 ${i + 1}`);
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); item.click(); }
    });
    // Arrow key navigation between sticker cells
    item.addEventListener('keydown', e => {
      const items = Array.from(grid.querySelectorAll('.sticker-item'));
      const idx = items.indexOf(item);
      if (e.key === 'ArrowRight' && items[idx + 1]) { e.preventDefault(); items[idx + 1].focus(); }
      if (e.key === 'ArrowLeft' && items[idx - 1]) { e.preventDefault(); items[idx - 1].focus(); }
      if (e.key === 'ArrowDown' && items[idx + 4]) { e.preventDefault(); items[idx + 4].focus(); }
      if (e.key === 'ArrowUp' && items[idx - 4]) { e.preventDefault(); items[idx - 4].focus(); }
    });
  });
};

// 7. App icons on homescreen — make keyboard navigable
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.app-icon, .dock-icon').forEach(icon => {
    icon.setAttribute('tabindex', '0');
    icon.setAttribute('role', 'button');
    const label = icon.querySelector('.icon-label');
    if (label) icon.setAttribute('aria-label', label.textContent.trim() + ' 应用');
    icon.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); icon.click(); }
    });
  });

  // Page indicator dots — informational, hide from AT
  document.querySelectorAll('.page-dot').forEach(dot => {
    dot.setAttribute('aria-hidden', 'true');
  });

  // Calendar nav buttons aria-labels
  const calPrev = document.querySelector('#calendar-widget button:first-of-type');
  const calNext = document.querySelector('#calendar-widget button:last-of-type');
  if (calPrev) calPrev.setAttribute('aria-label', '上个月');
  if (calNext) calNext.setAttribute('aria-label', '下个月');
});

// 8. 保存时记录 modal 前焦点，关闭 modal 后归还
document.addEventListener('focusin', () => {
  if (!document.querySelector('.modal-overlay')) {
    document._lastFocusedBeforeModal = document.activeElement;
  }
});
// ==================== 可访问性增强结束 ====================


