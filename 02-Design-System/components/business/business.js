/*
 * Gall Companion — Business Components behavior
 * Floating Organic Dock · Nutrition Summary Card · Nutrient Progress ·
 * Food Item Card · Food Recognition Result · Risk Indicator ·
 * Weighing Status · Meal Record Card · Community Content Card
 *
 * Load after icons.js, core.js, button.js, basic.js, composition.js.
 * Every component reuses foundation tokens plus basic/composition components.
 */
(function (global) {
  'use strict';

  var GCUI = global.GCUI;
  var GCBasic = global.GCBasic;
  var GCButton = global.GCButton;
  var GCComposition = global.GCComposition;
  var GCIcons = global.GCIcons;
  var el = GCUI.el;
  var nextId = GCUI.nextId;

  var SOURCE_LABELS = {
    'ai-candidate': { label: 'AI candidate', variant: 'supporting', icon: 'sparkles' },
    'user-confirmed': { label: 'User confirmed', variant: 'success', icon: 'check-circle' },
    'manual': { label: 'Manually entered', variant: 'neutral', icon: 'edit' },
    'scale': { label: 'Measured by scale', variant: 'supporting', icon: 'scale' },
    'planned': { label: 'Planned ingredient', variant: 'neutral', icon: 'clock' }
  };

  var DOCK_ITEMS = [
    { id: 'home', label: 'Home', labelZh: '首页', icon: 'home' },
    { id: 'diary', label: 'Diary', labelZh: '日记', icon: 'diary' },
    { id: 'scan', label: 'Scan', labelZh: '扫描', icon: 'scan' },
    { id: 'community', label: 'Community', labelZh: '社区', icon: 'community' },
    { id: 'profile', label: 'Profile', labelZh: '我的', icon: 'profile' }
  ];

  function mergeCopy(defaults, overrides) {
    return Object.assign({}, defaults, overrides || {});
  }

  function iconSpan(name, size, className) {
    var span = el('span', { class: className || 'gc-icon-slot', 'aria-hidden': 'true' });
    span.appendChild(GCIcons.create(name, { size: size || 20 }));
    return span;
  }

  function button(options) {
    var opts = options || {};
    return GCButton.create({
      type: opts.type || 'button',
      variant: opts.variant || 'primary',
      size: opts.size || 'md',
      label: opts.label,
      ariaLabel: opts.ariaLabel || null,
      iconOnly: Boolean(opts.iconOnly),
      leadingIcon: opts.icon ? GCIcons.svg(opts.icon, { size: opts.iconSize || 20 }) : null,
      trailingIcon: opts.trailingIcon ? GCIcons.svg(opts.trailingIcon, { size: opts.iconSize || 20 }) : null,
      className: opts.className || '',
      disabled: opts.disabled,
      onClick: opts.onClick
    });
  }

  function updatePressed(btn, pressed) {
    btn.setAttribute('aria-pressed', pressed ? 'true' : 'false');
  }

  /* ================================================================
   * 21.1 Floating Organic Dock
   * ================================================================ */

  function createDock(options) {
    var opts = options || {};
    var zh = opts.lang === 'zh';
    var source = opts.items && opts.items.length ? opts.items : DOCK_ITEMS;
    var items = source.map(function (item) {
      return Object.assign({}, item, {
        label: item.label || (zh ? item.labelZh : ''),
        labelZh: item.labelZh || item.label || ''
      });
    });
    var nav = el('nav', {
      class: 'gc-dock' + (opts.contained ? ' gc-dock--contained' : '') + (opts.className ? ' ' + opts.className : ''),
      'aria-label': opts.ariaLabel || (zh ? '主导航' : 'Primary navigation'),
      lang: zh ? 'zh-Hans' : 'en'
    });
    var buttons = [];
    var activeId = opts.active || items[0].id;

    function setActive(id, notify) {
      if (!items.some(function (item) { return item.id === id; })) return;
      activeId = id;
      buttons.forEach(function (entry) {
        var isActive = entry.item.id === activeId;
        entry.button.classList.toggle('is-selected', isActive);
        if (isActive) entry.button.setAttribute('aria-current', 'page');
        else entry.button.removeAttribute('aria-current');
      });
      if (notify && typeof opts.onChange === 'function') {
        var item = items.find(function (it) { return it.id === activeId; });
        opts.onChange(activeId, item);
      }
    }

    items.forEach(function (item) {
      var text = zh ? item.labelZh : item.label;
      var btn = el('button', {
        class: 'gc-dock__item' + (item.id === 'scan' ? ' gc-dock__item--scan' : ''),
        type: 'button',
        'aria-label': text,
        onClick: function () { setActive(item.id, true); }
      });
      var iconWrap = el('span', { class: 'gc-dock__icon-wrap', 'aria-hidden': 'true' });
      iconWrap.appendChild(GCIcons.create(item.icon || 'home', { size: 24 }));
      btn.appendChild(iconWrap);
      btn.appendChild(el('span', { class: 'gc-dock__label' }, text));
      buttons.push({ item: item, button: btn });
      nav.appendChild(btn);
    });

    setActive(activeId, false);
    nav._gcDock = {
      setActive: function (id) { setActive(id, false); },
      getActive: function () { return activeId; }
    };
    return nav;
  }

  /* ================================================================
   * 21.3 Nutrient Progress
   * ================================================================ */

  var PROGRESS_COPY = {
    aboveTarget: 'Above target — actual value shown.',
    noTarget: 'No validated target — measured value only.'
  };

  function createNutrientProgress(options) {
    var opts = options || {};
    var copy = mergeCopy(PROGRESS_COPY, opts.copy);
    var hasTarget = opts.hasTarget != null ? Boolean(opts.hasTarget) : (opts.target != null && Number(opts.target) > 0);
    var root = el('div', { class: 'gc-nutrient' + (opts.className ? ' ' + opts.className : '') });

    if (opts.contextLabel || opts.status) {
      var meta = el('div', { class: 'gc-nutrient__meta' });
      if (opts.contextLabel) {
        meta.appendChild(GCBasic.createBadge({
          label: opts.contextLabel,
          variant: opts.contextVariant || 'neutral',
          size: 'sm',
          icon: opts.contextIcon || null
        }));
      }
      if (opts.status) {
        meta.appendChild(GCBasic.createBadge({
          label: opts.status.label,
          variant: opts.status.variant || 'neutral',
          size: 'sm',
          icon: opts.status.icon || null
        }));
      }
      root.appendChild(meta);
    }

    var progress = GCComposition.createProgress({
      label: opts.name,
      value: opts.value,
      max: hasTarget ? opts.target : undefined,
      hasTarget: hasTarget,
      unit: opts.unit,
      valueText: opts.valueText,
      tone: opts.tone || 'brand',
      size: opts.size || 'default',
      helper: opts.helper || (hasTarget ? '' : copy.noTarget),
      overText: opts.overText || copy.aboveTarget,
      ariaLabel: opts.ariaLabel,
      loadingText: opts.loadingText
    });
    root.appendChild(progress);
    return root;
  }

  /* ================================================================
   * 21.2 Nutrition Summary Card
   * ================================================================ */

  var SUMMARY_COPY = {
    title: 'Nutrition summary',
    contextLabel: 'Today',
    confirmedLabel: 'Confirmed intake',
    prioritiesLabel: 'Active priorities',
    actionLabel: 'View nutrition'
  };

  function createNutritionSummary(options) {
    var opts = options || {};
    var copy = mergeCopy(SUMMARY_COPY, opts.copy);
    var priorities = opts.priorities || [];

    var header = el('div', { class: 'gc-summary__header' });
    var heading = el('div', { class: 'gc-summary__heading' });
    heading.appendChild(el('p', { class: 'gc-summary__context' }, copy.contextLabel));
    heading.appendChild(el('h3', { class: 'gc-summary__title' }, copy.title));
    header.appendChild(heading);
    if (opts.confirmedLabel !== false) {
      header.appendChild(GCBasic.createBadge({
        label: opts.confirmedLabel || copy.confirmedLabel,
        variant: 'success',
        size: 'sm',
        icon: 'check-circle'
      }));
    }

    var content = el('div', { class: 'gc-summary__content' });
    var primary = opts.primary || {};
    var primaryBlock = el('div', { class: 'gc-summary__primary' });
    if (primary.label) primaryBlock.appendChild(el('p', { class: 'gc-summary__primary-label' }, primary.label));
    var valueRow = el('p', { class: 'gc-summary__primary-value' });
    valueRow.appendChild(el('span', { class: 'gc-summary__primary-number' }, primary.value == null ? '—' : String(primary.value)));
    if (primary.unit) valueRow.appendChild(el('span', { class: 'gc-summary__primary-unit' }, primary.unit));
    primaryBlock.appendChild(valueRow);
    if (primary.note) primaryBlock.appendChild(el('p', { class: 'gc-summary__primary-note' }, primary.note));
    content.appendChild(primaryBlock);

    if (priorities.length) {
      var list = el('div', { class: 'gc-summary__priorities' });
      list.appendChild(el('p', { class: 'gc-summary__section-label' }, opts.prioritiesLabel || copy.prioritiesLabel));
      priorities.forEach(function (item) {
        list.appendChild(createNutrientProgress(item));
      });
      content.appendChild(list);
    }

    var footer = el('div', { class: 'gc-summary__footer' });
    if (opts.note) footer.appendChild(el('p', { class: 'gc-summary__note' }, opts.note));
    footer.appendChild(button({
      variant: 'secondary',
      size: 'sm',
      label: opts.actionLabel || copy.actionLabel,
      trailingIcon: opts.actionIcon || 'chevron-right',
      iconSize: 16,
      onClick: opts.onAction,
      className: 'gc-summary__action'
    }));

    return GCComposition.createCard({
      variant: 'data',
      padding: 'md',
      className: 'gc-summary' + (opts.className ? ' ' + opts.className : ''),
      id: opts.id,
      header: header,
      content: content,
      footer: footer
    });
  }

  /* ================================================================
   * 21.4 Food Item Card
   * ================================================================ */

  var FOOD_COPY = {
    edit: 'Edit',
    plannedNote: 'Planned ingredient — not counted as consumed.',
    estimatedNutrition: 'Estimated nutrition',
    nutrition: 'Nutrition'
  };

  function createFoodItem(options) {
    var opts = options || {};
    var copy = mergeCopy(FOOD_COPY, opts.copy);
    var sourceKey = opts.source || 'manual';
    var source = SOURCE_LABELS[sourceKey] || SOURCE_LABELS.manual;
    var sourceLabel = opts.sourceLabel || source.label;
    var sourceVariant = opts.sourceVariant || source.variant;
    var sourceIcon = opts.sourceIcon || source.icon;

    var content = el('div', { class: 'gc-food-item__content' });
    var row = el('div', { class: 'gc-food-item__row' });

    if (opts.showThumbnail !== false) {
      var thumb = el('span', { class: 'gc-food-item__thumb', 'aria-hidden': 'true' });
      thumb.appendChild(GCIcons.create(opts.thumbnailIcon || 'food', { size: 24 }));
      row.appendChild(thumb);
    }

    var info = el('div', { class: 'gc-food-item__info' });
    info.appendChild(el('p', { class: 'gc-food-item__name' }, opts.name || ''));
    row.appendChild(info);

    if (opts.onEdit !== false) {
      var editLabel = opts.editLabel || copy.edit;
      row.appendChild(button({
        variant: 'tertiary',
        size: 'sm',
        label: editLabel,
        ariaLabel: opts.editAriaLabel || ((opts.name ? opts.name + ' — ' : '') + editLabel),
        icon: 'edit',
        iconSize: 16,
        className: 'gc-food-item__edit',
        onClick: opts.onEdit
      }));
    }
    content.appendChild(row);

    // Source labels are required information, not decoration: the meta row
    // spans the full card width so badges never need ellipsis beside the edit
    // control, and wraps only when the card is genuinely too narrow.
    var meta = el('div', { class: 'gc-food-item__meta' });
    var quantity = [opts.quantity, opts.unit].filter(function (v) { return v != null && v !== ''; }).join(' ');
    if (quantity) meta.appendChild(el('span', { class: 'gc-food-item__quantity' }, quantity));
    meta.appendChild(GCBasic.createBadge({
      label: sourceLabel,
      variant: sourceVariant,
      icon: sourceIcon,
      size: 'sm'
    }));
    content.appendChild(meta);

    if (opts.nutrition) {
      var nutrition = el('p', { class: 'gc-food-item__nutrition' });
      var nutritionLabel = opts.nutritionLabel || (sourceKey === 'ai-candidate' ? copy.estimatedNutrition : copy.nutrition);
      nutrition.appendChild(el('span', { class: 'gc-food-item__nutrition-label' }, nutritionLabel + ': '));
      GCUI.append(nutrition, opts.nutrition);
      content.appendChild(nutrition);
    }

    if (sourceKey === 'planned') {
      var planned = el('div', { class: 'gc-food-item__planned' });
      planned.appendChild(iconSpan('info', 16));
      planned.appendChild(el('span', null, opts.plannedNote || copy.plannedNote));
      content.appendChild(planned);
    }

    return GCComposition.createCard({
      variant: 'standard',
      padding: 'sm',
      className: 'gc-food-item gc-food-item--' + sourceKey + (opts.className ? ' ' + opts.className : ''),
      id: opts.id,
      content: content
    });
  }

  /* ================================================================
   * 21.5 Food Recognition Result
   * ================================================================ */

  var RECOGNITION_COPY = {
    idleTitle: 'Ready to identify food',
    idleBody: 'Start a scan to see a provisional food candidate.',
    recognizingBadge: 'Recognizing',
    recognizingLabel: 'Analyzing photo',
    recognizingTitle: 'Recognizing food',
    recognizingBody: 'Looking for a food candidate. You will review it before anything is confirmed.',
    recognizingValue: 'Recognizing…',
    candidateBadge: 'AI candidate · provisional',
    candidateProvisional: 'Provisional result — review and correct before confirming.',
    needsCorrectionBadge: 'Needs correction',
    needsCorrectionTitle: 'Correct food details',
    confirmedBadge: 'Confirmed record',
    confirmedNote: 'Confirmed by you and saved as a record.',
    failedBadge: 'Recognition failed',
    failedTitle: 'Could not identify this food',
    failedBody: 'Recognition did not complete. Retry, or enter the food manually.',
    edit: 'Edit / replace',
    confirm: 'Confirm food',
    retry: 'Retry',
    manual: 'Enter manually',
    save: 'Save correction',
    cancel: 'Cancel',
    done: 'Done',
    start: 'Start scan',
    foodNameLabel: 'Food name',
    weightLabel: 'Weight',
    measuredWeight: 'Measured weight',
    recordedWeight: 'Recorded weight',
    estimatedNutrition: 'Estimated nutrition (provisional)',
    confirmedNutrition: 'Confirmed nutrition',
    imageAlt: 'Food image illustration placeholder',
    imagePlaceholder: 'Food image',
    foodNameMissing: 'Enter a food name.',
    weightInvalid: 'Enter a weight greater than 0.',
    nutritionCalories: 'Calories',
    nutritionFat: 'Fat'
  };

  function normalizeNutrition(list) {
    if (!Array.isArray(list)) return [];
    return list.filter(Boolean).map(function (item) {
      return { label: item.label == null ? '' : String(item.label), value: item.value == null ? '' : String(item.value) };
    });
  }

  function createRecognitionResult(options) {
    var opts = options || {};
    var copy = mergeCopy(RECOGNITION_COPY, opts.copy);
    var validStates = ['idle', 'recognizing', 'candidate', 'needs-correction', 'confirmed', 'failed'];
    var state = validStates.indexOf(opts.state) !== -1 ? opts.state : 'candidate';
    var data = {
      name: opts.foodName == null ? '' : String(opts.foodName),
      weight: opts.weight == null ? null : opts.weight,
      unit: opts.unit || 'g',
      nutrition: normalizeNutrition(opts.nutrition),
      note: opts.uncertainty || '',
      edited: Boolean(opts.weightEdited),
      imageSrc: opts.imageSrc || '',
      imageAlt: opts.imageAlt || ''
    };
    var draft = null;
    var root = el('div', { class: 'gc-recognition', 'aria-live': 'polite', dataset: { state: state } });

    function emitState(prev) {
      if (typeof opts.onStateChange === 'function') opts.onStateChange(state, api, prev);
    }

    function setState(next, patch) {
      if (validStates.indexOf(next) === -1) return;
      var prev = state;
      if (patch) {
        Object.keys(patch).forEach(function (key) {
          data[key] = key === 'nutrition' ? normalizeNutrition(patch[key]) : patch[key];
        });
      }
      if (next === 'needs-correction' && prev !== 'needs-correction') {
        draft = { name: data.name, weight: data.weight == null ? '' : String(data.weight) };
      }
      state = next;
      root.dataset.state = state;
      render();
      if (prev !== state) emitState(prev);
    }

    function metricRow(label, value, hint) {
      var row = el('div', { class: 'gc-recognition__metric' });
      var text = el('div', { class: 'gc-recognition__metric-text' });
      text.appendChild(el('span', { class: 'gc-recognition__metric-label' }, label));
      if (hint) text.appendChild(el('span', { class: 'gc-recognition__metric-hint' }, hint));
      row.appendChild(text);
      row.appendChild(el('span', { class: 'gc-recognition__metric-value' }, value));
      return row;
    }

    function nutritionBlock(label, title) {
      if (!data.nutrition.length) return null;
      var wrap = el('div', { class: 'gc-recognition__nutrition' });
      wrap.appendChild(el('p', { class: 'gc-recognition__section-label' }, label));
      var facts = el('dl', { class: 'gc-recognition__facts' });
      data.nutrition.forEach(function (item) {
        var row = el('div', { class: 'gc-recognition__fact' });
        row.appendChild(el('dt', null, item.label));
        row.appendChild(el('dd', null, item.value));
        facts.appendChild(row);
      });
      wrap.appendChild(facts);
      return wrap;
    }

    function media() {
      var wrap = el('div', { class: 'gc-recognition__media' });
      if (data.imageSrc) {
        wrap.appendChild(el('img', {
          class: 'gc-recognition__image',
          src: data.imageSrc,
          alt: data.imageAlt || data.name || copy.imageAlt,
          loading: 'lazy'
        }));
      } else {
        wrap.setAttribute('role', 'img');
        wrap.setAttribute('aria-label', data.imageAlt || copy.imageAlt);
        wrap.appendChild(el('span', { class: 'gc-recognition__media-icon', 'aria-hidden': 'true' }, GCIcons.create('bowl', { size: 36 })));
        wrap.appendChild(el('span', { class: 'gc-recognition__media-label', 'aria-hidden': 'true' }, copy.imagePlaceholder));
      }
      return wrap;
    }

    function badgeFor(code, label, icon, variant) {
      return el('div', { class: 'gc-recognition__badge' }, GCBasic.createBadge({
        label: label,
        variant: variant,
        icon: icon,
        size: 'sm'
      }));
    }

    function actionRow(children) {
      return el('div', { class: 'gc-recognition__actions' }, children);
    }

    function details(kind) {
      var isConfirmed = kind === 'confirmed';
      var frag = el('div', { class: 'gc-recognition__details' });
      var weightText = data.weight == null || data.weight === '' ? '—' : String(data.weight) + (data.unit ? ' ' + data.unit : '');
      frag.appendChild(metricRow(isConfirmed ? copy.recordedWeight : (data.edited ? copy.recordedWeight : copy.measuredWeight), weightText));
      if (data.note) frag.appendChild(el('p', { class: 'gc-recognition__note' }, data.note));
      var nutrition = nutritionBlock(isConfirmed ? copy.confirmedNutrition : copy.estimatedNutrition, 'nutrition');
      if (nutrition) frag.appendChild(nutrition);
      return frag;
    }

    function renderIdleOrRecognizing(cardContent) {
      var isRecognizing = state === 'recognizing';
      if (isRecognizing) {
        var box = el('div', { class: 'gc-recognition__progress' });
        box.appendChild(GCComposition.createProgress({
          indeterminate: true,
          label: copy.recognizingLabel,
          valueText: copy.recognizingValue,
          loadingText: copy.recognizingTitle,
          helper: copy.recognizingBody,
          size: 'compact'
        }));
        cardContent.appendChild(box);
      } else {
        cardContent.appendChild(el('p', { class: 'gc-recognition__body' }, copy.idleBody));
        cardContent.appendChild(actionRow([
          button({
            variant: 'primary',
            size: 'md',
            label: copy.start,
            icon: 'camera',
            onClick: function () {
              if (typeof opts.onStart === 'function') opts.onStart(api);
              else setState('recognizing');
            }
          })
        ]));
      }
    }

    function renderCorrection(cardContent) {
      var form = el('form', { class: 'gc-recognition__form', novalidate: true });
      var nameField = GCBasic.createInput({
        id: nextId('gc-recognition-name'),
        label: copy.foodNameLabel,
        value: draft ? draft.name : data.name,
        placeholder: opts.foodNamePlaceholder || copy.foodNameLabel,
        required: true,
        name: 'foodName'
      });
      var weightField = GCBasic.createInput({
        id: nextId('gc-recognition-weight'),
        label: copy.weightLabel,
        variant: 'numeric',
        value: draft ? draft.weight : (data.weight == null ? '' : data.weight),
        suffix: data.unit || 'g',
        inputMode: 'decimal',
        required: true,
        name: 'foodWeight'
      });
      weightField.classList.add('gc-recognition__weight-field');
      form.appendChild(nameField);
      form.appendChild(weightField);
      form.appendChild(actionRow([
        button({
          variant: 'secondary',
          size: 'md',
          label: copy.cancel,
          onClick: function () { setState('candidate'); }
        }),
        button({
          type: 'submit',
          variant: 'primary',
          size: 'md',
          label: copy.save,
          icon: 'check'
        })
      ]));
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        saveCorrection();
      });
      cardContent.appendChild(form);

      function saveCorrection() {
        var nameValue = nameField._gcInput.value.trim();
        var rawWeight = weightField._gcInput.value.trim();
        var weightValue = rawWeight === '' ? NaN : Number(rawWeight);
        var valid = true;
        if (!nameValue) {
          GCBasic.setFieldState(nameField, { error: copy.foodNameMissing });
          valid = false;
        } else {
          GCBasic.setFieldState(nameField, { error: false });
        }
        if (!isFinite(weightValue) || weightValue <= 0) {
          GCBasic.setFieldState(weightField, { error: copy.weightInvalid });
          valid = false;
        } else {
          GCBasic.setFieldState(weightField, { error: false });
        }
        if (!valid) {
          var firstInvalid = form.querySelector('.is-error .gc-input');
          if (firstInvalid) firstInvalid.focus();
          return;
        }
        data.name = nameValue;
        data.weight = weightValue;
        data.edited = true;
        draft = null;
        if (typeof opts.onCorrect === 'function') opts.onCorrect({ name: data.name, weight: data.weight, unit: data.unit }, api);
        setState('candidate');
      }
    }

    function render() {
      var cardContent = el('div', { class: 'gc-recognition__content' });
      var badgeText;
      var badgeVariant;
      var badgeIcon;
      var title;

      if (state === 'recognizing') {
        badgeText = copy.recognizingBadge; badgeVariant = 'brand'; badgeIcon = 'sparkles'; title = copy.recognizingTitle;
      } else if (state === 'needs-correction') {
        badgeText = copy.needsCorrectionBadge; badgeVariant = 'warning'; badgeIcon = 'edit'; title = copy.needsCorrectionTitle;
      } else if (state === 'confirmed') {
        badgeText = copy.confirmedBadge; badgeVariant = 'success'; badgeIcon = 'check-circle'; title = data.name || copy.confirmedBadge;
      } else if (state === 'failed') {
        badgeText = copy.failedBadge; badgeVariant = 'error'; badgeIcon = 'alert-circle'; title = copy.failedTitle;
      } else if (state === 'idle') {
        badgeText = copy.idleTitle; badgeVariant = 'neutral'; badgeIcon = 'camera'; title = copy.idleTitle;
      } else {
        badgeText = copy.candidateBadge; badgeVariant = 'supporting'; badgeIcon = 'sparkles'; title = data.name || copy.candidateBadge;
      }

      cardContent.appendChild(badgeFor(state, badgeText, badgeIcon, badgeVariant));

      if (state === 'candidate' || state === 'needs-correction' || state === 'confirmed') {
        cardContent.appendChild(media());
      }

      if (state !== 'idle') {
        cardContent.appendChild(el('h3', { class: 'gc-recognition__title' }, title));
      }

      if (state === 'idle' || state === 'recognizing') {
        renderIdleOrRecognizing(cardContent);
      } else if (state === 'needs-correction') {
        renderCorrection(cardContent);
      } else if (state === 'candidate') {
        cardContent.appendChild(GCComposition.createInlineMessage({
          variant: 'info',
          message: copy.candidateProvisional
        }));
        cardContent.appendChild(details('candidate'));
        cardContent.appendChild(actionRow([
          button({
            variant: 'secondary',
            size: 'md',
            label: copy.edit,
            icon: 'edit',
            onClick: function () {
              if (typeof opts.onEdit === 'function') opts.onEdit(api);
              setState('needs-correction');
            }
          }),
          button({
            variant: 'primary',
            size: 'md',
            label: copy.confirm,
            icon: 'check',
            onClick: function () {
              if (typeof opts.onConfirm === 'function') opts.onConfirm(Object.assign({}, data), api);
              setState('confirmed');
            }
          })
        ]));
      } else if (state === 'confirmed') {
        cardContent.appendChild(GCComposition.createInlineMessage({
          variant: 'success',
          message: copy.confirmedNote
        }));
        cardContent.appendChild(details('confirmed'));
        if (opts.onDone || opts.doneLabel) {
          cardContent.appendChild(actionRow([
            button({
              variant: 'primary',
              size: 'md',
              label: opts.doneLabel || copy.done,
              trailingIcon: 'arrow-right',
              onClick: function () { if (typeof opts.onDone === 'function') opts.onDone(api); }
            })
          ]));
        }
      } else if (state === 'failed') {
        cardContent.appendChild(GCComposition.createInlineMessage({
          variant: 'error',
          message: copy.failedBody
        }));
        cardContent.appendChild(actionRow([
          button({
            variant: 'secondary',
            size: 'md',
            label: copy.retry,
            icon: 'refresh',
            onClick: function () {
              if (typeof opts.onRetry === 'function') opts.onRetry(api);
              else setState('recognizing');
            }
          }),
          button({
            variant: 'primary',
            size: 'md',
            label: copy.manual,
            icon: 'edit',
            onClick: function () { if (typeof opts.onManual === 'function') opts.onManual(api); }
          })
        ]));
      }

      var card = GCComposition.createCard({
        variant: 'standard',
        padding: 'md',
        className: 'gc-recognition__card',
        content: cardContent
      });
      root.replaceChildren(card);
    }

    var api = {
      element: root,
      setState: setState,
      getState: function () { return state; },
      getData: function () { return Object.assign({}, data); },
      setData: function (patch) {
        Object.assign(data, patch || {});
        render();
      }
    };

    render();
    root._gcRecognition = api;
    return root;
  }

  /* ================================================================
   * 21.6 Risk Indicator
   * ================================================================ */

  var RISK_COPY = {
    notEnough: 'Not enough information',
    reasonMissing: 'No explanation is available yet.',
    affectedLabel: 'Affected',
    nextStepLabel: 'Suggested next step',
    learnMore: 'Learn more',
    note: 'Informational support only — not a medical diagnosis.'
  };

  function createRiskIndicator(options) {
    var opts = options || {};
    var copy = mergeCopy(RISK_COPY, opts.copy);
    // A label and level are only rendered when validated product logic supplies
    // them. Without a label the component stays in the explicit
    // "Not enough information" state and never shows a level badge.
    var insufficient = opts.insufficient === true || !opts.label;
    var label = opts.label || copy.notEnough;
    var content = el('div', { class: 'gc-risk__content' });

    var header = el('div', { class: 'gc-risk__header' });
    var icon = el('span', { class: 'gc-risk__icon', 'aria-hidden': 'true' }, GCIcons.create(opts.icon || 'info', { size: 22 }));
    header.appendChild(icon);
    var body = el('div', { class: 'gc-risk__body' });
    var labels = el('div', { class: 'gc-risk__labels' });
    labels.appendChild(GCBasic.createBadge({
      label: label,
      variant: 'health-risk',
      size: 'md',
      icon: opts.badgeIcon || 'info'
    }));
    if (!insufficient && opts.level) {
      labels.appendChild(GCBasic.createBadge({
        label: String(opts.level),
        variant: opts.levelVariant || 'neutral',
        size: 'md'
      }));
    }
    body.appendChild(labels);
    if (opts.reason) body.appendChild(el('p', { class: 'gc-risk__reason' }, opts.reason));
    else if (insufficient) body.appendChild(el('p', { class: 'gc-risk__reason' }, copy.reasonMissing));
    header.appendChild(body);
    content.appendChild(header);

    if (opts.affected || opts.nextStep) {
      var facts = el('dl', { class: 'gc-risk__facts' });
      if (opts.affected) {
        var affectedRow = el('div', { class: 'gc-risk__fact' });
        affectedRow.appendChild(el('dt', null, opts.affectedLabel || copy.affectedLabel));
        affectedRow.appendChild(el('dd', null, opts.affected));
        facts.appendChild(affectedRow);
      }
      if (opts.nextStep) {
        var stepRow = el('div', { class: 'gc-risk__fact' });
        stepRow.appendChild(el('dt', null, opts.nextStepLabel || copy.nextStepLabel));
        stepRow.appendChild(el('dd', null, opts.nextStep));
        facts.appendChild(stepRow);
      }
      content.appendChild(facts);
    }

    if (opts.learnMore) {
      var details = el('details', { class: 'gc-risk__details' });
      details.appendChild(el('summary', { class: 'gc-risk__summary' }, opts.learnMore.label || copy.learnMore));
      details.appendChild(el('p', { class: 'gc-risk__more' }, opts.learnMore.content || ''));
      content.appendChild(details);
    }

    content.appendChild(el('p', { class: 'gc-risk__note' }, opts.note || copy.note));

    var card = GCComposition.createCard({
      variant: 'standard',
      padding: 'sm',
      className: 'gc-risk' + (insufficient ? ' gc-risk--insufficient' : ''),
      content: content
    });
    card.dataset.insufficient = insufficient ? 'true' : 'false';
    return card;
  }

  /* ================================================================
   * 21.7 Weighing Status
   * ================================================================ */

  var WEIGHING_COPY = {
    deviceName: 'Gall scale',
    deviceSubtitle: 'Bluetooth smart scale',
    simulatedSubtitle: 'Simulated device · demo data',
    simulationMode: 'Simulation Mode',
    simulatedNote: 'Simulated value — not a real scale reading.',
    disconnected: 'Disconnected',
    connecting: 'Connecting',
    connected: 'Connected',
    weighing: 'Weighing',
    captured: 'Weight captured',
    failed: 'Connection failed',
    disconnectedInstruction: 'Reconnect the scale to start weighing.',
    connectingInstruction: 'Keep the scale nearby and turned on.',
    connectedInstruction: 'Ready — place food on the scale to begin.',
    weighingInstruction: 'Measuring — waiting for the scale to report a stable reading.',
    capturedInstruction: 'Stable reading received. Use this weight or place another item.',
    failedReason: 'The scale could not be reached. Check that it is nearby and turned on.',
    retry: 'Retry',
    reconnect: 'Reconnect',
    useWeight: 'Use this weight',
    connectingValue: 'Connecting…'
  };

  var WEIGHING_STATUS = {
    disconnected: { variant: 'neutral', icon: 'bluetooth' },
    connecting: { variant: 'brand', icon: 'refresh' },
    connected: { variant: 'success', icon: 'check-circle' },
    weighing: { variant: 'supporting', icon: 'scale' },
    captured: { variant: 'success', icon: 'check-circle' },
    failed: { variant: 'error', icon: 'alert-circle' }
  };

  function createWeighingStatus(options) {
    var opts = options || {};
    var copy = mergeCopy(WEIGHING_COPY, opts.copy);
    var state = WEIGHING_STATUS[opts.state] ? opts.state : 'disconnected';
    var simulated = Boolean(opts.simulated);
    var meta = WEIGHING_STATUS[state];
    var api = {
      getState: function () { return state; }
    };

    function act() {
      if (typeof opts.onAction === 'function') opts.onAction(state, api);
    }

    var content = el('div', { class: 'gc-weighing__content' });

    var top = el('div', { class: 'gc-weighing__top' });
    var device = el('div', { class: 'gc-weighing__device' });
    device.appendChild(iconSpan('scale', 24, 'gc-weighing__device-icon'));
    var deviceText = el('div', { class: 'gc-weighing__device-text' });
    deviceText.appendChild(el('p', { class: 'gc-weighing__device-name' }, opts.deviceName || copy.deviceName));
    deviceText.appendChild(el('p', { class: 'gc-weighing__device-sub' }, simulated ? copy.simulatedSubtitle : copy.deviceSubtitle));
    device.appendChild(deviceText);
    top.appendChild(device);

    var badges = el('div', { class: 'gc-weighing__badges' });
    if (simulated) {
      badges.appendChild(GCBasic.createBadge({
        label: copy.simulationMode,
        variant: 'warning',
        size: 'sm',
        icon: 'info'
      }));
    }
    badges.appendChild(GCBasic.createBadge({
      label: copy[state],
      variant: meta.variant,
      size: 'sm',
      icon: meta.icon
    }));
    top.appendChild(badges);
    content.appendChild(top);

    if (state === 'captured') {
      var weightRow = el('p', { class: 'gc-weighing__weight' });
      weightRow.appendChild(el('span', { class: 'gc-weighing__weight-value' }, opts.weight == null ? '—' : String(opts.weight)));
      if (opts.unit) weightRow.appendChild(el('span', { class: 'gc-weighing__weight-unit' }, opts.unit));
      content.appendChild(weightRow);
      if (simulated) {
        content.appendChild(el('p', { class: 'gc-weighing__sim-note' }, copy.simulatedNote));
      }
    }

    if (state === 'connecting') {
      content.appendChild(GCComposition.createProgress({
        indeterminate: true,
        label: opts.deviceName || copy.deviceName,
        valueText: copy.connectingValue,
        loadingText: copy.connecting,
        helper: opts.instruction || copy.connectingInstruction,
        size: 'compact'
      }));
    } else if (state === 'weighing') {
      var measuring = el('div', { class: 'gc-weighing__measuring' });
      measuring.appendChild(el('span', { class: 'gc-spinner', 'aria-hidden': 'true' }));
      measuring.appendChild(el('p', { class: 'gc-weighing__instruction' }, opts.instruction || copy.weighingInstruction));
      content.appendChild(measuring);
    } else if (state === 'failed') {
      content.appendChild(GCComposition.createInlineMessage({
        variant: 'error',
        message: opts.reason || copy.failedReason,
        actionLabel: copy.retry,
        onAction: act
      }));
    } else {
      content.appendChild(el('p', { class: 'gc-weighing__instruction' }, opts.instruction || copy[state + 'Instruction']));
      if (state === 'disconnected') {
        content.appendChild(el('div', { class: 'gc-weighing__actions' }, button({
          variant: 'primary',
          size: 'md',
          label: copy.reconnect,
          icon: 'refresh',
          onClick: act
        })));
      } else if (state === 'captured') {
        content.appendChild(el('div', { class: 'gc-weighing__actions' }, button({
          variant: 'primary',
          size: 'md',
          label: copy.useWeight,
          icon: 'check',
          onClick: act
        })));
      }
    }

    var card = GCComposition.createCard({
      variant: 'standard',
      padding: 'sm',
      className: 'gc-weighing gc-weighing--' + state,
      content: content
    });
    card.dataset.state = state;
    card.dataset.simulated = simulated ? 'true' : 'false';
    card._gcWeighing = api;
    return card;
  }

  /* ================================================================
   * 21.8 Meal Record Card
   * ================================================================ */

  var MEAL_COPY = {
    draft: 'Draft',
    awaiting: 'Awaiting portion',
    confirmed: 'Confirmed',
    edited: 'Edited',
    syncing: 'Syncing',
    'sync-failed': 'Sync failed',
    awaitingNote: 'Awaiting portion confirmation — excluded from confirmed intake totals until the portion is confirmed.',
    choosePortionLabel: 'Choose consumed portion',
    confirmPortion: 'Confirm portion',
    portionLabel: 'Confirmed portion',
    totalLabel: 'Confirmed nutrition',
    edit: 'Edit record',
    detail: 'Details',
    retrySync: 'Retry sync',
    syncHelper: 'Saving this record to your diary…',
    syncFailedHelper: 'This record could not be synced. Your data is kept; retry when connected.',
    noFoods: 'No foods in this record yet.',
    portionQuarter: '1/4',
    portionHalf: '1/2',
    portionThreeQuarter: '3/4',
    portionAll: 'All'
  };

  var MEAL_STATUS = {
    draft: { variant: 'neutral', icon: 'edit' },
    awaiting: { variant: 'warning', icon: 'clock' },
    confirmed: { variant: 'success', icon: 'check-circle' },
    edited: { variant: 'supporting', icon: 'edit' },
    syncing: { variant: 'brand', icon: 'refresh' },
    'sync-failed': { variant: 'error', icon: 'alert-circle' }
  };

  function createMealRecord(options) {
    var opts = options || {};
    var copy = mergeCopy(MEAL_COPY, opts.copy);
    var awaiting = opts.portionStatus === 'awaiting';
    // A pending portion is always labelled "Awaiting portion" so record status
    // can never imply confirmed totals while a portion is unconfirmed.
    var statusKey = awaiting ? 'awaiting' : (MEAL_STATUS[opts.status] ? opts.status : 'confirmed');
    var meta = MEAL_STATUS[statusKey];
    var selectedPortion = opts.selectedPortion || 'all';
    var api = {
      getSelectedPortion: function () { return selectedPortion; },
      getStatus: function () { return statusKey; }
    };

    var content = el('div', { class: 'gc-meal__content' });

    var foods = Array.isArray(opts.foods) ? opts.foods : [];
    if (foods.length) {
      var list = el('ul', { class: 'gc-meal__foods' });
      foods.forEach(function (food) {
        var source = SOURCE_LABELS[food.source] || SOURCE_LABELS.manual;
        var li = el('li', { class: 'gc-meal__food' });
        li.appendChild(iconSpan(food.icon || 'utensils', 18, 'gc-meal__food-icon'));
        var text = el('div', { class: 'gc-meal__food-text' });
        text.appendChild(el('span', { class: 'gc-meal__food-name' }, food.name || ''));
        var qty = [food.quantity, food.unit].filter(function (v) { return v != null && v !== ''; }).join(' ');
        if (qty) text.appendChild(el('span', { class: 'gc-meal__food-qty' }, qty));
        li.appendChild(text);
        li.appendChild(GCBasic.createBadge({
          label: food.sourceLabel || source.label,
          variant: source.variant,
          icon: source.icon,
          size: 'sm'
        }));
        list.appendChild(li);
      });
      content.appendChild(list);
    } else {
      content.appendChild(el('p', { class: 'gc-meal__empty' }, copy.noFoods));
    }

    if (awaiting) {
      content.appendChild(GCComposition.createInlineMessage({
        variant: 'warning',
        icon: 'clock',
        message: copy.awaitingNote
      }));

      var picker = el('div', { class: 'gc-meal__picker' });
      picker.appendChild(el('p', { class: 'gc-meal__picker-label' }, copy.choosePortionLabel));
      var portionOptions = [
        { value: 'quarter', label: copy.portionQuarter },
        { value: 'half', label: copy.portionHalf },
        { value: 'three-quarter', label: copy.portionThreeQuarter },
        { value: 'all', label: copy.portionAll }
      ];
      var labels = {};
      portionOptions.forEach(function (item) { labels[item.value] = item.label; });
      picker.appendChild(GCComposition.createSegmented({
        label: copy.choosePortionLabel,
        options: portionOptions,
        value: selectedPortion,
        onChange: function (value) { selectedPortion = value; }
      }));
      var confirmRow = el('div', { class: 'gc-meal__picker-action' });
      confirmRow.appendChild(button({
        variant: 'primary',
        size: 'md',
        label: copy.confirmPortion,
        icon: 'check',
        onClick: function (event) {
          if (typeof opts.onConfirmPortion === 'function') {
            opts.onConfirmPortion({ value: selectedPortion, label: labels[selectedPortion] }, api, event);
          }
        }
      }));
      picker.appendChild(confirmRow);
      content.appendChild(picker);
    } else {
      var portionText = opts.portion || (opts.portionLabelText || copy.portionAll);
      var portionLine = el('div', { class: 'gc-meal__portion' });
      portionLine.appendChild(el('span', { class: 'gc-meal__portion-label' }, opts.portionFieldLabel || copy.portionLabel));
      portionLine.appendChild(el('span', { class: 'gc-meal__portion-value' }, portionText));
      content.appendChild(portionLine);

      if (opts.nutrition) {
        var totals = el('div', { class: 'gc-meal__totals' });
        totals.appendChild(el('p', { class: 'gc-meal__totals-label' }, opts.nutritionLabel || copy.totalLabel));
        var value = el('p', { class: 'gc-meal__totals-value' });
        value.appendChild(el('span', { class: 'gc-meal__totals-number' }, opts.nutrition.value == null ? '—' : String(opts.nutrition.value)));
        if (opts.nutrition.unit) value.appendChild(el('span', { class: 'gc-meal__totals-unit' }, opts.nutrition.unit));
        totals.appendChild(value);
        if (opts.nutrition.detail) totals.appendChild(el('p', { class: 'gc-meal__totals-detail' }, opts.nutrition.detail));
        content.appendChild(totals);
      }
    }

    if (statusKey === 'syncing') {
      content.appendChild(GCComposition.createInlineMessage({
        variant: 'info',
        icon: 'refresh',
        message: opts.syncMessage || copy.syncHelper
      }));
    } else if (statusKey === 'sync-failed') {
      content.appendChild(GCComposition.createInlineMessage({
        variant: 'error',
        message: opts.syncError || copy.syncFailedHelper,
        actionLabel: copy.retrySync,
        onAction: function (event) { if (typeof opts.onRetrySync === 'function') opts.onRetrySync(api, event); }
      }));
    }

    var actions = el('div', { class: 'gc-meal__actions' });
    actions.appendChild(button({
      variant: 'secondary',
      size: 'sm',
      label: opts.editLabel || copy.edit,
      icon: 'edit',
      iconSize: 16,
      onClick: function (event) { if (typeof opts.onEdit === 'function') opts.onEdit(api, event); }
    }));
    actions.appendChild(button({
      variant: 'tertiary',
      size: 'sm',
      label: opts.detailLabel || copy.detail,
      trailingIcon: 'chevron-right',
      iconSize: 16,
      onClick: function (event) { if (typeof opts.onDetail === 'function') opts.onDetail(api, event); }
    }));
    content.appendChild(actions);

    var card = GCComposition.createCard({
      variant: 'standard',
      padding: 'md',
      className: 'gc-meal gc-meal--' + statusKey,
      id: opts.id,
      title: opts.occasion || '',
      description: opts.time || '',
      eyebrow: opts.dateLabel || null,
      headerAction: GCBasic.createBadge({
        label: copy[statusKey],
        variant: meta.variant,
        icon: meta.icon,
        size: 'sm'
      }),
      content: content
    });
    card.dataset.status = statusKey;
    card._gcMeal = api;
    return card;
  }

  /* ================================================================
   * 21.9 Community Content Card
   * ================================================================ */

  var COMMUNITY_COPY = {
    like: 'Like',
    unlike: 'Unlike',
    likesOne: 'like',
    likesMany: 'likes',
    comment: 'Comment',
    commentOne: 'comment',
    commentsMany: 'comments',
    bookmark: 'Save post',
    unbookmark: 'Remove saved post',
    saveShort: 'Save',
    savedShort: 'Saved',
    share: 'Share post',
    shareShort: 'Share',
    imagePlaceholder: 'Editorial image placeholder'
  };

  function createCommunityContentCard(options) {
    var opts = options || {};
    var copy = mergeCopy(COMMUNITY_COPY, opts.copy);
    var counts = {
      likes: Number(opts.likes) || 0,
      comments: Number(opts.comments) || 0
    };
    var liked = Boolean(opts.liked);
    var bookmarked = Boolean(opts.bookmarked);
    var author = opts.author || '';
    var initials = opts.initials || author.trim().slice(0, 2).toUpperCase();

    var content = el('div', { class: 'gc-community__content' });

    var header = el('div', { class: 'gc-community__header' });
    var avatar = el('span', { class: 'gc-community__avatar', 'aria-hidden': 'true' });
    if (opts.avatar) {
      avatar.appendChild(el('img', { src: opts.avatar, alt: '', loading: 'lazy' }));
    } else {
      avatar.appendChild(el('span', null, initials));
    }
    header.appendChild(avatar);
    var identity = el('div', { class: 'gc-community__identity' });
    identity.appendChild(el('p', { class: 'gc-community__author' }, author));
    if (opts.time) identity.appendChild(el('p', { class: 'gc-community__time' }, opts.time));
    header.appendChild(identity);
    if (opts.topic) {
      header.appendChild(GCBasic.createTag({
        label: opts.topic.label || opts.topic,
        variant: opts.topic.variant || 'supporting',
        size: 'sm',
        icon: opts.topic.icon || null
      }));
    }
    content.appendChild(header);

    if (opts.text) {
      var text = el('p', { class: 'gc-community__text' });
      GCUI.append(text, opts.text);
      content.appendChild(text);
    }

    if (opts.image) {
      var imageConfig = typeof opts.image === 'object' ? opts.image : { placeholder: true };
      var imageWrap = el('div', { class: 'gc-community__image' });
      if (imageConfig.src) {
        imageWrap.appendChild(el('img', {
          src: imageConfig.src,
          alt: imageConfig.alt || '',
          loading: 'lazy'
        }));
      } else {
        imageWrap.classList.add('gc-community__image--placeholder');
        imageWrap.setAttribute('role', 'img');
        imageWrap.setAttribute('aria-label', imageConfig.alt || copy.imagePlaceholder);
        var shapeA = el('span', { class: 'gc-community__shape gc-community__shape--a', 'aria-hidden': 'true' });
        var shapeB = el('span', { class: 'gc-community__shape gc-community__shape--b', 'aria-hidden': 'true' });
        var shapeC = el('span', { class: 'gc-community__shape gc-community__shape--c', 'aria-hidden': 'true' });
        var mediaIcon = el('span', { class: 'gc-community__image-icon', 'aria-hidden': 'true' }, GCIcons.create(imageConfig.icon || 'bowl', { size: 40 }));
        imageWrap.appendChild(shapeA);
        imageWrap.appendChild(shapeB);
        imageWrap.appendChild(shapeC);
        imageWrap.appendChild(mediaIcon);
      }
      content.appendChild(imageWrap);
    }

    var actions = el('div', { class: 'gc-community__actions' });
    var stats = el('div', { class: 'gc-community__stats' });
    var tools = el('div', { class: 'gc-community__tools' });

    var likeBtn = button({
      variant: 'tertiary',
      size: 'sm',
      label: String(counts.likes),
      icon: 'heart',
      iconSize: 18,
      className: 'gc-community__action',
      onClick: function (event) { toggleLike(event); }
    });
    likeBtn.dataset.action = 'like';
    var commentBtn = button({
      variant: 'tertiary',
      size: 'sm',
      label: String(counts.comments),
      icon: 'message',
      iconSize: 18,
      className: 'gc-community__action',
      onClick: function (event) {
        if (typeof opts.onComment === 'function') opts.onComment({ count: counts.comments }, api, event);
      }
    });
    commentBtn.dataset.action = 'comment';
    stats.appendChild(likeBtn);
    stats.appendChild(commentBtn);

    var bookmarkBtn = button({
      variant: 'tertiary',
      size: 'sm',
      label: copy.saveShort,
      icon: 'bookmark',
      iconSize: 18,
      className: 'gc-community__action',
      onClick: function (event) { toggleBookmark(event); }
    });
    bookmarkBtn.dataset.action = 'bookmark';
    var shareBtn = button({
      variant: 'tertiary',
      size: 'sm',
      label: copy.shareShort,
      icon: 'share',
      iconSize: 18,
      className: 'gc-community__action',
      onClick: function (event) {
        if (typeof opts.onShare === 'function') opts.onShare({ author: author }, api, event);
      }
    });
    shareBtn.dataset.action = 'share';
    tools.appendChild(bookmarkBtn);
    tools.appendChild(shareBtn);
    actions.appendChild(stats);
    actions.appendChild(tools);
    content.appendChild(actions);

    function labelFor(btn, text) {
      var label = btn.querySelector('.gc-button__label');
      if (label) label.textContent = text;
    }

    function refresh() {
      labelFor(likeBtn, String(counts.likes));
      labelFor(commentBtn, String(counts.comments));
      likeBtn.setAttribute('aria-pressed', liked ? 'true' : 'false');
      likeBtn.setAttribute('aria-label',
        (liked ? copy.unlike : copy.like) + ' — ' + counts.likes + ' ' + (counts.likes === 1 ? copy.likesOne : copy.likesMany));
      commentBtn.setAttribute('aria-label', copy.comment + ' — ' + counts.comments + ' ' + (counts.comments === 1 ? copy.commentOne : copy.commentsMany));
      bookmarkBtn.setAttribute('aria-pressed', bookmarked ? 'true' : 'false');
      bookmarkBtn.setAttribute('aria-label', bookmarked ? copy.unbookmark : copy.bookmark);
      labelFor(bookmarkBtn, bookmarked ? copy.savedShort : copy.saveShort);
      shareBtn.setAttribute('aria-label', copy.share);
    }

    function toggleLike(event) {
      liked = !liked;
      counts.likes = Math.max(0, counts.likes + (liked ? 1 : -1));
      refresh();
      if (typeof opts.onLike === 'function') opts.onLike({ liked: liked, count: counts.likes }, api, event);
    }

    function toggleBookmark(event) {
      bookmarked = !bookmarked;
      refresh();
      if (typeof opts.onBookmark === 'function') opts.onBookmark({ bookmarked: bookmarked }, api, event);
    }

    refresh();

    var card = GCComposition.createCard({
      variant: 'editorial',
      padding: 'md',
      className: 'gc-community' + (opts.className ? ' ' + opts.className : ''),
      id: opts.id,
      content: content
    });
    var api = {
      element: card,
      toggleLike: toggleLike,
      toggleBookmark: toggleBookmark,
      getState: function () { return { liked: liked, bookmarked: bookmarked, likes: counts.likes, comments: counts.comments }; }
    };
    card._gcCommunity = api;
    return card;
  }

  global.GCBusiness = {
    SOURCE_LABELS: SOURCE_LABELS,
    DOCK_ITEMS: DOCK_ITEMS,
    createDock: createDock,
    createNutrientProgress: createNutrientProgress,
    createNutritionSummary: createNutritionSummary,
    createFoodItem: createFoodItem,
    createRecognitionResult: createRecognitionResult,
    createRiskIndicator: createRiskIndicator,
    createWeighingStatus: createWeighingStatus,
    createMealRecord: createMealRecord,
    createCommunityContentCard: createCommunityContentCard
  };

})(typeof window !== 'undefined' ? window : globalThis);
