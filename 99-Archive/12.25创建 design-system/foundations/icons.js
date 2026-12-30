/*
 * Gall Companion — Soft Rounded Organic Icon Set
 * ../../DESIGN.md §7: 24px grid, 1.8px rounded stroke, currentColor.
 * Dependency-free reusable helper: GCIcons.create(name, options), GCIcons.hydrate(root).
 */
(function (global) {
  'use strict';

  var ICONS = {
    home: '<path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-5.5h5V20"/>',
    diary: '<rect x="3" y="5" width="18" height="16" rx="4"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="M8 14h3M8 17h6"/>',
    scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M7.5 12h9"/>',
    community: '<path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20"/><circle cx="10" cy="8" r="3.5"/><path d="M20 20v-1.5a3.5 3.5 0 0 0-2.5-3.35"/><path d="M15.5 5.2a3.5 3.5 0 0 1 0 5.6"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/>',
    flame: '<path d="M12 3c1.4 3 5.5 5.1 5.5 9.6a5.5 5.5 0 0 1-11 0c0-2 1-3.6 2.2-4.7 0 2 1 3 2 3C10.7 8 11 5.6 12 3Z"/>',
    droplet: '<path d="M12 3.5c3 3.6 5.5 6.3 5.5 10a5.5 5.5 0 0 1-11 0c0-3.7 2.5-6.4 5.5-10Z"/>',
    activity: '<path d="M3 12h4l2.2-5 4 10 2-5H21"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-4 14-11 14-2 0-3-1-3-3Z"/><path d="M5 19c3-5 7-8 11-9.5"/>',
    wheat: '<path d="M12 3v18"/><path d="M12 7.5c-2.4 0-4-1.5-4-4 2.4 0 4 1.5 4 4Zm0 0c2.4 0 4-1.5 4-4-2.4 0-4 1.5-4 4Zm0 5.5c-2.4 0-4-1.5-4-4 2.4 0 4 1.5 4 4Zm0 0c2.4 0 4-1.5 4-4-2.4 0-4 1.5-4 4Z"/>',
    scale: '<rect x="4" y="3" width="16" height="18" rx="4"/><path d="M8 8h8"/><path d="M8.5 15a3.5 3.5 0 0 1 7 0"/><path d="M12 15l1.8-2.2"/>',
    camera: '<path d="M4 8.5h3l1.4-2h7.2L17 8.5h3a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1Z"/><circle cx="12" cy="14" r="3.5"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="4"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/>',
    bluetooth: '<path d="m7 7 10 10-5 4V3l5 4L7 17"/>',
    battery: '<rect x="3" y="8" width="16" height="8" rx="2.5"/><path d="M21 11v2"/><path d="M6 11v2h4v-2Z"/>',
    refresh: '<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M6.1 8.5A7 7 0 0 1 18.5 8L20 12M4 12l1.5 4a7 7 0 0 0 12.4-.5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8 12.2 2.8 2.8L16.2 9.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    'x-circle': '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
    'alert-circle': '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.2"/><path d="M12 16.3h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.2"/><path d="M12 7.7h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    'chevron-left': '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
    'chevron-right': '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
    'arrow-right': '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
    more: '<circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
    heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.5 4.5 0 0 1 12 6.7 4.5 4.5 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z"/>',
    message: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5Z"/>',
    bookmark: '<path d="M6.5 4h11v17l-5.5-3.8L6.5 21Z"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="17.5" cy="5.5" r="2.5"/><circle cx="17.5" cy="18.5" r="2.5"/><path d="m8.3 10.8 7-4M8.3 13.2l7 4"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    edit: '<path d="M4 20h4l10.5-10.5a2.2 2.2 0 0 0-3.1-3.1L5 17Z"/><path d="m13.8 7.2 3 3"/>',
    sparkles: '<path d="M12 3.5 13.7 8l4.5 1.7-4.5 1.7L12 16l-1.7-4.6L5.8 9.7 10.3 8Z"/><path d="M18.5 14.5 19.5 17l2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.3l3.3 2"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    trash: '<path d="M4.5 7h15M9 7V4.5h6V7M6.5 7l.8 12.5h9.4L17.5 7"/><path d="M10 11v5M14 11v5"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="3"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="4"/><path d="m4 8 8 5 8-5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18"/>',
    bell: '<path d="M6 16.5h12l-1.5-2.2V10a4.5 4.5 0 0 0-9 0v4.3Z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.2a2.6 2.6 0 1 1 3.8 2.4c-.9.5-1.4 1-1.4 2"/><path d="M12 16.8h.01"/>',
    food: '<path d="M12 7c0-2.5 1.8-4.2 4.2-4.2 0 2.4-1.7 4.2-4.2 4.2Z"/><path d="M12 7C8.5 5.5 4 7.8 4 12.5 4 17 7.2 21 12 21s8-4 8-8.5c0-3.3-2.2-5.4-4.6-5.5"/>',
    utensils: '<path d="M6 3v7a2.5 2.5 0 0 0 5 0V3M8.5 12.5V21"/><path d="M17 3c-2 2-2.5 4.5-2.5 7.5H17V3Zm0 7.5V21"/>',
    bowl: '<path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0Z"/><path d="M8 8.5c0-1.8 1-2.7 2-3.5M13 8.5c0-1.8 1-2.7 2-3.5"/>'
  };

  function svgMarkup(name, size, strokeWidth, className) {
    var body = ICONS[name] || ICONS.info;
    /* Accept either svg(name, 20, 1.8, 'cls') or svg(name, { size, strokeWidth, className }). */
    if (size && typeof size === 'object') {
      var options = size;
      size = options.size;
      strokeWidth = options.strokeWidth;
      className = options.className;
    }
    var resolvedSize = size == null ? 24 : size;
    var stroke = strokeWidth == null ? 1.8 : strokeWidth;
    var cls = className ? ' class="gc-icon-svg ' + className + '"' : ' class="gc-icon-svg"';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="' + resolvedSize +
      '" height="' + resolvedSize + '" fill="none" stroke="currentColor" stroke-width="' + stroke +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"' + cls + '>' +
      body + '</svg>';
  }

  function create(name, options) {
    var opts = options || {};
    var tpl = document.createElement('template');
    tpl.innerHTML = svgMarkup(name, opts.size, opts.strokeWidth, opts.className);
    return tpl.content.firstElementChild;
  }

  function hydrate(root) {
    var scope = root || document;
    scope.querySelectorAll('[data-gc-icon]').forEach(function (slot) {
      if (slot.dataset.iconReady === 'true') return;
      slot.innerHTML = svgMarkup(slot.dataset.gcIcon, '100%', slot.dataset.iconStroke || 1.8);
      slot.dataset.iconReady = 'true';
      if (!slot.hasAttribute('aria-hidden')) slot.setAttribute('aria-hidden', 'true');
    });
  }

  global.GCIcons = {
    names: Object.keys(ICONS),
    has: function (name) { return Object.prototype.hasOwnProperty.call(ICONS, name); },
    svg: svgMarkup,
    create: create,
    hydrate: hydrate
  };
})(typeof window !== 'undefined' ? window : globalThis);
