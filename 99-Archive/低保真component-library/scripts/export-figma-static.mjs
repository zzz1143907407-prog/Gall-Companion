#!/usr/bin/env node
/**
 * Export the Gall Companion component library to a static, script-free HTML
 * for Figma's internal "HTML to Figma · Local" plugin (File / HTML code mode).
 *
 * Usage (from project root or anywhere):
 *   node component-library/scripts/export-figma-static.mjs
 *
 * It loads the original component-library/index.html in headless Chrome,
 * lets the page's JavaScript render the full DOM, then:
 *   - inlines styles/components.css and styles/library.css into <style>
 *   - removes all <script> tags and inline on* handlers
 *   - removes the empty #modal-root / #toast-root runtime containers
 *   - writes component-library/figma-import/index.html
 *
 * No dependencies beyond Node.js and a local Chrome/Chromium binary.
 * Original component-library files are never modified.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const libDir = path.resolve(scriptDir, '..');
const sourceHtml = path.join(libDir, 'index.html');
const stylesDir = path.join(libDir, 'styles');
const outDir = path.join(libDir, 'figma-import');
const outFile = path.join(outDir, 'index.html');

function findChrome() {
  const candidates = [
    process.env.CHROME_BIN,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }
  throw new Error('未找到 Chrome/Chromium，请设置 CHROME_BIN 环境变量');
}

function renderWithChrome(chrome, file, width = 1440) {
  return execFileSync(chrome, [
    '--headless',
    '--disable-gpu',
    '--hide-scrollbars',
    `--window-size=${width},900`,
    '--virtual-time-budget=4000',
    '--dump-dom',
    pathToFileURL(file).href,
  ], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'ignore'],
  });
}

function inlineStylesheet(html, href, cssText, label) {
  const linkPattern = new RegExp(`<link\\s+rel="stylesheet"\\s+href="${href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}">`);
  if (!linkPattern.test(html)) {
    throw new Error(`未找到样式表引用：${href}`);
  }
  const safeCss = cssText.replace(/<\/style/gi, '<\\/style');
  const styleTag = `<style data-source="${label}">\n${safeCss}\n</style>`;
  return html.replace(linkPattern, styleTag);
}

function stripRuntime(html) {
  let out = html;
  // Remove all script tags (external tags were already rendered by Chrome).
  out = out.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  out = out.replace(/<script\b[^>]*\/>/gi, '');
  // Remove inline event handlers left over from the interactive demo markup.
  out = out.replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*')/gi, '');
  out = out.replace(/\s+href\s*=\s*(?:"\s*javascript:[^"]*"|'\s*javascript:[^']*')/gi, '');
  // Remove empty runtime roots that only existed for live modal/toast rendering.
  out = out.replace(/<div id="modal-root"><\/div>\s*/gi, '');
  out = out.replace(/<div id="toast-root"><\/div>\s*/gi, '');
  return out;
}

function countMatches(html, re) {
  return (html.match(re) || []).length;
}

function validate(html) {
  const errors = [];
  const checks = {
    scriptTags: countMatches(html, /<script\b/gi),
    stylesheetLinks: countMatches(html, /<link\b[^>]*rel=["']?stylesheet/gi),
    iframes: countMatches(html, /<iframe\b/gi),
    inlineHandlers: countMatches(html, /\son[a-z]+\s*=/gi),
    styleTags: countMatches(html, /<style\b/gi),
    cssImports: countMatches(html, /@import\b/gi),
    cssExternalUrls: countMatches(html, /url\(\s*["']?(?:https?:|\/\/)/gi),
  };
  if (checks.scriptTags) errors.push('仍包含 <script> 标签');
  if (checks.stylesheetLinks) errors.push('仍包含外部 CSS <link>');
  if (checks.iframes) errors.push('仍包含 <iframe>');
  if (checks.inlineHandlers) errors.push('仍包含内联事件处理属性');
  if (checks.styleTags !== 2) errors.push(`期望 2 个内嵌 <style>，实际 ${checks.styleTags} 个`);
  if (checks.cssImports) errors.push('CSS 包含 @import');
  if (checks.cssExternalUrls) errors.push('CSS 包含外部 url()');
  return { checks, errors };
}

function main() {
  const chrome = findChrome();
  const componentsCss = readFileSync(path.join(stylesDir, 'components.css'), 'utf8');
  const libraryCss = readFileSync(path.join(stylesDir, 'library.css'), 'utf8');

  console.log(`[1/4] 使用浏览器渲染原始组件库：${sourceHtml}`);
  const rendered = renderWithChrome(chrome, sourceHtml, 1440);

  const renderedSections = countMatches(rendered, /<section class="cl-section"/g);
  const renderedItems = countMatches(rendered, /<div class="cl-item(?:\s[^"]*)?"/g);
  const renderedIcons = countMatches(rendered, /class="cl-icon-cell"/g);
  if (!renderedSections || !renderedItems) {
    throw new Error('渲染结果缺少组件内容，已中止导出');
  }

  console.log('[2/4] 内嵌 CSS 并移除 JavaScript 运行依赖');
  let html = rendered;
  html = inlineStylesheet(html, 'styles/components.css', componentsCss, 'styles/components.css');
  html = inlineStylesheet(html, 'styles/library.css', libraryCss, 'styles/library.css');
  html = stripRuntime(html);
  html = html.replace('<title>', '<!-- Figma static export · generated by scripts/export-figma-static.mjs · recommended viewport width: 1440px -->\n<title>');

  console.log('[3/4] 校验导出结果');
  const { checks, errors } = validate(html);
  const outSections = countMatches(html, /<section class="cl-section"/g);
  const outItems = countMatches(html, /<div class="cl-item(?:\s[^"]*)?"/g);
  const outIcons = countMatches(html, /class="cl-icon-cell"/g);
  const outSvg = countMatches(html, /<svg\b/g);
  if (outSections !== renderedSections) errors.push(`分类数量不一致：${outSections} / ${renderedSections}`);
  if (outItems !== renderedItems) errors.push(`组件展示项数量不一致：${outItems} / ${renderedItems}`);
  if (outIcons !== renderedIcons) errors.push(`图标数量不一致：${outIcons} / ${renderedIcons}`);

  if (errors.length) {
    throw new Error(`校验失败：\n- ${errors.join('\n- ')}`);
  }

  console.log(`[4/4] 写入 ${outFile}`);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, html, 'utf8');

  console.log('导出完成：');
  console.log(`  分类 sections: ${outSections}`);
  console.log(`  组件展示项 .cl-item: ${outItems}`);
  console.log(`  图标 .cl-icon-cell: ${outIcons}`);
  console.log(`  内联 SVG: ${outSvg}`);
  console.log(`  <style> 标签: ${checks.styleTags}`);
  console.log(`  <script> 标签: ${checks.scriptTags}`);
  console.log(`  外部 CSS <link>: ${checks.stylesheetLinks}`);
  console.log(`  文件大小: ${(Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)} KB`);
}

main();
