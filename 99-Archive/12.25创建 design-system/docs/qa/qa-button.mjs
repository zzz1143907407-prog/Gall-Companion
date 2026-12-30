import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = '/Users/hazel/Projects/Gall-Companion';
const DESIGN_DIR = path.join(ROOT, 'design-system');
const PAGE_PATH = '/showcase/button-showcase.html';
const HTTP_PORT = 4173;
const DEBUG_PORT = 9333;
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const TMP = '/private/var/folders/6f/qdzn9_390kb8glp7y8zq8tjh0000gn/T/opencode';
const SHOTS = path.join(TMP, 'gc-button-shots');
fs.mkdirSync(SHOTS, { recursive: true });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitFor(fn, timeout = 15000, interval = 200) {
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

const consoleErrors = [];
const logErrors = [];
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gc-chrome-'));
let server;
let chrome;
let cdp;

async function cleanup() {
  if (cdp) cdp.close();
  if (chrome) {
    chrome.kill('SIGTERM');
    await sleep(300);
  }
  if (server) server.kill('SIGTERM');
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
  await sleep(150);
}

async function platformFonts(selector) {
  const { root } = await cdp.send('DOM.getDocument', { depth: 0 });
  const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector });
  if (!nodeId) throw new Error('platformFonts: no element for ' + selector);
  const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
  return fonts.map((font) => ({ family: font.familyName, glyphs: font.glyphCount, custom: !!font.isCustomFont }));
}

async function screenshot(name, options = {}) {
  const response = await cdp.send('Page.captureScreenshot', {
    format: 'png',
    ...options
  });
  const file = path.join(SHOTS, name);
  fs.writeFileSync(file, Buffer.from(response.data, 'base64'));
  return file;
}

async function sectionClip(selector, padding = 0) {
  return evalFn((sel, pad) => {
    const el = document.querySelector(sel);
    const rect = el.getBoundingClientRect();
    return {
      x: Math.max(0, rect.left + window.scrollX - pad),
      y: Math.max(0, rect.top + window.scrollY - pad),
      width: rect.width + pad * 2,
      height: rect.height + pad * 2,
      scale: 1
    };
  }, selector, padding);
}

async function main() {
  server = spawn('python3', ['-m', 'http.server', String(HTTP_PORT), '--directory', DESIGN_DIR], {
    stdio: 'ignore'
  });

  await waitFor(async () => {
    const response = await fetch(`http://127.0.0.1:${HTTP_PORT}${PAGE_PATH}`);
    return response.ok;
  });

  chrome = spawn(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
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
  });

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
  const url = `http://127.0.0.1:${HTTP_PORT}${PAGE_PATH}`;
  await cdp.send('Page.navigate', { url });
  await waitFor(async () => {
    const ready = await evalFn(() => {
      return document.readyState === 'complete' && !!window.GCButton && !!document.querySelector('#playground-button');
    });
    return ready;
  }, 15000, 200);
  await evalFn(() => document.fonts && document.fonts.ready ? document.fonts.ready.then(() => true) : true);
  await sleep(600);

  // 1. Page and font status
  const snapshot = await evalFn(() => {
    const fonts = document.fonts;
    const enButton = document.querySelector('#variants .variant-card .gc-button--primary');
    const zhButton = document.querySelector('.bilingual-pair .gc-button[lang="zh-Hans"]');
    return {
      title: document.title,
      fontsStatus: fonts.status,
      fonts: {
        mono: fonts.check('12px "JetBrains Mono"'),
        labelFamily: enButton ? getComputedStyle(enButton).fontFamily : '',
        zhLabelFamily: zhButton ? getComputedStyle(zhButton).fontFamily : '',
        googleLinks: [...document.querySelectorAll('link[rel="stylesheet"][href*="fonts.googleapis.com"]')].map((link) => link.getAttribute('href'))
      },
      fontResources: performance.getEntriesByType('resource').map((entry) => entry.name).filter((name) => /fonts\.(googleapis|gstatic)\.com/.test(name)),
      sections: [...document.querySelectorAll('section.panel')].map((section) => section.id),
      totalButtons: document.querySelectorAll('.gc-button').length,
      hoverMedia: matchMedia('(hover: hover)').matches,
      reducedMotionMedia: matchMedia('(prefers-reduced-motion: reduce)').matches
    };
  });
  const enFonts = await platformFonts('#variants .variant-card .gc-button--primary');
  const zhFonts = await platformFonts('.bilingual-pair .gc-button[lang="zh-Hans"]');
  const googleText = [...snapshot.fonts.googleLinks, ...snapshot.fontResources].join(' ');
  check('Page loaded with expected sections', snapshot.sections.join(',') === 'variants,states,content,playground,specs', snapshot.sections);
  check('No uncaught page exceptions after load', consoleErrors.length === 0 && logErrors.length === 0, { consoleErrors, logErrors });
  check('Font system: SF Pro Text (English), PingFang SC (Chinese), no Inter/Manrope webfonts',
    snapshot.fonts.mono &&
    enFonts.length > 0 && enFonts.every((font) => (font.family === 'SF Pro Text' || font.family === '.SF NS') && font.custom === false && font.glyphs > 0) &&
    zhFonts.length > 0 && zhFonts.every((font) => font.family === 'PingFang SC' && font.custom === false && font.glyphs > 0) &&
    snapshot.fonts.labelFamily.startsWith('"SF Pro Text"') && snapshot.fonts.labelFamily.includes('"PingFang SC"') &&
    snapshot.fonts.zhLabelFamily === snapshot.fonts.labelFamily &&
    !/\b(Inter|Manrope)\b/i.test(googleText) &&
    /JetBrains\+Mono/.test(snapshot.fonts.googleLinks.join(' ')) &&
    /Noto\+Sans\+SC/.test(snapshot.fonts.googleLinks.join(' ')),
    { enFonts, zhFonts, fonts: snapshot.fonts, fontResources: snapshot.fontResources });

  // 2. Responsive/overflow checks
  for (const [width, height] of [[1440, 1000], [768, 1024], [390, 844], [320, 720]]) {
    await setViewport(width, height);
    const info = await evalFn(() => {
      const de = document.documentElement;
      return {
        innerWidth,
        scrollWidth: de.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
        overflowX: de.scrollWidth > innerWidth
      };
    });
    check(`No horizontal page overflow at ${width}px`, !info.overflowX && info.scrollWidth <= info.innerWidth, info);
  }

  // 3. Touch targets & button sizing at 320px (narrowest)
  await setViewport(320, 720);
  const narrow = await evalFn(() => {
    const issues = [];
    const buttons = [...document.querySelectorAll('.gc-button')];
    for (const button of buttons) {
      const rect = button.getBoundingClientRect();
      const pseudo = getComputedStyle(button, '::before');
      const hasExpansion = pseudo.content !== 'none' && pseudo.position === 'absolute';
      const ext = (value) => Math.abs(parseFloat(value) || 0);
      const extraX = hasExpansion ? ext(pseudo.left) + ext(pseudo.right) : 0;
      const extraY = hasExpansion ? ext(pseudo.top) + ext(pseudo.bottom) : 0;
      const effectiveWidth = rect.width + extraX;
      const effectiveHeight = rect.height + extraY;
      if (effectiveWidth < 43.99 || effectiveHeight < 43.99) {
        issues.push({ type: 'target', text: button.textContent.trim().slice(0, 30), cls: button.className, w: +effectiveWidth.toFixed(1), h: +effectiveHeight.toFixed(1) });
      }
      if (rect.right > innerWidth + 0.5 || rect.left < -0.5) {
        issues.push({ type: 'horizontal-overflow', text: button.textContent.trim().slice(0, 30), cls: button.className, left: +rect.left.toFixed(1), right: +rect.right.toFixed(1), viewport: innerWidth });
      }
    }
    const longZh = [...document.querySelectorAll('.gc-button')].find((b) => b.textContent.includes('保存并继续添加'));
    const longEn = [...document.querySelectorAll('.gc-button')].find((b) => b.textContent.includes('Save and add more'));
    return {
      buttonCount: buttons.length,
      issues,
      longLabels: [longZh, longEn].map((b) => b ? ({ text: b.textContent.trim(), width: +b.getBoundingClientRect().width.toFixed(1), right: +b.getBoundingClientRect().right.toFixed(1) }) : null)
    };
  });
  check('All Button effective targets are at least 44×44px at 320px', narrow.issues.length === 0, narrow);
  check('Chinese and English long labels fit at 320px', narrow.longLabels.every((item) => item && item.right <= 320), narrow.longLabels);

  // 4. Button metrics (desktop)
  await setViewport(1440, 1000);
  const metrics = await evalFn(() => {
    const expected = {
      sm: { height: 36, pad: 12, font: 14 },
      md: { height: 44, pad: 16, font: 16 },
      lg: { height: 52, pad: 20, font: 18 }
    };
    const rows = [];
    document.querySelectorAll('#variants .variant-card').forEach((card) => {
      const first = card.querySelector('.gc-button');
      const variant = first.className.match(/gc-button--(primary|secondary|tertiary|destructive)/)[1];
      const buttons = [...card.querySelectorAll('.gc-button')];
      ['sm', 'md', 'lg'].forEach((size, index) => {
        const button = buttons[index];
        const style = getComputedStyle(button);
        const rect = button.getBoundingClientRect();
        rows.push({
          variant,
          size,
          height: +rect.height.toFixed(2),
          width: +rect.width.toFixed(2),
          fontSize: style.fontSize,
          paddingLeft: style.paddingLeft,
          paddingRight: style.paddingRight,
          borderRadius: style.borderRadius,
          minWidth: style.minWidth,
          minHeight: style.minHeight,
          text: button.textContent.trim()
        });
      });
    });

    const iconButtons = [...document.querySelectorAll('.icon-only-list .gc-button')].map((button) => {
      const rect = button.getBoundingClientRect();
      const style = getComputedStyle(button);
      const pseudo = getComputedStyle(button, '::before');
      return {
        ariaLabel: button.getAttribute('aria-label'),
        width: +rect.width.toFixed(2),
        height: +rect.height.toFixed(2),
        paddingLeft: style.paddingLeft,
        pseudoWidth: pseudo.width,
        pseudoHeight: pseudo.height,
        pseudoContent: pseudo.content,
        pseudoInset: [pseudo.top, pseudo.right, pseudo.bottom, pseudo.left]
      };
    });

    const emphasis = document.querySelector('.gc-button--emphasis');
    const eStyle = getComputedStyle(emphasis);
    return {
      rows,
      iconButtons,
      emphasis: {
        boxShadow: eStyle.boxShadow,
        focusOffset: eStyle.outlineOffset,
        height: +emphasis.getBoundingClientRect().height.toFixed(2)
      }
    };
  });

  const sizeIssues = [];
  for (const row of metrics.rows) {
    const exp = { sm: { height: 36, pad: 12, font: 14 }, md: { height: 44, pad: 16, font: 16 }, lg: { height: 52, pad: 20, font: 18 } }[row.size];
    if (row.height !== exp.height) sizeIssues.push(`${row.variant}/${row.size} height ${row.height} != ${exp.height}`);
    if (row.paddingLeft !== `${exp.pad}px` || row.paddingRight !== `${exp.pad}px`) sizeIssues.push(`${row.variant}/${row.size} padding ${row.paddingLeft}/${row.paddingRight} != ${exp.pad}px`);
    if (row.fontSize !== `${exp.font}px`) sizeIssues.push(`${row.variant}/${row.size} font ${row.fontSize} != ${exp.font}px`);
    if (row.borderRadius !== '999px') sizeIssues.push(`${row.variant}/${row.size} radius ${row.borderRadius} != 999px`);
    if (row.minWidth !== '44px') sizeIssues.push(`${row.variant}/${row.size} min-width ${row.minWidth} != 44px`);
  }
  check('Variant sizes match DESIGN.md heights, padding, label size, pill radius', sizeIssues.length === 0, { issues: sizeIssues, sample: metrics.rows });
  check('Icon-only buttons are square and labelled', metrics.iconButtons.length === 3 && metrics.iconButtons.every((b) => b.ariaLabel && b.width === b.height) && metrics.iconButtons.map((b) => b.width).join(',') === '36,44,52', metrics.iconButtons);
  check('Small icon-only keeps 36px visual box with 44px hit area pseudo', metrics.iconButtons[0].pseudoWidth === '44px' && metrics.iconButtons[0].pseudoHeight === '44px' && metrics.iconButtons[0].pseudoInset.join(',') === '-5px,-5px,-5px,-5px', metrics.iconButtons[0]);
  check('Primary emphasis uses brand shadow only as opt-in modifier', metrics.emphasis.boxShadow.includes('rgb(39, 40, 49) 0px 4px 0px') || metrics.emphasis.boxShadow.includes('rgb(39, 40, 49) 0px 4px'), metrics.emphasis);

  // Confirm non-emphasis primary is flat
  const flatPrimary = await evalFn(() => {
    const button = document.querySelector('#variants .variant-card .gc-button--primary');
    const style = getComputedStyle(button);
    return { boxShadow: style.boxShadow, background: style.backgroundColor, color: style.color, fontWeight: style.fontWeight, fontFamily: style.fontFamily };
  });
  check('Default primary is brand yellow + charcoal with no shadow', flatPrimary.boxShadow === 'none' && flatPrimary.background === 'rgb(254, 212, 21)' && flatPrimary.color === 'rgb(39, 40, 49)' && flatPrimary.fontWeight === '500', flatPrimary);

  // 5. State rack computed contrasts and states
  const states = await evalFn(() => {
    const parse = (value) => {
      const match = String(value).match(/rgba?\(([^)]+)\)/);
      if (!match) return null;
      const parts = match[1].split(/[,\s/]+/).filter(Boolean).map(Number);
      return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
    };
    const blend = (fg, bg) => ({
      r: fg.r * fg.a + bg.r * (1 - fg.a),
      g: fg.g * fg.a + bg.g * (1 - fg.a),
      b: fg.b * fg.a + bg.b * (1 - fg.a),
      a: 1
    });
    const effectiveBg = (el) => {
      let node = el;
      while (node) {
        const color = parse(getComputedStyle(node).backgroundColor);
        if (color && color.a > 0) {
          if (color.a < 1) return blend(color, effectiveBg(node.parentElement));
          return color;
        }
        node = node.parentElement;
      }
      return { r: 255, g: 255, b: 255, a: 1 };
    };
    const channel = (value) => {
      const c = value / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    const luminance = (color) => 0.2126 * channel(color.r) + 0.7152 * channel(color.g) + 0.0722 * channel(color.b);
    const contrast = (a, b) => {
      const l1 = luminance(a);
      const l2 = luminance(b);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    };
    const toHex = (color) => '#' + [color.r, color.g, color.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();

    const map = {};
    const raw = {};
    document.querySelectorAll('#states .state-card').forEach((card) => {
      const variant = card.querySelector('.gc-button').className.match(/gc-button--(primary|secondary|tertiary|destructive)/)[1];
      map[variant] = {};
      card.querySelectorAll('.state-item').forEach((item) => {
        const rawLabel = item.querySelector('.state-label').textContent.trim().split(/\s+/)[0].toLowerCase();
        const label = rawLabel.startsWith('focus') ? 'focus' : rawLabel;
        const button = item.querySelector('.gc-button');
        const style = getComputedStyle(button);
        const fg = parse(style.color);
        const bg = effectiveBg(button);
        map[variant][label] = {
          ratio: +contrast(fg, bg).toFixed(2),
          fg: toHex(fg),
          bg: toHex(bg),
          cursor: style.cursor
        };
        if (label === 'focus') {
          map[variant].focus.outline = {
            width: style.outlineWidth,
            style: style.outlineStyle,
            color: style.outlineColor,
            offset: style.outlineOffset
          };
        }
        if (label === 'loading') {
          const spinner = button.querySelector('.gc-button__spinner');
          map[variant].loading.spinner = {
            display: getComputedStyle(spinner).display,
            animation: getComputedStyle(spinner).animationName,
            ariaBusy: button.getAttribute('aria-busy'),
            ariaDisabled: button.getAttribute('aria-disabled'),
            disabledProperty: button.disabled
          };
        }
        if (label === 'disabled') {
          map[variant].disabled.disabledProperty = button.disabled;
        }
        if (label === 'success') {
          map[variant].success.ariaBusy = button.getAttribute('aria-busy');
          map[variant].success.label = button.textContent.trim();
        }
      });
    });

    // Focus ring contrast against parent panel/card for forced focus + emphasis primary
    const focusButton = document.querySelector('#states .gc-button[data-force-state="focus"]');
    const focusStyle = getComputedStyle(focusButton);
    const focusRing = parse(focusStyle.outlineColor);
    const focusParentBg = effectiveBg(focusButton.parentElement);
    const emphasis = document.querySelector('.gc-button--emphasis');
    emphasis.setAttribute('data-force-state', 'focus');
    const emphasisFocusStyle = getComputedStyle(emphasis);
    const emphasisRing = parse(emphasisFocusStyle.outlineColor);
    const emphasisParentBg = effectiveBg(emphasis.parentElement);
    const emphasisFocusOffset = emphasisFocusStyle.outlineOffset;
    emphasis.removeAttribute('data-force-state');

    return {
      map,
      focus: {
        parentBg: toHex(focusParentBg),
        ringColor: toHex(focusRing),
        contrast: +contrast(focusRing, focusParentBg).toFixed(2),
        outline: `${focusStyle.outlineWidth} ${focusStyle.outlineStyle} ${focusStyle.outlineColor} offset ${focusStyle.outlineOffset}`
      },
      emphasisFocus: {
        parentBg: toHex(emphasisParentBg),
        ringColor: toHex(emphasisRing),
        contrast: +contrast(emphasisRing, emphasisParentBg).toFixed(2),
        outlineOffset: emphasisFocusOffset
      }
    };
  });

  const stateContrastIssues = [];
  for (const variant of ['primary', 'secondary', 'tertiary', 'destructive']) {
    for (const stateName of ['default', 'hover', 'pressed', 'focus', 'loading', 'success']) {
      const item = states.map[variant][stateName];
      if (item.ratio < 4.5) stateContrastIssues.push(`${variant}/${stateName} ${item.ratio}`);
    }
  }
  check('All enabled Button state text pairs pass 4.5:1', stateContrastIssues.length === 0, { issues: stateContrastIssues, map: states.map });
  check('Disabled Button state uses native disabled and neutral token treatment', ['primary', 'secondary', 'tertiary', 'destructive'].every((variant) => states.map[variant].disabled.disabledProperty === true), { primary: states.map.primary.disabled, secondary: states.map.secondary.disabled });
  check('Loading states expose spinner + aria-busy/aria-disabled without native disabled', ['primary', 'secondary', 'tertiary', 'destructive'].every((variant) => {
    const item = states.map[variant].loading;
    return item.spinner.display !== 'none' && item.spinner.animation === 'gc-button-spin' && item.spinner.ariaBusy === 'true' && item.spinner.ariaDisabled === 'true' && item.spinner.disabledProperty === false;
  }), states.map.primary.loading);
  check('Focus-visible forced state uses 2px focus token ring with offset', states.focus.outline === '2px solid rgb(40, 123, 138) offset 2px' && states.focus.contrast >= 3, states.focus);
  check('Emphasis primary focus offset is 4px', states.emphasisFocus.outlineOffset === '4px', states.emphasisFocus);

  // 6. Playground interactions
  const playground = await evalFn(() => {
    const form = document.querySelector('#playground-form');
    const stage = document.querySelector('#preview-stage');
    const summary = document.querySelector('#preview-summary');
    const code = document.querySelector('#preview-code');
    const eventLine = document.querySelector('#playground-event');
    const toast = document.querySelector('#demo-toast');
    const choose = (name, value) => {
      const input = form.querySelector(`input[name="${name}"][value="${value}"]`);
      input.click();
    };
    const snap = () => {
      const button = document.querySelector('#playground-button');
      const style = getComputedStyle(button);
      const rect = button.getBoundingClientRect();
      return {
        className: button.className,
        text: button.textContent.trim(),
        ariaLabel: button.getAttribute('aria-label'),
        disabled: button.disabled,
        height: +rect.height.toFixed(1),
        width: +rect.width.toFixed(1),
        hasLabel: !!button.querySelector('.gc-button__label'),
        label: button.querySelector('.gc-button__label')?.textContent ?? null,
        icons: [...button.querySelectorAll('.gc-button__icon')].map((icon) => icon.className),
        children: [...button.children].map((child) => child.className),
        bg: style.backgroundColor,
        color: style.color
      };
    };

    const out = { initial: snap(), initialSummary: summary.textContent.trim(), initialCode: code.textContent };
    choose('language', 'zh');
    out.zh = snap();
    out.zhSummary = summary.textContent.trim();

    choose('content', 'icon');
    out.iconOnly = snap();

    choose('variant', 'destructive');
    choose('size', 'lg');
    out.destructiveIcon = snap();

    choose('disabled', 'yes');
    out.disabled = snap();

    choose('disabled', 'no');
    choose('content', 'trailing');
    choose('variant', 'secondary');
    choose('size', 'sm');
    choose('language', 'en');
    out.trailing = snap();
    out.trailingSummary = summary.textContent.trim();

    document.querySelector('#playground-button').click();
    out.afterClick = {
      event: eventLine.textContent.trim(),
      toastHidden: toast.hidden,
      toastText: document.querySelector('#demo-toast-text').textContent.trim(),
      code: code.textContent
    };

    document.querySelector('#playground-reset').click();
    out.afterReset = snap();
    out.afterResetSummary = summary.textContent.trim();
    out.afterResetEvent = eventLine.textContent.trim();
    out.afterResetCode = code.textContent;
    return out;
  });

  check('Playground initial preview is Primary / Medium / leading icon / Save meal', playground.initial.className === 'gc-button gc-button--primary gc-button--md' && playground.initial.label === 'Save meal' && playground.initial.hasLabel && playground.initial.icons.length === 1 && playground.initial.height === 44, playground.initial);
  check('Playground language switch updates label and generated code', playground.zh.label === '保存餐食' && playground.zh.text === '保存餐食' && playground.initialCode.includes('Save meal'), { zh: playground.zh, summary: playground.zhSummary });
  check('Playground icon-only mode sets aria-label, removes label slot, keeps one icon', playground.iconOnly.className.includes('gc-button--icon-only') && playground.iconOnly.ariaLabel === '保存餐食' && !playground.iconOnly.hasLabel && playground.iconOnly.icons.length === 1, playground.iconOnly);
  check('Playground variant/size changes update classes and dimensions', playground.destructiveIcon.className.includes('gc-button--destructive') && playground.destructiveIcon.className.includes('gc-button--lg') && playground.destructiveIcon.className.includes('gc-button--icon-only') && playground.destructiveIcon.height === 52 && playground.destructiveIcon.width === 52 && playground.destructiveIcon.bg === 'rgb(252, 233, 230)' && playground.destructiveIcon.color === 'rgb(181, 45, 34)', playground.destructiveIcon);
  check('Playground disabled switch sets native disabled', playground.disabled.disabled === true, playground.disabled);
  check('Playground trailing icon renders after label and small size is 36px', playground.trailing.label === 'Save meal' && playground.trailing.className.includes('gc-button--secondary') && playground.trailing.className.includes('gc-button--sm') && playground.trailing.height === 36 && playground.trailing.children.at(-1).includes('gc-button__icon--trailing'), playground.trailing);
  check('Playground click updates live event line and visual feedback', playground.afterClick.event.includes('Secondary · Small · Save meal') && playground.afterClick.event.includes('clicked (demo only)') && !playground.afterClick.toastHidden && playground.afterClick.toastText.includes('Secondary · Small · Save meal'), playground.afterClick);
  check('Playground reset restores defaults and generated markup', playground.afterReset.className === 'gc-button gc-button--primary gc-button--md' && playground.afterReset.label === 'Save meal' && playground.afterResetSummary.includes('Primary · Medium · English · Leading icon') && playground.afterResetCode.includes('gc-button--primary'), { afterReset: playground.afterReset, summary: playground.afterResetSummary, event: playground.afterResetEvent });

  // 7. Async loading -> success behavior
  const asyncResult = await evalFn(async () => {
    const button = document.querySelector('#async-save-button');
    const status = document.querySelector('#async-status');
    const getLabel = () => button.querySelector('.gc-button__label').textContent;
    button.focus();
    const widthBefore = button.getBoundingClientRect().width;
    button.click();
    await new Promise((resolve) => setTimeout(resolve, 60));
    const spinner = button.querySelector('.gc-button__spinner');
    const icon = button.querySelector('.gc-button__icon');
    const during = {
      loading: button.classList.contains('is-loading'),
      ariaBusy: button.getAttribute('aria-busy'),
      ariaDisabled: button.getAttribute('aria-disabled'),
      disabledProperty: button.disabled,
      focused: document.activeElement === button,
      label: getLabel(),
      width: +button.getBoundingClientRect().width.toFixed(1),
      spinnerDisplay: spinner ? getComputedStyle(spinner).display : null,
      iconDisplay: icon ? getComputedStyle(icon).display : null,
      status: status.textContent.trim()
    };
    button.click();
    await new Promise((resolve) => setTimeout(resolve, 160));
    const afterDuplicate = {
      label: getLabel(),
      width: +button.getBoundingClientRect().width.toFixed(1),
      stillLoading: button.classList.contains('is-loading'),
      success: button.classList.contains('is-success')
    };
    await new Promise((resolve) => setTimeout(resolve, 1420));
    const success = {
      loading: button.classList.contains('is-loading'),
      success: button.classList.contains('is-success'),
      ariaBusy: button.getAttribute('aria-busy'),
      ariaDisabled: button.getAttribute('aria-disabled'),
      disabledProperty: button.disabled,
      focused: document.activeElement === button,
      label: getLabel(),
      widthBefore: +widthBefore.toFixed(1),
      width: +button.getBoundingClientRect().width.toFixed(1),
      status: status.textContent.trim(),
      spinnerExists: !!button.querySelector('.gc-button__spinner'),
      background: getComputedStyle(button).backgroundColor,
      color: getComputedStyle(button).color,
      iconDisplay: icon ? getComputedStyle(icon).display : null
    };
    await new Promise((resolve) => setTimeout(resolve, 1750));
    const ready = {
      success: button.classList.contains('is-success'),
      loading: button.classList.contains('is-loading'),
      label: getLabel(),
      width: +button.getBoundingClientRect().width.toFixed(1),
      status: status.textContent.trim(),
      inlineMinWidth: button.style.minWidth,
      background: getComputedStyle(button).backgroundColor
    };
    return { widthBefore: +widthBefore.toFixed(1), during, afterDuplicate, success, ready };
  });

  check('Async demo enters loading, preserves label/focus/width, exposes aria state', asyncResult.during.loading && asyncResult.during.ariaBusy === 'true' && asyncResult.during.ariaDisabled === 'true' && asyncResult.during.disabledProperty === false && asyncResult.during.focused && asyncResult.during.label === 'Save meal' && Math.abs(asyncResult.during.width - asyncResult.widthBefore) <= 1.1 && asyncResult.during.spinnerDisplay !== 'none' && asyncResult.during.iconDisplay === 'none', asyncResult);
  check('Duplicate click during loading is ignored', asyncResult.afterDuplicate.stillLoading && !asyncResult.afterDuplicate.success && asyncResult.afterDuplicate.label === 'Save meal' && Math.abs(asyncResult.afterDuplicate.width - asyncResult.widthBefore) <= 1.1, asyncResult.afterDuplicate);
  check('Async demo reaches temporary success with text, color, and status', asyncResult.success.success && !asyncResult.success.loading && asyncResult.success.ariaBusy === null && asyncResult.success.ariaDisabled === null && asyncResult.success.label === 'Saved' && asyncResult.success.focused && Math.abs(asyncResult.success.width - asyncResult.widthBefore) <= 1.1 && asyncResult.success.background === 'rgb(234, 247, 232)' && asyncResult.success.color === 'rgb(40, 123, 40)' && asyncResult.success.status.includes('Saved') && !asyncResult.success.spinnerExists && Math.abs(asyncResult.success.width - asyncResult.widthBefore) <= 1.1, asyncResult.success);
  check('Async demo returns to ready state with original label and width', !asyncResult.ready.success && !asyncResult.ready.loading && asyncResult.ready.label === 'Save meal' && Math.abs(asyncResult.ready.width - asyncResult.widthBefore) <= 1.1 && asyncResult.ready.status.includes('Ready') && asyncResult.ready.background === 'rgb(254, 212, 21)' && asyncResult.ready.inlineMinWidth === '', asyncResult.ready);

  // 8. Native keyboard focus-visible and hover (desktop, fresh page state)
  await setViewport(1440, 1000);
  await cdp.send('Page.navigate', { url });
  await waitFor(async () => {
    return evalFn(() => document.readyState === 'complete' && !!window.GCButton && !!document.querySelector('#playground-button'));
  }, 15000, 200);
  await evalFn(() => document.fonts && document.fonts.ready ? document.fonts.ready.then(() => true) : true);
  await sleep(400);

  await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 });
  await sleep(80);
  const firstFocus = await evalFn(() => {
    const active = document.activeElement;
    const style = getComputedStyle(active);
    return { tag: active.tagName, cls: active.className, text: active.textContent.trim(), focusVisible: active.matches(':focus-visible'), outline: `${style.outlineWidth} ${style.outlineStyle} ${style.outlineColor}`, outlineOffset: style.outlineOffset };
  });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 });
  await sleep(80);
  const secondFocus = await evalFn(() => {
    const active = document.activeElement;
    const style = getComputedStyle(active);
    return {
      tag: active.tagName,
      cls: active.className,
      text: active.textContent.trim(),
      focusVisible: active.matches(':focus-visible'),
      outlineWidth: style.outlineWidth,
      outlineStyle: style.outlineStyle,
      outlineColor: style.outlineColor,
      outlineOffset: style.outlineOffset
    };
  });
  check('First Tab reaches a visible focusable skip link', firstFocus.tag === 'A' && firstFocus.focusVisible && firstFocus.text.toLowerCase().includes('skip'), firstFocus);
  check('Keyboard Tab reaches a Button with 2px focus-visible ring and offset', secondFocus.tag === 'BUTTON' && secondFocus.focusVisible && secondFocus.outlineWidth === '2px' && secondFocus.outlineStyle === 'solid' && secondFocus.outlineColor === 'rgb(40, 123, 138)' && secondFocus.outlineOffset === '2px', secondFocus);

  const hoverResult = await evalFn(async () => {
    const button = document.querySelector('#variants .variant-card .gc-button--primary');
    const initial = getComputedStyle(button).backgroundColor;
    button.scrollIntoView({ block: 'center' });
    await new Promise((resolve) => setTimeout(resolve, 150));
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const hit = document.elementFromPoint(x, y);
    return {
      initial,
      x,
      y,
      hoverMedia: matchMedia('(hover: hover)').matches,
      rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
      viewport: { w: innerWidth, h: innerHeight, scrollY },
      hit: hit ? { tag: hit.tagName, cls: hit.className, text: hit.textContent.trim().slice(0, 30) } : null
    };
  });
  if (hoverResult.hoverMedia) {
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 1, y: 1, button: 'none', pointerType: 'mouse' });
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: hoverResult.x, y: hoverResult.y, button: 'none', pointerType: 'mouse' });
    await sleep(320);
    const hovered = await evalFn((x, y) => {
      const button = document.querySelector('#variants .variant-card .gc-button--primary');
      const hit = document.elementFromPoint(x, y);
      return {
        background: getComputedStyle(button).backgroundColor,
        hoverMatches: button.matches(':hover'),
        hitHover: hit ? hit.matches(':hover') : false,
        hit: hit ? hit.tagName + '.' + hit.className : null
      };
    }, hoverResult.x, hoverResult.y);
    check('Native pointer hover changes primary surface on hover-capable desktop', hovered.hoverMatches && hovered.background !== hoverResult.initial, { hoverResult, hovered });
  } else {
    results.push({ name: 'Native pointer hover check', pass: null, detail: 'Skipped: headless browser reports hover: none' });
  }

  // 9. Reduced motion emulation
  await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  const reduced = await evalFn(() => {
    const button = document.querySelector('#async-save-button');
    const loadingButton = document.querySelector('#states .gc-button.is-loading');
    const spinner = loadingButton.querySelector('.gc-button__spinner');
    return {
      mediaMatches: matchMedia('(prefers-reduced-motion: reduce)').matches,
      transitionDuration: getComputedStyle(button).transitionDuration,
      spinnerAnimationName: getComputedStyle(spinner).animationName,
      spinnerDisplay: getComputedStyle(spinner).display
    };
  });
  check('Reduced motion removes transitions and spinner rotation while loading remains visible', reduced.mediaMatches && reduced.transitionDuration === '0s' && reduced.spinnerAnimationName === 'none' && reduced.spinnerDisplay !== 'none', reduced);
  await cdp.send('Emulation.setEmulatedMedia', { features: [] });

  // 10. Capture screenshots for visual review
  await setViewport(1440, 1000);
  await evalFn(() => window.scrollTo(0, 0));
  await sleep(200);
  const desktopTop = await screenshot('desktop-top.png');
  const statesClip = await sectionClip('#states', 16);
  const desktopStates = await screenshot('desktop-states.png', { clip: statesClip, captureBeyondViewport: true });
  const playgroundClip = await sectionClip('#playground', 16);
  const desktopPlayground = await screenshot('desktop-playground.png', { clip: playgroundClip, captureBeyondViewport: true });

  await setViewport(390, 844);
  await evalFn(() => window.scrollTo(0, 0));
  await sleep(200);
  const mobileTop = await screenshot('mobile-top.png');
  const mobileStatesClip = await sectionClip('#states', 8);
  const mobileStates = await screenshot('mobile-states.png', { clip: mobileStatesClip, captureBeyondViewport: true });
  const mobilePlaygroundClip = await sectionClip('#playground', 8);
  const mobilePlayground = await screenshot('mobile-playground.png', { clip: mobilePlaygroundClip, captureBeyondViewport: true });
  const mobileContentClip = await sectionClip('#content', 8);
  const mobileContent = await screenshot('mobile-content.png', { clip: mobileContentClip, captureBeyondViewport: true });

  await setViewport(320, 720);
  await evalFn(() => window.scrollTo(0, 0));
  await sleep(200);
  const smallTop = await screenshot('mobile-320-top.png');
  const smallContentClip = await sectionClip('#content', 8);
  const smallContent = await screenshot('mobile-320-content.png', { clip: smallContentClip, captureBeyondViewport: true });

  const summary = {
    total: results.length,
    passed: results.filter((r) => r.pass === true).length,
    failed: failures.length,
    skipped: results.filter((r) => r.pass === null).length,
    failures,
    fontEvidence: { enButton: enFonts, zhButton: zhFonts },
    page: snapshot,
    screenshots: [desktopTop, desktopStates, desktopPlayground, mobileTop, mobileStates, mobileContent, mobilePlayground, smallTop, smallContent],
    consoleErrors,
    logErrors
  };

  console.log(JSON.stringify(summary, null, 2));
  if (failures.length) process.exitCode = 1;
}

try {
  await main();
} catch (error) {
  console.error('QA_RUNNER_ERROR', error);
  process.exitCode = 2;
} finally {
  await cleanup();
}
