/*
 * Gall Companion — Button behavior helper
 * Vanilla JS, no dependencies. Reusable with button.css and tokens.css.
 *
 * API:
 *   GCButton.create(options) -> HTMLButtonElement
 *   GCButton.setLoading(button, isLoading)
 *
 * Notes:
 * - Icons passed to create() are trusted SVG markup strings or DOM nodes supplied
 *   by the consuming page/icon system. They are wrapped with aria-hidden="true".
 * - setLoading() keeps keyboard focus on the button, blocks duplicate activation
 *   with capture-phase prevention, and exposes aria-busy + aria-disabled.
 * - For icon-only buttons, always provide ariaLabel (or label).
 */
(function (global) {
  'use strict';

  const VARIANTS = ['primary', 'secondary', 'tertiary', 'destructive'];
  const SIZES = ['sm', 'md', 'lg'];
  const loadingState = new WeakMap();

  function blockClicksWhileLoading(event) {
    const button = event.currentTarget;
    if (button && button.classList.contains('is-loading')) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }

  function appendIcon(button, icon, position) {
    if (!icon) return;

    const wrapper = document.createElement('span');
    wrapper.className = 'gc-button__icon gc-button__icon--' + position;
    wrapper.setAttribute('aria-hidden', 'true');

    if (typeof icon === 'string') {
      wrapper.innerHTML = icon;
    } else if (icon instanceof Node) {
      wrapper.appendChild(icon);
    } else {
      return;
    }

    button.appendChild(wrapper);
  }

  function ensureSpinner(button) {
    let spinner = button.querySelector(':scope > .gc-button__spinner');
    if (!spinner) {
      spinner = document.createElement('span');
      spinner.className = 'gc-button__spinner';
      spinner.setAttribute('aria-hidden', 'true');
      button.prepend(spinner);
    }
    return spinner;
  }

  function removeSpinner(button) {
    const spinner = button.querySelector(':scope > .gc-button__spinner');
    if (spinner) spinner.remove();
  }

  function create(options) {
    const opts = options || {};
    const variant = VARIANTS.includes(opts.variant) ? opts.variant : 'primary';
    const size = SIZES.includes(opts.size) ? opts.size : 'md';
    const iconOnly = Boolean(opts.iconOnly);
    const labelText = opts.label == null ? '' : String(opts.label);

    const button = document.createElement('button');
    button.type = opts.type || 'button';
    button.className = [
      'gc-button',
      'gc-button--' + variant,
      'gc-button--' + size,
      iconOnly ? 'gc-button--icon-only' : '',
      opts.emphasis ? 'gc-button--emphasis' : '',
      opts.className || ''
    ].filter(Boolean).join(' ');

    if (opts.id) button.id = String(opts.id);
    if (opts.name) button.name = String(opts.name);
    if (opts.value != null) button.value = String(opts.value);

    if (opts.ariaLabel) {
      button.setAttribute('aria-label', String(opts.ariaLabel));
    } else if (iconOnly) {
      // An icon-only button must have an accessible name.
      button.setAttribute('aria-label', labelText || 'Button');
    }

    if (opts.title) button.title = String(opts.title);

    if (opts.leadingIcon) appendIcon(button, opts.leadingIcon, 'leading');

    if (!iconOnly) {
      const label = document.createElement('span');
      label.className = 'gc-button__label';
      label.textContent = labelText;
      button.appendChild(label);
    }

    if (!iconOnly && opts.trailingIcon) {
      appendIcon(button, opts.trailingIcon, 'trailing');
    }

    if (opts.forceState) {
      button.setAttribute('data-force-state', String(opts.forceState));
    }

    if (typeof opts.onClick === 'function') {
      button.addEventListener('click', opts.onClick);
    }

    if (opts.disabled) {
      button.disabled = true;
    }

    if (opts.loading) {
      setLoading(button, true);
    }

    return button;
  }

  function setLoading(button, isLoading) {
    if (!button) return;

    if (!isLoading) {
      const previous = loadingState.get(button);
      if (!previous) return;

      button.classList.remove('is-loading');
      button.removeEventListener('click', blockClicksWhileLoading, true);

      if (previous.ariaBusy == null) {
        button.removeAttribute('aria-busy');
      } else {
        button.setAttribute('aria-busy', previous.ariaBusy);
      }

      if (previous.ariaDisabled == null) {
        button.removeAttribute('aria-disabled');
      } else {
        button.setAttribute('aria-disabled', previous.ariaDisabled);
      }

      button.disabled = previous.disabled;
      button.style.minWidth = previous.minWidth;
      removeSpinner(button);
      loadingState.delete(button);
      return;
    }

    if (loadingState.has(button)) return;
    if (button.disabled || button.getAttribute('aria-disabled') === 'true') return;

    const rect = button.getBoundingClientRect();
    loadingState.set(button, {
      disabled: button.disabled,
      ariaDisabled: button.getAttribute('aria-disabled'),
      ariaBusy: button.getAttribute('aria-busy'),
      minWidth: button.style.minWidth
    });

    // Prevent layout jump while the spinner replaces the icon/label width.
    if (rect.width > 0) {
      button.style.minWidth = Math.ceil(rect.width) + 'px';
    }

    ensureSpinner(button);
    button.classList.add('is-loading');
    button.setAttribute('aria-busy', 'true');
    button.setAttribute('aria-disabled', 'true');
    button.addEventListener('click', blockClicksWhileLoading, true);
  }

  global.GCButton = {
    create,
    setLoading,
    VARIANTS,
    SIZES
  };
})(typeof window !== 'undefined' ? window : globalThis);
