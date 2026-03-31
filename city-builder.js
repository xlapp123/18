// ==================== CITY BUILDER GAME ====================
(function() {

const CG_KEY = 'cityGameState';

function cgLoad() {
  try { return JSON.parse(localStorage.getItem(CG_KEY) || 'null'); } catch(e) { return null; }
}

function cgSave(state) {
  try { localStorage.setItem(CG_KEY, JSON.stringify(state)); } catch(e) {}
}

function cgInitState() {
  return {
    gold: 1000,
    pop: 0,
    buildings: [], // {id, type, x, y, level}
    gridSize: 6,
    tick: 0,
    lastOnline: Date.now(),
  };
}

// Building catalogue
const CG_BUILDINGS = [
  { type: 'hut',        name: '木屋',       cost: 0,    unlocked: true,  pop: 2,  income: 1,   icon: 'hut',    color: '#5a3a1a', desc: '最基础的住所，免费解锁' },
  { type: 'house',      name: '民居',       cost: 200,  unlocked: false, pop: 8,  income: 4,   icon: 'house',  color: '#2a5a20', desc: '舒适的住宅区' },
  { type: 'market',     name: '集市',       cost: 350,  unlocked: false, pop: 0,  income: 12,  icon: 'market', color: '#8a6000', desc: '商业往来，繁荣经济' },
  { type: 'farm',       name: '农场',       cost: 280,  unlocked: false, pop: 0,  income: 8,   icon: 'farm',   color: '#3a6a10', desc: '粮食丰收，供养人口' },
  { type: 'barracks',   name: '兵营',       cost: 500,  unlocked: false, pop: 5,  income: 2,   icon: 'barr',   color: '#5a1a1a', desc: '守护城市安全' },
  { type: 'library',    name: '图书馆',     cost: 600,  unlocked: false, pop: 0,  income: 6,   icon: 'lib',    color: '#1a3a6a', desc: '知识的殿堂' },
  { type: 'tower',      name: '瞭望塔',     cost: 800,  unlocked: false, pop: 3,  income: 5,   icon: 'tower',  color: '#2a2a5a', desc: '制高点，拓宽视野' },
  { type: 'palace',     name: '宫殿',       cost: 2000, unlocked: false, pop: 20, income: 30,  icon: 'palace', color: '#6a4a00', desc: '宏伟的统治中心' },
  { type: 'harbor',     name: '港口',       cost: 1500, unlocked: false, pop: 10, income: 25,  icon: 'harbor', color: '#0a3a5a', desc: '海上贸易，财富涌入' },
  { type: 'cathedral',  name: '大教堂',     cost: 3000, unlocked: false, pop: 0,  income: 40,  icon: 'cath',   color: '#3a0a5a', desc: '精神信仰的圣地' },
];

function cgGetBldg(type) { return CG_BUILDINGS.find(b => b.type === type); }

// Income & offline calc
function cgCalcIncome(state) {
  return state.buildings.reduce((sum, b) => {
    const def = cgGetBldg(b.type);
    return sum + (def ? def.income * (b.level || 1) : 0);
  }, 0);
}
function cgCalcPop(state) {
  return state.buildings.reduce((sum, b) => {
    const def = cgGetBldg(b.type);
    return sum + (def ? def.pop * (b.level || 1) : 0);
  }, 0);
}
function cgApplyOfflineGold(state) {
  const elapsed = Math.floor((Date.now() - (state.lastOnline || Date.now())) / 1000);
  if (elapsed > 5) {
    const income = cgCalcIncome(state);
    const earned = income * Math.min(elapsed, 3600); // cap 1hr
    state.gold += earned;
    state._offlineEarned = earned > 0 ? Math.floor(earned) : 0;
  } else {
    state._offlineEarned = 0;
  }
  state.lastOnline = Date.now();
}

// SVG icons for each building type
function cgBuildingSVG(type, size=36) {
  const s = size;
  const icons = {
    hut: `<svg viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" fill="none">
      <rect x="${s*.2}" y="${s*.45}" width="${s*.6}" height="${s*.45}" rx="2" fill="#6a4a20" stroke="#4a3010" stroke-width="1"/>
      <polygon points="${s*.1},${s*.48} ${s*.5},${s*.18} ${s*.9},${s*.48}" fill="#8b5e30" stroke="#5a3a10" stroke-width="1"/>
      <rect x="${s*.4}" y="${s*.62}" width="${s*.2}" height="${s*.28}" rx="2" fill="#3a2010"/>
    </svg>`,
    house: `<svg viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" fill="none">
      <rect x="${s*.15}" y="${s*.42}" width="${s*.7}" height="${s*.48}" rx="2" fill="#3a6a28" stroke="#285020" stroke-width="1"/>
      <polygon points="${s*.08},${s*.44} ${s*.5},${s*.12} ${s*.92},${s*.44}" fill="#4a8a34" stroke="#2a6020" stroke-width="1"/>
      <rect x="${s*.38}" y="${s*.62}" width="${s*.24}" height="${s*.28}" rx="2" fill="#1a3a10"/>
      <rect x="${s*.2}" y="${s*.5}" width="${s*.14}" height="${s*.12}" rx="1" fill="#a0e060" opacity="0.6"/>
      <rect x="${s*.66}" y="${s*.5}" width="${s*.14}" height="${s*.12}" rx="1" fill="#a0e060" opacity="0.6"/>
    </svg>`,
    market: `<svg viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" fill="none">
      <rect x="${s*.1}" y="${s*.38}" width="${s*.8}" height="${s*.52}" rx="2" fill="#8a6010" stroke="#6a4800" stroke-width="1"/>
      <rect x="${s*.08}" y="${s*.32}" width="${s*.84}" height="${s*.1}" rx="2" fill="#c08820"/>
      <line x1="${s*.3}" y1="${s*.38}" x2="${s*.3}" y2="${s*.9}" stroke="#6a4800" stroke-width="1"/>
      <line x1="${s*.7}" y1="${s*.38}" x2="${s*.7}" y2="${s*.9}" stroke="#6a4800" stroke-width="1"/>
      <rect x="${s*.15}" y="${s*.5}" width="${s*.14}" height="${s*.16}" rx="1" fill="#f0a820" opacity="0.7"/>
      <rect x="${s*.43}" y="${s*.5}" width="${s*.14}" height="${s*.16}" rx="1" fill="#f0a820" opacity="0.7"/>
      <rect x="${s*.71}" y="${s*.5}" width="${s*.14}" height="${s*.16}" rx="1" fill="#f0a820" opacity="0.7"/>
    </svg>`,
    farm: `<svg viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" fill="none">
      <rect x="${s*.05}" y="${s*.55}" width="${s*.9}" height="${s*.35}" rx="2" fill="#4a7a18" stroke="#3a6010" stroke-width="1"/>
      <line x1="${s*.2}" y1="${s*.55}" x2="${s*.2}" y2="${s*.9}" stroke="#2a4a08" stroke-width="1.5"/>
      <line x1="${s*.4}" y1="${s*.55}" x2="${s*.4}" y2="${s*.9}" stroke="#2a4a08" stroke-width="1.5"/>
      <line x1="${s*.6}" y1="${s*.55}" x2="${s*.6}" y2="${s*.9}" stroke="#2a4a08" stroke-width="1.5"/>
      <line x1="${s*.8}" y1="${s*.55}" x2="${s*.8}" y2="${s*.9}" stroke="#2a4a08" stroke-width="1.5"/>
      <rect x="${s*.62}" y="${s*.2}" width="${s*.3}" height="${s*.38}" rx="2" fill="#8b3a18" stroke="#6a2a10" stroke-width="1"/>
      <polygon points="${s*.58},${s*.22} ${s*.77},${s*.1} ${s*.96},${s*.22}" fill="#b04820" stroke="#6a2a10" stroke-width="1"/>
      <!-- Windmill -->
      <line x1="${s*.77}" y1="${s*.18}" x2="${s*.77}" y2="${s*.12}" stroke="#c07840" stroke-width="1.5"/>
      <line x1="${s*.77}" y1="${s*.18}" x2="${s*.83}" y2="${s*.18}" stroke="#c07840" stroke-width="1.5"/>
    </svg>`,
    barr: `<svg viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" fill="none">
      <rect x="${s*.12}" y="${s*.35}" width="${s*.76}" height="${s*.55}" rx="2" fill="#6a2020" stroke="#4a1010" stroke-width="1"/>
      <rect x="${s*.15}" y="${s*.28}" width="${s*.1}" height="${s*.12}" rx="1" fill="#8a3030"/>
      <rect x="${s*.45}" y="${s*.28}" width="${s*.1}" height="${s*.12}" rx="1" fill="#8a3030"/>
      <rect x="${s*.75}" y="${s*.28}" width="${s*.1}" height="${s*.12}" rx="1" fill="#8a3030"/>
      <rect x="${s*.38}" y="${s*.58}" width="${s*.24}" height="${s*.32}" rx="2" fill="#2a0808"/>
      <rect x="${s*.18}" y="${s*.44}" width="${s*.14}" height="${s*.12}" rx="1" fill="#ff6060" opacity="0.5"/>
      <rect x="${s*.68}" y="${s*.44}" width="${s*.14}" height="${s*.12}" rx="1" fill="#ff6060" opacity="0.5"/>
    </svg>`,
    lib: `<svg viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" fill="none">
      <rect x="${s*.12}" y="${s*.38}" width="${s*.76}" height="${s*.52}" rx="2" fill="#1a3a6a" stroke="#0a2a5a" stroke-width="1"/>
      <rect x="${s*.2}" y="${s*.3}" width="${s*.6}" height="${s*.12}" rx="2" fill="#2a4a8a"/>
      <rect x="${s*.05}" y="${s*.28}" width="${s*.9}" height="${s*.08}" rx="2" fill="#3a5aa0"/>
      <rect x="${s*.18}" y="${s*.46}" width="${s*.08}" height="${s*.3}" rx="1" fill="#6090e0" opacity="0.8"/>
      <rect x="${s*.3}" y="${s*.46}" width="${s*.08}" height="${s*.3}" rx="1" fill="#6090e0" opacity="0.6"/>
      <rect x="${s*.42}" y="${s*.46}" width="${s*.08}" height="${s*.3}" rx="1" fill="#6090e0" opacity="0.7"/>
      <rect x="${s*.54}" y="${s*.46}" width="${s*.08}" height="${s*.3}" rx="1" fill="#6090e0" opacity="0.8"/>
      <rect x="${s*.66}" y="${s*.46}" width="${s*.08}" height="${s*.3}" rx="1" fill="#6090e0" opacity="0.5"/>
      <rect x="${s*.38}" y="${s*.62}" width="${s*.24}" height="${s*.28}" rx="1" fill="#0a1a3a"/>
    </svg>`,
    tower: `<svg viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" fill="none">
      <rect x="${s*.38}" y="${s*.12}" width="${s*.24}" height="${s*.78}" rx="3" fill="#3a3a7a" stroke="#2a2a5a" stroke-width="1"/>
      <rect x="${s*.3}" y="${s*.32}" width="${s*.4}" height="${s*.08}" rx="2" fill="#5050a0"/>
      <rect x="${s*.3}" y="${s*.52}" width="${s*.4}" height="${s*.08}" rx="2" fill="#5050a0"/>
      <rect x="${s*.28}" y="${s*.88}" width="${s*.44}" height="${s*.06}" rx="2" fill="#4a4a8a"/>
      <rect x="${s*.44}" y="${s*.06}" width="${s*.12}" height="${s*.1}" rx="2" fill="#8080c0"/>
      <circle cx="${s*.5}" cy="${s*.05}" r="${s*.04}" fill="#a0a0ff"/>
      <rect x="${s*.2}" y="${s*.36}" width="${s*.12}" height="${s*.1}" rx="2" fill="#2a2a5a"/>
      <rect x="${s*.68}" y="${s*.36}" width="${s*.12}" height="${s*.1}" rx="2" fill="#2a2a5a"/>
    </svg>`,
    palace: `<svg viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" fill="none">
      <rect x="${s*.2}" y="${s*.42}" width="${s*.6}" height="${s*.48}" rx="2" fill="#8a6800" stroke="#6a4800" stroke-width="1"/>
      <rect x="${s*.38}" y="${s*.28}" width="${s*.24}" height="${s*.18}" rx="2" fill="#a07800" stroke="#7a5800" stroke-width="1"/>
      <rect x="${s*.08}" y="${s*.5}" width="${s*.16}" height="${s*.4}" rx="2" fill="#9a7200" stroke="#7a5800" stroke-width="1"/>
      <rect x="${s*.76}" y="${s*.5}" width="${s*.16}" height="${s*.4}" rx="2" fill="#9a7200" stroke="#7a5800" stroke-width="1"/>
      <polygon points="${s*.35},${s*.3} ${s*.5},${s*.14} ${s*.65},${s*.3}" fill="#c0a020" stroke="#8a6800" stroke-width="1"/>
      <polygon points="${s*.05},${s*.52} ${s*.16},${s*.38} ${s*.27},${s*.52}" fill="#b09018" stroke="#8a6800" stroke-width="1"/>
      <polygon points="${s*.73},${s*.52} ${s*.84},${s*.38} ${s*.95},${s*.52}" fill="#b09018" stroke="#8a6800" stroke-width="1"/>
      <rect x="${s*.44}" y="${s*.56}" width="${s*.12}" height="${s*.34}" rx="2" fill="#3a2000"/>
      <rect x="${s*.25}" y="${s*.56}" width="${s*.1}" height="${s*.1}" rx="1" fill="#f0d040" opacity="0.7"/>
      <rect x="${s*.65}" y="${s*.56}" width="${s*.1}" height="${s*.1}" rx="1" fill="#f0d040" opacity="0.7"/>
      <circle cx="${s*.5}" cy="${s*.14}" r="${s*.04}" fill="#f8e860"/>
    </svg>`,
    harbor: `<svg viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" fill="none">
      <rect x="${s*.05}" y="${s*.7}" width="${s*.9}" height="${s*.22}" rx="2" fill="#1a5080" stroke="#0a3060" stroke-width="1"/>
      <rect x="${s*.15}" y="${s*.42}" width="${s*.28}" height="${s*.3}" rx="2" fill="#1a4070" stroke="#0a2a50" stroke-width="1"/>
      <line x1="${s*.29}" y1="${s*.14}" x2="${s*.29}" y2="${s*.42}" stroke="#4a80c0" stroke-width="2" stroke-linecap="round"/>
      <path d="${`M${s*.08},${s*.38} L${s*.5},${s*.16} L${s*.5},${s*.42}`}" fill="rgba(100,160,220,0.4)" stroke="#4a80c0" stroke-width="1"/>
      <rect x="${s*.58}" y="${s*.32}" width="${s*.28}" height="${s*.4}" rx="2" fill="#1a4070" stroke="#0a2a50" stroke-width="1"/>
      <line x1="${s*.72}" y1="${s*.08}" x2="${s*.72}" y2="${s*.32}" stroke="#4a80c0" stroke-width="2" stroke-linecap="round"/>
      <path d="${`M${s*.56},${s*.26} L${s*.88},${s*.26} L${s*.72},${s*.12}`}" fill="rgba(100,160,220,0.3)" stroke="#4a80c0" stroke-width="1"/>
      <path d="${`M${s*.05},${s*.82} Q${s*.25},${s*.75} ${s*.5},${s*.82} Q${s*.75},${s*.89} ${s*.95},${s*.82}`}" fill="none" stroke="#60a0d0" stroke-width="1.5" opacity="0.6"/>
    </svg>`,
    cath: `<svg viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" fill="none">
      <rect x="${s*.22}" y="${s*.42}" width="${s*.56}" height="${s*.48}" rx="2" fill="#3a0a5a" stroke="#2a0840" stroke-width="1"/>
      <rect x="${s*.42}" y="${s*.22}" width="${s*.16}" height="${s*.24}" rx="2" fill="#4a1070" stroke="#3a0858" stroke-width="1"/>
      <polygon points="${s*.38},${s*.24} ${s*.5},${s*.06} ${s*.62},${s*.24}" fill="#6a1890" stroke="#4a0868" stroke-width="1"/>
      <rect x="${s*.1}" y="${s*.52}" width="${s*.14}" height="${s*.38}" rx="2" fill="#3a0a5a" stroke="#2a0840" stroke-width="1"/>
      <polygon points="${s*.07},${s*.54} ${s*.17},${s*.38} ${s*.27},${s*.54}" fill="#4a1070"/>
      <rect x="${s*.76}" y="${s*.52}" width="${s*.14}" height="${s*.38}" rx="2" fill="#3a0a5a" stroke="#2a0840" stroke-width="1"/>
      <polygon points="${s*.73},${s*.54} ${s*.83},${s*.38} ${s*.93},${s*.54}" fill="#4a1070"/>
      <rect x="${s*.45}" y="${s*.5}" width="${s*.1}" height="${s*.16}" rx="1" fill="#f0c040" opacity="0.8"/>
      <rect x="${s*.44}" y="${s*.54}" width="${s*.12}" height="${s*.04}" rx="1" fill="#f0c040" opacity="0.8"/>
      <circle cx="${s*.5}" cy="${s*.05}" r="${s*.04}" fill="#f8d860"/>
      <rect x="${s*.28}" y="${s*.58}" width="${s*.1}" height="${s*.1}" rx="1" fill="#c080ff" opacity="0.5"/>
      <rect x="${s*.62}" y="${s*.58}" width="${s*.1}" height="${s*.1}" rx="1" fill="#c080ff" opacity="0.5"/>
    </svg>`,
  };
  return icons[type] || icons['hut'];
}

window.renderCityGame = function() {
  let state = cgLoad() || cgInitState();
  cgApplyOfflineGold(state);
  cgSave(state);
  _cgState = state;
  _cgRender();
};

let _cgState = null;
let _cgIncomeTimer = null;

function _cgRender() {
  const state = _cgState;
  if (!state) return;

  // Update gold display in header
  const goldDisp = document.getElementById('cg-gold-display');
  if (goldDisp) goldDisp.textContent = Math.floor(state.gold).toLocaleString();

  const pop = cgCalcPop(state);
  const income = cgCalcIncome(state);

  const el = document.getElementById('cg-content');
  if (!el) return;

  // Compute unlocked state for buildings
  const unlockedTypes = new Set(state.buildings.map(b => b.type));
  unlockedTypes.add('hut');

  el.innerHTML = `
    <style>
      .cg-wrap { padding: 14px 12px 100px; display: flex; flex-direction: column; gap: 14px; }
      .cg-stats { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; }
      .cg-stat { background: linear-gradient(145deg,#0f2a0f,#1a3a1a); border:1px solid rgba(60,150,30,0.2); border-radius:14px; padding:10px 8px; text-align:center; }
      .cg-stat-val { font-size:18px; font-weight:800; color:#a0f060; letter-spacing:0.5px; }
      .cg-stat-lbl { font-size:9px; color:rgba(120,200,80,0.55); margin-top:2px; letter-spacing:1px; text-transform:uppercase; }
      .cg-section-title { font-size:11px; font-weight:700; color:rgba(120,200,60,0.7); letter-spacing:2px; text-transform:uppercase; padding:0 2px; display:flex;align-items:center;gap:6px; }
      .cg-section-title::before { content:''; display:block; width:3px; height:12px; background:linear-gradient(to bottom,#60c820,#208000); border-radius:2px; }
      .cg-grid { display: grid; grid-template-columns: repeat(${state.gridSize}, 1fr); gap: 5px; background:linear-gradient(145deg,#0a1a0a,#0f230f); border-radius:16px; padding:10px; border:1px solid rgba(40,120,20,0.18); }
      .cg-cell { aspect-ratio:1; border-radius:8px; background:rgba(20,50,15,0.7); border:1px solid rgba(40,100,20,0.25); display:flex; align-items:center; justify-content:center; cursor:pointer; transition:all 0.15s; position:relative; }
      .cg-cell:active { transform:scale(0.92); }
      .cg-cell.occupied { background:rgba(30,70,20,0.5); border-color:rgba(80,180,40,0.35); }
      .cg-cell-level { position:absolute; bottom:2px; right:3px; font-size:8px; font-weight:800; color:#f0c030; }
      .cg-shop { display:flex; flex-direction:column; gap:8px; }
      .cg-bldg-card { background:linear-gradient(145deg,#0f2a0f,#162a10); border:1px solid rgba(60,140,30,0.2); border-radius:14px; padding:11px 12px; display:flex; align-items:center; gap:12px; cursor:pointer; transition:all 0.18s; }
      .cg-bldg-card:active { transform:scale(0.97); background:rgba(30,70,20,0.7); }
      .cg-bldg-card.locked { opacity:0.55; filter:grayscale(40%); cursor:default; }
      .cg-bldg-card.locked:active { transform:none; }
      .cg-bldg-icon { width:42px; height:42px; border-radius:10px; background:rgba(10,30,10,0.7); border:1px solid rgba(60,140,30,0.25); display:flex;align-items:center;justify-content:center;flex-shrink:0; }
      .cg-bldg-info { flex:1; min-width:0; }
      .cg-bldg-name { font-size:13px; font-weight:700; color:#c8f080; }
      .cg-bldg-desc { font-size:10px; color:rgba(140,200,80,0.5); margin-top:2px; }
      .cg-bldg-stats { display:flex; gap:8px; margin-top:5px; }
      .cg-bldg-stat { font-size:10px; display:flex; align-items:center; gap:3px; }
      .cg-bldg-cost { display:flex; align-items:center; gap:4px; font-size:13px; font-weight:800; color:#f0c030; flex-shrink:0; }
      .cg-bldg-cost.canafford { color:#f0e060; }
      .cg-bldg-cost.cantafford { color:rgba(180,140,30,0.4); }
      .cg-upgrade-btn { background:linear-gradient(135deg,#1a5a10,#0d3008); border:1px solid rgba(80,180,40,0.4); color:#a0f060; border-radius:8px; padding:4px 10px; font-size:11px; font-weight:700; cursor:pointer; font-family:var(--font); white-space:nowrap; }
      .cg-offline-banner { background:linear-gradient(135deg,rgba(80,160,20,0.15),rgba(40,100,10,0.1)); border:1px solid rgba(80,160,40,0.25); border-radius:12px; padding:10px 14px; font-size:12px; color:#a0e060; text-align:center; }
    </style>
    <div class="cg-wrap">
      ${state._offlineEarned ? `<div class="cg-offline-banner">离线期间收入 +${state._offlineEarned.toLocaleString()} 金币</div>` : ''}
      <div class="cg-stats">
        <div class="cg-stat">
          <div class="cg-stat-val">${Math.floor(state.gold).toLocaleString()}</div>
          <div class="cg-stat-lbl">金币</div>
        </div>
        <div class="cg-stat">
          <div class="cg-stat-val">${pop}</div>
          <div class="cg-stat-lbl">人口</div>
        </div>
        <div class="cg-stat">
          <div class="cg-stat-val">+${income}<span style="font-size:10px;opacity:0.6;">/s</span></div>
          <div class="cg-stat-lbl">收入</div>
        </div>
      </div>

      <div class="cg-section-title">城市地图</div>
      <div class="cg-grid" id="cg-grid">
        ${Array.from({length: state.gridSize * state.gridSize}, (_, i) => {
          const b = state.buildings[i];
          if (b) {
            return `<div class="cg-cell occupied" onclick="cgCellTap(${i})" title="${cgGetBldg(b.type)?.name||''}">
              ${cgBuildingSVG(b.type, 30)}
              ${b.level > 1 ? `<span class="cg-cell-level">Lv${b.level}</span>` : ''}
            </div>`;
          }
          return `<div class="cg-cell" onclick="cgCellTap(${i})">
            <svg viewBox="0 0 20 20" width="14" height="14" fill="none"><line x1="10" y1="4" x2="10" y2="16" stroke="rgba(80,160,40,0.35)" stroke-width="2" stroke-linecap="round"/><line x1="4" y1="10" x2="16" y2="10" stroke="rgba(80,160,40,0.35)" stroke-width="2" stroke-linecap="round"/></svg>
          </div>`;
        }).join('')}
      </div>

      <div class="cg-section-title">建筑商店</div>
      <div class="cg-shop">
        ${CG_BUILDINGS.map(bld => {
          const isUnlocked = bld.unlocked || state._unlocked?.includes(bld.type);
          const canAfford = state.gold >= bld.cost;
          return `<div class="cg-bldg-card${isUnlocked ? '' : ' locked'}" onclick="${isUnlocked ? `cgSelectBuild('${bld.type}')` : `cgUnlockBldg('${bld.type}')`}">
            <div class="cg-bldg-icon">${cgBuildingSVG(bld.type, 36)}</div>
            <div class="cg-bldg-info">
              <div class="cg-bldg-name">${bld.name}${!isUnlocked ? ' — 锁定' : ''}</div>
              <div class="cg-bldg-desc">${bld.desc}</div>
              <div class="cg-bldg-stats">
                ${bld.pop ? `<div class="cg-bldg-stat"><svg viewBox="0 0 12 12" width="10" height="10" fill="none"><circle cx="6" cy="4" r="2.5" fill="#80e050" opacity="0.7"/><path d="M1 11 Q1 7 6 7 Q11 7 11 11" fill="#80e050" opacity="0.7"/></svg><span style="color:rgba(140,220,80,0.7);">+${bld.pop} 人</span></div>` : ''}
                <div class="cg-bldg-stat"><svg viewBox="0 0 12 12" width="10" height="10" fill="none"><circle cx="6" cy="6" r="5" fill="#d4a020" stroke="#f0c030" stroke-width="0.8"/></svg><span style="color:rgba(220,180,60,0.7);">+${bld.income}/s</span></div>
              </div>
            </div>
            ${!isUnlocked
              ? `<div class="cg-bldg-cost ${canAfford ? 'canafford' : 'cantafford'}">
                  <svg viewBox="0 0 14 14" width="12" height="12" fill="none"><circle cx="7" cy="7" r="6" fill="#d4a020"/><text x="7" y="11" font-size="7" font-weight="900" fill="#6a3000" text-anchor="middle" font-family="sans-serif">G</text></svg>
                  ${bld.cost.toLocaleString()}
                </div>`
              : `<div style="font-size:10px;color:rgba(100,200,60,0.6);font-weight:700;">点击<br>建造</div>`}
          </div>`;
        }).join('')}
      </div>
    </div>
  `;

  // Clear old timer, start income tick
  if (_cgIncomeTimer) clearInterval(_cgIncomeTimer);
  _cgIncomeTimer = setInterval(() => {
    if (document.getElementById('cg-content') && _cgState) {
      _cgState.gold += cgCalcIncome(_cgState);
      const gd = document.getElementById('cg-gold-display');
      if (gd) gd.textContent = Math.floor(_cgState.gold).toLocaleString();
      // Update stat display live
      const statVals = document.querySelectorAll('.cg-stat-val');
      if (statVals[0]) statVals[0].textContent = Math.floor(_cgState.gold).toLocaleString();
      cgSave(_cgState);
    } else {
      clearInterval(_cgIncomeTimer);
    }
  }, 1000);
}

window.cgCellTap = function(idx) {
  const state = _cgState;
  if (!state) return;
  const b = state.buildings[idx];
  if (b) {
    // Show building info & upgrade option
    const def = cgGetBldg(b.type);
    const lvl = b.level || 1;
    const upgradeCost = Math.floor(def.cost * 1.5 * lvl + 100);
    const canUpgrade = state.gold >= upgradeCost;
    showModal(`
      <div class="modal-handle"></div>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
        <div style="width:52px;height:52px;background:rgba(10,30,10,0.7);border-radius:12px;border:1px solid rgba(80,160,40,0.3);display:flex;align-items:center;justify-content:center;">${cgBuildingSVG(b.type, 42)}</div>
        <div>
          <div style="font-size:16px;font-weight:800;color:#a0f060;">${def.name}</div>
          <div style="font-size:11px;color:rgba(120,200,60,0.6);">等级 ${lvl} &nbsp;·&nbsp; 格子 #${idx+1}</div>
        </div>
      </div>
      <div style="background:rgba(10,30,10,0.6);border-radius:12px;padding:10px 12px;margin-bottom:12px;border:1px solid rgba(60,140,30,0.2);">
        <div style="display:flex;justify-content:space-between;font-size:12px;color:rgba(140,210,70,0.7);margin-bottom:4px;"><span>人口贡献</span><span style="color:#a0f060;">+${def.pop * lvl}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:12px;color:rgba(140,210,70,0.7);"><span>每秒收入</span><span style="color:#f0c030;">+${def.income * lvl}/s</span></div>
      </div>
      <button class="cg-upgrade-btn" style="width:100%;padding:11px;font-size:13px;margin-bottom:8px;${canUpgrade ? '' : 'opacity:0.4;cursor:not-allowed;'}" onclick="${canUpgrade ? `cgUpgrade(${idx})` : 'showToast(\"金币不足\")'}" >
        升级至 Lv${lvl+1} &nbsp;—&nbsp; 花费 ${upgradeCost.toLocaleString()} 金币
      </button>
      <button onclick="cgDemolish(${idx})" style="width:100%;padding:9px;font-size:12px;background:rgba(120,20,20,0.3);border:1px solid rgba(160,40,40,0.3);color:#ff8060;border-radius:10px;cursor:pointer;font-family:var(--font);">拆除建筑</button>
    `);
  } else {
    // Show building picker for empty cell
    if (!_cgPendingCell && _cgPendingCell !== 0) {
      _cgPendingCell = idx;
      cgShowBuildPicker(idx);
    }
  }
};

let _cgPendingCell = null;
let _cgSelectedBldgType = null;

window.cgSelectBuild = function(type) {
  _cgSelectedBldgType = type;
  showToast('已选择建筑，点击地图空格放置');
  closeModal();
};

window.cgUnlockBldg = function(type) {
  const state = _cgState;
  if (!state) return;
  const def = cgGetBldg(type);
  if (!def) return;
  if (state.gold < def.cost) { showToast('金币不足，无法解锁'); return; }
  state.gold -= def.cost;
  if (!state._unlocked) state._unlocked = [];
  if (!state._unlocked.includes(type)) state._unlocked.push(type);
  cgSave(state);
  showToast(`${def.name} 已解锁`);
  _cgRender();
};

window.cgUpgrade = function(idx) {
  const state = _cgState;
  if (!state) return;
  const b = state.buildings[idx];
  if (!b) return;
  const def = cgGetBldg(b.type);
  const lvl = b.level || 1;
  const cost = Math.floor(def.cost * 1.5 * lvl + 100);
  if (state.gold < cost) { showToast('金币不足'); return; }
  state.gold -= cost;
  b.level = lvl + 1;
  cgSave(state);
  closeModal();
  showToast(`${def.name} 升级至 Lv${b.level}`);
  _cgRender();
};

window.cgDemolish = function(idx) {
  const state = _cgState;
  if (!state) return;
  const b = state.buildings[idx];
  if (!b) return;
  const def = cgGetBldg(b.type);
  const refund = Math.floor(def.cost * 0.4);
  state.buildings[idx] = null;
  state.gold += refund;
  cgSave(state);
  closeModal();
  showToast(`已拆除，退款 ${refund} 金币`);
  _cgRender();
};

function cgShowBuildPicker(cellIdx) {
  if (_cgSelectedBldgType) {
    cgPlaceBuilding(cellIdx, _cgSelectedBldgType);
    _cgSelectedBldgType = null;
    return;
  }
  // Inline picker
  const state = _cgState;
  const available = CG_BUILDINGS.filter(b => b.unlocked || state._unlocked?.includes(b.type));
  showModal(`
    <div class="modal-handle"></div>
    <div style="font-size:14px;font-weight:700;color:#a0f060;margin-bottom:12px;">选择建筑 — 格子 #${cellIdx+1}</div>
    <div style="display:flex;flex-direction:column;gap:7px;max-height:300px;overflow-y:auto;">
      ${available.map(b => {
        const canAfford = state.gold >= (b.type === 'hut' ? 0 : b.cost);
        return `<div onclick="${canAfford ? `cgPlaceBuilding(${cellIdx},'${b.type}')` : `showToast('金币不足')`}" style="display:flex;align-items:center;gap:10px;padding:9px 10px;background:rgba(10,30,10,0.6);border:1px solid rgba(60,140,30,0.2);border-radius:12px;cursor:pointer;opacity:${canAfford ? 1 : 0.4};">
          <div style="width:36px;height:36px;background:rgba(10,20,10,0.7);border-radius:8px;display:flex;align-items:center;justify-content:center;">${cgBuildingSVG(b.type,30)}</div>
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:700;color:#c0f070;">${b.name}</div>
            <div style="font-size:10px;color:rgba(120,190,60,0.5);">${b.type === 'hut' ? '免费' : `花费 ${b.cost} 金币`}</div>
          </div>
        </div>`;
      }).join('')}
    </div>
  `);
}

window.cgPlaceBuilding = function(cellIdx, type) {
  const state = _cgState;
  if (!state) return;
  if (state.buildings[cellIdx]) { showToast('该格已有建筑'); closeModal(); return; }
  const def = cgGetBldg(type);
  const cost = type === 'hut' ? 0 : def.cost;
  if (state.gold < cost) { showToast('金币不足'); return; }
  state.gold -= cost;
  state.buildings[cellIdx] = { type, level: 1 };
  cgSave(state);
  closeModal();
  showToast(`${def.name} 建造完成`);
  _cgRender();
};

})();
// ==================== END CITY BUILDER GAME ====================
