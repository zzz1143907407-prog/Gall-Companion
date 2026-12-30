/*
 * Gall Companion — Composition Components behavior
 * Card · Tabs · Segmented Control · Progress · Dialog · Bottom Sheet · Toast · Inline Message
 * Load after icons.js, core.js, button.js, basic.js.
 */
(function (global) {
  'use strict';

  var GCUI = global.GCUI;
  var GCBasic = global.GCBasic;
  var GCButton = global.GCButton;
  var GCIcons = global.GCIcons;
  var el = GCUI.el;
  var nextId = GCUI.nextId;
  var SVG_NS_ATTRS = { xmlns: 'http://www.w3.org/2000/svg' };

  function appendContent(parent, content) {
    if (typeof content === 'function') content = content();
    if (content == null || content === false) return;
    GCUI.append(parent, content);
  }

  function iconNode(name, size) {
    return GCIcons.create(name, { size: size || 20 });
  }

  /* ---------- Card ---------- */

  function createCard(options) {
    var opts = options || {};
    var interactive = opts.variant === 'interactive';
    var tag = opts.tag || (interactive ? 'button' : 'article');
    var classes = [
      'gc-card',
      'gc-card--' + (opts.variant || 'standard'),
      'gc-card--padding-' + (opts.padding || 'md')
    ];
    if (opts.elevated) classes.push('gc-card--elevated');
    if (opts.selected) classes.push('is-selected');
    if (opts.disabled) classes.push('is-disabled');
    if (opts.className) classes.push(opts.className);

    var attrs = { class: classes.join(' ') };
    if (opts.id) attrs.id = opts.id;
    if (interactive && tag === 'button') attrs.type = 'button';
    if (interactive) {
      if (opts.disabled) attrs.disabled = true;
      if (opts.selected != null) attrs['aria-pressed'] = opts.selected ? 'true' : 'false';
      if (opts.forceState) attrs['data-force-state'] = opts.forceState;
    }
    if (opts.ariaLabel) attrs['aria-label'] = opts.ariaLabel;

    var card = el(tag, attrs);

    if (opts.eyebrow || opts.title || opts.description || opts.header) {
      var header = el('div', { class: 'gc-card__header' });
      if (opts.header) {
        appendContent(header, opts.header);
      } else {
        var heading = el('div', { class: 'gc-card__heading' });
        if (opts.eyebrow) heading.appendChild(el('p', { class: 'gc-card__eyebrow' }, opts.eyebrow));
        if (opts.title) heading.appendChild(el('h3', { class: 'gc-card__title' }, opts.title));
        if (opts.description) heading.appendChild(el('p', { class: 'gc-card__text' }, opts.description));
        header.appendChild(heading);
      }
      if (opts.headerAction) header.appendChild(opts.headerAction);
      card.appendChild(header);
    }

    if (opts.content) appendContent(card, opts.content);

    if (opts.footer) {
      var footer = el('div', { class: 'gc-card__footer' });
      appendContent(footer, opts.footer);
      card.appendChild(footer);
    }

    if (interactive && typeof opts.onClick === 'function') {
      card.addEventListener('click', function (event) {
        if (card.disabled) return;
        opts.onClick(event, card);
      });
    }
    return card;
  }

  /* ---------- Tabs ---------- */

  function createTabs(options) {
    var opts = options || {};
    var prefix = opts.id || nextId('gc-tabs');
    var tabs = (opts.tabs || []).slice();
    var selected = null;
    var root = el('div', { class: 'gc-tabs' + (opts.className ? ' ' + opts.className : ''), id: opts.id || null });
    var list = el('div', { class: 'gc-tabs__list', role: 'tablist', 'aria-label': opts.label || 'Tabs' });
    var panels = el('div', { class: 'gc-tabs__panels' });

    function select(id, moveFocus) {
      var target = tabs.find(function (tab) { return tab.id === id && !tab.disabled; });
      if (!target) return;
      selected = target.id;
      buttons.forEach(function (button) {
        var active = button.dataset.tabId === selected;
        button.setAttribute('aria-selected', active ? 'true' : 'false');
        button.tabIndex = active ? 0 : -1;
        if (active && moveFocus) button.focus();
      });
      panelNodes.forEach(function (panel) {
        var active = panel.dataset.tabId === selected;
        panel.hidden = !active;
      });
      if (typeof opts.onChange === 'function') opts.onChange(selected, target);
    }

    var buttons = [];
    var panelNodes = [];

    tabs.forEach(function (tab, index) {
      var tabId = prefix + '-tab-' + tab.id;
      var panelId = prefix + '-panel-' + tab.id;
      var button = el('button', {
        class: 'gc-tabs__tab',
        type: 'button',
        role: 'tab',
        id: tabId,
        'aria-controls': panelId,
        'aria-selected': 'false',
        tabindex: '-1',
        disabled: Boolean(tab.disabled),
        dataset: { tabId: tab.id },
        onClick: function () { select(tab.id, true); },
        onKeyDown: function (event) {
          var enabled = buttons.filter(function (b) { return !b.disabled; });
          var current = enabled.indexOf(button);
          var next = null;
          if (event.key === 'ArrowRight') next = enabled[(current + 1) % enabled.length];
          else if (event.key === 'ArrowLeft') next = enabled[(current - 1 + enabled.length) % enabled.length];
          else if (event.key === 'Home') next = enabled[0];
          else if (event.key === 'End') next = enabled[enabled.length - 1];
          if (next) {
            event.preventDefault();
            select(next.dataset.tabId, true);
          }
        }
      });
      if (tab.icon) button.appendChild(iconNode(tab.icon, 18));
      button.appendChild(el('span', null, tab.label));
      buttons.push(button);
      list.appendChild(button);

      var panel = el('div', {
        class: 'gc-tabs__panel',
        role: 'tabpanel',
        id: panelId,
        'aria-labelledby': tabId,
        tabindex: '0',
        hidden: true,
        dataset: { tabId: tab.id }
      });
      appendContent(panel, tab.panel);
      panelNodes.push(panel);
      panels.appendChild(panel);
    });

    root.appendChild(list);
    root.appendChild(panels);

    var initial = tabs.find(function (tab) { return tab.id === opts.selected && !tab.disabled; }) ||
      tabs.find(function (tab) { return !tab.disabled; });
    if (initial) select(initial.id, false);

    root._gcTabs = {
      select: function (id) { select(id, false); },
      getSelected: function () { return selected; }
    };
    return root;
  }

  /* ---------- Segmented control ---------- */

  function createSegmented(options) {
    var opts = options || {};
    var items = (opts.options || []).slice();
    var selected = null;
    var root = el('div', {
      class: 'gc-segmented' + (opts.className ? ' ' + opts.className : ''),
      role: 'radiogroup',
      'aria-label': opts.label || 'Options'
    });
    var buttons = [];

    function select(value, moveFocus, notify) {
      var target = items.find(function (item) { return String(item.value) === String(value) && !item.disabled; });
      if (!target) return;
      selected = String(target.value);
      buttons.forEach(function (button) {
        var active = button.dataset.value === selected;
        button.setAttribute('aria-checked', active ? 'true' : 'false');
        button.tabIndex = active ? 0 : -1;
        if (active && moveFocus) button.focus();
      });
      if (notify && typeof opts.onChange === 'function') opts.onChange(target.value, target);
    }

    items.forEach(function (item) {
      var value = String(item.value);
      var button = el('button', {
        class: 'gc-segmented__item',
        type: 'button',
        role: 'radio',
        'aria-checked': 'false',
        tabindex: '-1',
        disabled: Boolean(item.disabled),
        dataset: { value: value },
        onClick: function () { select(value, true, true); },
        onKeyDown: function (event) {
          var enabled = buttons.filter(function (b) { return !b.disabled; });
          var current = enabled.indexOf(button);
          var next = null;
          if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = enabled[(current + 1) % enabled.length];
          else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = enabled[(current - 1 + enabled.length) % enabled.length];
          else if (event.key === 'Home') next = enabled[0];
          else if (event.key === 'End') next = enabled[enabled.length - 1];
          if (next) {
            event.preventDefault();
            select(next.dataset.value, true, true);
          }
        }
      });
      if (item.icon) button.appendChild(iconNode(item.icon, 16));
      button.appendChild(el('span', null, item.label));
      buttons.push(button);
      root.appendChild(button);
    });

    var initial = items.find(function (item) { return String(item.value) === String(opts.value) && !item.disabled; }) ||
      items.find(function (item) { return !item.disabled; });
    if (initial) select(initial.value, false, false);

    root._gcSegmented = {
      select: function (value) { select(value, false, false); },
      getValue: function () { return selected; }
    };
    return root;
  }

  /* ---------- Progress ---------- */

  var progressState = new WeakMap();

  function formatNumber(value) {
    var number = Number(value);
    if (!isFinite(number)) return String(value == null ? '' : value);
    return number.toLocaleString('en-US', { maximumFractionDigits: 1 });
  }

  function createProgress(options) {
    var opts = options || {};
    var indeterminate = Boolean(opts.indeterminate);
    var hasTarget = !indeterminate && opts.hasTarget !== false && opts.max != null && opts.max > 0;
    var tone = opts.tone || 'brand';
    var size = opts.size === 'compact' ? 'compact' : 'default';
    var root = el('div', {
      class: 'gc-progress gc-progress--' + tone + ' gc-progress--' + size +
        (indeterminate ? ' gc-progress--indeterminate' : '') +
        (opts.className ? ' ' + opts.className : '')
    });
    var header = el('div', { class: 'gc-progress__header' });
    var labelNode = el('p', { class: 'gc-progress__label' }, opts.label || '');
    var valueNode = el('span', { class: 'gc-progress__value' });
    header.appendChild(labelNode);
    header.appendChild(valueNode);
    root.appendChild(header);

    var track = null;
    var fill = null;
    // A measurable target (or an explicit loading state) is required before a
    // progress bar is shown; otherwise only the measured value is presented.
    if (!opts.hideTrack && (indeterminate || hasTarget)) {
      track = el('div', { class: 'gc-progress__track' });
      fill = el('span', { class: 'gc-progress__fill' });
      track.appendChild(fill);
      root.appendChild(track);
    }
    var helper = el('p', { class: 'gc-progress__helper', hidden: true });
    root.appendChild(helper);

    function apply(next) {
      var state = Object.assign({}, opts, next || {});
      var isIndeterminate = Boolean(state.indeterminate);
      var target = !isIndeterminate && state.hasTarget !== false && state.max > 0;
      var value = Number(state.value) || 0;
      var max = Number(state.max) || 0;
      var isOver = target && value > max;
      var percent = target ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
      var unit = state.unit ? ' ' + state.unit : '';
      var display;
      if (state.valueText != null) display = state.valueText;
      else if (isIndeterminate) display = '';
      else if (target) display = formatNumber(value) + unit + ' / ' + formatNumber(max) + unit;
      else display = formatNumber(value) + unit;

      labelNode.textContent = state.label || '';
      valueNode.textContent = display;
      root.dataset.over = isOver ? 'true' : 'false';
      if (fill) {
        fill.style.width = isIndeterminate ? '' : (target ? percent.toFixed(2) + '%' : '0%');
      }
      if (!track) {
        // No target and no track: keep the measured value without a misleading bar.
      } else {
        if (isIndeterminate) {
          track.removeAttribute('aria-valuemin');
          track.removeAttribute('aria-valuemax');
          track.removeAttribute('aria-valuenow');
          track.setAttribute('aria-valuetext', state.loadingText || 'In progress');
          track.setAttribute('aria-busy', 'true');
        } else if (target) {
          track.setAttribute('aria-valuemin', '0');
          track.setAttribute('aria-valuemax', String(max));
          // Keep aria-valuenow inside [0, max]; aria-valuetext still exposes the
          // true above-target value, matching the visible numeric label.
          track.setAttribute('aria-valuenow', String(Math.min(value, max)));
          track.setAttribute('aria-valuetext', state.valueText ||
            (formatNumber(value) + unit + ' of ' + formatNumber(max) + unit + (isOver ? ', above target' : '')));
          track.removeAttribute('aria-busy');
        } else {
          track.setAttribute('role', 'presentation');
          track.setAttribute('aria-hidden', 'true');
          track.removeAttribute('aria-valuemin');
          track.removeAttribute('aria-valuemax');
          track.removeAttribute('aria-valuenow');
          track.removeAttribute('aria-valuetext');
        }
      }
      var helperText = state.helper || '';
      if (isOver && state.overText !== '') {
        var overText = state.overText || 'Above target — actual value shown.';
        helperText = helperText ? helperText + ' ' + overText : overText;
      }
      helper.textContent = helperText;
      helper.hidden = !helperText;
      helper.classList.toggle('gc-progress__helper--over', isOver);
      if (root._gcProgress) root._gcProgress.state = state;
    }

    // Role goes on the track only when a track exists; otherwise the root is a group.
    if (track) {
      track.setAttribute('role', 'progressbar');
      track.setAttribute('aria-label', opts.ariaLabel || opts.label || 'Progress');
    } else {
      root.setAttribute('role', 'group');
      root.setAttribute('aria-label', opts.ariaLabel || opts.label || 'Nutrition value');
    }
    root._gcProgress = { state: opts };
    apply(opts);
    return root;
  }

  function updateProgress(root, next) {
    if (!root || !root._gcProgress) return;
    // Re-run the same update path by rebuilding through stored reference.
    var state = Object.assign({}, root._gcProgress.state, next || {});
    var fresh = createProgress(state);
    root.replaceWith(fresh);
    return fresh;
  }

  /* ---------- Dialog & Bottom Sheet (native <dialog>) ---------- */

  function buildModal(kind, options) {
    var opts = options || {};
    var prefix = opts.id || nextId('gc-' + kind);
    var titleId = prefix + '-title';
    var descId = opts.description ? prefix + '-desc' : null;
    var bodyId = prefix + '-body';
    var reducer = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
    var closing = false;
    var closeTimer = null;
    var closedNotified = false;
    var controller;

    var dialog = el('dialog', {
      class: (kind === 'sheet' ? 'gc-sheet' : 'gc-dialog') + (opts.className ? ' ' + opts.className : ''),
      'aria-labelledby': opts.title ? titleId : null,
      'aria-describedby': descId,
      id: prefix
    });

    var closeBtn = GCButton.create({
      variant: 'tertiary',
      size: 'sm',
      iconOnly: true,
      leadingIcon: GCIcons.svg('x', { size: 20 }),
      ariaLabel: opts.closeLabel || (kind === 'sheet' ? 'Close sheet' : 'Close dialog'),
      className: kind === 'sheet' ? 'gc-sheet__close' : 'gc-dialog__close',
      onClick: function () { controller.close('dismiss'); }
    });

    var header = el('div', { class: kind === 'sheet' ? 'gc-sheet__header' : 'gc-dialog__header' });
    var heading = el('div', { class: kind === 'sheet' ? 'gc-sheet__heading' : 'gc-dialog__heading' });
    if (opts.title) {
      heading.appendChild(el(kind === 'sheet' ? 'h2' : 'h2', {
        class: kind === 'sheet' ? 'gc-sheet__title' : 'gc-dialog__title',
        id: titleId
      }, opts.title));
    }
    if (opts.description) {
      heading.appendChild(el('p', {
        class: kind === 'sheet' ? 'gc-sheet__description' : 'gc-dialog__description',
        id: descId
      }, opts.description));
    }
    header.appendChild(heading);
    header.appendChild(closeBtn);
    dialog.appendChild(header);

    var body = el('div', {
      class: kind === 'sheet' ? 'gc-sheet__body' : 'gc-dialog__body',
      id: bodyId
    });
    dialog.appendChild(body);

    var footer = null;
    if (opts.actions && opts.actions.length) {
      footer = el('div', { class: kind === 'sheet' ? 'gc-sheet__footer' : 'gc-dialog__footer' });
      opts.actions.forEach(function (action) {
        var button = GCButton.create({
          variant: action.variant || 'secondary',
          size: action.size || 'md',
          label: action.label,
          leadingIcon: action.icon ? GCIcons.svg(action.icon, { size: 20 }) : null,
          className: action.className || '',
          ariaLabel: action.ariaLabel || null,
          onClick: function (event) {
            if (typeof action.onClick === 'function') action.onClick(event, controller);
            if (action.dismiss !== false && !action.keepOpen) controller.close(action.value || action.label);
          }
        });
        footer.appendChild(button);
      });
      dialog.appendChild(footer);
    }

    function notifyClosed() {
      if (closedNotified) return;
      closedNotified = true;
      if (typeof opts.onClose === 'function') opts.onClose(controller, dialog.returnValue);
    }

    function finishClose(returnValue) {
      if (closeTimer) global.clearTimeout(closeTimer);
      closeTimer = null;
      closing = false;
      dialog.classList.remove('is-closing');
      if (dialog.open) dialog.close(returnValue || '');
      // Native dialog.close() queues the "close" event asynchronously and some
      // environments (e.g. throttled/headless pages) can defer that task.
      // Notifying here keeps consumer cleanup/focus restoration deterministic;
      // notifyClosed() is idempotent so the native event is still safe to keep.
      notifyClosed();
    }

    function close(returnValue) {
      if (!dialog.open || closing) return;
      closing = true;
      if (reducer.matches) {
        finishClose(returnValue);
        return;
      }
      dialog.classList.add('is-closing');
      closeTimer = global.setTimeout(function () { finishClose(returnValue); }, 190);
    }

    function open() {
      if (dialog.open) return;
      if (closeTimer) global.clearTimeout(closeTimer);
      closeTimer = null;
      closing = false;
      closedNotified = false;
      dialog.classList.remove('is-closing');
      // Refresh dynamic body before each opening.
      body.replaceChildren();
      appendContent(body, opts.body);
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      if (opts.initialFocus) {
        var focusTarget = typeof opts.initialFocus === 'string'
          ? dialog.querySelector(opts.initialFocus)
          : opts.initialFocus;
        if (focusTarget && typeof focusTarget.focus === 'function') focusTarget.focus();
      }
      if (typeof opts.onOpen === 'function') opts.onOpen(controller);
    }

    dialog.addEventListener('cancel', function (event) {
      event.preventDefault();
      if (opts.dismissible === false) return;
      close('escape');
    });

    dialog.addEventListener('click', function (event) {
      if (event.target !== dialog || opts.dismissible === false) return;
      // Backdrop click on the dialog element itself.
      close('backdrop');
    });

    dialog.addEventListener('close', function () {
      if (closeTimer) global.clearTimeout(closeTimer);
      closeTimer = null;
      dialog.classList.remove('is-closing');
      closing = false;
      notifyClosed();
    });

    controller = {
      element: dialog,
      open: open,
      close: close,
      isOpen: function () { return dialog.open; }
    };

    if (opts.mount !== false) document.body.appendChild(dialog);
    return controller;
  }

  function createDialog(options) { return buildModal('dialog', options); }
  function createBottomSheet(options) { return buildModal('sheet', options); }

  /* ---------- Toast ---------- */

  function createToaster(options) {
    var opts = options || {};
    var region = el('div', { class: 'gc-toast-region' });
    var live = el('div', { role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' });
    region.appendChild(live);
    var current = null;
    var timer = null;
    var remaining = 0;
    var startedAt = 0;
    var paused = false;
    var leaving = false;

    function clearTimer() {
      if (timer) global.clearTimeout(timer);
      timer = null;
    }

    function removeNow() {
      clearTimer();
      live.replaceChildren();
      current = null;
      paused = false;
      leaving = false;
    }

    function hide() {
      if (!current || leaving) return;
      leaving = true;
      clearTimer();
      var toast = current;
      toast.classList.add('is-leaving');
      var delay = (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 0 : 190;
      timer = global.setTimeout(function () { removeNow(); }, delay);
    }

    function startTimer() {
      if (remaining <= 0) return;
      startedAt = Date.now();
      timer = global.setTimeout(function () { hide(); }, remaining);
    }

    function pause() {
      if (!current || leaving || paused) return;
      paused = true;
      clearTimer();
      remaining -= Date.now() - startedAt;
    }

    function resume() {
      if (!current || leaving || !paused) return;
      paused = false;
      startTimer();
    }

    function show(message, toastOptions) {
      var opts2 = toastOptions || {};
      removeNow();
      var tone = opts2.tone || 'info';
      var iconName = opts2.icon || ({ success: 'check-circle', warning: 'alert-circle', error: 'x-circle' }[tone] || 'info');
      var toast = el('div', { class: 'gc-toast gc-toast--' + tone });
      var iconWrap = el('span', { class: 'gc-toast__icon', 'aria-hidden': 'true' });
      iconWrap.appendChild(iconNode(iconName, 20));
      toast.appendChild(iconWrap);
      toast.appendChild(el('p', { class: 'gc-toast__message' }, message));

      if (opts2.actionLabel && typeof opts2.onAction === 'function') {
        var actionBtn = GCButton.create({
          variant: 'secondary',
          size: 'sm',
          label: opts2.actionLabel,
          className: 'gc-toast__action',
          onClick: function (event) {
            opts2.onAction(event);
            hide();
          }
        });
        toast.appendChild(actionBtn);
      }

      var closeBtn = el('button', {
        class: 'gc-toast__close',
        type: 'button',
        'aria-label': opts2.closeLabel || 'Dismiss notification',
        onClick: hide
      });
      closeBtn.appendChild(iconNode('x', 20));
      toast.appendChild(closeBtn);

      live.appendChild(toast);
      current = toast;
      remaining = opts2.duration == null ? 5000 : Number(opts2.duration);
      paused = false;
      leaving = false;
      toast.addEventListener('mouseenter', pause);
      toast.addEventListener('mouseleave', resume);
      toast.addEventListener('focusin', pause);
      toast.addEventListener('focusout', function (event) {
        if (!toast.contains(event.relatedTarget)) resume();
      });
      if (remaining > 0) startTimer();
      return toast;
    }

    var mountTarget = opts.container || document.body;
    mountTarget.appendChild(region);
    return { region: region, show: show, hide: function () { if (current) hide(); } };
  }

  /* ---------- Inline Message ---------- */

  function createInlineMessage(options) {
    var opts = options || {};
    var variant = opts.variant || 'info';
    var defaultIcons = { info: 'info', success: 'check-circle', warning: 'alert-circle', error: 'x-circle' };
    var root = el('div', {
      class: 'gc-inline-message gc-inline-message--' + variant + (opts.className ? ' ' + opts.className : ''),
      role: variant === 'error' ? 'alert' : (opts.role || 'status')
    });
    var iconWrap = el('span', { class: 'gc-inline-message__icon', 'aria-hidden': 'true' });
    iconWrap.appendChild(iconNode(opts.icon || defaultIcons[variant] || 'info', 20));
    root.appendChild(iconWrap);

    var content = el('div', { class: 'gc-inline-message__content' });
    if (opts.title) content.appendChild(el('p', { class: 'gc-inline-message__title' }, opts.title));
    if (opts.message) {
      var messageNode = el('p', { class: 'gc-inline-message__text' });
      appendContent(messageNode, opts.message);
      content.appendChild(messageNode);
    }
    if (opts.actionLabel) {
      var actions = el('div', { class: 'gc-inline-message__actions' });
      actions.appendChild(GCButton.create({
        variant: 'tertiary',
        size: 'sm',
        label: opts.actionLabel,
        trailingIcon: opts.actionIcon ? GCIcons.svg(opts.actionIcon, { size: 16 }) : null,
        onClick: opts.onAction || function () {}
      }));
      content.appendChild(actions);
    }
    root.appendChild(content);

    if (opts.dismissible) {
      root.appendChild(GCButton.create({
        variant: 'tertiary',
        size: 'sm',
        iconOnly: true,
        leadingIcon: GCIcons.svg('x', { size: 18 }),
        ariaLabel: opts.dismissLabel || 'Dismiss message',
        className: 'gc-inline-message__dismiss',
        onClick: function (event) {
          if (typeof opts.onDismiss === 'function') opts.onDismiss(event);
          root.remove();
        }
      }));
    }
    return root;
  }

  global.GCComposition = {
    createCard: createCard,
    createTabs: createTabs,
    createSegmented: createSegmented,
    createProgress: createProgress,
    updateProgress: updateProgress,
    createDialog: createDialog,
    createBottomSheet: createBottomSheet,
    createToaster: createToaster,
    createInlineMessage: createInlineMessage
  };
})(typeof window !== 'undefined' ? window : globalThis);
