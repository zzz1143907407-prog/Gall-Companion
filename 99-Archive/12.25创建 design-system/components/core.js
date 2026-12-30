/*
 * Gall Companion — Component Core
 * Tiny shared DOM helpers for the vanilla component factories. Not a framework.
 * Load order: tokens.css / icons.js / core.js / button.js / basic.js / composition.js / business.js
 */
(function (global) {
  'use strict';

  var GCUI = global.GCUI = global.GCUI || {};
  var idCounter = 0;
  var BOOL_PROPS = ['disabled', 'checked', 'readOnly', 'required', 'hidden', 'indeterminate', 'selected'];

  function nextId(prefix) {
    idCounter += 1;
    return (prefix || 'gc') + '-' + idCounter;
  }

  function append(parent, children) {
    if (children == null || children === false || children === true) return;
    if (Array.isArray(children)) {
      children.forEach(function (child) { append(parent, child); });
      return;
    }
    if (children instanceof Node) {
      parent.appendChild(children);
      return;
    }
    parent.appendChild(document.createTextNode(String(children)));
  }

  function el(tag, props) {
    var node = document.createElement(tag);
    var options = props || {};
    Object.keys(options).forEach(function (key) {
      var value = options[key];
      if (value == null || key === 'children') return;
      if (key === 'class') {
        node.className = Array.isArray(value) ? value.filter(Boolean).join(' ') : String(value || '');
      } else if (key === 'text') {
        node.textContent = String(value);
      } else if (key === 'html') {
        node.innerHTML = String(value);
      } else if (key === 'style' && typeof value === 'object') {
        Object.keys(value).forEach(function (prop) { node.style.setProperty(prop, value[prop]); });
      } else if (key === 'dataset' && typeof value === 'object') {
        Object.keys(value).forEach(function (prop) { node.dataset[prop] = value[prop]; });
      } else if (key.indexOf('on') === 0 && typeof value === 'function') {
        node.addEventListener(key.slice(2).toLowerCase(), value);
      } else if (BOOL_PROPS.indexOf(key) !== -1) {
        node[key] = Boolean(value);
      } else if (key === 'value') {
        node.value = value;
      } else if (value === false) {
        return;
      } else if (value === true) {
        node.setAttribute(key, key.indexOf('aria-') === 0 ? 'true' : '');
      } else {
        node.setAttribute(key, String(value));
      }
    });
    for (var i = 2; i < arguments.length; i += 1) append(node, arguments[i]);
    return node;
  }

  function icon(name, opts) {
    if (global.GCIcons) return global.GCIcons.create(name, opts || {});
    var span = document.createElement('span');
    span.setAttribute('aria-hidden', 'true');
    return span;
  }

  function replace(target, node) {
    if (!target) return node;
    target.replaceChildren(node);
    return node;
  }

  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  GCUI.nextId = nextId;
  GCUI.el = el;
  GCUI.append = append;
  GCUI.icon = icon;
  GCUI.replace = replace;
  GCUI.escapeHTML = escapeHTML;
})(typeof window !== 'undefined' ? window : globalThis);
