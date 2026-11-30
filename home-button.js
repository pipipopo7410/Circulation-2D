/* 共用浮動控制中心 v2.0-b.4 | 2026-11-30 */
(() => {
  'use strict';
  const script = document.currentScript;
  const defaultHome = 'https://pipipopo7410.github.io/Bio-Class/';
  let home = defaultHome;
  try {
    if (script?.dataset.hubUrl) {
      const url = new URL(script.dataset.hubUrl, script.src || location.href);
      if (['http:', 'https:'].includes(url.protocol)) home = url.href;
    } else if (script?.src && /\/Bio-Class\/home-button\.js(?:\?|$)/.test(script.src)) {
      home = new URL('./', script.src).href;
    }
  } catch {}
  const units = {
    'Plant-Classification': 'plant-classification', 'Plant-2-Physiology': 'plant-physiology',
    'Plant-Reproduction': 'plant-reproduction', 'Enzyme-PhET': 'enzyme',
    'Circulation-2D': 'circulation-2d', 'Circulation-3D': 'circulation-3d',
    'Nervous-WordCards': 'nervous', 'Nervous-3D': 'nervous-3d',
    'Glucose-WordCards': 'glucose', 'Ammonia-WordCards': 'ammonia',
    'Chromosome-Counting': 'reproduction', 'Genetics-Monsters': 'genetics', 'Taxonomy-Key': 'taxonomy'
  };
  const progress = {
    'plant-classification': ['stage1_completed'],
    reproduction: ['chromosome-standalone-v2-completed'],
    genetics: ['monster_genetics_original_refined_v4'],
    taxonomy: [
      'bio-classification-stage1-2.2.3-progress', 'bio-classification-v2-stage2-handwritten-2.2.3',
      'bio2-solved-cases', 'bio2-detective-session-2-1', 'bio-classification-v2-stage4-game-2-2-3'
    ]
  };
  const [project, section, mirrorId] = location.pathname.split('/').filter(Boolean);
  const mirrored = project === 'Bio-Class' && section === 'apps';
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  const unit = mirrored ? mirrorId : own(units, project) ? units[project] : undefined;
  const canReset = location.origin === new URL(defaultHome).origin && Object.values(units).includes(unit);
  const positionKey = 'gg-floating-home-position-v1:' + (mirrored ? 'mirror-' + unit : project || 'root');

  function attach() {
    if (document.getElementById('gang-home-button-host')) return;
    const host = document.createElement('div');
    host.id = 'gang-home-button-host';
    host.style.cssText = 'position:fixed;right:calc(14px + env(safe-area-inset-right));bottom:calc(18px + env(safe-area-inset-bottom));width:52px;height:52px;z-index:2147483000';
    const shadow = host.attachShadow({mode: 'open'});
    shadow.innerHTML = [
      '<style>',
      '#house{box-sizing:border-box;display:grid;place-items:center;width:52px;height:52px;padding:0;border:0;border-radius:50%;background:none;color:#594969;position:relative;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;transition:opacity .23s}',
      '#house.quiet{opacity:.63}#house:active::before,nav a:active .round::before,nav button:active .round::before{transform:translate(2px,3px);box-shadow:1px 2px 0 #b5a0c3,3px 4px 5px #23172f32,inset 0 1px 0 #fff}#house:active{cursor:grabbing}#house[hidden]{display:none}#house:focus-visible{opacity:1}',
      'svg{width:25px;height:25px;stroke:currentColor;fill:none;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}',
      'nav{position:absolute;pointer-events:auto;display:flex;gap:12px;width:max-content;align-items:flex-end}nav[hidden]{display:none}',
      'nav a,nav button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:0;border:0;background:none;color:#111;font:700 14px/1.3 system-ui,sans-serif;white-space:nowrap;text-decoration:none;cursor:pointer;touch-action:manipulation}.round{display:grid;place-items:center;box-sizing:border-box;width:48px;height:48px;position:relative;color:#594969}.round svg{width:23px;height:23px}#house svg,.round svg{position:relative;pointer-events:none}#house::before,.round::before{content:"";position:absolute;inset:4px;box-sizing:border-box;border-radius:50%;border:1px solid #dacbe3;background:linear-gradient(145deg,#fff 10%,#f0e8f5 92%);box-shadow:3px 5px 0 #b5a0c3,5px 7px 7px #23172f35,inset 0 1px 0 #fff;pointer-events:none}',
      'nav a:hover .round::before,nav button:hover .round::before{background:#f0e7f6}#house:focus-visible,.round:focus-visible,nav a:focus-visible .round,nav button:focus-visible .round{outline:2px solid #7258a5;outline-offset:2px}nav a:focus-visible,nav button:focus-visible{outline:none}',
      '@media(prefers-reduced-motion:reduce){#house{transition:none}}',
      '</style>',
      '<button id="house" type="button" aria-label="教材控制中心（可拖曳）" aria-expanded="false" aria-controls="actions" title="教材控制中心・可拖曳"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3.4 10.7 8.6-7.1 8.6 7.1"/><path d="M5.5 9.4V20h13V9.4"/><path d="M9.6 20v-6h4.8v6"/></svg></button>',
      '<nav id="actions" aria-label="教材操作" hidden><a target="_top"><span>返回首頁</span><span class="round" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m3.4 10.7 8.6-7.1 8.6 7.1M5.5 9.4V20h13V9.4M9.6 20v-6h4.8v6"/></svg></span></a><button type="button"><span>重新開始</span><span class="round" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 11a8 8 0 1 1 2.3 6.7M4 5v6h6"/></svg></span></button></nav>'
    ].join('');
    const house = shadow.querySelector('#house');
    const menu = shadow.querySelector('nav');
    const reset = menu.querySelector('button');
    menu.querySelector('a').href = home;
    if (!canReset) reset.remove();
    let drag, blockClick, idle;

    function clamp(value, max) {
      return Math.min(Math.max(value, 4), Math.max(4, max));
    }
    function position(x, y) {
      host.style.left = clamp(x, innerWidth - 56) + 'px';
      host.style.top = clamp(y, innerHeight - 56) + 'px';
      host.style.right = host.style.bottom = 'auto';
    }
    function placeMenu() {
      const rect = host.getBoundingClientRect();
      const left = clamp(rect.left + (rect.width - menu.offsetWidth) / 2, innerWidth - menu.offsetWidth - 4);
      menu.style.left = (left - rect.left) + 'px';
      menu.style.top = (clamp(rect.bottom - menu.offsetHeight, innerHeight - menu.offsetHeight - 8) - rect.top) + 'px';
    }
    function wake() {
      clearTimeout(idle);
      house.classList.remove('quiet');
      idle = setTimeout(() => {
        if (!drag && menu.hidden) house.classList.add('quiet');
      }, 3500);
    }
    function openMenu(open) {
      menu.hidden = !open;
      house.setAttribute('aria-expanded', String(open));
      house.hidden = open;
      host.style.pointerEvents = open ? 'none' : '';
      if (open) {
        placeMenu();
        menu.querySelector('a').focus({preventScroll: true});
      }
      wake();
    }
    function savePosition() {
      const rect = host.getBoundingClientRect();
      try {
        localStorage.setItem(positionKey, JSON.stringify({x: rect.left / innerWidth, y: rect.top / innerHeight}));
      } catch {}
    }
    document.body.appendChild(host);
    try {
      const saved = JSON.parse(localStorage.getItem(positionKey));
      if (Number.isFinite(saved?.x) && Number.isFinite(saved?.y)) position(saved.x * innerWidth, saved.y * innerHeight);
    } catch {}
    house.addEventListener('pointerdown', event => {
      if (drag || event.button !== 0) return;
      const rect = host.getBoundingClientRect();
      drag = {id: event.pointerId, x: event.clientX, y: event.clientY, left: rect.left, top: rect.top, moved: false};
      blockClick = false;
      try { house.setPointerCapture(event.pointerId); } catch {}
      wake();
    });
    house.addEventListener('pointermove', event => {
      if (event.pointerId !== drag?.id) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 9) return;
      if (!drag.moved) openMenu(false);
      drag.moved = true;
      position(drag.left + dx, drag.top + dy);
    });
    function endDrag(event) {
      if (event.pointerId !== drag?.id) return;
      blockClick = drag.moved;
      if (drag.moved) savePosition();
      drag = null;
      wake();
    }
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) house.addEventListener(type, endDrag);
    house.addEventListener('click', event => {
      if (blockClick && (event.detail || event.pointerType)) return;
      openMenu(menu.hidden);
    });
    reset.addEventListener('click', () => {
      if (!canReset || !window.confirm('要重新開始嗎？這會重設目前單元的作答與進度。')) return;
      try {
        if (own(progress, unit)) for (const key of progress[unit]) localStorage.removeItem(key);
      } catch {
        window.alert('無法清除本單元的學習紀錄，請確認瀏覽器允許使用儲存空間。');
        return;
      }
      location.reload();
    });
    document.addEventListener('pointerdown', event => {
      if (!menu.hidden && !event.composedPath().includes(menu)) openMenu(false);
    });
    shadow.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !menu.hidden) {
        openMenu(false);
        house.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (host.style.left) {
        const rect = host.getBoundingClientRect();
        position(rect.left, rect.top);
      }
      if (!menu.hidden) placeMenu();
    });
    wake();
  }
  if (document.body) attach();
  else document.addEventListener('DOMContentLoaded', attach, {once: true});
})();
