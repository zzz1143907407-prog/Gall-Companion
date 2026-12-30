/*
 * Gall Companion — Button Showcase behavior
 * Vanilla JS only. No build step or dependencies.
 */
(function () {
  'use strict';

  const ICONS = {
    check: '<path d="M20 6L9 17l-5-5"/>',
    scan: '<path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2"/><path d="M7 12h10"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    more: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>'
  };

  function icon(name) {
    const markup = ICONS[name] || ICONS.more;
    return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true" focusable="false">' + markup + '</svg>';
  }

  function hydrateIcons(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-icon]').forEach(function (slot) {
      if (slot.dataset.iconReady === 'true') return;
      slot.innerHTML = icon(slot.dataset.icon);
      slot.dataset.iconReady = 'true';
    });
  }

  /* ---------- Demo feedback ---------- */

  const toast = document.getElementById('demo-toast');
  const toastText = document.getElementById('demo-toast-text');
  const srStatus = document.getElementById('sr-status');
  let toastTimer = null;
  let srTimer = null;

  function showToast(message) {
    if (!toast || !toastText) return;
    window.clearTimeout(toastTimer);
    toastText.textContent = message;
    toast.hidden = false;
    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
    }, 2400);
  }

  function announce(message) {
    showToast(message);
    if (!srStatus) return;
    window.clearTimeout(srTimer);
    srStatus.textContent = '';
    srTimer = window.setTimeout(function () {
      srStatus.textContent = message;
    }, 40);
  }

  document.addEventListener('click', function (event) {
    if (!(event.target instanceof Element)) return;
    const trigger = event.target.closest('[data-demo]');
    if (!trigger) return;
    const message = trigger.getAttribute('data-demo');
    if (message) announce(message);
  });

  /* ---------- Async loading -> success demo ---------- */

  function setButtonLabel(button, text) {
    const label = button.querySelector('.gc-button__label');
    if (label) {
      label.textContent = text;
    } else {
      button.setAttribute('aria-label', text);
    }
  }

  function setupAsyncDemo() {
    const slot = document.getElementById('async-slot');
    const status = document.getElementById('async-status');
    if (!slot || !status || typeof window.GCButton === 'undefined') return;

    let busy = false;
    let button;

    function handleAsyncClick() {
      if (busy) return;
      busy = true;

      const measuredWidth = button.getBoundingClientRect().width;
      window.GCButton.setLoading(button, true);
      status.textContent = 'Saving… loading. Duplicate activation is blocked.';
      showToast('Async demo: loading (demo only)');

      window.setTimeout(function () {
        window.GCButton.setLoading(button, false);

        // Hold the measured width through the temporary success label.
        if (measuredWidth > 0) {
          button.style.minWidth = Math.ceil(measuredWidth) + 'px';
        }

        button.classList.add('is-success');
        const iconSlot = button.querySelector('.gc-button__icon');
        if (iconSlot) iconSlot.innerHTML = icon('check');
        setButtonLabel(button, 'Saved');

        status.textContent = 'Saved — demo only, no data was stored.';
        showToast('Async demo: saved (demo only)');

        window.setTimeout(function () {
          button.classList.remove('is-success');
          if (iconSlot) iconSlot.innerHTML = icon('bookmark');
          setButtonLabel(button, 'Save meal');
          button.style.minWidth = '';
          status.textContent = 'Ready — demo only, no data is saved.';
          busy = false;
        }, 1600);
      }, 1400);
    }

    button = window.GCButton.create({
      id: 'async-save-button',
      variant: 'primary',
      size: 'md',
      label: 'Save meal',
      leadingIcon: icon('bookmark'),
      onClick: handleAsyncClick
    });

    slot.appendChild(button);
  }

  /* ---------- Interactive playground ---------- */

  const VARIANT_NAMES = {
    primary: 'Primary',
    secondary: 'Secondary',
    tertiary: 'Tertiary',
    destructive: 'Destructive'
  };
  const SIZE_NAMES = { sm: 'Small', md: 'Medium', lg: 'Large' };
  const CONTENT_NAMES = {
    text: 'Text only',
    leading: 'Leading icon',
    trailing: 'Trailing icon',
    icon: 'Icon only'
  };
  const LABELS = { en: 'Save meal', zh: '保存餐食' };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[character];
    });
  }

  function buildCode(config) {
    const label = escapeHtml(LABELS[config.language]);
    const iconOnly = config.content === 'icon';
    const hasLeading = config.content === 'leading' || iconOnly;
    const hasTrailing = config.content === 'trailing';
    const classes = ['gc-button', 'gc-button--' + config.variant, 'gc-button--' + config.size];

    if (iconOnly) classes.push('gc-button--icon-only');

    const lines = [
      '<button',
      '  class="' + classes.join(' ') + '"',
      '  type="button"' +
        (iconOnly ? '\n  aria-label="' + label + '"' : '') +
        (config.disabled ? '\n  disabled' : ''),
      '>'
    ];

    if (hasLeading) {
      lines.push('  <span class="gc-button__icon" aria-hidden="true"><!-- SVG --></span>');
    }
    if (!iconOnly) {
      lines.push('  <span class="gc-button__label">' + label + '</span>');
    }
    if (hasTrailing) {
      lines.push('  <span class="gc-button__icon" aria-hidden="true"><!-- SVG --></span>');
    }
    lines.push('</button>');

    return lines.join('\n');
  }

  function setupPlayground() {
    const form = document.getElementById('playground-form');
    const stage = document.getElementById('preview-stage');
    const eventLine = document.getElementById('playground-event');
    const summary = document.getElementById('preview-summary');
    const code = document.getElementById('preview-code');
    const reset = document.getElementById('playground-reset');

    if (!form || !stage || !eventLine || !summary || !code || typeof window.GCButton === 'undefined') {
      return;
    }

    function renderPreview() {
      const data = new FormData(form);
      const config = {
        variant: String(data.get('variant') || 'primary'),
        size: String(data.get('size') || 'md'),
        language: String(data.get('language') || 'en'),
        content: String(data.get('content') || 'leading'),
        disabled: data.get('disabled') === 'yes'
      };

      const label = LABELS[config.language] || LABELS.en;
      const iconOnly = config.content === 'icon';
      const leadingIcon = (config.content === 'leading' || iconOnly) ? icon('bookmark') : null;
      const trailingIcon = config.content === 'trailing' ? icon('arrowRight') : null;

      const preview = window.GCButton.create({
        id: 'playground-button',
        variant: config.variant,
        size: config.size,
        label: label,
        leadingIcon: leadingIcon,
        trailingIcon: trailingIcon,
        iconOnly: iconOnly,
        ariaLabel: iconOnly ? label : null,
        disabled: config.disabled,
        onClick: function () {
          const message = [
            VARIANT_NAMES[config.variant] || config.variant,
            SIZE_NAMES[config.size] || config.size,
            label
          ].join(' · ') + ' — clicked (demo only)';
          eventLine.textContent = message;
          showToast(message);
        }
      });

      stage.replaceChildren(preview);
      summary.textContent = [
        VARIANT_NAMES[config.variant] || config.variant,
        SIZE_NAMES[config.size] || config.size,
        config.language === 'zh' ? '中文' : 'English',
        CONTENT_NAMES[config.content] || config.content,
        config.disabled ? 'Disabled' : 'Enabled'
      ].join(' · ');
      code.textContent = buildCode(config);
    }

    form.addEventListener('change', renderPreview);

    if (reset) {
      reset.addEventListener('click', function () {
        form.reset();
        eventLine.textContent = 'Click the preview to test it.';
        showToast('Playground reset (demo only)');
        renderPreview();
      });
    }

    renderPreview();
  }

  hydrateIcons(document);
  setupAsyncDemo();
  setupPlayground();
})();
