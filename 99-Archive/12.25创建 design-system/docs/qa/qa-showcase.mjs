import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = '/Users/hazel/Projects/Gall-Companion';
const DESIGN_DIR = path.join(ROOT, 'design-system');
const PAGE_PATH = '/showcase/index.html';
const BASE = 'http://127.0.0.1:4173';
const DEBUG_PORT = 9337;
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const TMP = '/private/var/folders/6f/qdzn9_390kb8glp7y8zq8tjh0000gn/T/opencode';
const SHOTS = path.join(TMP, 'gc-showcase-shots');
fs.mkdirSync(SHOTS, { recursive: true });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitFor(fn, timeout = 15000, interval = 150) {
  const start = Date.now();
  let lastError;
  while (Date.now() - start < timeout) {
    try {
      const value = await fn();
      if (value) return value;
    } catch (error) {
      lastError = error;
    }
    await sleep(interval);
  }
  throw new Error('Timed out waiting' + (lastError ? ': ' + lastError.message : ''));
}

class CDP {
  constructor(url) {
    this.url = url;
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
    this.ws = new WebSocket(url);
  }

  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', () => resolve(), { once: true });
      this.ws.addEventListener('error', () => reject(new Error('WebSocket failed to open')), { once: true });
    });
    this.ws.addEventListener('message', (event) => {
      const message = JSON.parse(event.data);
      if (message.id) {
        const pending = this.pending.get(message.id);
        if (!pending) return;
        this.pending.delete(message.id);
        if (message.error) pending.reject(new Error(message.error.message));
        else pending.resolve(message.result);
        return;
      }
      const list = this.listeners.get(message.method) || [];
      for (const listener of list) listener(message.params);
    });
  }

  on(method, listener) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(listener);
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    try {
      this.ws.close();
    } catch {
      // ignore
    }
  }
}

const results = [];
const failures = [];
function check(name, pass, detail) {
  results.push({ name, pass: Boolean(pass), detail });
  if (!pass) failures.push({ name, detail });
}

async function runCheck(name, fn) {
  try {
    const outcome = await fn();
    if (outcome && typeof outcome === 'object' && 'pass' in outcome) {
      check(name, outcome.pass, outcome.detail);
    } else {
      check(name, Boolean(outcome), outcome);
    }
  } catch (error) {
    check(name, false, 'Exception: ' + (error && error.stack ? error.stack : String(error)));
  }
}

const consoleErrors = [];
const logErrors = [];
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gc-showcase-chrome-'));
let spawnedServer = null;
let chrome;
let cdp;

async function cleanup() {
  if (cdp) cdp.close();
  if (chrome) {
    chrome.kill('SIGTERM');
    await sleep(300);
  }
  if (spawnedServer) spawnedServer.kill('SIGTERM');
  try {
    fs.rmSync(userDataDir, { recursive: true, force: true });
  } catch {
    // ignore
  }
}

async function evalFn(fn, ...args) {
  const params = args.length ? args.map((arg) => JSON.stringify(arg)).join(',') : '';
  const expression = `(${fn.toString()})(${params})`;
  const response = await cdp.send('Runtime.evaluate', {
    expression,
    returnByValue: true,
    awaitPromise: true,
    userGesture: true
  });
  if (response.exceptionDetails) {
    throw new Error('Page evaluation failed: ' + (response.exceptionDetails.exception?.description || response.exceptionDetails.text));
  }
  return response.result.value;
}

async function setViewport(width, height) {
  const mobile = width <= 600;
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile,
    screenWidth: width,
    screenHeight: height
  });
  await sleep(180);
}

async function screenshot(name, options = {}) {
  const response = await cdp.send('Page.captureScreenshot', { format: 'png', ...options });
  const file = path.join(SHOTS, name);
  fs.writeFileSync(file, Buffer.from(response.data, 'base64'));
  return file;
}

async function navigate(query = '') {
  consoleErrors.length = 0;
  logErrors.length = 0;
  await cdp.send('Page.navigate', { url: BASE + PAGE_PATH + query });
  await waitFor(async () => {
    const ready = await evalFn(() => document.readyState === 'complete' && !!document.querySelector('#showcase-content .panel'));
    return ready;
  }, 20000, 200);
  await evalFn(async () => {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    return true;
  });
  await sleep(450);
}

async function pressKey(key, code, vk, extra = {}) {
  await cdp.send('Input.dispatchKeyEvent', {
    type: 'keyDown',
    key,
    code,
    windowsVirtualKeyCode: vk,
    nativeVirtualKeyCode: vk,
    ...extra
  });
  await cdp.send('Input.dispatchKeyEvent', {
    type: 'keyUp',
    key,
    code,
    windowsVirtualKeyCode: vk,
    nativeVirtualKeyCode: vk,
    ...extra
  });
}

async function platformFonts(selector) {
  const { root } = await cdp.send('DOM.getDocument', { depth: 0 });
  const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector });
  if (!nodeId) throw new Error('platformFonts: no element for ' + selector);
  const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
  return fonts.map((font) => ({ family: font.familyName, glyphs: font.glyphCount, custom: !!font.isCustomFont }));
}

async function main() {
  // Reuse the already running preview server if present; otherwise spawn one.
  let serverUp = false;
  try {
    const response = await fetch(BASE + PAGE_PATH);
    serverUp = response.ok;
  } catch {
    serverUp = false;
  }
  if (!serverUp) {
    spawnedServer = spawn('python3', ['-m', 'http.server', '4173', '--bind', '127.0.0.1', '--directory', DESIGN_DIR], { stdio: 'ignore' });
    await waitFor(async () => {
      const response = await fetch(BASE + PAGE_PATH);
      return response.ok;
    }, 10000, 200);
  }

  chrome = spawn(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding',
    '--disable-backgrounding-occluded-windows',
    `--remote-debugging-port=${DEBUG_PORT}`,
    '--remote-allow-origins=*',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,1000',
    'about:blank'
  ], { stdio: 'ignore' });

  const pageTarget = await waitFor(async () => {
    const response = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`);
    const targets = await response.json();
    return targets.find((target) => target.type === 'page' && target.webSocketDebuggerUrl);
  }, 15000, 200);

  cdp = new CDP(pageTarget.webSocketDebuggerUrl);
  await cdp.connect();
  cdp.on('Runtime.exceptionThrown', (params) => {
    consoleErrors.push(params.exceptionDetails?.exception?.description || params.exceptionDetails?.text || 'unknown exception');
  });
  cdp.on('Runtime.consoleAPICalled', (params) => {
    if (params.type === 'error' || params.type === 'assert') {
      consoleErrors.push(params.args.map((arg) => arg.value || arg.description || '').join(' '));
    }
  });
  cdp.on('Log.entryAdded', (params) => {
    if (params.entry.level === 'error') {
      logErrors.push({ source: params.entry.source, text: params.entry.text, url: params.entry.url });
    }
  });

  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Log.enable');
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');

  await setViewport(1440, 1000);
  await navigate();

  /* ==============================================================
   * 1. Structure, tokens, runtime health
   * ============================================================== */

  await runCheck('Unified showcase loads at 1440px with all five sections and zero console errors', async () => {
    const snapshot = await evalFn(() => {
      const sections = [...document.querySelectorAll('section.panel')].map((section) => ({
        id: section.id,
        cards: section.querySelectorAll('.demo-card').length,
        heading: section.querySelector('h2')?.textContent.trim()
      }));
      const fonts = document.fonts;
      const css = getComputedStyle(document.documentElement);
      const googleLinks = [...document.querySelectorAll('link[rel="stylesheet"][href*="fonts.googleapis.com"]')].map((link) => link.getAttribute('href'));
      return {
        title: document.title,
        lang: document.documentElement.lang,
        sections,
        fonts: {
          mono: fonts.check('12px "JetBrains Mono"'),
          displayStack: css.getPropertyValue('--font-display').trim(),
          bodyStack: css.getPropertyValue('--font-body').trim(),
          googleLinks
        },
        modules: {
          icons: !!window.GCIcons,
          ui: !!window.GCUI,
          button: !!window.GCButton,
          basic: !!window.GCBasic,
          composition: !!window.GCComposition,
          business: !!window.GCBusiness
        },
        iconCount: window.GCIcons ? window.GCIcons.names.length : 0,
        tokens: {
          borderDefault: css.getPropertyValue('--color-border-default').trim(),
          brandPrimary: css.getPropertyValue('--color-brand-primary').trim(),
          focusRing: css.getPropertyValue('--color-focus-ring').trim(),
          touchMin: css.getPropertyValue('--touch-target-min').trim(),
          motionFast: css.getPropertyValue('--motion-fast').trim()
        },
        toasterMounted: !!document.querySelector('body > .gc-toast-region'),
        sidebarLinks: document.querySelectorAll('.toc--sidebar .toc__link').length,
        topnavLinks: document.querySelectorAll('.toc--top .toc__link').length,
        bodyScrollWidth: document.documentElement.scrollWidth,
        innerWidth
      };
    });
    const ids = snapshot.sections.map((section) => section.id).join(',');
    const counts = snapshot.sections.map((section) => section.cards).join(',');
    const pass = snapshot.lang === 'en' &&
      ids === 'foundations,basic,composition,business,responsive' &&
      counts === '9,4,8,9,1' &&
      Object.values(snapshot.modules).every(Boolean) &&
      snapshot.iconCount === 47 &&
      snapshot.fonts.mono &&
      snapshot.fonts.displayStack.startsWith('"SF Pro Text"') &&
      snapshot.fonts.displayStack.includes('"PingFang SC"') &&
      snapshot.fonts.bodyStack === snapshot.fonts.displayStack &&
      snapshot.fonts.googleLinks.length === 1 &&
      /family=JetBrains\+Mono/.test(snapshot.fonts.googleLinks[0]) &&
      /family=Noto\+Sans\+SC/.test(snapshot.fonts.googleLinks[0]) &&
      !/family=(Inter|Manrope)/.test(snapshot.fonts.googleLinks[0]) &&
      snapshot.toasterMounted &&
      snapshot.sidebarLinks === 5 && snapshot.topnavLinks === 5 &&
      snapshot.tokens.borderDefault === '#E3E8EF' &&
      snapshot.tokens.touchMin === '44px' &&
      snapshot.bodyScrollWidth <= snapshot.innerWidth &&
      consoleErrors.length === 0 && logErrors.length === 0;
    return { pass, detail: { snapshot, consoleErrors: [...consoleErrors], logErrors: [...logErrors] } };
  });

  // Visual capture of desktop top
  await screenshot('qa-1440-top.png');

  /* ==============================================================
   * 2. Responsive overflow matrix (en + zh)
   * ============================================================== */

  const viewports = [[1440, 1000], [1024, 900], [768, 1024], [390, 844], [320, 720]];
  for (const [width, height] of viewports) {
    await runCheck(`No horizontal page overflow at ${width}px (English)`, async () => {
      await setViewport(width, height);
      const info = await evalFn(() => {
        const de = document.documentElement;
        const offenders = [];
        // Find elements that stick out beyond the viewport but are not inside an intentionally scrollable track.
        for (const el of document.querySelectorAll('body *')) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (el.closest('.responsive-track') || el.closest('dialog:not([open])')) continue;
          const style = getComputedStyle(el);
          if (style.position === 'fixed') continue;
          if (r.right > innerWidth + 1 && el.getAttribute('aria-hidden') !== 'true') {
            // Only record elements whose overflow is not clipped by an ancestor with overflow hidden/auto.
            let clipped = false;
            let p = el.parentElement;
            while (p && p !== document.body) {
              const ps = getComputedStyle(p);
              if (['auto', 'scroll', 'hidden', 'clip'].includes(ps.overflowX)) { clipped = true; break; }
              p = p.parentElement;
            }
            if (!clipped) offenders.push({ tag: el.tagName.toLowerCase(), cls: String(el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className).slice(0, 60), right: Math.round(r.right) });
            if (offenders.length > 8) break;
          }
        }
        return {
          innerWidth,
          scrollWidth: de.scrollWidth,
          bodyScrollWidth: document.body.scrollWidth,
          offenders,
          sidebarDisplay: getComputedStyle(document.querySelector('.sidebar')).display,
          topnavDisplay: getComputedStyle(document.querySelector('.topnav')).display
        };
      });
      const navOk = width <= 1100
        ? info.sidebarDisplay === 'none' && info.topnavDisplay === 'block'
        : info.sidebarDisplay !== 'none' && info.topnavDisplay === 'none';
      const pass = info.scrollWidth <= info.innerWidth && info.bodyScrollWidth <= info.innerWidth && info.offenders.length === 0 && navOk;
      return { pass, detail: info };
    });
  }

  await runCheck('No horizontal page overflow at 320px in Chinese (?lang=zh)', async () => {
    await setViewport(320, 720);
    await navigate('?lang=zh');
    const info = await evalFn(() => ({
      lang: document.documentElement.lang,
      title: document.title,
      innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      bodyScrollWidth: document.body.scrollWidth,
      panelTitle: document.querySelector('#business .panel__title')?.textContent.trim(),
      dockLabels: [...document.querySelectorAll('#business .dock-stage .gc-dock__label')].map((n) => n.textContent.trim()),
      dockItems: [...document.querySelectorAll('#business .dock-stage .gc-dock__item')].map((n) => n.getAttribute('aria-label')),
      languageButton: document.getElementById('lang-toggle')?.textContent.trim()
    }));
    const pass = info.lang === 'zh-Hans' &&
      info.scrollWidth <= info.innerWidth && info.bodyScrollWidth <= info.innerWidth &&
      info.dockLabels.join(',') === '首页,日记,扫描,社区,我的' &&
      info.languageButton === 'EN' && consoleErrors.length === 0;
    return { pass, detail: { info, consoleErrors: [...consoleErrors] } };
  });

  // Back to English desktop
  await setViewport(1440, 1000);
  await navigate();

  /* ==============================================================
   * 3. Target size, accessible names, ARIA reference & truncation audit
   * ============================================================== */

  const auditFn = () => {
    const visuallyVisible = (el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return false;
      const s = getComputedStyle(el);
      if (s.display === 'none' || s.visibility === 'hidden') return false;
      if (el.closest('[hidden]')) return false;
      return true;
    };
    const ext = (v) => Math.abs(parseFloat(v) || 0);
    const effective = (el) => {
      const r = el.getBoundingClientRect();
      let w = r.width;
      let h = r.height;
      const pseudo = getComputedStyle(el, '::before');
      if (pseudo.content && pseudo.content !== 'none' && pseudo.position === 'absolute') {
        w += ext(pseudo.left) + ext(pseudo.right);
        h += ext(pseudo.top) + ext(pseudo.bottom);
      }
      return { w, h };
    };
    const targetIssues = [];
    const selectors = 'button, a[href], [role="button"], [role="tab"], [role="radio"], summary, input:not([type="checkbox"]):not([type="radio"]), select, textarea, label.gc-choice, label.gc-switch';
    const targets = [...document.querySelectorAll(selectors)].filter(visuallyVisible);
    for (const el of targets) {
      if (el.disabled) continue;
      const { w, h } = effective(el);
      if (w < 43.9 || h < 43.9) {
        targetIssues.push({ tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 50), text: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 34), w: +w.toFixed(1), h: +h.toFixed(1) });
      }
    }
    const nameIssues = [];
    for (const btn of document.querySelectorAll('button')) {
      if (!visuallyVisible(btn)) continue;
      const name = (btn.getAttribute('aria-label') || btn.textContent || '').trim();
      if (!name) nameIssues.push({ type: 'button', cls: btn.className });
    }
    const inputNameIssues = [];
    for (const ctrl of document.querySelectorAll('input, select, textarea')) {
      if (!visuallyVisible(ctrl) && !['checkbox', 'radio'].includes(ctrl.type)) continue;
      const hasLabel = (ctrl.labels && ctrl.labels.length > 0) || ctrl.getAttribute('aria-label') || ctrl.getAttribute('aria-labelledby');
      if (!hasLabel) inputNameIssues.push({ type: ctrl.type, id: ctrl.id, name: ctrl.name });
    }
    const ariaRefIssues = [];
    for (const attr of ['aria-labelledby', 'aria-describedby', 'aria-controls']) {
      for (const el of document.querySelectorAll(`[${attr}]`)) {
        for (const id of el.getAttribute(attr).split(/\s+/).filter(Boolean)) {
          if (!document.getElementById(id)) ariaRefIssues.push({ attr, id, tag: el.tagName, cls: el.className });
        }
      }
    }
    const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
    const dupIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
    const clipIssues = [];
    for (const el of document.querySelectorAll('.gc-badge__label, .gc-tag__label, .gc-button__label, .gc-dock__label, .gc-chip__label, .gc-tab__label, .gc-segmented__label')) {
      if (!visuallyVisible(el)) continue;
      if (el.scrollWidth > el.clientWidth + 1) {
        clipIssues.push({ cls: el.className, text: el.textContent.trim().slice(0, 40), scrollWidth: el.scrollWidth, clientWidth: el.clientWidth });
      }
    }
    return {
      targetCount: targets.length,
      targetIssues,
      nameIssues,
      inputNameIssues,
      ariaRefIssues,
      dupIds,
      clipIssues,
      chosenMin: [...document.querySelectorAll('.gc-choice')].filter(visuallyVisible).map((el) => +el.getBoundingClientRect().height.toFixed(1)).filter((h) => h < 43.9),
      switchMin: [...document.querySelectorAll('.gc-switch')].filter(visuallyVisible).map((el) => +el.getBoundingClientRect().height.toFixed(1)).filter((h) => h < 43.9)
    };
  };

  await runCheck('All interactive targets are at least 44×44px (desktop, English)', async () => {
    const audit = await evalFn(auditFn);
    const pass = audit.targetIssues.length === 0 && audit.chosenMin.length === 0 && audit.switchMin.length === 0;
    return { pass, detail: audit };
  });

  await runCheck('All controls have accessible names and ARIA references resolve (desktop, English)', async () => {
    const audit = await evalFn(auditFn);
    const pass = audit.nameIssues.length === 0 && audit.inputNameIssues.length === 0 && audit.ariaRefIssues.length === 0 && audit.dupIds.length === 0;
    return { pass, detail: { nameIssues: audit.nameIssues, inputNameIssues: audit.inputNameIssues, ariaRefIssues: audit.ariaRefIssues, dupIds: audit.dupIds } };
  });

  await runCheck('No truncated labels in badges, tags, buttons, tabs, chips or dock (desktop)', async () => {
    const audit = await evalFn(auditFn);
    return { pass: audit.clipIssues.length === 0, detail: audit.clipIssues };
  });

  await runCheck('No truncated labels at 320px viewport (English and Chinese)', async () => {
    await setViewport(320, 720);
    const en = await evalFn(auditFn);
    await navigate('?lang=zh');
    const zh = await evalFn(auditFn);
    const all = [...en.clipIssues.map((i) => ({ ...i, lang: 'en' })), ...zh.clipIssues.map((i) => ({ ...i, lang: 'zh' }))];
    return { pass: all.length === 0, detail: { all, enTargetIssues: en.targetIssues, zhTargetIssues: zh.targetIssues, zhNameIssues: zh.nameIssues, zhInputNames: zh.inputNameIssues, zhAriaRefs: zh.ariaRefIssues, zhDupIds: zh.dupIds } };
  });

  await runCheck('All interactive targets are at least 44×44px at 320px (English and Chinese)', async () => {
    await setViewport(320, 720);
    await navigate();
    const en = await evalFn(auditFn);
    await navigate('?lang=zh');
    const zh = await evalFn(auditFn);
    return {
      pass: en.targetIssues.length === 0 && zh.targetIssues.length === 0 && en.chosenMin.length === 0 && zh.chosenMin.length === 0 && en.switchMin.length === 0 && zh.switchMin.length === 0,
      detail: { enTargetIssues: en.targetIssues, zhTargetIssues: zh.targetIssues, enChoiceMin: en.chosenMin, zhChoiceMin: zh.chosenMin, enSwitchMin: en.switchMin, zhSwitchMin: zh.switchMin }
    };
  });

  await runCheck('ARIA names and references resolve at 320px in Chinese', async () => {
    await setViewport(320, 720);
    await navigate('?lang=zh');
    const audit = await evalFn(auditFn);
    return { pass: audit.nameIssues.length === 0 && audit.inputNameIssues.length === 0 && audit.ariaRefIssues.length === 0 && audit.dupIds.length === 0, detail: { nameIssues: audit.nameIssues, inputNameIssues: audit.inputNameIssues, ariaRefIssues: audit.ariaRefIssues, dupIds: audit.dupIds } };
  });

  // restore desktop English
  await setViewport(1440, 1000);
  await navigate();

  /* ==============================================================
   * 4. Basic components interactions
   * ============================================================== */

  await runCheck('Search input clear action empties value and returns focus', async () => {
    const detail = await evalFn(() => {
      const input = document.getElementById('demo-search-input');
      input.focus();
      input.value = 'rice';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      const action = input.closest('.gc-input-wrap').querySelector('.gc-input__action');
      const before = { value: input.value, hasAction: !!action };
      action.click();
      const field = input.closest('.gc-field');
      return {
        before,
        value: input.value,
        focused: document.activeElement === input,
        helper: field.querySelector('.gc-field__helper')?.textContent.trim()
      };
    });
    return { pass: detail.before.hasAction && detail.value === '' && detail.focused && /cleared/i.test(detail.helper || ''), detail };
  });

  await runCheck('Filter chip toggles aria-pressed by mouse click and real Space / Enter keys', async () => {
    const start = await evalFn(() => {
      const chip = document.querySelector('#basic .chip-row .gc-chip');
      chip.scrollIntoView({ block: 'center' });
      chip.focus();
      return { pressed: chip.getAttribute('aria-pressed'), focused: document.activeElement === chip };
    });
    // Native buttons activate on Space keyup and Enter keydown; send real key events.
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: ' ', code: 'Space', windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32, text: ' ' });
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: ' ', code: 'Space', windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32 });
    await sleep(80);
    const afterSpace = await evalFn(() => {
      const chip = document.querySelector('#basic .chip-row .gc-chip');
      return { pressed: chip.getAttribute('aria-pressed'), focused: document.activeElement === chip, toast: document.querySelector('.gc-toast__message')?.textContent };
    });
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13, text: '\r' });
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13 });
    await sleep(80);
    const afterEnter = await evalFn(() => {
      const chip = document.querySelector('#basic .chip-row .gc-chip');
      return { pressed: chip.getAttribute('aria-pressed'), focused: document.activeElement === chip, toast: document.querySelector('.gc-toast__message')?.textContent };
    });
    await evalFn(() => { document.querySelector('#basic .chip-row .gc-chip').click(); return true; });
    await sleep(40);
    const afterClick = await evalFn(() => document.querySelector('#basic .chip-row .gc-chip').getAttribute('aria-pressed'));
    // Restore to pressed state for any later checks.
    await evalFn(() => { const c = document.querySelector('#basic .chip-row .gc-chip'); if (c.getAttribute('aria-pressed') !== 'true') c.click(); return true; });
    const detail = { start, afterSpace, afterEnter, afterClick: afterClick === start.pressed ? (start.pressed === 'true' ? 'false' : 'true') : afterClick };
    const pass = start.pressed === 'true' && start.focused && afterSpace.pressed === 'false' && afterSpace.focused && /Filter High fiber: off/.test(afterSpace.toast || '') &&
      afterEnter.pressed === 'true' && afterEnter.focused && /Filter High fiber: on/.test(afterEnter.toast || '') && afterClick === 'false';
    return { pass, detail };
  });

  await runCheck('Removable chip removes and moves focus to next chip / reset action', async () => {
    const detail = await evalFn(() => {
      const host = document.querySelector('#basic .chip-row + .sample-item') || document.body;
      const rows = [...document.querySelectorAll('#basic .sample-stack')];
      const removeRow = rows.find((row) => row.textContent.includes('Removable chips'))?.querySelector('.chip-row');
      const before = removeRow.querySelectorAll('.gc-chip--removable').length;
      const firstRemove = removeRow.querySelector('.gc-chip__remove');
      firstRemove.click();
      const after = removeRow.querySelectorAll('.gc-chip--removable').length;
      const active = document.activeElement;
      const labelsAfter = [...removeRow.querySelectorAll('.gc-chip__label')].map((n) => n.textContent.trim());
      const reset = [...document.querySelectorAll('#basic button')].find((b) => b.textContent.trim() === 'Reset removals');
      const focusOnNextOrReset = active && (active.classList.contains('gc-chip__remove') || active === reset);
      reset.click();
      const restored = removeRow.querySelectorAll('.gc-chip--removable').length;
      return { before, after, labelsAfter, focusOnNextOrReset, activeClass: active?.className, restored, resetFound: !!reset };
    });
    return { pass: detail.before === 3 && detail.after === 2 && detail.restored === 3 && detail.focusOnNextOrReset, detail };
  });

  await runCheck('Checkbox, radio and switch update native state and live status', async () => {
    const detail = await evalFn(() => {
      const checks = [...document.querySelectorAll('#basic .control-group')][0].querySelectorAll('input[type="checkbox"]');
      const firstLabel = checks[0].closest('label');
      const before = checks[0].checked;
      firstLabel.click();
      const afterCheck = checks[0].checked;
      const radios = [...document.querySelectorAll('#basic input[type="radio"]')];
      const dinner = radios.find((r) => r.value === 'dinner');
      dinner.closest('label').click();
      const radioChecked = dinner.checked;
      const switches = [...document.querySelectorAll('#basic input[role="switch"], #basic .gc-switch__input')];
      const firstSwitch = switches[0];
      const beforeSwitch = firstSwitch.checked;
      firstSwitch.closest('label').click();
      const afterSwitch = firstSwitch.checked;
      return {
        before, afterCheck, radioChecked, checkedCount: radios.filter((r) => r.checked).map((r) => r.value),
        beforeSwitch, afterSwitch, switchRole: firstSwitch.getAttribute('role'), switchType: firstSwitch.type,
        switchAriaChecked: firstSwitch.getAttribute('aria-checked'),
        status: document.querySelector('#basic .live-note')?.textContent.trim()
      };
    });
    const pass = detail.before === false && detail.afterCheck === true && detail.radioChecked === true &&
      detail.checkedCount.join(',') === 'dinner' && detail.beforeSwitch === true && detail.afterSwitch === false &&
      detail.switchRole === 'switch' && detail.switchType === 'checkbox' && /Home priorities: hidden/.test(detail.status || '');
    return { pass, detail };
  });

  await runCheck('Selection controls expose error text with role=alert and aria-invalid', async () => {
    const detail = await evalFn(() => {
      const errorFields = [...document.querySelectorAll('#basic .gc-choice-field.is-error, #basic .gc-choice-group.is-error, #basic .gc-field.is-error')];
      const alerts = errorFields.map((f) => f.querySelector('[role="alert"]')?.textContent.trim());
      const invalid = errorFields.map((f) => {
        const ctrl = f.querySelector('input, textarea, select');
        return ctrl ? ctrl.getAttribute('aria-invalid') : null;
      });
      const disabled = [...document.querySelectorAll('#basic input:disabled')].map((i) => i.type);
      return { errorCount: errorFields.length, alerts, invalid, disabled };
    });
    return { pass: detail.errorCount >= 3 && detail.alerts.every(Boolean) && detail.invalid.every((v) => v === 'true') && detail.disabled.length >= 3, detail };
  });

  /* ==============================================================
   * 5. Composition interactions
   * ============================================================== */

  await runCheck('Interactive card toggles selected state via native button', async () => {
    const detail = await evalFn(() => {
      const card = document.querySelector('.demo-interactive-card');
      const before = { pressed: card.getAttribute('aria-pressed'), selected: card.classList.contains('is-selected'), text: card.querySelector('.interactive-card__status')?.textContent };
      card.click();
      const after = { pressed: card.getAttribute('aria-pressed'), selected: card.classList.contains('is-selected'), text: card.querySelector('.interactive-card__status')?.textContent };
      return { tag: card.tagName, before, after };
    });
    return { pass: detail.tag === 'BUTTON' && detail.before.pressed === 'false' && detail.after.pressed === 'true' && detail.after.selected === true && detail.after.text === 'Selected', detail };
  });

  await runCheck('Tabs use roving tabindex, arrow keys, Home/End and skip disabled tab', async () => {
    const detail = await evalFn(() => {
      const tabs = [...document.querySelectorAll('.gc-tabs [role="tab"]')];
      const first = tabs[0];
      const second = tabs[1];
      const third = tabs[2];
      const disabled = tabs[3];
      first.focus();
      first.click();
      const initial = tabs.map((t) => ({ selected: t.getAttribute('aria-selected'), tabindex: t.getAttribute('tabindex'), disabled: t.disabled }));
      const key = (el, key) => el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
      key(first, 'ArrowRight');
      const afterArrow = { selectedIndex: tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'), focused: document.activeElement === second };
      key(second, 'End');
      const afterEnd = { selectedIndex: tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'), focused: document.activeElement === third };
      key(third, 'Home');
      const afterHome = { selectedIndex: tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'), focused: document.activeElement === first };
      const panels = [...document.querySelectorAll('.gc-tabs [role="tabpanel"]')].map((p) => ({ hidden: p.hidden, label: p.getAttribute('aria-labelledby') || p.getAttribute('aria-label') }));
      return { initial, afterArrow, afterEnd, afterHome, disabledDisabled: disabled.disabled, panels, ariaControls: first.getAttribute('aria-controls') };
    });
    const pass = detail.initial[0].selected === 'true' && detail.afterArrow.selectedIndex === 1 && detail.afterArrow.focused &&
      detail.afterEnd.selectedIndex === 2 && detail.afterEnd.focused && detail.afterHome.selectedIndex === 0 && detail.afterHome.focused &&
      detail.disabledDisabled === true && detail.panels.filter((p) => !p.hidden).length === 1;
    return { pass, detail };
  });

  await runCheck('Segmented control switches checked option and status text', async () => {
    const detail = await evalFn(() => {
      const seg = document.querySelector('#composition .gc-segmented');
      const items = [...seg.querySelectorAll('[role="radio"], button')];
      const week = items.find((i) => i.textContent.trim().startsWith('Week'));
      const before = items.map((i) => i.getAttribute('aria-checked'));
      week.click();
      const after = items.map((i) => i.getAttribute('aria-checked'));
      const status = seg.parentElement.querySelector('[role="status"]')?.textContent.trim();
      week.focus();
      week.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
      const afterRight = items.map((i) => i.getAttribute('aria-checked'));
      const yearDisabled = items.find((i) => i.textContent.trim().startsWith('Year'))?.disabled;
      return { role: seg.getAttribute('role'), before, after, afterRight, status, yearDisabled, focusAfter: document.activeElement?.textContent.trim() };
    });
    const pass = detail.role === 'radiogroup' && detail.before.filter((v) => v === 'true').length === 1 && detail.after[1] === 'true' && /Week view/.test(detail.status || '') && detail.afterRight[2] === 'true' && detail.yearDisabled === true;
    return { pass, detail };
  });

  await runCheck('Progress range update clamps bar at 100% but exposes real value in text and aria-valuetext', async () => {
    const detail = await evalFn(() => {
      const range = document.getElementById('demo-progress-range');
      range.value = '132';
      range.dispatchEvent(new Event('input', { bubbles: true }));
      const host = document.querySelector('.progress-playground .progress-mount');
      const bar = host.querySelector('[role="progressbar"]');
      const fill = host.querySelector('.gc-progress__fill');
      return {
        output: document.querySelector('.range-output')?.textContent.trim(),
        valuenow: bar?.getAttribute('aria-valuenow'),
        valuemax: bar?.getAttribute('aria-valuemax'),
        valuetext: bar?.getAttribute('aria-valuetext'),
        text: host.textContent.replace(/\s+/g, ' ').trim(),
        fillStyle: fill?.getAttribute('style') || ''
      };
    });
    return { pass: detail.output === '132 g' && detail.valuenow === '100' && detail.valuemax === '100' && /132/.test(detail.valuetext || '') && /132\s*g/.test(detail.text), detail };
  });

  await runCheck('Progress without target renders value and no track', async () => {
    const detail = await evalFn(() => {
      const cards = [...document.querySelectorAll('.progress-grid > .gc-progress')];
      const noTarget = cards.find((c) => c.textContent.includes('Cholesterol'));
      return { found: !!noTarget, tracks: noTarget ? noTarget.querySelectorAll('.gc-progress__track').length : -1, text: noTarget?.textContent.replace(/\s+/g, ' ').trim() };
    });
    return { pass: detail.found && detail.tracks === 0 && /140\s*mg/.test(detail.text || ''), detail };
  });

  await runCheck('Dialog opens top-layer, traps focus, closes on Escape and restores trigger focus', async () => {
    await evalFn(() => {
      const trigger = [...document.querySelectorAll('#composition button')].find((b) => b.textContent.includes('Open confirmation dialog'));
      trigger.id = 'qa-dialog-trigger';
      trigger.focus();
      trigger.click();
      return true;
    });
    await sleep(220);
    const open = await evalFn(() => {
      const dialog = document.querySelector('dialog.gc-dialog[open]');
      const active = document.activeElement;
      const titleId = dialog?.getAttribute('aria-labelledby');
      return {
        exists: !!dialog,
        isModal: dialog?.matches(':modal') || false,
        activeInside: !!dialog && dialog.contains(active),
        title: titleId ? document.getElementById(titleId)?.textContent.trim() : null,
        closeName: dialog?.querySelector('.gc-dialog__close')?.getAttribute('aria-label'),
        buttons: [...(dialog?.querySelectorAll('button') || [])].map((b) => (b.getAttribute('aria-label') || b.textContent).trim())
      };
    });
    await pressKey('Escape', 'Escape', 27);
    const closed = await waitFor(async () => {
      // Headless Chrome can defer the queued native close event until the page
      // runs a task; an in-page timer tick flushes it deterministically.
      await evalFn(async () => { await new Promise((r) => setTimeout(r, 120)); return true; });
      const state = await evalFn(() => ({
        openDialog: !!document.querySelector('dialog.gc-dialog[open]'),
        remaining: document.querySelectorAll('dialog.gc-dialog').length,
        activeId: document.activeElement?.id
      }));
      return (!state.openDialog && state.remaining === 0) ? state : null;
    }, 4000, 50).catch(() => evalFn(() => ({
      openDialog: !!document.querySelector('dialog.gc-dialog[open]'),
      remaining: document.querySelectorAll('dialog.gc-dialog').length,
      activeId: document.activeElement?.id
    })));
    const pass = open.exists && open.isModal && open.activeInside && open.title === 'Discard changes?' && open.closeName && /Cancel|Keep editing/.test(open.buttons.join(' ')) &&
      !closed.openDialog && closed.remaining === 0 && closed.activeId === 'qa-dialog-trigger';
    return { pass, detail: { open, closed } };
  });

  await runCheck('Bottom sheet opens, traps focus, closes via close action and restores trigger focus', async () => {
    await evalFn(() => {
      const trigger = [...document.querySelectorAll('#composition button')].find((b) => b.textContent.includes('Open filter sheet'));
      trigger.id = 'qa-sheet-trigger';
      trigger.focus();
      trigger.click();
      return true;
    });
    await sleep(220);
    const open = await evalFn(() => {
      const sheet = document.querySelector('dialog.gc-sheet[open]');
      return {
        exists: !!sheet,
        isModal: sheet?.matches(':modal') || false,
        activeInside: !!sheet && sheet.contains(document.activeElement),
        checkboxes: sheet ? sheet.querySelectorAll('input[type="checkbox"]').length : 0,
        hasDragHandle: !!sheet?.querySelector('.gc-sheet__handle, .gc-sheet__grabber'),
        closeName: sheet?.querySelector('.gc-sheet__close')?.getAttribute('aria-label'),
        text: sheet?.textContent.replace(/\s+/g, ' ').slice(0, 200)
      };
    });
    const closeClicked = await evalFn(() => {
      const sheet = document.querySelector('dialog.gc-sheet[open]');
      if (!sheet) return false;
      sheet.querySelector('.gc-sheet__close').click();
      return true;
    });
    const closed = await waitFor(async () => {
      await evalFn(async () => { await new Promise((r) => setTimeout(r, 120)); return true; });
      const state = await evalFn(() => ({
        openSheet: !!document.querySelector('dialog.gc-sheet[open]'),
        remaining: document.querySelectorAll('dialog.gc-sheet').length,
        activeId: document.activeElement?.id
      }));
      return (!state.openSheet && state.remaining === 0) ? state : null;
    }, 4000, 50).catch(() => evalFn(() => ({
      openSheet: !!document.querySelector('dialog.gc-sheet[open]'),
      remaining: document.querySelectorAll('dialog.gc-sheet').length,
      activeId: document.activeElement?.id
    })));
    const pass = open.exists && open.isModal && open.activeInside && open.checkboxes === 3 && !open.hasDragHandle && open.closeName && closeClicked &&
      !closed.openSheet && closed.remaining === 0 && closed.activeId === 'qa-sheet-trigger';
    return { pass, detail: { open, closed } };
  });

  await runCheck('Toast region is a polite live region, single-item, dismissible, and errors use tone class', async () => {
    const detail = await evalFn(async () => {
      const region = document.querySelector('.gc-toast-region');
      const live = region.querySelector('[role="status"]');
      const firstBtn = [...document.querySelectorAll('#composition button')].find((b) => b.textContent.includes('Show “Meal saved”'));
      const errorBtn = [...document.querySelectorAll('#composition button')].find((b) => b.textContent.includes('Show error toast'));
      firstBtn.click();
      const first = { count: live.querySelectorAll('.gc-toast').length, text: live.querySelector('.gc-toast__message')?.textContent, tone: live.querySelector('.gc-toast')?.className, closeName: live.querySelector('.gc-toast__close')?.getAttribute('aria-label'), action: live.querySelector('.gc-toast__action')?.textContent.trim() };
      errorBtn.click();
      const second = { count: live.querySelectorAll('.gc-toast').length, text: live.querySelector('.gc-toast__message')?.textContent, tone: live.querySelector('.gc-toast')?.className };
      const close = live.querySelector('.gc-toast__close');
      const closeRect = close.getBoundingClientRect();
      close.click();
      await new Promise((r) => setTimeout(r, 320));
      return { ariaLive: live.getAttribute('aria-live'), role: live.getAttribute('role'), ariaAtomic: live.getAttribute('aria-atomic'), first, second, afterClose: live.querySelectorAll('.gc-toast').length, closeSize: { w: Math.round(closeRect.width), h: Math.round(closeRect.height) } };
    });
    const pass = detail.ariaLive === 'polite' && detail.role === 'status' && detail.first.count === 1 && /Meal saved/.test(detail.first.text || '') &&
      detail.second.count === 1 && /Could not sync/.test(detail.second.text || '') && /gc-toast--error/.test(detail.second.tone || '') &&
      detail.afterClose === 0 && detail.closeSize.w >= 44 && detail.closeSize.h >= 44;
    return { pass, detail };
  });

  await runCheck('Dismissible inline message removes itself and returns focus to Restore action', async () => {
    const detail = await evalFn(async () => {
      const host = document.querySelector('#composition .dismiss-host');
      const before = host.textContent.replace(/\s+/g, ' ').trim();
      const dismiss = host.querySelector('.gc-inline-message__dismiss');
      dismiss.focus();
      const focusBefore = document.activeElement === dismiss;
      dismiss.click();
      await new Promise((r) => setTimeout(r, 40));
      const restore = host.querySelector('button');
      const after = { text: restore?.textContent.trim(), focused: document.activeElement === restore };
      const rect = restore?.getBoundingClientRect();
      // Effective target size includes the ::before expansion used by sm buttons.
      let effH = rect ? rect.height : 0;
      if (restore) {
        const pseudo = getComputedStyle(restore, '::before');
        if (pseudo.content && pseudo.content !== 'none' && pseudo.position === 'absolute') {
          effH += Math.abs(parseFloat(pseudo.top) || 0) + Math.abs(parseFloat(pseudo.bottom) || 0);
        }
      }
      restore.click();
      await new Promise((r) => setTimeout(r, 40));
      const newDismiss = host.querySelector('.gc-inline-message__dismiss');
      const restored = { hasMessage: !!host.querySelector('.gc-inline-message'), focusedDismiss: document.activeElement === newDismiss };
      // Leave the initial message in place for any later visual/accessibility checks.
      return { before, focusBefore, after, restoreHeight: rect ? Math.round(rect.height) : null, restoreEffectiveHeight: Math.round(effH), restored };
    });
    const pass = /Dismissible inline message/.test(detail.before) && detail.focusBefore && detail.after.focused && detail.restoreEffectiveHeight >= 44 &&
      detail.restored.hasMessage && detail.restored.focusedDismiss;
    return { pass, detail };
  });

  /* ==============================================================
   * 6. Business components interactions
   * ============================================================== */

  await runCheck('Dock has five fixed destinations, contained preview, 44px+ items, and updates aria-current', async () => {
    const detail = await evalFn(() => {
      const stage = document.querySelector('#business .dock-stage');
      const dock = stage.querySelector('.gc-dock--contained');
      const stageRect = stage.getBoundingClientRect();
      const items = [...dock.querySelectorAll('.gc-dock__item')];
      const labels = items.map((i) => i.querySelector('.gc-dock__label').textContent.trim());
      const firstState = items.map((i) => ({ current: i.getAttribute('aria-current'), selected: i.classList.contains('is-selected'), label: i.getAttribute('aria-label') }));
      items[1].click();
      const afterState = items.map((i) => ({ current: i.getAttribute('aria-current'), selected: i.classList.contains('is-selected') }));
      const rects = items.map((i) => { const r = i.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; });
      return {
        dockPosition: getComputedStyle(dock).position,
        stageHeight: Math.round(stageRect.height),
        dockWithinStage: dock.getBoundingClientRect().left >= stageRect.left - 1 && dock.getBoundingClientRect().right <= stageRect.right + 1 && dock.getBoundingClientRect().bottom <= stageRect.bottom + 1,
        labels, firstState, afterState, rects,
        status: stage.querySelector('[role="status"]')?.textContent.trim(),
        fixedDockCountOutsideStage: [...document.querySelectorAll('.gc-dock:not(.gc-dock--contained)')].length
      };
    });
    const pass = detail.dockPosition === 'absolute' && detail.dockWithinStage && detail.labels.join(',') === 'Home,Diary,Scan,Community,Profile' &&
      detail.firstState[0].current === 'page' && detail.firstState[0].selected && detail.afterState[1].current === 'page' && detail.afterState[1].selected &&
      detail.rects.every((r) => r.w >= 44 && r.h >= 44) && /Diary/.test(detail.status || '') && detail.fixedDockCountOutsideStage === 0;
    return { pass, detail };
  });

  await runCheck('Nutrition Summary shows confirmed primary value, target contexts, no-target rule and demo disclaimer', async () => {
    const detail = await evalFn(() => {
      const summary = document.querySelector('#business .summary-stage .gc-summary');
      const text = summary.textContent.replace(/\s+/g, ' ');
      const nutrients = summary.querySelectorAll('.gc-nutrient');
      const chol = [...nutrients].find((n) => n.textContent.includes('Cholesterol'));
      return {
        text,
        primaryValue: summary.querySelector('.gc-summary__primary-number')?.textContent.trim(),
        primaryUnit: summary.querySelector('.gc-summary__primary-unit')?.textContent.trim(),
        nutrientCount: nutrients.length,
        cholTracks: chol ? chol.querySelectorAll('.gc-progress__track').length : -1,
        cholText: chol?.textContent.replace(/\s+/g, ' ').trim(),
        action: summary.querySelector('.gc-summary__footer button')?.textContent.trim()
      };
    });
    const pass = /1,240/.test(detail.primaryValue || '') && detail.primaryUnit === 'kcal' && detail.nutrientCount === 3 &&
      /Personal goal/.test(detail.text) && /Demo reference/.test(detail.text) && /Measured value only/.test(detail.text) &&
      detail.cholTracks === 0 && /140\s*mg/.test(detail.cholText || '') && /not medical guidance/.test(detail.text);
    return { pass, detail };
  });

  await runCheck('Nutrient Progress handles normal, over-target and no-target states', async () => {
    const detail = await evalFn(() => {
      const cards = [...document.querySelectorAll('#business .nutrient-grid .gc-nutrient')];
      const get = (name) => cards.find((c) => c.textContent.includes(name));
      const fat = get('Fat');
      const sat = get('Saturated fat');
      const chol = get('Cholesterol');
      const satBar = sat.querySelector('[role="progressbar"]');
      const fatBar = fat.querySelector('[role="progressbar"]');
      const cholBar = chol.querySelector('[role="progressbar"]');
      const fillWidth = sat.querySelector('.gc-progress__fill').getBoundingClientRect().width;
      const trackWidth = sat.querySelector('.gc-progress__track').getBoundingClientRect().width;
      return {
        count: cards.length,
        fat: fatBar ? { now: fatBar.getAttribute('aria-valuenow'), max: fatBar.getAttribute('aria-valuemax'), text: fatBar.getAttribute('aria-valuetext') } : null,
        sat: satBar ? { now: satBar.getAttribute('aria-valuenow'), max: satBar.getAttribute('aria-valuemax'), text: satBar.getAttribute('aria-valuetext'), visible: sat.textContent.replace(/\s+/g, ' ') } : null,
        cholHasBar: !!cholBar,
        cholText: chol.textContent.replace(/\s+/g, ' '),
        fillRatio: trackWidth > 0 ? +(fillWidth / trackWidth).toFixed(2) : null
      };
    });
    const pass = detail.count === 3 && detail.fat && detail.fat.now === '32' && detail.sat && detail.sat.now === '20' && /26/.test(detail.sat.text || '') && /26\s*g/.test(detail.sat.visible || '') &&
      detail.cholHasBar === false && /140\s*mg/.test(detail.cholText || '') && detail.fillRatio === 1;
    return { pass, detail };
  });

  await runCheck('Food Item cards show all five distinct source labels without truncation', async () => {
    const detail = await evalFn(() => {
      const cards = [...document.querySelectorAll('#business .food-grid .gc-food-item')];
      return cards.map((c) => {
        const label = c.querySelector('.gc-badge__label');
        return {
          cls: c.className,
          badge: label?.textContent.trim(),
          clipped: label ? label.scrollWidth > label.clientWidth + 1 : null,
          hasEdit: !!c.querySelector('.gc-food-item__edit'),
          text: c.textContent.replace(/\s+/g, ' ').trim().slice(0, 140)
        };
      });
    });
    const badges = detail.map((c) => c.badge);
    const pass = detail.length === 5 && badges.join('|') === 'Measured by scale|AI candidate|User confirmed|Manually entered|Planned ingredient' &&
      detail.every((c) => !c.clipped && c.hasEdit) && detail[1].text.includes('Estimated nutrition') && detail[4].text.includes('Planned ingredient — not counted as consumed');
    return { pass, detail };
  });

  await runCheck('Recognition correction form validates inline then saves edited food name and weight', async () => {
    const detail = await evalFn(async () => {
      const mount = document.querySelector('.recognition-mount');
      const root = mount.querySelector('.gc-recognition');
      const editBtn = [...mount.querySelectorAll('button')].find((b) => b.textContent.includes('Edit / replace'));
      editBtn.click();
      const stateAfterEdit = root.dataset.state;
      const form = mount.querySelector('form');
      const inputs = form.querySelectorAll('input');
      // Submit empty (inputs are prefilled) -> clear them to trigger errors.
      inputs.forEach((i) => { i.value = ''; });
      form.querySelector('button[type="submit"]').click();
      await new Promise((r) => setTimeout(r, 50));
      const errors = [...form.querySelectorAll('.gc-field.is-error [role="alert"]')].map((n) => n.textContent.trim());
      const focusedAfterInvalid = document.activeElement === inputs[0];
      inputs[0].value = 'Oatmeal bowl';
      inputs[1].value = '280';
      inputs[0].dispatchEvent(new Event('input', { bubbles: true }));
      form.querySelector('button[type="submit"]').click();
      await new Promise((r) => setTimeout(r, 50));
      const stateAfterSave = root.dataset.state;
      const titleAfterSave = mount.querySelector('.gc-recognition__title')?.textContent.trim();
      const weightText = mount.querySelector('.gc-recognition__metric-value')?.textContent.trim();
      const confirmBtn = mount.querySelector('.gc-recognition__actions .gc-button--primary');
      confirmBtn.click();
      await new Promise((r) => setTimeout(r, 50));
      const stateAfterConfirm = root.dataset.state;
      const badge = mount.querySelector('.gc-recognition__badge .gc-badge__label')?.textContent.trim();
      const doneBtn = [...mount.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Done');
      doneBtn.click();
      await new Promise((r) => setTimeout(r, 50));
      const stateAfterDone = root.dataset.state;
      const startBtn = [...mount.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Start scan');
      startBtn.click();
      await new Promise((r) => setTimeout(r, 50));
      const stateAfterStart = root.dataset.state;
      await new Promise((r) => setTimeout(r, 1650));
      const stateAfterTimer = root.dataset.state;
      // Failed recovery path
      const failedBtn = document.querySelector('.recognition-aside [data-state-value="failed"]');
      failedBtn.click();
      await new Promise((r) => setTimeout(r, 50));
      const stateFailed = root.dataset.state;
      const manualBtn = [...mount.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Enter manually');
      manualBtn.click();
      await new Promise((r) => setTimeout(r, 50));
      const stateManual = root.dataset.state;
      const cancelBtn = [...mount.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Cancel');
      cancelBtn.click();
      await new Promise((r) => setTimeout(r, 50));
      return {
        stateAfterEdit, errors, focusedAfterInvalid, stateAfterSave, titleAfterSave, weightText, stateAfterConfirm, badge, stateAfterDone,
        stateAfterStart, stateAfterTimer, stateFailed, stateManual, stateAfterCancel: root.dataset.state,
        activeStateButton: document.querySelector('.recognition-aside .state-switch__btn[aria-pressed="true"]')?.textContent.trim()
      };
    });
    const pass = detail.stateAfterEdit === 'needs-correction' && detail.errors.length === 2 && detail.focusedAfterInvalid &&
      detail.stateAfterSave === 'candidate' && detail.titleAfterSave === 'Oatmeal bowl' && detail.weightText === '280 g' &&
      detail.stateAfterConfirm === 'confirmed' && detail.badge === 'Confirmed record' && detail.stateAfterDone === 'idle' &&
      detail.stateAfterStart === 'recognizing' && detail.stateAfterTimer === 'candidate' &&
      detail.stateFailed === 'failed' && detail.stateManual === 'needs-correction' && detail.stateAfterCancel === 'candidate' && detail.activeStateButton === 'Candidate';
    return { pass, detail };
  });

  await runCheck('Risk Indicator only shows allowed insufficient state with no risk thresholds or error colour', async () => {
    const detail = await evalFn(() => {
      const risk = document.querySelector('#business .risk-stage .gc-risk');
      const labels = [...risk.querySelectorAll('.gc-badge__label')].map((n) => n.textContent.trim());
      const badgeVariants = [...risk.querySelectorAll('.gc-badge')].map((n) => n.className);
      const details = risk.querySelector('details');
      const beforeOpen = details?.open;
      details.querySelector('summary').click();
      const afterOpen = details?.open;
      const pct = /\d+\s*%/.test(risk.textContent);
      return {
        text: risk.textContent.replace(/\s+/g, ' ').trim(),
        labels, badgeVariants, insufficient: risk.dataset.insufficient,
        beforeOpen, afterOpen,
        summary: details.querySelector('summary')?.textContent.trim(),
        summaryHeight: Math.round(details.querySelector('summary').getBoundingClientRect().height),
        errorBadge: badgeVariants.some((c) => /gc-badge--error/.test(c)),
        pct,
        summaryTag: details.querySelector('summary')?.tagName
      };
    });
    const pass = detail.labels.join('|') === 'Not enough information' && detail.insufficient === 'true' && detail.errorBadge === false && detail.pct === false &&
      detail.beforeOpen === false && detail.afterOpen === true && /validated product logic/.test(detail.text) && /not a medical diagnosis/.test(detail.text) && detail.summaryHeight >= 44;
    return { pass, detail };
  });

  await runCheck('Weighing Status exposes all six states, persistent Simulation Mode badge and honest labels', async () => {
    const detail = await evalFn(async () => {
      const buttons = [...document.querySelectorAll('.weighing-controls .state-switch__btn')];
      const mount = document.querySelector('.weighing-mount');
      const out = [];
      for (const btn of buttons) {
        btn.click();
        await new Promise((r) => setTimeout(r, 30));
        const card = mount.querySelector('.gc-weighing');
        const labels = [...card.querySelectorAll('.gc-badge__label')].map((n) => n.textContent.trim());
        out.push({
          btn: btn.textContent.trim(),
          state: card.dataset.state,
          simulated: card.dataset.simulated,
          labels,
          hasProgress: !!card.querySelector('[role="progressbar"]'),
          hasSpinner: !!card.querySelector('.gc-spinner'),
          text: card.textContent.replace(/\s+/g, ' ').trim()
        });
      }
      // Return to captured for further checks
      buttons.find((b) => b.textContent.trim() === 'Weight captured').click();
      await new Promise((r) => setTimeout(r, 30));
      const captured = mount.querySelector('.gc-weighing');
      const useWeight = [...captured.querySelectorAll('button')].find((b) => b.textContent.includes('Use this weight'));
      useWeight.click();
      const toast = document.querySelector('.gc-toast__message')?.textContent;
      return { count: buttons.length, out, toast };
    });
    const states = detail.out.map((o) => o.state).join(',');
    const allSimulated = detail.out.every((o) => o.simulated === 'true' && o.labels.includes('Simulation Mode'));
    const captured = detail.out.find((o) => o.state === 'captured');
    const failed = detail.out.find((o) => o.state === 'failed');
    const connecting = detail.out.find((o) => o.state === 'connecting');
    const weighing = detail.out.find((o) => o.state === 'weighing');
    const pass = detail.count === 6 && states === 'disconnected,connecting,connected,weighing,captured,failed' && allSimulated &&
      /Simulated value — not a real scale reading/.test(captured.text) && /320/.test(captured.text) &&
      connecting.hasProgress && weighing.hasSpinner && /Retry/.test(failed.text) && /could not be reached/.test(failed.text) &&
      /no hardware connection is attempted/.test(detail.toast || '');
    return { pass, detail };
  });

  await runCheck('Meal record enforces awaiting portion, confirms selected portion, and supports edit/sync-failure retry', async () => {
    const detail = await evalFn(async () => {
      const mount = document.querySelector('.meal-mount');
      const buttons = [...document.querySelectorAll('.meal-mount')].length ? [...document.querySelectorAll('.meal-controls .state-switch__btn, .stack-md > .state-switch .state-switch__btn')] : [];
      const stateBar = document.querySelector('#business .meal-mount')?.closest('.stack-md')?.querySelector(':scope > .state-switch');
      const stateBtns = stateBar ? [...stateBar.querySelectorAll('.state-switch__btn')] : [];
      const getCard = () => mount.querySelector('.gc-meal');
      const initial = {
        state: getCard().dataset.status,
        text: getCard().textContent.replace(/\s+/g, ' ').trim(),
        totals: getCard().querySelectorAll('.gc-meal__totals').length,
        badge: getCard().querySelector('.gc-card__header .gc-badge__label')?.textContent.trim()
      };
      // Select half portion then confirm
      const segItems = [...getCard().querySelectorAll('.gc-segmented [role="radio"]')];
      const half = segItems.find((i) => i.textContent.trim() === '1/2');
      half.click();
      const confirmBtn = [...getCard().querySelectorAll('button')].find((b) => b.textContent.includes('Confirm portion'));
      confirmBtn.click();
      await new Promise((r) => setTimeout(r, 50));
      const confirmed = {
        state: getCard().dataset.status,
        text: getCard().textContent.replace(/\s+/g, ' ').trim(),
        totals: getCard().querySelector('.gc-meal__totals-number')?.textContent.trim(),
        badge: getCard().querySelector('.gc-card__header .gc-badge__label')?.textContent.trim(),
        portion: getCard().querySelector('.gc-meal__portion-value')?.textContent.trim()
      };
      // Edit → awaiting
      const editBtn = [...getCard().querySelectorAll('button')].find((b) => b.textContent.includes('Edit record'));
      editBtn.click();
      await new Promise((r) => setTimeout(r, 50));
      const afterEdit = { state: getCard().dataset.status, totals: getCard().querySelectorAll('.gc-meal__totals').length, text: getCard().textContent.replace(/\s+/g, ' ').trim() };
      // State buttons: draft, confirmed, syncing, sync-failed
      const clickState = async (label) => {
        const b = stateBtns.find((x) => x.textContent.trim() === label);
        b.click();
        await new Promise((r) => setTimeout(r, 40));
        return {
          state: getCard().dataset.status,
          badge: getCard().querySelector('.gc-card__header .gc-badge__label')?.textContent.trim(),
          totalsCount: getCard().querySelectorAll('.gc-meal__totals').length,
          totalsNumber: getCard().querySelector('.gc-meal__totals-number')?.textContent.trim() || null,
          text: getCard().textContent.replace(/\s+/g, ' ').trim()
        };
      };
      const draft = await clickState('Draft');
      const confirmedState = await clickState('Confirmed');
      const syncFailed = await clickState('Sync failed');
      const retryBtn = [...getCard().querySelectorAll('button')].find((b) => b.textContent.includes('Retry sync'));
      const hadRetry = !!retryBtn;
      retryBtn.click();
      await new Promise((r) => setTimeout(r, 60));
      const syncing = { state: getCard().dataset.status, text: getCard().textContent.replace(/\s+/g, ' ').trim() };
      await new Promise((r) => setTimeout(r, 1350));
      const afterRetry = { state: getCard().dataset.status, text: getCard().textContent.replace(/\s+/g, ' ').trim(), toast: document.querySelector('.gc-toast__message')?.textContent };
      return { stateCount: stateBtns.length, initial, confirmed, afterEdit, draft, confirmedState, syncFailed, hadRetry, syncing, afterRetry };
    });
    const pass = detail.stateCount === 6 && detail.initial.state === 'awaiting' && detail.initial.totals === 0 && /excluded from confirmed intake totals/i.test(detail.initial.text) &&
      detail.confirmed.state === 'confirmed' && detail.confirmed.totals === '260' && /260\s*kcal/.test(detail.confirmed.text) && detail.confirmed.portion === '1/2' &&
      detail.afterEdit.state === 'awaiting' && detail.afterEdit.totals === 0 &&
      detail.draft.state === 'draft' && detail.draft.totalsCount === 0 && detail.confirmedState.state === 'confirmed' && detail.confirmedState.totalsNumber === '260' &&
      detail.syncFailed.state === 'sync-failed' && detail.hadRetry && detail.syncing.state === 'syncing' && detail.afterRetry.state === 'confirmed' && /No data was sent/.test(detail.afterRetry.toast || '');
    return { pass, detail };
  });

  await runCheck('Community card like, bookmark and comment actions update state, counts and accessible names', async () => {
    const detail = await evalFn(async () => {
      const card = document.querySelector('#business .community-grid .gc-community');
      const like = card.querySelector('[data-action="like"]');
      const comment = card.querySelector('[data-action="comment"]');
      const bookmark = card.querySelector('[data-action="bookmark"]');
      const share = card.querySelector('[data-action="share"]');
      const before = {
        likeLabel: like.querySelector('.gc-button__label')?.textContent.trim(),
        likeAria: like.getAttribute('aria-label'),
        likePressed: like.getAttribute('aria-pressed'),
        bookmarkLabel: bookmark.querySelector('.gc-button__label')?.textContent.trim(),
        bookmarkPressed: bookmark.getAttribute('aria-pressed'),
        bookmarkAria: bookmark.getAttribute('aria-label'),
        shareAria: share.getAttribute('aria-label')
      };
      like.click();
      await new Promise((r) => setTimeout(r, 30));
      const afterLike = { label: like.querySelector('.gc-button__label')?.textContent.trim(), aria: like.getAttribute('aria-label'), pressed: like.getAttribute('aria-pressed') };
      bookmark.click();
      await new Promise((r) => setTimeout(r, 30));
      const afterBookmark = { label: bookmark.querySelector('.gc-button__label')?.textContent.trim(), aria: bookmark.getAttribute('aria-label'), pressed: bookmark.getAttribute('aria-pressed') };
      comment.click();
      await new Promise((r) => setTimeout(r, 30));
      const toast1 = document.querySelector('.gc-toast__message')?.textContent;
      share.click();
      await new Promise((r) => setTimeout(r, 30));
      const toast2 = document.querySelector('.gc-toast__message')?.textContent;
      const secondCard = document.querySelectorAll('#business .community-grid .gc-community')[1];
      const secondBookmark = secondCard.querySelector('[data-action="bookmark"]');
      const secondInitial = { pressed: secondBookmark.getAttribute('aria-pressed'), label: secondBookmark.querySelector('.gc-button__label')?.textContent.trim() };
      return { before, afterLike, afterBookmark, toast1, toast2, secondInitial };
    });
    const pass = detail.before.likeLabel === '24' && /Like — 24 likes/.test(detail.before.likeAria || '') && detail.before.likePressed === 'false' &&
      detail.afterLike.label === '25' && /Unlike — 25 likes/.test(detail.afterLike.aria || '') && detail.afterLike.pressed === 'true' &&
      detail.before.bookmarkLabel === 'Save' && detail.before.bookmarkPressed === 'false' &&
      detail.afterBookmark.label === 'Saved' && detail.afterBookmark.pressed === 'true' && /Remove saved post/.test(detail.afterBookmark.aria || '') &&
      /Comment composer is not implemented/.test(detail.toast1 || '') && /Share is a demo callback only/.test(detail.toast2 || '') &&
      detail.secondInitial.pressed === 'true' && detail.secondInitial.label === 'Saved';
    return { pass, detail };
  });

  await runCheck('Responsive preview shows 320/390/430 frames with contained docks and interactive navigation', async () => {
    await setViewport(390, 844);
    const detail = await evalFn(() => {
      const track = document.querySelector('.responsive-track');
      const frames = [...track.querySelectorAll('.preview-frame')];
      const trackRect = track.getBoundingClientRect();
      return {
        frameWidths: frames.map((f) => Math.round(f.getBoundingClientRect().width)),
        labels: frames.map((f) => f.querySelector('.preview-frame__name')?.textContent.trim()),
        overflows: frames.map((f) => {
          const fr = f.getBoundingClientRect();
          return [...f.querySelectorAll('.gc-dock, .gc-summary, .gc-inline-message')].filter((el) => {
            const r = el.getBoundingClientRect();
            return r.left < fr.left - 1 || r.right > fr.right + 1;
          }).map((el) => el.className);
        }),
        pageOverflow: document.documentElement.scrollWidth > innerWidth,
        trackScrollable: track.scrollWidth > track.clientWidth + 2,
        trackClientWidth: Math.round(track.clientWidth),
        trackScrollWidth: Math.round(track.scrollWidth),
        itemHeights: frames.map((f) => [...f.querySelectorAll('.gc-dock__item')].map((i) => Math.round(i.getBoundingClientRect().height))),
        dockLabels: frames.map((f) => [...f.querySelectorAll('.gc-dock__label')].map((n) => ({ text: n.textContent.trim(), clipped: n.scrollWidth > n.clientWidth + 1 })))
      };
    });
    // Interact with dock inside the 390px preview.
    const nav = await evalFn(() => {
      const frame = document.querySelector('.preview-frame--390');
      const dock = frame.querySelector('.gc-dock');
      const items = [...dock.querySelectorAll('.gc-dock__item')];
      items[2].click();
      return {
        current: items.map((i) => i.getAttribute('aria-current')),
        toast: document.querySelector('.gc-toast__message')?.textContent,
        activeLabel: dock.querySelector('.gc-dock__item.is-selected .gc-dock__label')?.textContent.trim()
      };
    });
    const pass = detail.frameWidths.join(',') === '320,390,430' && detail.overflows.every((o) => o.length === 0) && !detail.pageOverflow &&
      detail.trackScrollable && detail.itemHeights.every((hs) => hs.every((h) => h >= 44)) &&
      detail.dockLabels.every((ls) => ls.every((l) => !l.clipped)) && nav.current[2] === 'page' && nav.activeLabel === 'Scan' && /Preview dock: Scan/.test(nav.toast || '');
    return { pass, detail: { ...detail, nav } };
  });

  /* ==============================================================
   * 7. Language toggle, keyboard focus, reduced motion
   * ============================================================== */

  await runCheck('Language toggle re-renders to Chinese, updates URL and static text, then returns to English', async () => {
    await setViewport(1440, 1000);
    const zh = await evalFn(async () => {
      const toggle = document.getElementById('lang-toggle');
      toggle.click();
      await new Promise((r) => setTimeout(r, 250));
      return {
        lang: document.documentElement.lang,
        url: location.search,
        title: document.title,
        htmlLang: document.documentElement.lang,
        toggleText: toggle.textContent.trim(),
        toggleLabel: toggle.getAttribute('aria-label'),
        toggleLang: toggle.getAttribute('lang'),
        focusedToggle: document.activeElement === toggle,
        sidebarLabel: document.getElementById('sidebar-label')?.textContent.trim(),
        skipLink: document.querySelector('.skip-link')?.textContent.trim(),
        brandNote: document.querySelector('.hero__title')?.textContent.trim(),
        sectionIds: [...document.querySelectorAll('section.panel')].map((s) => s.id),
        cardCounts: [...document.querySelectorAll('section.panel')].map((s) => s.querySelectorAll('.demo-card').length),
        toasterCount: document.querySelectorAll('body > .gc-toast-region').length
      };
    });
    const en = await evalFn(async () => {
      const toggle = document.getElementById('lang-toggle');
      toggle.click();
      await new Promise((r) => setTimeout(r, 250));
      return {
        lang: document.documentElement.lang,
        url: location.search,
        title: document.title,
        toggleText: toggle.textContent.trim(),
        heroTitle: document.querySelector('.hero__title')?.textContent.trim(),
        focusedToggle: document.activeElement === toggle,
        toasterCount: document.querySelectorAll('body > .gc-toast-region').length
      };
    });
    const pass = zh.lang === 'zh-Hans' && zh.url === '?lang=zh' && zh.title === 'Gall Companion — 组件库展示' && zh.toggleText === 'EN' && zh.toggleLang === 'en' &&
      zh.focusedToggle && zh.sidebarLabel === '展区' && zh.skipLink === '跳至展示内容' && zh.brandNote === '组件库' &&
      zh.sectionIds.join(',') === 'foundations,basic,composition,business,responsive' && zh.cardCounts.join(',') === '9,4,8,9,1' && zh.toasterCount === 1 &&
      en.lang === 'en' && en.url === '' && en.title === 'Gall Companion — Component Library Showcase' && en.toggleText === '中文' && en.heroTitle === 'Component library' && en.focusedToggle && en.toasterCount === 1 && consoleErrors.length === 0;
    return { pass, detail: { zh, en, consoleErrors: [...consoleErrors] } };
  });

  await runCheck('Font system: SF Pro Text (English), PingFang SC (Chinese), tabular SF Pro Text numbers, no Inter/Manrope webfonts', async () => {
    await setViewport(1440, 1000);
    await navigate();

    const collect = () => evalFn(() => {
      const read = (selector) => {
        const node = document.querySelector(selector);
        if (!node) return null;
        const cs = getComputedStyle(node);
        return {
          selector,
          text: node.textContent.trim().slice(0, 48),
          fontFamily: cs.fontFamily,
          fontWeight: cs.fontWeight,
          fontVariantNumeric: cs.fontVariantNumeric
        };
      };
      return {
        lang: document.documentElement.lang,
        styles: {
          heading: read('.hero__title'),
          body: read('.hero__lead'),
          button: read('#basic .gc-button--primary'),
          number: read('#business .gc-summary__primary-number'),
          specimenEn: read('.type-sample--heading-md[lang="en"]'),
          specimenZh: read('.type-sample--heading-md[lang="zh-Hans"]'),
          tech: read('.hero__path')
        },
        googleLinks: [...document.querySelectorAll('link[rel="stylesheet"][href*="fonts.googleapis.com"]')].map((link) => link.getAttribute('href')),
        fontResources: performance.getEntriesByType('resource').map((entry) => entry.name).filter((name) => /fonts\.(googleapis|gstatic)\.com/.test(name))
      };
    });

    const enInfo = await collect();
    const enFonts = {
      heading: await platformFonts('.hero__title'),
      body: await platformFonts('.hero__lead'),
      button: await platformFonts('#basic .gc-button--primary .gc-button__label'),
      number: await platformFonts('#business .gc-summary__primary-number'),
      specimenEn: await platformFonts('.type-sample--heading-md[lang="en"]'),
      specimenZh: await platformFonts('.type-sample--heading-md[lang="zh-Hans"]'),
      tech: await platformFonts('.hero__path')
    };

    await navigate('?lang=zh');
    const zhInfo = await collect();
    const zhFonts = {
      heading: await platformFonts('.hero__title'),
      body: await platformFonts('.hero__lead'),
      button: await platformFonts('#basic .gc-button--primary .gc-button__label'),
      number: await platformFonts('#business .gc-summary__primary-number'),
      specimenEn: await platformFonts('.type-sample--heading-md[lang="en"]'),
      specimenZh: await platformFonts('.type-sample--heading-md[lang="zh-Hans"]')
    };

    await navigate(); // restore the base English page for the checks that follow

    const isSf = (font) => (font.family === 'SF Pro Text' || font.family === '.SF NS') && font.custom === false && font.glyphs > 0;
    const isPingFang = (font) => font.family === 'PingFang SC' && font.custom === false && font.glyphs > 0;
    const all = (fonts, test) => fonts.length > 0 && fonts.every(test);
    const any = (fonts, test) => fonts.some(test);
    const stackOk = (style) => {
      const family = style && style.fontFamily;
      return !!family && family.startsWith('"SF Pro Text"') && family.includes('"PingFang SC"') &&
        !/\b(Inter|Manrope)\b/.test(family) &&
        /-apple-system/.test(family) && /(BlinkMacSystemFont|"system-ui")/.test(family) && /Helvetica Neue/.test(family) &&
        /Arial/.test(family) && /Microsoft YaHei/.test(family) && /Noto Sans SC/.test(family);
    };
    const googleText = [...enInfo.googleLinks, ...enInfo.fontResources, ...zhInfo.fontResources].join(' ');
    const webfontOk = !/\b(Inter|Manrope)\b/i.test(googleText) &&
      /JetBrains\+Mono/.test(enInfo.googleLinks.join(' ')) && /Noto\+Sans\+SC/.test(enInfo.googleLinks.join(' '));
    const enOk =
      all(enFonts.heading, isSf) && all(enFonts.body, isSf) && all(enFonts.button, isSf) && all(enFonts.number, isSf) &&
      all(enFonts.specimenEn, isSf) && all(enFonts.specimenZh, isPingFang) &&
      stackOk(enInfo.styles.heading) && stackOk(enInfo.styles.body) && stackOk(enInfo.styles.button) && stackOk(enInfo.styles.number);
    const zhOk =
      all(zhFonts.heading, isPingFang) && all(zhFonts.button, isPingFang) && all(zhFonts.number, isSf) &&
      all(zhFonts.specimenEn, isSf) && all(zhFonts.specimenZh, isPingFang) &&
      zhFonts.body.length > 0 && zhFonts.body.every((font) => isSf(font) || isPingFang(font)) &&
      any(zhFonts.body, isPingFang) && any(zhFonts.body, isSf) &&
      stackOk(zhInfo.styles.heading) && stackOk(zhInfo.styles.body) && stackOk(zhInfo.styles.button);
    const numbersOk = /tabular-nums/.test(enInfo.styles.number.fontVariantNumeric) && /tabular-nums/.test(zhInfo.styles.number.fontVariantNumeric);
    const techOk = /JetBrains Mono/.test(enInfo.styles.tech.fontFamily) &&
      any(enFonts.tech, (font) => font.family === 'JetBrains Mono' && font.custom === true && font.glyphs > 0);

    const pass = enOk && zhOk && numbersOk && techOk && webfontOk && enInfo.lang === 'en' && zhInfo.lang === 'zh-Hans';
    return {
      pass,
      detail: {
        enInfo, zhInfo, enFonts, zhFonts,
        checks: { enOk, zhOk, numbersOk, techOk, webfontOk },
        consoleErrors: [...consoleErrors], logErrors: [...logErrors]
      }
    };
  });

  await runCheck('Visible focus ring appears on keyboard Tab with 2px focus token', async () => {
    await setViewport(1440, 1000);
    await navigate();
    await pressKey('Tab', 'Tab', 9);
    await sleep(260);
    const focus = await evalFn(() => {
      const el = document.activeElement;
      const cs = getComputedStyle(el);
      const skip = document.querySelector('.skip-link');
      return {
        tag: el.tagName, cls: String(el.className).slice(0, 60), text: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 40),
        focusVisible: el.matches(':focus-visible'),
        outlineStyle: cs.outlineStyle, outlineWidth: cs.outlineWidth, outlineColor: cs.outlineColor, outlineOffset: cs.outlineOffset,
        skipLinkTransform: getComputedStyle(skip).transform,
        skipLinkRect: (() => { const r = skip.getBoundingClientRect(); return { top: Math.round(r.top), height: Math.round(r.height) }; })()
      };
    });
    const skipShown = focus.skipLinkTransform === 'none' || focus.skipLinkTransform === 'matrix(1, 0, 0, 1, 0, 0)';
    const pass = focus.tag === 'A' && /skip-link/.test(focus.cls) && focus.focusVisible && focus.outlineStyle === 'solid' && focus.outlineWidth === '2px' &&
      focus.outlineOffset === '2px' && skipShown && focus.skipLinkRect.top >= 0 && focus.skipLinkRect.height >= 44;
    return { pass, detail: focus };
  });

  await runCheck('Reduced-motion preference disables animations, transitions and smooth scrolling', async () => {
    await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await sleep(120);
    const detail = await evalFn(async () => {
      const probe = document.querySelector('#composition .gc-progress--indeterminate .gc-progress__fill') || document.querySelector('.gc-progress__fill');
      const card = document.querySelector('.gc-card');
      const toggle = document.getElementById('lang-toggle');
      const range = document.querySelector('.demo-range');
      const htmlStyle = getComputedStyle(document.documentElement);
      // Open a toast to inspect its animation under reduced motion.
      const firstBtn = [...document.querySelectorAll('#composition button')].find((b) => b.textContent.includes('Show “Meal saved”'));
      firstBtn.click();
      await new Promise((r) => setTimeout(r, 40));
      const toast = document.querySelector('.gc-toast');
      return {
        matches: matchMedia('(prefers-reduced-motion: reduce)').matches,
        scrollBehavior: htmlStyle.scrollBehavior,
        cardTransition: getComputedStyle(card).transitionDuration,
        toggleTransition: getComputedStyle(toggle).transitionDuration,
        rangeAccent: range ? getComputedStyle(range).accentColor : null,
        probeAnimation: probe ? getComputedStyle(probe).animationName : null,
        toastAnimation: toast ? getComputedStyle(toast).animationName : null,
        toastTransition: toast ? getComputedStyle(toast).transitionDuration : null
      };
    });
    await cdp.send('Emulation.setEmulatedMedia', { features: [] });
    await sleep(100);
    const pass = detail.matches && detail.scrollBehavior === 'auto' && detail.cardTransition === '0s' && detail.toggleTransition === '0s' && detail.toastAnimation === 'none' && detail.probeAnimation === 'none';
    return { pass, detail };
  });

  /* ==============================================================
   * 8. Additional captures and wrap up
   * ============================================================== */

  await runCheck('No console errors were logged during the entire QA session', async () => ({
    pass: consoleErrors.length === 0 && logErrors.length === 0,
    detail: { consoleErrors: [...consoleErrors], logErrors: [...logErrors] }
  }));

  // Final screenshot at 390 after fixes (fresh reload)
  await setViewport(390, 844);
  await navigate();
  await screenshot('qa-390-top-fresh.png');
  await evalFn(() => { document.getElementById('business').scrollIntoView({ behavior: 'instant', block: 'start' }); return true; });
  await sleep(300);
  await screenshot('qa-390-business-fresh.png');

  const summary = {
    generatedAt: new Date().toISOString(),
    pass: results.filter((r) => r.pass).length,
    fail: results.filter((r) => !r.pass).length,
    total: results.length,
    results
  };
  fs.writeFileSync(path.join(TMP, 'qa-showcase-result.json'), JSON.stringify(summary, null, 2));
  console.log(`\nQA SUMMARY: ${summary.pass}/${summary.total} passed, ${summary.fail} failed`);
  for (const r of results) {
    console.log(`${r.pass ? 'PASS' : 'FAIL'}  ${r.name}`);
  }
  if (failures.length) {
    console.log('\n--- FAILURE DETAILS ---');
    for (const failure of failures) {
      console.log('\n### ' + failure.name);
      console.log(JSON.stringify(failure.detail, null, 2).slice(0, 3500));
    }
  }
}

main()
  .catch((error) => {
    console.error('QA harness error:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await cleanup();
  });
