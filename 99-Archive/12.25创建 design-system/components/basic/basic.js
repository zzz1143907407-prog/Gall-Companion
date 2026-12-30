/*
 * Gall Companion — Basic Components behavior
 * Input · Checkbox · Radio · Switch · Badge · Tag · Chip
 * Depends on: ../../foundations/icons.js, ../core.js, core.css (basic.css)
 */
(function (global) {
  'use strict';

  var GCUI = global.GCUI;
  var el = GCUI.el;
  var iconSlot = function (name, opts) {
    var wrap = el('span', { class: 'gc-icon-slot', 'aria-hidden': 'true' });
    wrap.appendChild(GCUI.icon(name, opts || { size: '100%' }));
    return wrap;
  };

  function describedBy(ids) {
    var list = ids.filter(Boolean);
    return list.length ? list.join(' ') : null;
  }

  /* ---------- Field / Input ---------- */

  function syncDescribedBy(field, input) {
    if (!input) return;
    var helper = field.querySelector('.gc-field__helper');
    var error = field.querySelector('.gc-field__error');
    var ids = [];
    if (helper && helper.id && !helper.hidden) ids.push(helper.id);
    if (error && error.id && !error.hidden) ids.push(error.id);
    if (ids.length) input.setAttribute('aria-describedby', ids.join(' '));
    else input.removeAttribute('aria-describedby');
  }

  function setFieldState(field, state) {
    if (!field) return;
    var options = state || {};
    var input = field.querySelector('.gc-input');
    var helper = field.querySelector('.gc-field__helper');
    var error = field.querySelector('.gc-field__error');
    var errorText = field.querySelector('.gc-field__error-text');
    var wrap = field.querySelector('.gc-input-wrap');

    if (Object.prototype.hasOwnProperty.call(options, 'error')) {
      var hasError = Boolean(options.error);
      field.classList.toggle('is-error', hasError);
      if (error) {
        // Assign text before revealing the live region so assistive tech
        // announces the message when an error appears after invalid input.
        if (errorText && typeof options.error === 'string') errorText.textContent = options.error;
        error.hidden = !hasError;
      }
      if (input) {
        if (hasError) input.setAttribute('aria-invalid', 'true');
        else input.removeAttribute('aria-invalid');
      }
      if (helper) helper.hidden = hasError || options.hideHelper === true;
      syncDescribedBy(field, input);
    }
    if (Object.prototype.hasOwnProperty.call(options, 'helper') && helper) {
      helper.textContent = options.helper;
      helper.hidden = field.classList.contains('is-error') || options.helper === '';
      syncDescribedBy(field, input);
    }
    if (Object.prototype.hasOwnProperty.call(options, 'disabled')) {
      field.classList.toggle('is-disabled', Boolean(options.disabled));
      if (input) input.disabled = Boolean(options.disabled);
    }
    if (Object.prototype.hasOwnProperty.call(options, 'readOnly')) {
      field.classList.toggle('is-readonly', Boolean(options.readOnly));
      if (input) input.readOnly = Boolean(options.readOnly);
    }
    if (Object.prototype.hasOwnProperty.call(options, 'loading')) {
      field.classList.toggle('is-loading', Boolean(options.loading));
      if (wrap) {
        if (options.loading) wrap.setAttribute('aria-busy', 'true');
        else wrap.removeAttribute('aria-busy');
      }
    }
  }

  function createInput(options) {
    var opts = options || {};
    var id = opts.id || GCUI.nextId('gc-input');
    var helperId = opts.helper ? id + '-helper' : null;
    // The error node always exists so setFieldState() can reveal and announce
    // validation errors on fields that were created without an initial error.
    var errorId = id + '-error';
    var multiline = opts.variant === 'multiline' || opts.tag === 'textarea';
    var type = opts.type || (opts.variant === 'search' ? 'search' : opts.variant === 'numeric' ? 'text' : 'text');
    var inputMode = opts.inputMode || (opts.variant === 'numeric' ? 'decimal' : opts.variant === 'search' ? 'search' : null);

    var fieldClasses = ['gc-field', 'gc-field--text'];
    if (multiline) fieldClasses.push('gc-field--multiline');
    if (opts.error) fieldClasses.push('is-error');
    if (opts.disabled) fieldClasses.push('is-disabled');
    if (opts.readOnly) fieldClasses.push('is-readonly');
    if (opts.loading) fieldClasses.push('is-loading');
    if (opts.className) fieldClasses.push(opts.className);

    var field = el('div', { class: fieldClasses });

    if (opts.label) {
      var label = el('label', { class: 'gc-field__label', for: id }, opts.label);
      if (opts.optional) label.appendChild(el('span', { class: 'gc-field__optional' }, opts.optional));
      field.appendChild(label);
    }

    var wrap = el('div', { class: 'gc-input-wrap' });
    if (opts.loading) wrap.setAttribute('aria-busy', 'true');
    if (opts.leadingIcon) {
      var leading = iconSlot(opts.leadingIcon);
      leading.className = 'gc-input__icon';
      wrap.appendChild(leading);
    }

    var attrs = {
      class: 'gc-input',
      id: id,
      name: opts.name || id,
      type: multiline ? undefined : type,
      placeholder: opts.placeholder,
      value: opts.value == null ? undefined : String(opts.value),
      autocomplete: opts.autocomplete,
      inputmode: inputMode,
      min: opts.min,
      max: opts.max,
      step: opts.step,
      maxlength: opts.maxLength,
      minlength: opts.minLength,
      pattern: opts.pattern,
      rows: multiline ? (opts.rows || 3) : undefined,
      'aria-describedby': describedBy([helperId, opts.error ? errorId : null]),
      'aria-invalid': opts.error ? 'true' : null,
      disabled: Boolean(opts.disabled),
      readOnly: Boolean(opts.readOnly),
      required: Boolean(opts.required),
      enterkeyhint: opts.enterKeyHint,
      spellcheck: opts.spellcheck == null ? undefined : String(opts.spellcheck)
    };
    Object.keys(attrs).forEach(function (k) {
      if (attrs[k] === undefined || attrs[k] === null || attrs[k] === 'null') delete attrs[k];
    });
    var input = el(multiline ? 'textarea' : 'input', attrs);
    if (multiline && opts.value != null) input.value = String(opts.value);
    if (opts.onInput) input.addEventListener('input', opts.onInput);
    if (opts.onChange) input.addEventListener('change', opts.onChange);
    if (opts.onKeyDown) input.addEventListener('keydown', opts.onKeyDown);
    wrap.appendChild(input);

    if (opts.suffix) wrap.appendChild(el('span', { class: 'gc-input__suffix', 'aria-hidden': 'true' }, opts.suffix));
    if (opts.loading) wrap.appendChild(el('span', { class: 'gc-input__spinner gc-spinner', 'aria-hidden': 'true' }));

    if (opts.trailingAction) {
      var action = el('button', {
        class: 'gc-input__action',
        type: 'button',
        'aria-label': opts.trailingAction.ariaLabel || 'Input action',
        onClick: opts.trailingAction.onClick
      });
      action.appendChild(GCUI.icon(opts.trailingAction.icon || 'x', { size: 20 }));
      wrap.appendChild(action);
    }

    field.appendChild(wrap);

    if (opts.helper) {
      field.appendChild(el('p', { class: 'gc-field__helper', id: helperId }, opts.helper));
    }
    var err = el('p', { class: 'gc-field__error', id: errorId, role: 'alert', hidden: !opts.error });
    err.appendChild(GCUI.icon('alert-circle', { size: 16 }));
    err.appendChild(el('span', { class: 'gc-field__error-text' }, opts.error || ''));
    field.appendChild(err);

    field._gcInput = input;
    return field;
  }

  /* ---------- Choice controls ---------- */

  function createCheckbox(options) {
    var opts = options || {};
    var id = opts.id || GCUI.nextId('gc-checkbox');
    var messageId = (opts.helper || opts.error) ? id + '-message' : null;
    var wrapper = el('div', { class: 'gc-choice-field' + (opts.error ? ' is-error' : '') });
    var label = el('label', { class: 'gc-choice' });
    var control = el('span', { class: 'gc-choice__control' });
    var input = el('input', {
      class: 'gc-choice__input',
      type: 'checkbox',
      id: id,
      name: opts.name || id,
      value: opts.value == null ? undefined : String(opts.value),
      checked: Boolean(opts.checked),
      disabled: Boolean(opts.disabled),
      required: Boolean(opts.required),
      'aria-describedby': messageId,
      'aria-invalid': opts.error ? 'true' : null,
      onChange: opts.onChange
    });
    input.indeterminate = Boolean(opts.indeterminate);
    control.appendChild(input);
    var box = el('span', { class: 'gc-choice__box', 'aria-hidden': 'true' });
    var check = GCUI.icon('check', { className: 'gc-choice__icon gc-choice__icon--check' });
    var dash = GCUI.icon('minus', { className: 'gc-choice__icon gc-choice__icon--dash' });
    check.setAttribute('width', '14');
    check.setAttribute('height', '14');
    dash.setAttribute('width', '14');
    dash.setAttribute('height', '14');
    box.appendChild(check);
    box.appendChild(dash);
    control.appendChild(box);
    label.appendChild(control);
    label.appendChild(el('span', { class: 'gc-choice__content' }, el('span', { class: 'gc-choice__label' }, opts.label || '')));
    wrapper.appendChild(label);
    if (opts.helper || opts.error) {
      var message = el('p', { class: 'gc-choice__message', id: messageId, role: opts.error ? 'alert' : null });
      if (opts.error) message.appendChild(GCUI.icon('alert-circle', { size: 16 }));
      message.appendChild(el('span', null, opts.error || opts.helper));
      wrapper.appendChild(message);
    }
    wrapper._gcInput = input;
    return wrapper;
  }

  function createRadioGroup(options) {
    var opts = options || {};
    var name = opts.name || GCUI.nextId('gc-radio');
    var group = el('fieldset', {
      class: 'gc-choice-group' + (opts.horizontal ? ' gc-choice-group--horizontal' : '') + (opts.error ? ' is-error' : '')
    });
    if (opts.legend) group.appendChild(el('legend', { class: 'gc-choice-group__legend' }, opts.legend));
    var list = el('div', { class: 'gc-choice-group__options' });
    var errorId = opts.error ? name + '-error' : null;

    (opts.options || []).forEach(function (item, index) {
      var id = opts.idPrefix ? opts.idPrefix + '-' + item.value : name + '-' + (index + 1);
      if (index === 0 && errorId) id = id;
      var label = el('label', { class: 'gc-choice gc-radio' });
      var control = el('span', { class: 'gc-choice__control' });
      var input = el('input', {
        class: 'gc-choice__input',
        type: 'radio',
        id: id,
        name: name,
        value: String(item.value),
        checked: item.checked || item.value === opts.value,
        disabled: Boolean(item.disabled),
        'aria-describedby': errorId,
        'aria-invalid': opts.error ? 'true' : null,
        onChange: function (event) {
          if (opts.onChange) opts.onChange(event.target.value, event);
        }
      });
      control.appendChild(input);
      control.appendChild(el('span', { class: 'gc-choice__box', 'aria-hidden': 'true' }));
      label.appendChild(control);
      var content = el('span', { class: 'gc-choice__content' });
      content.appendChild(el('span', { class: 'gc-choice__label' }, item.label));
      if (item.helper) content.appendChild(el('span', { class: 'gc-choice__message' }, item.helper));
      label.appendChild(content);
      list.appendChild(label);
    });
    group.appendChild(list);
    if (opts.error) {
      var error = el('p', { class: 'gc-choice__message', id: errorId, role: 'alert' });
      error.appendChild(GCUI.icon('alert-circle', { size: 16 }));
      error.appendChild(el('span', null, opts.error));
      group.appendChild(error);
    }
    return group;
  }

  function createSwitch(options) {
    var opts = options || {};
    var id = opts.id || GCUI.nextId('gc-switch');
    var helperId = opts.helper ? id + '-helper' : null;
    var label = el('label', { class: 'gc-switch' });
    var control = el('span', { class: 'gc-switch__control' });
    var input = el('input', {
      class: 'gc-switch__input',
      type: 'checkbox',
      role: 'switch',
      id: id,
      name: opts.name || id,
      checked: Boolean(opts.checked),
      disabled: Boolean(opts.disabled),
      'aria-describedby': helperId,
      onChange: opts.onChange
    });
    control.appendChild(input);
    var track = el('span', { class: 'gc-switch__track', 'aria-hidden': 'true' }, el('span', { class: 'gc-switch__thumb' }));
    control.appendChild(track);
    label.appendChild(control);
    var content = el('span', { class: 'gc-switch__content' }, el('span', { class: 'gc-switch__label' }, opts.label || ''));
    if (opts.helper) content.appendChild(el('span', { class: 'gc-switch__helper', id: helperId }, opts.helper));
    label.appendChild(content);
    return label;
  }

  /* ---------- Labels ---------- */

  function createBadge(options) {
    var opts = options || {};
    var variant = opts.variant || 'neutral';
    var size = opts.size || 'md';
    var badge = el('span', { class: 'gc-badge gc-badge--' + variant + ' gc-badge--' + size });
    if (opts.dot) badge.appendChild(el('span', { class: 'gc-badge__dot', 'aria-hidden': 'true' }));
    if (opts.icon) {
      var wrap = el('span', { class: 'gc-badge__icon', 'aria-hidden': 'true' });
      wrap.appendChild(GCUI.icon(opts.icon, { size: 14 }));
      badge.appendChild(wrap);
    }
    badge.appendChild(el('span', { class: 'gc-badge__label' }, opts.label == null ? '' : opts.label));
    return badge;
  }

  function createTag(options) {
    var opts = options || {};
    var variant = opts.variant || 'neutral';
    var size = opts.size || 'md';
    var tag = el('span', { class: 'gc-tag gc-tag--' + variant + ' gc-tag--' + size });
    if (opts.icon) {
      var wrap = el('span', { class: 'gc-tag__icon', 'aria-hidden': 'true' });
      wrap.appendChild(GCUI.icon(opts.icon, { size: 14 }));
      tag.appendChild(wrap);
    }
    tag.appendChild(el('span', { class: 'gc-tag__label' }, opts.label == null ? '' : opts.label));
    return tag;
  }

  /* ---------- Chip ---------- */

  function createChip(options) {
    var opts = options || {};
    var size = opts.size === 'sm' ? 'sm' : 'md';
    var chip = el('button', {
      class: 'gc-chip gc-chip--' + size + (opts.forceState === 'pressed' ? ' is-selected' : ''),
      type: 'button',
      'aria-pressed': opts.pressed ? 'true' : 'false',
      disabled: Boolean(opts.disabled),
      'data-force-state': opts.forceState || null,
      onClick: function (event) {
        if (opts.disabled) return;
        var next = chip.getAttribute('aria-pressed') !== 'true';
        chip.setAttribute('aria-pressed', next ? 'true' : 'false');
        if (opts.onChange) opts.onChange(next, event, chip);
      }
    });
    if (opts.icon) {
      var icon = el('span', { class: 'gc-chip__icon', 'aria-hidden': 'true' });
      icon.appendChild(GCUI.icon(opts.icon, { size: 16 }));
      chip.appendChild(icon);
    }
    if (opts.showSelectedIcon !== false) {
      var selected = el('span', { class: 'gc-chip__selected-icon', 'aria-hidden': 'true' });
      selected.appendChild(GCUI.icon('check', { size: 16 }));
      chip.appendChild(selected);
    }
    chip.appendChild(el('span', { class: 'gc-chip__label' }, opts.label == null ? '' : opts.label));
    return chip;
  }

  function createRemovableChip(options) {
    var opts = options || {};
    var size = opts.size === 'sm' ? 'sm' : 'md';
    var chip = el('span', { class: 'gc-chip gc-chip--removable gc-chip--' + size });
    chip.appendChild(el('span', { class: 'gc-chip__label' }, opts.label == null ? '' : opts.label));
    var remove = el('button', {
      class: 'gc-chip__remove',
      type: 'button',
      'aria-label': opts.removeLabel || ('Remove ' + (opts.label || 'item')),
      onClick: function (event) {
        if (opts.onRemove) opts.onRemove(chip, event);
        else chip.remove();
      }
    });
    remove.appendChild(GCUI.icon('x', { size: 16 }));
    chip.appendChild(remove);
    return chip;
  }

  global.GCBasic = {
    createInput: createInput,
    setFieldState: setFieldState,
    createCheckbox: createCheckbox,
    createRadioGroup: createRadioGroup,
    createSwitch: createSwitch,
    createBadge: createBadge,
    createTag: createTag,
    createChip: createChip,
    createRemovableChip: createRemovableChip
  };
})(typeof window !== 'undefined' ? window : globalThis);
