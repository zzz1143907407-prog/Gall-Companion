/*
 * Gall Companion Design System — Unified Showcase
 * Dependency-free visual QA surface for Foundations, Basic, Composition,
 * Business components and responsive inspection. Reuses the component helpers.
 */
(function () {
  'use strict';

  var GCUI = window.GCUI;
  var GCButton = window.GCButton;
  var GCBasic = window.GCBasic;
  var GCComposition = window.GCComposition;
  var GCBusiness = window.GCBusiness;
  var GCIcons = window.GCIcons;
  var el = GCUI.el;

  var params = new URLSearchParams(window.location.search);
  var lang = params.get('lang') === 'zh' ? 'zh' : 'en';
  var toaster = null;
  var timers = [];
  var dockPreviews = [];
  var cleanups = [];

  var state = {
    activeDock: 'home',
    cardSelected: false,
    removableChips: ['peanuts', 'dairy', 'shellfish'],
    recognition: 'candidate',
    weighing: 'captured',
    weighingSimulated: true,
    meal: 'awaiting',
    mealPortion: null
  };

  var SECTIONS = [
    { id: 'foundations', en: 'Foundations', zh: '基础规范' },
    { id: 'basic', en: 'Basic components', zh: '基础组件' },
    { id: 'composition', en: 'Composition', zh: '组合组件' },
    { id: 'business', en: 'Gall business components', zh: '业务组件' },
    { id: 'responsive', en: 'Responsive preview', zh: '响应式预览' }
  ];

  function L(en, zh) { return lang === 'zh' ? zh : en; }
  function cssVar(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }
  function iconSvg(name, size) { return GCIcons.svg(name, { size: size || 20 }); }

  function clearTimers() {
    timers.forEach(function (id) { window.clearTimeout(id); });
    timers = [];
  }

  function addTimer(fn, ms) {
    var id = window.setTimeout(function () {
      timers = timers.filter(function (t) { return t !== id; });
      fn();
    }, ms);
    timers.push(id);
    return id;
  }

  function runCleanups() {
    cleanups.forEach(function (fn) { try { fn(); } catch (err) { /* no-op */ } });
    cleanups = [];
  }

  function toast(message, options) {
    if (toaster) toaster.show(message, options || {});
  }

  function makeButton(opts) {
    var options = opts || {};
    return GCButton.create({
      variant: options.variant || 'primary',
      size: options.size || 'md',
      label: options.label,
      ariaLabel: options.ariaLabel || null,
      iconOnly: Boolean(options.iconOnly),
      leadingIcon: options.icon ? iconSvg(options.icon, options.iconSize || 20) : null,
      trailingIcon: options.trailingIcon ? iconSvg(options.trailingIcon, options.iconSize || 20) : null,
      className: options.className || '',
      onClick: options.onClick,
      disabled: options.disabled,
      emphasis: options.emphasis
    });
  }

  function panel(id, number, titleEn, titleZh, lead, body) {
    var main = L(titleEn, titleZh);
    var secondary = L(titleZh, titleEn);
    return el('section', { class: 'panel', id: id, 'aria-labelledby': id + '-title' },
      el('header', { class: 'panel__head' },
        el('span', { class: 'section-index', 'aria-hidden': 'true' }, number),
        el('div', { class: 'panel__head-text' },
          el('h2', { class: 'panel__title', id: id + '-title' },
            main,
            el('span', { class: 'panel__title-alt', lang: lang === 'zh' ? 'en' : 'zh-Hans' }, ' · ' + secondary)
          ),
          el('p', { class: 'panel__lead' }, lead)
        )
      ),
      el('div', { class: 'panel__body' }, body)
    );
  }

  function demoCard(titleEn, titleZh, caption, content, extraClass) {
    return el('article', { class: 'demo-card' + (extraClass ? ' ' + extraClass : '') },
      el('header', { class: 'demo-card__head' },
        el('h3', { class: 'demo-card__title' }, L(titleEn, titleZh)),
        caption ? el('p', { class: 'demo-card__caption' }, caption) : null
      ),
      el('div', { class: 'demo-card__body' }, content)
    );
  }

  function metaLabel(text) {
    return el('span', { class: 'meta-label' }, text);
  }

  /* ================================================================
   * HERO / CHROME
   * ================================================================ */

  function buildToc() {
    var links = SECTIONS.map(function (section) {
      return el('a', { class: 'toc__link', href: '#' + section.id, dataset: { section: section.id } },
        el('span', { class: 'toc__dot', 'aria-hidden': 'true' }),
        L(section.en, section.zh)
      );
    });
    var sidebar = el('nav', { class: 'toc toc--sidebar', 'aria-label': L('Showcase sections', '展区导航') }, links.map(function (a) { return a.cloneNode(true); }));
    var topnav = el('nav', { class: 'toc toc--top', 'aria-label': L('Showcase sections', '展区导航') }, links);
    document.getElementById('sidebar-nav').replaceChildren(sidebar);
    document.getElementById('topnav').replaceChildren(topnav);
  }

  function setupTocSpy() {
    if (!('IntersectionObserver' in window)) return;
    var links = Array.prototype.slice.call(document.querySelectorAll('.toc__link'));
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        links.forEach(function (link) {
          var active = link.dataset.section === id;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });
    SECTIONS.forEach(function (section) {
      var node = document.getElementById(section.id);
      if (node) observer.observe(node);
    });
    cleanups.push(function () { observer.disconnect(); });
  }

  function updateStaticText() {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
    document.querySelectorAll('[data-i18n-en]').forEach(function (node) {
      node.textContent = lang === 'zh' ? node.dataset.i18nZh : node.dataset.i18nEn;
    });
  }

  /* ================================================================
   * FOUNDATIONS
   * ================================================================ */

  function swatch(token, nameEn, nameZh, roleEn, roleZh, extraClass) {
    var chip = el('span', { class: 'swatch__chip' + (extraClass ? ' ' + extraClass : '') });
    chip.style.backgroundColor = 'var(' + token + ')';
    return el('div', { class: 'swatch' },
      chip,
      el('div', { class: 'swatch__text' },
        el('p', { class: 'swatch__name' }, L(nameEn, nameZh)),
        el('code', { class: 'swatch__code' }, token + ' · ' + cssVar(token).toUpperCase()),
        el('p', { class: 'swatch__role' }, L(roleEn, roleZh))
      )
    );
  }

  function renderColorGroup(titleEn, titleZh, items, note) {
    var grid = el('div', { class: 'swatch-grid' }, items.map(function (item) {
      return swatch(item[0], item[1], item[2], item[3], item[4], item[5]);
    }));
    return demoCard(titleEn, titleZh, note || '', grid);
  }

  function renderFoundations() {
    var wrap = el('div', { class: 'stack-lg' });

    wrap.appendChild(el('div', { class: 'demo-grid demo-grid--2' },
      renderColorGroup('Brand & neutrals', '品牌与中性色', [
        ['--color-brand-primary', 'Brand primary', '品牌主色', 'Primary CTA, selected dock highlight', '主操作、底部导航选中高亮'],
        ['--color-brand-secondary', 'Brand secondary', '品牌辅助色', 'Supporting accent; pair with dark text', '辅助强调；仅配深色文字'],
        ['--color-brand-secondary-soft', 'Secondary soft', '辅助浅色', 'Supporting badge/icon surface (derived)', '辅助徽标／图标底色（派生）'],
        ['--color-brand-secondary-strong', 'Secondary strong', '辅助深色', 'Accessible accent for fills and icons (derived)', '用于填充与图标的可访问强调色（派生）'],
        ['--color-text-primary', 'Text primary', '主文字', 'Main text, headings, key values', '正文、标题与关键数值'],
        ['--color-text-secondary', 'Text secondary', '次文字', 'Supporting copy and metadata', '说明文字与元数据'],
        ['--color-text-tertiary', 'Text tertiary', '三级文字', 'Metadata; also used as 3:1 form boundary', '元数据；也用作 3:1 表单边界'],
        ['--color-text-disabled', 'Text disabled', '禁用文字', 'Disabled text only', '仅用于禁用状态'],
        ['--color-canvas', 'Canvas', '页面画布', 'App page background', '应用页面背景'],
        ['--color-surface-primary', 'Surface primary', '主表面', 'Cards, dialogs, sheets', '卡片、对话框与面板'],
        ['--color-surface-secondary', 'Surface secondary', '次表面', 'Secondary sections, tracks', '次级区域与进度轨道'],
        ['--color-border-default', 'Border default', '默认边界', 'Spec token; low contrast on white — see decision log', '规范 token；白底对比度偏低，见决策记录', 'swatch__chip--outline'],
        ['--color-border-strong', 'Border strong', '强调边界', 'Emphasized separators', '强调分隔线']
      ], L('Low-contrast border tokens are displayed as specified. Interactive controls use a ≥3:1 boundary or focus ring instead; see design-system/docs/decisions.md.',
        '低对比边界 token 按规范展示；交互控件改用 ≥3:1 的边界或焦点环，详见 design-system/docs/decisions.md。')),
      renderColorGroup('System feedback', '系统反馈色', [
        ['--color-success', 'Success base', '成功基色', 'Completion / healthy connection', '完成与连接成功'],
        ['--color-success-bg', 'Success soft', '成功浅底', 'Soft success surface', '成功提示底色'],
        ['--color-success-text', 'Success text', '成功文字', 'Text and icons on soft success', '成功状态文字与图标'],
        ['--color-warning', 'Warning base', '警告基色', 'Attention / recoverable issue', '需注意／可恢复问题'],
        ['--color-warning-bg', 'Warning soft', '警告浅底', 'Soft warning surface', '警告提示底色'],
        ['--color-warning-text', 'Warning text', '警告文字', 'Text and icons on soft warning', '警告状态文字与图标'],
        ['--color-error', 'Error base', '错误基色', 'Failed operation only', '仅用于操作失败'],
        ['--color-error-bg', 'Error soft', '错误浅底', 'Soft error surface', '错误提示底色'],
        ['--color-error-text', 'Error text', '错误文字', 'Text and icons on soft error', '错误状态文字与图标'],
        ['--color-scrim', 'Overlay scrim', '遮罩层', 'Modal and sheet backdrop', '弹层与底部面板背景遮罩'],
        ['--color-focus-ring', 'Focus ring', '焦点环', '2px visible focus outline', '2px 可见焦点轮廓', 'swatch__chip--ring']
      ], L('System feedback is separate from dietary risk. Health-risk UI never borrows error red automatically.',
        '系统反馈色与饮食风险相互独立；健康风险界面不会自动借用错误红色。'))
    ));

    wrap.appendChild(demoCard('Decorative fills', '装饰色', L('Decoration only — never small text, data borders, or health-risk indicators.', '仅用于装饰，不可用于小号文字、数据边框或健康风险指示。'),
      el('div', { class: 'swatch-grid swatch-grid--compact' }, [
        ['--color-decor-yellow', 'Decor yellow', '装饰黄', 'Illustration', '插画'],
        ['--color-decor-red', 'Decor red', '装饰红', 'Editorial shape', '编辑图形'],
        ['--color-decor-pink', 'Decor pink', '装饰粉', 'Editorial shape', '编辑图形'],
        ['--color-decor-sky', 'Decor sky', '装饰天蓝', 'Editorial shape', '编辑图形'],
        ['--color-decor-green', 'Decor green', '装饰绿', 'Editorial shape', '编辑图形'],
        ['--color-decor-sunbeam', 'Decor sunbeam', '装饰亮黄', 'Editorial shape', '编辑图形']
      ].map(function (item) { return swatch(item[0], item[1], item[2], item[3], item[4]); })))
    );

    /* Typography */
    var typeRows = [
      ['display', 'Display', '展示标题', '32 / 40', 'Playful Swiss clarity', '清晰友好的营养记录'],
      ['heading-lg', 'Heading Lg', '大标题', '28 / 36', 'Today’s nutrition at a glance', '今日营养一目了然'],
      ['heading-md', 'Heading Md', '中标题', '24 / 32', 'Confirmed intake, calmly shown', '平静呈现已确认摄入'],
      ['heading-sm', 'Heading Sm', '小标题', '20 / 28', 'Cholesterol · 140 mg', '胆固醇 · 140 毫克'],
      ['body-lg', 'Body Lg', '大正文', '18 / 27', 'Review the provisional result before confirming.', '确认前请先核对候选识别结果。'],
      ['body-md', 'Body Md', '正文', '16 / 24', 'Measure food on the scale, then confirm the portion.', '把食物放在秤上称重，然后确认实际摄入份量。'],
      ['body-sm', 'Body Sm', '小正文', '14 / 21', 'Demo targets are illustrative, not medical guidance.', '示例目标仅作演示，不构成医疗建议。'],
      ['caption', 'Caption', '说明文字', '12 / 18', 'Updated 2 hours ago · Simulation Mode', '2 小时前更新 · 模拟模式']
    ];
    var typeRowsEl = el('div', { class: 'type-scale' }, typeRows.map(function (row) {
      return el('div', { class: 'type-row' },
        el('div', { class: 'type-row__meta' },
          el('p', { class: 'type-row__name' }, L(row[1], row[2])),
          el('code', { class: 'type-row__spec' }, row[3] + ' · ' + row[0])
        ),
        el('div', { class: 'type-row__samples' },
          el('p', { class: 'type-sample type-sample--' + row[0], lang: 'en' }, row[4]),
          el('p', { class: 'type-sample type-sample--' + row[0], lang: 'zh-Hans' }, row[5])
        )
      );
    }));
    var numerals = el('div', { class: 'numerals-demo' },
      el('p', { class: 'numerals-demo__label' }, L('SF Pro Text tabular numerals keep comparable values aligned', 'SF Pro Text 等宽数字让对比数值保持对齐')),
      el('div', { class: 'numerals-demo__grid' },
        el('span', null, '1,240 kcal'), el('span', null, '32 g'), el('span', null, '11 g'), el('span', null, '140 mg')
      )
    );
    wrap.appendChild(demoCard('Typography', '字体排印', L('SF Pro Text for English headings, body, buttons and labels; PingFang SC for Chinese. JetBrains Mono is reserved for technical labels. Both languages are shown at every step.',
      '英文标题、正文、按钮与标签使用 SF Pro Text，中文使用 PingFang SC；JetBrains Mono 仅用于技术标签。每一级同时展示中英文。'),
      el('div', { class: 'stack-md' }, typeRowsEl, numerals)
    ));

    /* Spacing + radius */
    var spaceTokens = ['1', '2', '3', '4', '5', '6', '8', '10', '12', '16'];
    var spaceEl = el('div', { class: 'space-scale' }, spaceTokens.map(function (key) {
      var bar = el('span', { class: 'space-bar' });
      bar.style.width = 'var(--space-' + key + ')';
      return el('div', { class: 'space-row' },
        el('code', { class: 'space-row__name' }, 'space.' + key),
        el('span', { class: 'space-row__value' }, cssVar('--space-' + key)),
        el('span', { class: 'space-row__bar-wrap' }, bar)
      );
    }));
    var radiusKeys = ['xs', 'sm', 'md', 'lg', 'xl', 'pill', 'circle'];
    var radiusEl = el('div', { class: 'radius-grid' }, radiusKeys.map(function (key) {
      var box = el('span', { class: 'radius-demo' });
      box.style.borderRadius = 'var(--radius-' + key + ')';
      if (key === 'circle') box.classList.add('radius-demo--circle');
      return el('div', { class: 'radius-row' },
        box,
        el('p', { class: 'radius-row__name' }, 'radius.' + key),
        el('code', { class: 'radius-row__value' }, cssVar('--radius-' + key))
      );
    }));
    wrap.appendChild(el('div', { class: 'demo-grid demo-grid--2' },
      demoCard('Spacing scale', '间距刻度', L('4px base unit; systematic rhythm keeps dense nutrition data calm.', '以 4px 为基础单位，用系统化节奏保持密集营养数据的平静感。'), spaceEl),
      demoCard('Radius', '圆角', L('Largest radius is reserved for feature cards and sheets, not every control.', '最大圆角只留给重点卡片与底部面板，而非所有控件。'), radiusEl)
    ));

    /* Shadows + motion */
    var shadowKeys = ['card', 'feature', 'button', 'overlay', 'dock'];
    var shadowEl = el('div', { class: 'shadow-grid' }, shadowKeys.map(function (key) {
      var box = el('div', { class: 'shadow-demo shadow-demo--' + key });
      box.style.boxShadow = 'var(--shadow-' + key + ')';
      return el('div', { class: 'shadow-row' }, box,
        el('div', null,
          el('p', { class: 'shadow-row__name' }, 'shadow.' + key),
          el('code', { class: 'shadow-row__value' }, cssVar('--shadow-' + key))
        )
      );
    }));
    var motionEl = el('div', { class: 'motion-list' }, [
      ['fast', 'Pressed feedback, icon toggle', '按下反馈、图标切换'],
      ['base', 'Surface, border, selected changes', '表面、边框与选中变化'],
      ['slow', 'Small panel or content transition', '小面板或内容切换'],
      ['sheet', 'Bottom sheet entrance / exit', '底部面板进入／退出'],
      ['emphasis', 'One-time success emphasis', '一次性成功强调']
    ].map(function (row) {
      var bar = el('span', { class: 'motion-bar' });
      bar.style.width = 'var(--motion-' + row[0] + ')';
      return el('div', { class: 'motion-row' },
        el('code', { class: 'motion-row__name' }, 'motion.' + row[0]),
        el('span', { class: 'motion-row__value' }, cssVar('--motion-' + row[0])),
        el('span', { class: 'motion-row__track' }, bar),
        el('span', { class: 'motion-row__use' }, L(row[1], row[2]))
      );
    }));
    wrap.appendChild(el('div', { class: 'demo-grid demo-grid--2' },
      demoCard('Shadows', '阴影', L('Borders for standard cards; hard offsets only for brand moments; soft shadows for floating surfaces.', '标准卡片用边框，品牌强调时刻才用硬偏移阴影，浮动表面使用柔和阴影。'), shadowEl),
      demoCard('Motion tokens', '动效 token', L('Durations only from the shared scale; every animation has a reduced-motion static equivalent.', '时长只取共享刻度；所有动效在减少动态模式下都有静态替代。'), motionEl)
    ));

    /* Icons */
    var iconGrid = el('div', { class: 'icon-grid' }, GCIcons.names.map(function (name) {
      var btn = el('button', {
        class: 'icon-cell',
        type: 'button',
        'aria-label': L('Copy icon name ', '复制图标名称 ') + name,
        title: L('Click to copy ', '点击复制 ') + name,
        onClick: function () {
          var done = function () { toast(L('Icon name copied: ', '已复制图标名称：') + name, { tone: 'success', icon: 'check-circle' }); };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(name).then(done, done);
          } else done();
        }
      });
      btn.appendChild(GCIcons.create(name, { size: 24 }));
      btn.appendChild(el('span', { class: 'icon-cell__name' }, name));
      return btn;
    }));
    wrap.appendChild(demoCard('Soft Rounded Organic icon set', '柔和有机图标集', L('24px grid, 1.8px rounded stroke, currentColor. Click an icon to copy its name.', '24px 网格、1.8px 圆头描边、跟随 currentColor；点击图标可复制名称。'), iconGrid));

    return wrap;
  }

  /* ================================================================
   * BASIC COMPONENTS
   * ================================================================ */

  function sampleItem(label, node) {
    return el('div', { class: 'sample-item' }, metaLabel(label), node);
  }

  function renderButtonCard() {
    var variants = ['primary', 'secondary', 'tertiary', 'destructive'];
    var labels = {
      primary: L('Save meal', '保存餐食'),
      secondary: L('View details', '查看详情'),
      tertiary: L('Edit', '编辑'),
      destructive: L('Delete record', '删除记录')
    };
    var variantRow = el('div', { class: 'sample-row sample-row--wrap' }, variants.map(function (variant) {
      return makeButton({
        variant: variant,
        size: 'md',
        label: labels[variant],
        icon: variant === 'primary' ? 'check' : null,
        onClick: function () {
          toast(L('Button clicked: ', '已点击按钮：') + labels[variant] + L(' (demo only)', '（仅演示）'));
        }
      });
    }));

    var sizeRow = el('div', { class: 'sample-row sample-row--wrap' },
      makeButton({ variant: 'primary', size: 'sm', label: L('Small', '小号'), icon: 'plus', iconSize: 16, onClick: function () { toast(L('Small button (demo only)', '小号按钮（仅演示）')); } }),
      makeButton({ variant: 'primary', size: 'md', label: L('Medium', '中号'), icon: 'plus', onClick: function () { toast(L('Medium button (demo only)', '中号按钮（仅演示）')); } }),
      makeButton({ variant: 'primary', size: 'lg', label: L('Large', '大号'), icon: 'plus', onClick: function () { toast(L('Large button (demo only)', '大号按钮（仅演示）')); } }),
      makeButton({ variant: 'primary', size: 'md', label: L('Brand moment', '品牌强调'), emphasis: true, onClick: function () { toast(L('Brand-emphasis button (demo only)', '品牌强调按钮（仅演示）')); } })
    );

    var loadingBtn = makeButton({ variant: 'secondary', size: 'md', label: L('Loading', '加载中') });
    GCButton.setLoading(loadingBtn, true);
    var successBtn = makeButton({ variant: 'primary', size: 'md', label: L('Saved', '已保存'), icon: 'check-circle' });
    successBtn.classList.add('is-success');
    var stateRow = el('div', { class: 'sample-row sample-row--wrap' },
      loadingBtn,
      successBtn,
      makeButton({ variant: 'secondary', size: 'md', label: L('Disabled', '已禁用'), disabled: true }),
      makeButton({ variant: 'secondary', size: 'md', iconOnly: true, icon: 'plus', ariaLabel: L('Add food', '添加食物'), onClick: function () { toast(L('Icon-only button (demo only)', '图标按钮（仅演示）')); } }),
      makeButton({ variant: 'tertiary', size: 'sm', label: L('Forced focus sample', '强制焦点示例'), className: 'demo-forced-focus' })
    );
    var focusBtn = stateRow.querySelector('.demo-forced-focus');
    focusBtn.setAttribute('data-force-state', 'focus');

    return demoCard('Button', '按钮', L('Four variants, three sizes, 44px targets. The complete pilot remains at showcase/button-showcase.html.',
      '四种变体、三种尺寸、44px 触控目标；完整试点页保留在 showcase/button-showcase.html。'),
      el('div', { class: 'stack-md' },
        el('div', { class: 'sample-stack' }, metaLabel(L('Variants', '变体')), variantRow),
        el('div', { class: 'sample-stack' }, metaLabel(L('Sizes & brand emphasis', '尺寸与品牌强调')), sizeRow),
        el('div', { class: 'sample-stack' }, metaLabel(L('States & icon-only', '状态与纯图标')), stateRow),
        el('div', { class: 'inline-link-row' },
          el('a', { class: 'text-link', href: 'button-showcase.html' }, L('Open the full Button pilot ↗', '打开完整 Button 试点页 ↗'))
        )
      )
    );
  }

  function renderInputCard() {
    var searchHelper = L('Search by food name; the trailing button clears the field.', '按食物名称搜索；尾部按钮可清除输入。');
    var searchField;
    searchField = GCBasic.createInput({
      id: 'demo-search-input',
      label: L('Search foods', '搜索食物'),
      variant: 'search',
      leadingIcon: 'search',
      placeholder: L('Try “rice” or “chicken”', '试试“米饭”或“鸡肉”'),
      helper: searchHelper,
      trailingAction: {
        icon: 'x',
        ariaLabel: L('Clear search', '清除搜索'),
        onClick: function () {
          searchField._gcInput.value = '';
          searchField._gcInput.focus();
          GCBasic.setFieldState(searchField, { helper: L('Search cleared.', '已清除搜索。') });
        }
      }
    });
    searchField._gcInput.addEventListener('input', function () {
      GCBasic.setFieldState(searchField, { helper: searchHelper });
    });

    var numericField = GCBasic.createInput({
      label: L('Weight (g)', '重量（克）'),
      variant: 'numeric',
      suffix: 'g',
      placeholder: '180',
      inputMode: 'decimal',
      helper: L('Unit is explicit in the label and suffix; nothing is inferred.', '单位在标签与后缀中明确标注，组件不会自动推断。')
    });

    var noteField = GCBasic.createInput({
      label: L('Portion note', '份量备注'),
      optional: L('Optional', '选填'),
      variant: 'multiline',
      rows: 3,
      placeholder: L('e.g. shared half with a friend', '例如：与朋友分食一半'),
      helper: L('Multiline text keeps 16px minimum size.', '多行文本保持至少 16px 字号。')
    });

    var fields = el('div', { class: 'input-stack' }, searchField, numericField, noteField);

    var stateGrid = el('div', { class: 'input-grid' },
      GCBasic.createInput({ label: L('Default', '默认'), placeholder: L('e.g. Oatmeal', '例如：燕麦粥'), helper: L('Helper text', '辅助说明') }),
      GCBasic.createInput({ label: L('Filled', '已填写'), value: L('Chicken rice bowl', '鸡肉饭'), helper: L('Filled value', '已填写的值') }),
      GCBasic.createInput({ label: L('Error', '错误'), required: true, placeholder: L('Food name', '食物名称'), error: L('Enter a food name.', '请输入食物名称。') }),
      GCBasic.createInput({ label: L('Read-only', '只读'), value: L('Free Scan', '自由扫描'), readOnly: true, helper: L('Read-only source', '只读来源') }),
      GCBasic.createInput({ label: L('Disabled', '禁用'), value: L('Locked value', '锁定值'), disabled: true, helper: L('Disabled input', '禁用输入') }),
      GCBasic.createInput({ label: L('Loading', '加载中'), value: 'rice', loading: true, helper: L('Looking up food…', '正在查找食物…') })
    );

    return demoCard('Input', '输入框', L('Text, search, numeric and multiline variants with 50px height, 16px radius and explicit units.',
      '支持文本、搜索、数字与多行变体；高度 50px、圆角 16px，单位明确标注。'),
      el('div', { class: 'stack-lg' },
        fields,
        el('div', { class: 'sample-stack' }, metaLabel(L('State samples', '状态示例')), stateGrid)
      )
    );
  }

  function renderSelectionCard() {
    var status = el('p', { class: 'live-note', role: 'status', 'aria-live': 'polite' },
      L('Change a control to hear and see its state.', '更改任一控件即可查看并朗读其状态。'));
    function setStatus(text) { status.textContent = text; }

    var checkboxStack = el('div', { class: 'control-stack' },
      GCBasic.createCheckbox({
        label: L('Include snacks in weekly view', '在每周视图中包含零食'),
        helper: L('Independent checkbox option', '独立复选项'),
        onChange: function (event) { setStatus(L('Include snacks: ', '包含零食：') + (event.target.checked ? L('on', '开') : L('off', '关'))); }
      }),
      GCBasic.createCheckbox({
        label: L('Select all days', '选择全部日期'),
        helper: L('Indeterminate when only some days are selected', '仅部分日期选中时显示半选'),
        indeterminate: true,
        onChange: function (event) { setStatus(L('Select all days changed.', '“选择全部日期”已更改。')); }
      }),
      GCBasic.createCheckbox({
        label: L('Confirm consumed portion', '确认实际摄入份量'),
        error: L('Confirm the portion before saving.', '保存前请确认份量。'),
        onChange: function (event) { setStatus(L('Portion confirmation: ', '份量确认：') + (event.target.checked ? L('confirmed', '已确认') : L('not confirmed', '未确认'))); }
      }),
      GCBasic.createCheckbox({
        label: L('Unavailable option', '不可用选项'),
        helper: L('Disabled checked sample', '禁用且选中示例'),
        checked: true,
        disabled: true
      })
    );

    var mealLabels = { breakfast: L('Breakfast', '早餐'), lunch: L('Lunch', '午餐'), dinner: L('Dinner', '晚餐'), snack: L('Snack', '加餐') };
    var mealRadio = GCBasic.createRadioGroup({
      name: GCUI.nextId('meal-occasion'),
      legend: L('Meal occasion', '餐食时段'),
      options: [
        { value: 'breakfast', label: mealLabels.breakfast },
        { value: 'lunch', label: mealLabels.lunch, checked: true },
        { value: 'dinner', label: mealLabels.dinner },
        { value: 'snack', label: mealLabels.snack }
      ],
      onChange: function (value) { setStatus(L('Meal occasion: ', '餐食时段：') + mealLabels[value]); }
    });
    var errorRadio = GCBasic.createRadioGroup({
      name: GCUI.nextId('portion-radio'),
      legend: L('Portion (error sample)', '份量（错误示例）'),
      error: L('Choose a portion to continue.', '请选择份量后继续。'),
      options: [
        { value: 'half', label: L('Half', '一半') },
        { value: 'all', label: L('All', '全部') }
      ],
      onChange: function (value) { setStatus(L('Portion selected: ', '已选份量：') + value); }
    });

    var switchStack = el('div', { class: 'control-stack' },
      GCBasic.createSwitch({
        label: L('Show nutrition priorities on Home', '在首页显示营养重点'),
        helper: L('Immediate on/off setting', '即时生效的开关设置'),
        checked: true,
        onChange: function (event) { setStatus(L('Home priorities: ', '首页营养重点：') + (event.target.checked ? L('shown', '显示') : L('hidden', '隐藏'))); }
      }),
      GCBasic.createSwitch({
        label: L('Sync over cellular', '使用蜂窝网络同步'),
        helper: L('Disabled switch sample', '禁用开关示例'),
        checked: true,
        disabled: true
      })
    );

    return demoCard('Selection controls', '选择控件', L('Checkbox, radio and switch use native inputs with 44px label targets, visible focus and text-supported error states.',
      '复选框、单选与开关均使用原生控件，标签触控目标为 44px，焦点可见，错误状态有文字说明。'),
      el('div', { class: 'stack-md' },
        el('div', { class: 'control-grid' },
          el('div', { class: 'control-group' }, metaLabel(L('Checkbox', '复选框')), checkboxStack),
          el('div', { class: 'control-group' }, metaLabel(L('Radio', '单选框')), mealRadio, errorRadio),
          el('div', { class: 'control-group' }, metaLabel(L('Switch', '开关')), switchStack)
        ),
        status
      )
    );
  }

  function renderBadgeChipCard() {
    var badges = el('div', { class: 'sample-row sample-row--wrap' },
      GCBasic.createBadge({ label: L('Neutral', '中性'), variant: 'neutral' }),
      GCBasic.createBadge({ label: L('Brand', '品牌'), variant: 'brand' }),
      GCBasic.createBadge({ label: L('Supporting', '辅助'), variant: 'supporting' }),
      GCBasic.createBadge({ label: L('Success', '成功'), variant: 'success', icon: 'check-circle' }),
      GCBasic.createBadge({ label: L('Warning', '警告'), variant: 'warning', icon: 'alert-circle' }),
      GCBasic.createBadge({ label: L('Error', '错误'), variant: 'error', icon: 'x-circle' }),
      GCBasic.createBadge({ label: L('Health risk', '健康风险'), variant: 'health-risk', icon: 'info' })
    );
    var badgeSizes = el('div', { class: 'sample-row sample-row--wrap' },
      GCBasic.createBadge({ label: L('Small · 24', '小号 · 24'), variant: 'neutral', size: 'sm' }),
      GCBasic.createBadge({ label: L('Medium · 28', '中号 · 28'), variant: 'brand', size: 'md', dot: true }),
      GCBasic.createBadge({ label: L('Large · 32', '大号 · 32'), variant: 'supporting', size: 'lg', icon: 'leaf' })
    );

    var tags = el('div', { class: 'sample-row sample-row--wrap' },
      GCBasic.createTag({ label: L('Neutral', '中性'), variant: 'neutral' }),
      GCBasic.createTag({ label: L('Brand', '品牌'), variant: 'brand' }),
      GCBasic.createTag({ label: L('Supporting', '辅助'), variant: 'supporting', icon: 'leaf' }),
      GCBasic.createTag({ label: L('Outline', '描边'), variant: 'outline' }),
      GCBasic.createTag({ label: L('Success', '成功'), variant: 'success', size: 'sm' })
    );

    var filterRow = el('div', { class: 'chip-row' });
    function buildFilters() {
      var defs = [
        { label: L('High fiber', '高纤维'), icon: 'leaf', pressed: true },
        { label: L('Low sugar', '低糖'), icon: 'activity' },
        { label: L('Vegetarian', '素食'), icon: 'bowl' },
        { label: L('Quick meals', '快手餐'), icon: 'clock' }
      ];
      filterRow.replaceChildren.apply(filterRow, defs.map(function (def) {
        return GCBasic.createChip({ label: def.label, icon: def.icon, pressed: def.pressed, onChange: function (pressed) {
          toast(L('Filter ', '筛选 ') + def.label + ': ' + (pressed ? L('on', '开') : L('off', '关')));
        } });
      }));
      filterRow.appendChild(GCBasic.createChip({ label: L('Disabled', '禁用'), disabled: true }));
      filterRow.appendChild(GCBasic.createChip({ label: L('Small', '小号'), size: 'sm', pressed: true }));
    }
    buildFilters();

    var removeContainer = el('div', { class: 'chip-row' });
    var chipLabels = { peanuts: L('Peanuts', '花生'), dairy: L('Dairy', '乳制品'), shellfish: L('Shellfish', '贝类') };
    var resetChips = makeButton({
      variant: 'secondary',
      size: 'sm',
      label: L('Reset removals', '恢复已移除标签'),
      onClick: function () {
        state.removableChips = ['peanuts', 'dairy', 'shellfish'];
        renderRemoveChips(0);
      }
    });
    function renderRemoveChips(focusIndex) {
      removeContainer.replaceChildren.apply(removeContainer, state.removableChips.map(function (key, index) {
        return GCBasic.createRemovableChip({
          label: chipLabels[key],
          removeLabel: L('Remove ', '移除 ') + chipLabels[key],
          onRemove: function () {
            state.removableChips.splice(index, 1);
            renderRemoveChips(Math.min(index, state.removableChips.length - 1));
            toast(L('Removed ', '已移除 ') + chipLabels[key]);
          }
        });
      }));
      if (!state.removableChips.length) {
        removeContainer.appendChild(el('p', { class: 'empty-note' }, L('All chips removed. Use Reset removals to restore.', '已移除全部标签，可使用“恢复已移除标签”。')));
      }
      if (focusIndex >= 0) {
        var removeButtons = removeContainer.querySelectorAll('.gc-chip__remove');
        if (removeButtons[focusIndex]) removeButtons[focusIndex].focus();
        else resetChips.focus();
      }
    }
    renderRemoveChips(-1);

    return demoCard('Badge, Tag & Chip', '徽标、标签与筛选片', L('Non-interactive labels stay compact; chips are interactive filters or removable tokens. Health-risk styling stays neutral until a validated risk palette exists.',
      '徽标与标签为非交互标签；筛选片可用于筛选或移除。健康风险样式在风险色板通过验证前保持中性描边。'),
      el('div', { class: 'stack-md' },
        el('div', { class: 'sample-stack' }, metaLabel(L('Badge variants', '徽标变体')), badges),
        el('div', { class: 'sample-stack' }, metaLabel(L('Badge sizes', '徽标尺寸')), badgeSizes),
        el('div', { class: 'sample-stack' }, metaLabel(L('Tags', '标签')), tags),
        el('div', { class: 'sample-stack' }, metaLabel(L('Filter chips (toggle with click, Space or Enter)', '筛选片（点击、空格或回车切换）')), filterRow),
        el('div', { class: 'sample-stack' }, metaLabel(L('Removable chips (44px remove target, focus moves to the next chip)', '可移除标签（44px 移除目标，焦点移到下一个标签）')), removeContainer,
          el('div', { class: 'inline-link-row' }, resetChips))
      )
    );
  }

  function renderBasic() {
    return el('div', { class: 'stack-lg' }, renderButtonCard(), renderInputCard(), renderSelectionCard(), renderBadgeChipCard());
  }

  /* ================================================================
   * COMPOSITION COMPONENTS
   * ================================================================ */

  function renderCardsDemo() {
    var standard = GCComposition.createCard({
      variant: 'standard',
      title: L('Standard card', '标准卡片'),
      description: L('White surface, 1px neutral border, no shadow. The default grouping container.', '白色表面、1px 中性边框、无阴影，是默认的内容分组容器。'),
      content: el('p', { class: 'card-copy' }, L('Use whitespace and borders before adding shadows or extra cards.', '优先用留白与边框分隔内容，而不是叠加阴影或嵌套卡片。')),
      footer: makeButton({ variant: 'tertiary', size: 'sm', label: L('Details', '详情'), trailingIcon: 'chevron-right', iconSize: 16, onClick: function () { toast(L('Standard card action (demo only).', '标准卡片操作（仅演示）。')); } })
    });

    var featureContent = el('div', { class: 'card-stack' },
      el('p', { class: 'card-copy' }, L('One key highlight per screen at most. The hard-offset feature shadow is optional here.', '每个屏幕最多一个重点强调；此处可选硬偏移强调阴影。')),
      GCBasic.createTag({ label: L('Brand moment', '品牌强调'), variant: 'neutral' })
    );
    var feature = GCComposition.createCard({
      variant: 'feature',
      elevated: true,
      title: L('Feature card', '重点卡片'),
      content: featureContent
    });

    var dataCardContent = el('div', { class: 'data-kpi' },
      el('p', { class: 'data-kpi__label' }, L('Confirmed energy · demo', '已确认能量 · 示例')),
      el('p', { class: 'data-kpi__value' }, el('span', null, '1,240'), el('span', { class: 'data-kpi__unit' }, 'kcal')),
      el('p', { class: 'data-kpi__meta' }, L('Aligned with tabular numerals and explicit units.', '使用等宽数字与明确单位对齐。'))
    );
    var dataCard = GCComposition.createCard({ variant: 'data', title: L('Data card', '数据卡片'), content: dataCardContent });

    var editorial = GCComposition.createCard({
      variant: 'editorial',
      title: L('Editorial card', '编辑内容卡片'),
      headerAction: GCBasic.createTag({ label: L('Community', '社区'), variant: 'supporting', size: 'sm' }),
      content: [
        el('p', { class: 'card-copy' }, L('Decorative shapes may frame media, but never sit behind user-generated text.', '装饰图形可用于媒体区域，但绝不置于用户生成文字背后。')),
        el('div', { class: 'editorial-swatches', 'aria-hidden': 'true' },
          el('span', { class: 'shape-pill shape-pill--pink' }),
          el('span', { class: 'shape-pill shape-pill--sky' }),
          el('span', { class: 'shape-pill shape-pill--yellow' })
        )
      ]
    });

    var interactiveStatus = el('span', { class: 'interactive-card__status' }, state.cardSelected ? L('Selected', '已选中') : L('Not selected', '未选中'));
    var interactive = GCComposition.createCard({
      variant: 'interactive',
      selected: state.cardSelected,
      className: 'demo-interactive-card',
      content: [
        el('span', { class: 'gc-card__title' }, L('Selectable card', '可选择卡片')),
        el('span', { class: 'gc-card__text' }, L('Click, Space or Enter toggles a clear selected state and focus ring.', '点击、空格或回车可切换明确的选中状态与焦点环。')),
        interactiveStatus
      ],
      onClick: function () {
        state.cardSelected = !state.cardSelected;
        interactive.setAttribute('aria-pressed', state.cardSelected ? 'true' : 'false');
        interactive.classList.toggle('is-selected', state.cardSelected);
        interactiveStatus.textContent = state.cardSelected ? L('Selected', '已选中') : L('Not selected', '未选中');
        toast(state.cardSelected ? L('Card selected (demo only).', '已选中卡片（仅演示）。') : L('Card selection cleared.', '已取消卡片选择。'));
      }
    });

    var disabled = GCComposition.createCard({
      variant: 'interactive',
      disabled: true,
      content: [
        el('span', { class: 'gc-card__title' }, L('Disabled card', '禁用卡片')),
        el('span', { class: 'gc-card__text' }, L('Unavailable actions stay readable and clearly inactive.', '不可用操作保持可读并明确显示为不可用。'))
      ]
    });

    return demoCard('Card', '卡片', L('Standard, feature, data, editorial and interactive variants; interactive cards are native buttons with pressed, focus and disabled states.',
      '包含标准、重点、数据、编辑内容与可交互变体；可交互卡片使用原生按钮，具备按下、焦点与禁用状态。'),
      el('div', { class: 'card-grid' }, standard, feature, dataCard, editorial,
        el('div', { class: 'card-grid__wide' }, interactive, disabled))
    );
  }

  function renderTabsSegmentedDemo() {
    var tabs = GCComposition.createTabs({
      id: 'showcase-tabs',
      label: L('Demo meal sections', '演示餐食分区'),
      selected: 'overview',
      tabs: [
        {
          id: 'overview', label: L('Overview', '概览'), icon: 'diary',
          panel: el('div', { class: 'tab-panel' },
            el('p', { class: 'card-copy' }, L('Tabs switch sibling content panels. Selection uses weight, an underline and aria-selected — not colour alone.', '标签页切换同级内容面板；选中状态通过字重、下划线与 aria-selected 共同表达，而非仅靠颜色。')),
            el('div', { class: 'sample-row sample-row--wrap' },
              GCBasic.createBadge({ label: L('Lunch · 12:40', '午餐 · 12:40'), variant: 'neutral', size: 'sm' }),
              GCBasic.createBadge({ label: L('Confirmed', '已确认'), variant: 'success', size: 'sm', icon: 'check-circle' })
            )
          )
        },
        {
          id: 'nutrients', label: L('Nutrients', '营养素'), icon: 'leaf',
          panel: el('div', { class: 'tab-panel' }, el('p', { class: 'card-copy' }, L('Fat 32 g · Saturated fat 11 g · Cholesterol 140 mg (sample values).', '脂肪 32 g · 饱和脂肪 11 g · 胆固醇 140 mg（示例数值）。')))
        },
        {
          id: 'portions', label: L('Portions', '份量'), icon: 'utensils',
          panel: el('div', { class: 'tab-panel' }, el('p', { class: 'card-copy' }, L('Confirmed consumed portion: all of the recorded meal.', '已确认实际摄入份量：全部记录餐食。')))
        },
        {
          id: 'notes', label: L('Notes (disabled)', '备注（禁用）'), disabled: true,
          panel: el('div', { class: 'tab-panel' }, el('p', { class: 'card-copy' }, L('Disabled tab content is skipped by keyboard navigation.', '禁用标签页会被键盘导航跳过。')))
        }
      ]
    });

    var segmentPreview = el('p', { class: 'live-note', role: 'status', 'aria-live': 'polite' });
    var segmentCopy = {
      day: L('Day view — today’s confirmed intake only.', '按日视图——仅显示今日已确认摄入。'),
      week: L('Week view — compare confirmed daily totals.', '按周视图——对比每日已确认总量。'),
      month: L('Month view — spot longer-term patterns.', '按月视图——观察更长期趋势。')
    };
    var segment = GCComposition.createSegmented({
      label: L('Time range', '时间范围'),
      value: 'day',
      options: [
        { value: 'day', label: L('Day', '日'), icon: 'clock' },
        { value: 'week', label: L('Week', '周'), icon: 'diary' },
        { value: 'month', label: L('Month', '月'), icon: 'activity' },
        { value: 'year', label: L('Year (disabled)', '年（禁用）'), disabled: true }
      ],
      onChange: function (value) { segmentPreview.textContent = segmentCopy[value]; }
    });
    segmentPreview.textContent = segmentCopy.day;

    return el('div', { class: 'demo-grid demo-grid--2' },
      demoCard('Tabs', '标签页', L('Arrow keys, Home and End move between tabs; each panel is keyboard reachable.', '方向键、Home 与 End 可在标签间移动；每个面板都可通过键盘访问。'), tabs),
      demoCard('Segmented control', '分段控件', L('Changes a local mode or value inside one view. The selected segment is raised with an outline and bold weight.', '在同一视图内切换局部模式或数值；选中项通过描边与加粗突出。'),
        el('div', { class: 'stack-md' }, segment, segmentPreview)
      )
    );
  }

  function renderProgressDemo() {
    var rangeId = 'demo-progress-range';
    var progressMount = el('div', { class: 'progress-mount' });
    var output = el('output', { class: 'range-output', for: rangeId }, '78 g');
    var range = el('input', {
      class: 'demo-range',
      id: rangeId,
      type: 'range',
      min: '0',
      max: '140',
      step: '1',
      value: '78',
      'aria-label': L('Adjust demo nutrient value', '调整演示营养数值')
    });
    function paint(value) {
      var numeric = Number(value);
      output.textContent = numeric + ' g';
      progressMount.replaceChildren(GCComposition.createProgress({
        label: L('Fat · demo value', '脂肪 · 演示值'),
        value: numeric,
        max: 100,
        unit: 'g',
        helper: L('Demo reference target 100 g — illustrative, not medical guidance.', '示例参考目标 100 g，仅作演示，不构成医疗建议。'),
        overText: L('Above target — the actual value stays visible; the bar clamps at 100%.', '高于目标——实际数值仍完整显示，进度条在 100% 封顶。')
      }));
    }
    range.addEventListener('input', function () { paint(range.value); });
    paint(78);

    var variantCards = el('div', { class: 'progress-grid' },
      GCComposition.createProgress({ label: L('Profile setup', '资料完善'), value: 4, max: 5, unit: L('steps', '项'), tone: 'success', helper: L('System completion example', '系统完成度示例') }),
      GCComposition.createProgress({ label: L('Storage used', '存储占用'), value: 9, max: 10, unit: 'GB', tone: 'warning', helper: L('System capacity example — not health data', '系统容量示例，非健康数据'), size: 'compact' }),
      GCComposition.createProgress({ label: L('Demo upload', '演示上传'), value: 2, max: 6, unit: L('files', '个文件'), tone: 'error', helper: L('System failure example', '系统失败示例') }),
      GCComposition.createProgress({ label: L('Looking up food', '查找食物'), indeterminate: true, valueText: L('Searching…', '搜索中…'), loadingText: L('Looking up food', '查找食物'), helper: L('Indeterminate loading state', '不确定进度的加载状态'), size: 'compact' }),
      GCComposition.createProgress({ label: L('Cholesterol', '胆固醇'), value: 140, unit: 'mg', hasTarget: false, helper: L('No validated target — measured value only, no misleading bar.', '无经验证目标——仅显示测量值，不展示易误导的进度条。') }),
      GCComposition.createProgress({ label: L('Nutrient above target', '高于目标的营养素'), value: 132, max: 100, unit: 'g', helper: L('Static example of overflow handling.', '溢出处理的静态示例。') })
    );

    return demoCard('Progress', '进度条', L('Measurable value + defined target only. The bar carries ARIA values; above-target values stay visible in text and aria-valuetext.',
      '仅用于可测量数值与明确目标；进度条提供 ARIA 数值，高于目标时文本与 aria-valuetext 仍显示实际值。'),
      el('div', { class: 'stack-lg' },
        el('div', { class: 'progress-playground' },
          el('label', { class: 'range-label', for: rangeId }, L('Interactive value (target 100 g)', '交互数值（目标 100 g）')),
          el('div', { class: 'range-row' }, range, output),
          progressMount
        ),
        el('div', { class: 'sample-stack' }, metaLabel(L('System tones, compact, loading, no-target and overflow samples', '系统色调、紧凑、加载、无目标与溢出示例')), variantCards)
      )
    );
  }

  function removeOverlay(controller) {
    if (controller && controller.element) {
      if (controller.element.open) controller.element.close();
      controller.element.remove();
    }
  }

  function openDemoDialog() {
    var controller = GCComposition.createDialog({
      title: L('Discard changes?', '放弃更改？'),
      description: L('Your unsaved portion edit will be lost.', '未保存的份量修改将丢失。'),
      body: el('p', { class: 'dialog-copy' }, L('Use a dialog only for consequential decisions. Focus stays inside the native top-layer dialog, Escape closes it, and focus returns to the trigger.',
        '仅在需要确认重要决定时使用对话框。焦点限制在原生顶层对话框内，Escape 可关闭，关闭后焦点返回触发按钮。')),
      closeLabel: L('Close dialog', '关闭对话框'),
      actions: [
        { label: L('Keep editing', '继续编辑'), variant: 'secondary', value: 'keep' },
        {
          label: L('Discard changes', '放弃更改'),
          variant: 'destructive',
          value: 'discard',
          onClick: function () {
            toast(L('Changes discarded (demo only).', '已放弃更改（仅演示）。'), { tone: 'info', icon: 'trash' });
          }
        }
      ],
      onClose: function () { controller.element.remove(); }
    });
    cleanups.push(function () { removeOverlay(controller); });
    controller.open();
  }

  function openDemoSheet() {
    var filters = { highFiber: true, quick: false, vegetarian: false };
    var controller;
    controller = GCComposition.createBottomSheet({
      title: L('Filter community', '筛选社区'),
      description: L('Choose topics to show in the feed. Your selection is applied only when you confirm.',
        '选择要在动态中显示的主题；只有确认后才会应用筛选。'),
      closeLabel: L('Close filter sheet', '关闭筛选面板'),
      body: function () {
        var stack = el('div', { class: 'sheet-form' },
          GCBasic.createCheckbox({
            label: L('High fiber meals', '高纤维餐食'),
            helper: L('Sample filter', '示例筛选条件'),
            checked: filters.highFiber,
            onChange: function (event) { filters.highFiber = event.target.checked; }
          }),
          GCBasic.createCheckbox({
            label: L('Quick meals', '快手餐'),
            helper: L('Sample filter', '示例筛选条件'),
            checked: filters.quick,
            onChange: function (event) { filters.quick = event.target.checked; }
          }),
          GCBasic.createCheckbox({
            label: L('Vegetarian', '素食'),
            helper: L('Sample filter', '示例筛选条件'),
            checked: filters.vegetarian,
            onChange: function (event) { filters.vegetarian = event.target.checked; }
          }),
          el('p', { class: 'sheet-hint' }, L('No drag handle is shown because drag-to-dismiss is not implemented. Use the visible close button, Cancel or Escape.',
            '由于未实现拖拽关闭，因此不显示拖拽把手；请使用可见的关闭按钮、取消或 Escape。'))
        );
        return stack;
      },
      actions: [
        {
          label: L('Clear', '清除'), variant: 'tertiary', dismiss: false,
          onClick: function () {
            filters.highFiber = false; filters.quick = false; filters.vegetarian = false;
            controller.element.querySelectorAll('input[type="checkbox"]').forEach(function (input) { input.checked = false; });
          }
        },
        { label: L('Cancel', '取消'), variant: 'secondary', value: 'cancel' },
        {
          label: L('Apply filters', '应用筛选'), variant: 'primary', value: 'apply',
          onClick: function () {
            var count = Object.keys(filters).filter(function (key) { return filters[key]; }).length;
            toast(L('Filters applied: ', '已应用筛选：') + count, { tone: 'success', icon: 'check-circle' });
          }
        }
      ],
      onClose: function () { controller.element.remove(); }
    });
    cleanups.push(function () { removeOverlay(controller); });
    controller.open();
  }

  function renderOverlayDemo() {
    var dialogCard = demoCard('Dialog', '对话框', L('Native <dialog> gives top-layer rendering, a focus trap and focus restoration.',
      '原生 <dialog> 提供顶层渲染、焦点陷阱与焦点恢复。'),
      el('div', { class: 'stack-md' },
        makeButton({ variant: 'primary', size: 'md', label: L('Open confirmation dialog', '打开确认对话框'), icon: 'alert-circle', onClick: openDemoDialog }),
        el('p', { class: 'demo-card__caption' }, L('Try Escape, backdrop click, or tabbing through both actions.', '可尝试 Escape、点击遮罩或使用 Tab 在两个操作间移动。'))
      )
    );

    var sheetCard = demoCard('Bottom Sheet', '底部面板', L('Bottom-anchored, 24px top radius, safe-area padding and no drag handle unless drag is implemented.',
      '底部锚定、顶部 24px 圆角、适配安全区域；未实现拖拽时不显示把手。'),
      el('div', { class: 'stack-md' },
        makeButton({ variant: 'primary', size: 'md', label: L('Open filter sheet', '打开筛选面板'), icon: 'filter', onClick: openDemoSheet })
      )
    );

    var toastCard = demoCard('Toast', '短提示', L('Non-blocking, one at a time, pauses on hover/focus and keeps a visible close button.',
      '非阻塞、同一时间仅一个，悬停或聚焦时暂停计时，并保留可见关闭按钮。'),
      el('div', { class: 'sample-row sample-row--wrap' },
        makeButton({
          variant: 'secondary', size: 'md', label: L('Show “Meal saved”', '显示“餐食已保存”'), icon: 'check-circle',
          onClick: function () {
            toast(L('Meal saved (demo only).', '餐食已保存（仅演示）。'), {
              tone: 'success',
              actionLabel: L('Undo', '撤销'),
              onAction: function () { toast(L('Undo is a demo callback only.', '撤销仅为演示回调。'), { tone: 'info' }); }
            });
          }
        }),
        makeButton({
          variant: 'secondary', size: 'md', label: L('Show error toast', '显示错误短提示'), icon: 'alert-circle',
          onClick: function () {
            toast(L('Could not sync. Your data is kept.', '同步失败，你的数据已保留。'), { tone: 'error' });
          }
        })
      )
    );

    var dismissHost = el('div', { class: 'dismiss-host' });
    function showDismissible() {
      var message = GCComposition.createInlineMessage({
        variant: 'info',
        title: L('Dismissible inline message', '可关闭的行内消息'),
        message: L('Dismissing removes it and returns focus to a restore action so keyboard users are not stranded.',
          '关闭后消息会被移除，并将焦点移回恢复操作，避免键盘用户失去焦点。'),
        dismissible: true,
        dismissLabel: L('Dismiss message', '关闭消息'),
        onDismiss: function () {
          var restore = makeButton({
            variant: 'secondary', size: 'sm', label: L('Restore message', '恢复消息'),
            onClick: function () { showDismissible(); }
          });
          dismissHost.replaceChildren(restore);
          restore.focus();
        }
      });
      dismissHost.replaceChildren(message);
      var dismissBtn = message.querySelector('.gc-inline-message__dismiss');
      if (dismissBtn) dismissBtn.focus();
    }
    showDismissible();

    var messageGrid = el('div', { class: 'message-grid' },
      GCComposition.createInlineMessage({ variant: 'info', title: L('Provisional result', '候选结果'), message: L('AI candidate — review and correct before confirming.', 'AI 候选结果——确认前请核对并修正。') }),
      GCComposition.createInlineMessage({ variant: 'success', title: L('Weight captured', '重量已记录'), message: L('Stable reading received: 320 g (demo data).', '已收到稳定读数：320 g（演示数据）。') }),
      GCComposition.createInlineMessage({ variant: 'warning', icon: 'clock', title: L('Portion not confirmed', '份量未确认'), message: L('Excluded from confirmed intake totals until you confirm the portion.', '确认份量前，该记录不计入已确认摄入总量。') }),
      GCComposition.createInlineMessage({
        variant: 'error', title: L('Recognition failed', '识别失败'), message: L('Retry, or enter the food manually.', '请重试，或手动输入食物。'),
        actionLabel: L('Retry', '重试'),
        onAction: function () { toast(L('Retry requested (demo only).', '已请求重试（仅演示）。')); }
      })
    );

    return el('div', { class: 'stack-lg' },
      el('div', { class: 'demo-grid demo-grid--3' }, dialogCard, sheetCard, toastCard),
      demoCard('Inline Message', '行内消息', L('Sits beside the affected content. Error states include a recovery action; icons and text carry meaning beyond colour.',
        '紧邻相关内容显示；错误状态提供恢复操作，图标与文字共同传达含义，而非仅依赖颜色。'),
        el('div', { class: 'stack-md' }, messageGrid, dismissHost)
      )
    );
  }

  function renderComposition() {
    return el('div', { class: 'stack-lg' },
      renderCardsDemo(),
      renderTabsSegmentedDemo(),
      renderProgressDemo(),
      renderOverlayDemo()
    );
  }

  /* ================================================================
   * BUSINESS COMPONENTS
   * ================================================================ */

  function groupHeading(index, titleEn, titleZh, note) {
    return el('div', { class: 'group-heading' },
      el('span', { class: 'group-heading__index', 'aria-hidden': 'true' }, index),
      el('div', { class: 'group-heading__text' },
        el('h3', { class: 'group-heading__title' }, L(titleEn, titleZh)),
        note ? el('p', { class: 'group-heading__note' }, note) : null
      )
    );
  }

  function notesList(title, items) {
    return el('div', { class: 'contract-notes' },
      el('p', { class: 'contract-notes__title' }, title),
      el('ul', { class: 'contract-notes__list' }, items.map(function (item) {
        return el('li', null, item);
      }))
    );
  }

  function sourceLabelFor(sourceKey) {
    if (lang !== 'zh') return undefined;
    return {
      'ai-candidate': 'AI 候选',
      'user-confirmed': '用户已确认',
      'manual': '手动录入',
      'scale': '秤具测量',
      'planned': '计划食材'
    }[sourceKey];
  }

  function zhRecognitionCopy() {
    return {
      idleTitle: '准备识别食物',
      idleBody: '开始扫描以查看暂定食物候选结果。',
      recognizingBadge: '识别中',
      recognizingLabel: '正在分析照片',
      recognizingTitle: '正在识别食物',
      recognizingBody: '正在寻找食物候选结果；在确认前你始终可以核对修改。',
      recognizingValue: '识别中…',
      candidateBadge: 'AI 候选 · 暂定',
      candidateProvisional: '暂定结果——确认前请核对并修正。',
      needsCorrectionBadge: '需要修正',
      needsCorrectionTitle: '修正食物信息',
      confirmedBadge: '已确认记录',
      confirmedNote: '已由你确认并保存为记录。',
      failedBadge: '识别失败',
      failedTitle: '无法识别此食物',
      failedBody: '识别未完成。请重试，或手动输入食物。',
      edit: '编辑／替换',
      confirm: '确认食物',
      retry: '重试',
      manual: '手动输入',
      save: '保存修正',
      cancel: '取消',
      done: '完成',
      start: '开始扫描',
      foodNameLabel: '食物名称',
      weightLabel: '重量',
      measuredWeight: '测量重量',
      recordedWeight: '记录重量',
      estimatedNutrition: '估算营养（暂定）',
      confirmedNutrition: '已确认营养',
      imageAlt: '食物图片示意占位',
      imagePlaceholder: '食物图片',
      foodNameMissing: '请输入食物名称。',
      weightInvalid: '请输入大于 0 的重量。'
    };
  }

  function zhWeighingCopy() {
    return {
      deviceName: 'Gall 秤',
      deviceSubtitle: '蓝牙智能秤',
      simulatedSubtitle: '模拟设备 · 演示数据',
      simulationMode: '模拟模式',
      simulatedNote: '模拟数值——并非真实秤具读数。',
      disconnected: '未连接',
      connecting: '连接中',
      connected: '已连接',
      weighing: '称重中',
      captured: '已记录重量',
      failed: '连接失败',
      disconnectedInstruction: '重新连接秤具后即可开始称重。',
      connectingInstruction: '请保持秤具在附近并已开机。',
      connectedInstruction: '准备就绪——把食物放在秤上开始称重。',
      weighingInstruction: '测量中——等待秤具报告稳定读数。',
      capturedInstruction: '已收到稳定读数。可使用此重量，或放置下一个物品。',
      failedReason: '无法连接秤具。请检查设备是否在附近并已开机。',
      retry: '重试',
      reconnect: '重新连接',
      useWeight: '使用此重量',
      connectingValue: '连接中…'
    };
  }

  function zhMealCopy() {
    return {
      draft: '草稿',
      awaiting: '等待确认份量',
      confirmed: '已确认',
      edited: '已编辑',
      syncing: '同步中',
      'sync-failed': '同步失败',
      awaitingNote: '等待份量确认——确认份量前，此记录不计入已确认摄入总量。',
      choosePortionLabel: '选择实际摄入份量',
      confirmPortion: '确认份量',
      portionLabel: '已确认份量',
      totalLabel: '已确认营养',
      edit: '编辑记录',
      detail: '详情',
      retrySync: '重试同步',
      syncHelper: '正在将此记录保存到日记…',
      syncFailedHelper: '此记录无法同步。你的数据已保留；联网后请重试。',
      noFoods: '此记录暂无食物。',
      portionQuarter: '1/4',
      portionHalf: '1/2',
      portionThreeQuarter: '3/4',
      portionAll: '全部'
    };
  }

  function zhCommunityCopy() {
    return {
      like: '赞',
      unlike: '取消赞',
      likesOne: '个赞',
      likesMany: '个赞',
      comment: '评论',
      commentOne: '条评论',
      commentsMany: '条评论',
      bookmark: '收藏帖子',
      unbookmark: '取消收藏',
      saveShort: '收藏',
      savedShort: '已收藏',
      share: '分享帖子',
      shareShort: '分享',
      imagePlaceholder: '编辑图片占位'
    };
  }

  /* ---------- 21.1 Floating Organic Dock ---------- */

  function renderDockDemo() {
    var status = el('p', { class: 'live-note', role: 'status', 'aria-live': 'polite' },
      L('Active destination: ', '当前选中：') + L('Home', '首页'));
    var stage = el('div', { class: 'dock-stage' });
    var dock = GCBusiness.createDock({
      contained: true,
      lang: lang,
      active: state.activeDock,
      ariaLabel: L('Floating dock preview', '悬浮导航预览'),
      onChange: function (id, item) {
        state.activeDock = id;
        status.textContent = L('Active destination: ', '当前选中：') + (lang === 'zh' ? item.labelZh : item.label);
        toast(L('Dock destination (demo only): ', '底部导航目标（仅演示）：') + (lang === 'zh' ? item.labelZh : item.label));
      }
    });
    stage.appendChild(el('div', { class: 'dock-stage__copy' },
      el('p', { class: 'dock-stage__eyebrow' }, L('Home · Today · Fictional preview', '首页 · 今天 · 虚构预览')),
      el('p', { class: 'dock-stage__title' }, L('Good afternoon, Alex', '下午好，Alex')),
      el('p', { class: 'dock-stage__text' }, L('Five equal-width destinations in a floating capsule with 44px+ hit areas. The production dock is fixed to the viewport; this preview is contained so it can be inspected on this page.',
        '五个等宽目的地收纳在悬浮胶囊中，每个触控区域不小于 44px。生产环境的导航固定在视口底部；此处置于容器内，便于在展示页检查。'))
    ));
    stage.appendChild(el('div', { class: 'dock-stage__status' }, status));
    stage.appendChild(dock);

    return demoCard('Floating Organic Dock', '悬浮式有机底部导航',
      L('Fixed order: Home, Diary, Scan, Community, Profile. Current page uses aria-current="page" plus weight, underline and a brand highlight — never colour alone.',
        '固定顺序：首页、日记、扫描、社区、我的。当前页面同时使用 aria-current="page"、字重、下划线与品牌高亮，而非仅依赖颜色。'),
      el('div', { class: 'biz-split' },
        stage,
        notesList(L('Contract', '规范'), [
          L('Floating capsule (uses --bottom-dock-height: 72px; pill radius), never a full-width bar.', '悬浮胶囊（使用 --bottom-dock-height: 72px、胶囊圆角），绝不拉伸为通栏底栏。'),
          L('All five destinations share equal width and keep a minimum 44×44px target even at 320px.', '五个目的地等宽，且在 320px 宽度下每个仍保持至少 44×44px 触控目标。'),
          L('Content regions reserve dock height + inset + 16px bottom breathing room.', '内容区域预留导航高度 + 安全区 + 16px 底部留白。'),
          L('Icons are 24px rounded strokes with a visible text label.', '图标为 24px 圆头描边，并配有可见文字标签。')
        ])
      )
    );
  }

  /* ---------- 21.2 Nutrition Summary Card ---------- */

  function renderSummaryDemo() {
    var card = GCBusiness.createNutritionSummary({
      copy: lang === 'zh' ? {
        title: '营养摘要',
        contextLabel: '今天',
        confirmedLabel: '已确认摄入',
        prioritiesLabel: '当前重点营养素',
        actionLabel: '查看营养详情'
      } : undefined,
      primary: {
        label: L('Confirmed intake', '已确认摄入'),
        value: '1,240',
        unit: 'kcal',
        note: L('Confirmed foods only · fictional sample data', '仅统计已确认食物 · 虚构示例数据')
      },
      priorities: [
        {
          name: L('Fat', '脂肪'),
          value: 32,
          target: 60,
          unit: 'g',
          contextLabel: L('Personal goal · demo', '个人目标 · 示例'),
          size: 'compact',
          helper: L('Target type: personal goal (illustrative demo value).', '目标类型：个人目标（演示数值）。')
        },
        {
          name: L('Saturated fat', '饱和脂肪'),
          value: 11,
          target: 20,
          unit: 'g',
          contextLabel: L('Demo reference', '演示参考值'),
          size: 'compact',
          helper: L('Target type: illustrative demo reference only.', '目标类型：仅作演示参考。')
        },
        {
          name: L('Cholesterol', '胆固醇'),
          value: 140,
          unit: 'mg',
          hasTarget: false,
          contextLabel: L('Measured value only', '仅显示测量值'),
          size: 'compact',
          helper: L('No validated target — value only, no bar.', '无经验证目标——仅显示数值，不显示进度条。')
        }
      ],
      confirmedLabel: L('Confirmed intake', '已确认摄入'),
      note: L('Fictional sample. Targets are illustrative demo values, not medical guidance.', '虚构示例。目标仅为演示数值，不构成医疗建议。'),
      actionLabel: L('View nutrition', '查看营养详情'),
      onAction: function () {
        toast(L('View nutrition is a demo action only.', '“查看营养详情”仅为演示操作。'));
      }
    });

    return demoCard('Nutrition Summary Card', '营养摘要卡片',
      L('Confirmed daily status at a glance. Primary value, active priorities with labelled target types, and a route to details — never a universal “healthy score”.',
        '一眼查看已确认的每日营养状态：主数值、带有目标类型说明的重点营养素，以及查看详情的入口；不提供通用的“健康评分”。'),
      el('div', { class: 'biz-split' },
        el('div', { class: 'summary-stage' }, card),
        notesList(L('Content rules', '内容规范'), [
          L('Consumed values are labelled separately from planned or prepared quantities.', '已摄入数值与计划或备餐数量分别标示。'),
          L('Only the user’s active priorities are listed; every target states what kind of target it is.', '仅列出用户当前重点营养素；每个目标都说明其类型。'),
          L('No target means no progress bar — the measured value remains visible.', '没有目标时不显示进度条，测量值仍然可见。'),
          L('All values are fictional sample data; no medical thresholds are implied.', '所有数值均为虚构示例，不代表任何医疗阈值。')
        ])
      )
    );
  }

  /* ---------- 21.3 Nutrient Progress ---------- */

  function renderNutrientProgressDemo() {
    var grid = el('div', { class: 'nutrient-grid' },
      GCBusiness.createNutrientProgress({
        name: L('Fat', '脂肪'),
        value: 32,
        target: 60,
        unit: 'g',
        contextLabel: L('Personal goal · demo', '个人目标 · 示例'),
        helper: L('Within the illustrative demo target.', '处于演示目标范围内。')
      }),
      GCBusiness.createNutrientProgress({
        name: L('Saturated fat', '饱和脂肪'),
        value: 26,
        target: 20,
        unit: 'g',
        contextLabel: L('Demo reference', '演示参考值'),
        status: { label: L('Above demo target', '高于演示目标'), variant: 'neutral', icon: 'info' },
        helper: L('Target type: illustrative demo reference only.', '目标类型：仅作演示参考。'),
        overText: L('Actual value stays visible; the bar clamps at 100%.', '实际数值仍完整显示；进度条在 100% 封顶。')
      }),
      GCBusiness.createNutrientProgress({
        name: L('Cholesterol', '胆固醇'),
        value: 140,
        unit: 'mg',
        hasTarget: false,
        contextLabel: L('No validated target', '无经验证目标'),
        helper: L('Measured value only — no progress bar is shown.', '仅显示测量值——不显示进度条。')
      })
    );
    return demoCard('Nutrient Progress', '营养素进度',
      L('Consistent layout across nutrients: name, value, unit, target context and optional explanation. All three use the same brand tone — nutrients never map to their own colour families.',
        '所有营养素使用一致布局：名称、数值、单位、目标语境与可选说明。三者均使用同一品牌色调，营养素从不各自绑定专属色系。'),
      el('div', { class: 'stack-md' },
        grid,
        el('p', { class: 'demo-card__caption' }, L('Sample values with illustrative demo targets. Nutrient values should remain visible even when a progress track is shown; percentages expose the actual over-target value through text and aria-valuetext.',
          '示例数值与演示目标。即使显示进度轨道，也必须保留数值；超出目标时，实际值通过文本与 aria-valuetext 暴露。'))
      )
    );
  }

  /* ---------- 21.4 Food Item Card ---------- */

  function renderFoodItemDemo() {
    var items = [
      { source: 'scale', name: L('Chicken rice bowl · weighed', '鸡肉饭 · 已称重'), quantity: 320, unit: 'g', thumbnailIcon: 'bowl', nutrition: L('520 kcal · Fat 14 g · Carbs 68 g', '520 kcal · 脂肪 14 g · 碳水 68 g') },
      { source: 'ai-candidate', name: L('Chicken rice bowl · estimate', '鸡肉饭 · 估算'), quantity: 1, unit: L('bowl', '碗'), thumbnailIcon: 'bowl', nutrition: L('Approx. 540 kcal · Fat 15 g', '约 540 kcal · 脂肪 15 g') },
      { source: 'user-confirmed', name: L('Oatmeal with berries', '燕麦莓果碗'), quantity: 240, unit: 'g', thumbnailIcon: 'wheat', nutrition: L('310 kcal · Fat 6 g', '310 kcal · 脂肪 6 g') },
      { source: 'manual', name: L('Olive oil', '橄榄油'), quantity: 1, unit: L('tsp', '茶匙'), thumbnailIcon: 'droplet' },
      { source: 'planned', name: L('Brown rice (dry)', '糙米（干重）'), quantity: 150, unit: 'g', thumbnailIcon: 'wheat', plannedNote: L('Planned ingredient — not counted as consumed.', '计划食材——不计入已摄入。') }
    ];
    var grid = el('div', { class: 'food-grid' }, items.map(function (item) {
      return GCBusiness.createFoodItem({
        source: item.source,
        sourceLabel: sourceLabelFor(item.source),
        name: item.name,
        quantity: item.quantity,
        unit: item.unit,
        thumbnailIcon: item.thumbnailIcon,
        nutrition: item.nutrition,
        plannedNote: item.plannedNote,
        editLabel: L('Edit', '编辑'),
        copy: lang === 'zh' ? {
          plannedNote: '计划食材——不计入已摄入。',
          estimatedNutrition: '估算营养',
          nutrition: '营养'
        } : undefined,
        onEdit: function () {
          toast(L('Edit ', '编辑 ') + item.name + L(' (demo only)', '（仅演示）'));
        }
      });
    }));

    return demoCard('Food Item Card', '食物条目卡片',
      L('Five source/status labels stay visually distinct: AI candidate, user confirmed, manually entered, measured by scale and planned ingredient. The card itself is not one giant click target; the edit action is an explicit button.',
        '五种来源／状态标签保持清晰区分：AI 候选、用户已确认、手动录入、秤具测量与计划食材。整张卡片不是可点击区域，编辑操作使用明确按钮。'),
      el('div', { class: 'stack-md' },
        grid,
        el('p', { class: 'demo-card__caption' }, L('Planned ingredients are never presented as consumed records. AI candidate nutrition is prefixed as an estimate. Fictional sample foods.',
          '计划食材绝不呈现为已摄入记录；AI 候选营养明确标为估算；均为虚构示例食物。'))
      )
    );
  }

  /* ---------- 21.5 Food Recognition Result ---------- */

  function renderRecognitionDemo() {
    var stateDefs = [
      { value: 'idle', label: L('Idle', '空闲') },
      { value: 'recognizing', label: L('Recognizing', '识别中') },
      { value: 'candidate', label: L('Candidate', '候选结果') },
      { value: 'needs-correction', label: L('Needs correction', '需要修正') },
      { value: 'confirmed', label: L('Confirmed', '已确认') },
      { value: 'failed', label: L('Failed', '识别失败') }
    ];
    var stateLabels = {};
    stateDefs.forEach(function (def) { stateLabels[def.value] = def.label; });

    var status = el('p', { class: 'live-note', role: 'status', 'aria-live': 'polite' });
    var buttons = [];
    var syncButtons = function (current) {
      buttons.forEach(function (btn) {
        var active = btn.dataset.stateValue === current;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.toggle('is-active', active);
      });
      status.textContent = L('Current state: ', '当前状态：') + (stateLabels[current] || current);
    };

    function runRecognition(api) {
      api.setState('recognizing');
      addTimer(function () {
        if (api.getState() === 'recognizing') api.setState('candidate');
      }, 1400);
    }

    var recognition = GCBusiness.createRecognitionResult({
      state: state.recognition,
      foodName: L('Chicken rice bowl', '鸡肉饭'),
      weight: 320,
      unit: 'g',
      nutrition: [
        { label: L('Calories', '热量'), value: L('Est. 520 kcal', '约 520 kcal') },
        { label: L('Fat', '脂肪'), value: L('Est. 14 g', '约 14 g') },
        { label: L('Carbohydrates', '碳水'), value: L('Est. 68 g', '约 68 g') }
      ],
      uncertainty: L('Weight is measured by scale; nutrition values are provisional estimates until you confirm.', '重量由秤具测量；确认前营养数值均为暂定估算。'),
      imageAlt: L('Fictional food image placeholder — chicken rice bowl', '虚构食物图片占位——鸡肉饭'),
      copy: lang === 'zh' ? zhRecognitionCopy() : undefined,
      onStart: runRecognition,
      onRetry: runRecognition,
      onManual: function (api) { api.setState('needs-correction'); },
      onConfirm: function (data) {
        toast(L('Food confirmed as a record: ', '食物已确认为记录：') + data.name + ' · ' + data.weight + ' ' + data.unit, { tone: 'success', icon: 'check-circle' });
      },
      onDone: function (api) {
        api.setState('idle');
        toast(L('Recognition flow reset (demo only).', '识别流程已重置（仅演示）。'));
      },
      onStateChange: function (next) {
        state.recognition = next;
        syncButtons(next);
      }
    });

    var selector = el('div', { class: 'state-switch', role: 'group', 'aria-label': L('Recognition states', '识别状态') },
      stateDefs.map(function (def) {
        var btn = el('button', {
          type: 'button',
          class: 'state-switch__btn',
          'aria-pressed': state.recognition === def.value ? 'true' : 'false',
          dataset: { stateValue: def.value },
          onClick: function () {
            recognition._gcRecognition.setState(def.value);
          }
        }, def.label);
        buttons.push(btn);
        return btn;
      })
    );
    syncButtons(recognition._gcRecognition.getState());

    var mount = el('div', { class: 'recognition-mount' }, recognition);
    var aside = el('div', { class: 'recognition-aside' },
      metaLabel(L('Inspect states', '检查状态')),
      selector,
      status,
      notesList(L('Boundaries', '边界'), [
        L('Candidate results are explicitly provisional and use an AI candidate label.', '候选结果明确标为暂定，并带有 AI 候选标签。'),
        L('No confidence percentage is shown unless a meaningful, calibrated value is supplied.', '除非提供有意义且经过校准的数值，否则不显示置信度百分比。'),
        L('Confirm is the boundary between an AI estimate and a confirmed record.', '“确认”是 AI 估算与已确认记录之间的边界。'),
        L('Edit opens a validated form for food name and weight; failed recognition offers Retry and Manual entry.', '编辑会打开带校验的食物名称与重量表单；识别失败时提供重试与手动输入。')
      ])
    );

    return demoCard('Food Recognition Result', '食物识别结果',
      L('A stateful workflow: idle → recognizing → candidate → edit → confirm, plus failed recovery. Try the state buttons, or use Edit / Confirm / Retry / Enter manually inside the card.',
        '完整状态流程：空闲 → 识别中 → 候选 → 编辑 → 确认，并包含失败恢复。可使用状态按钮，或直接操作卡片内的编辑／确认／重试／手动输入。'),
      el('div', { class: 'recognition-demo' }, mount, aside)
    );
  }

  /* ---------- 21.6 Risk Indicator ---------- */

  function renderRiskDemo() {
    var card = GCBusiness.createRiskIndicator({
      insufficient: true,
      reason: L('The risk logic has not received enough validated information for this record, so no risk level is shown.', '风险逻辑尚未获得足够且经过验证的信息，因此不显示风险等级。'),
      affected: L('Nutrient context: fat · chicken rice bowl, lunch portion (sample)', '营养语境：脂肪 · 鸡肉饭，午餐份量（示例）'),
      nextStep: L('Review the portion and nutrient details before relying on this record.', '在依赖此记录前，请先核对份量与营养详情。'),
      learnMore: {
        label: L('Why is no risk level shown?', '为什么不显示风险等级？'),
        content: L('Risk labels and thresholds require validated product logic. This component never invents thresholds or reuses error red as an automatic health-risk signal. Until that logic exists, the only allowed risk state is “Not enough information”.',
          '风险标签与阈值必须来自经过验证的产品逻辑。此组件不会凭空创造阈值，也不会把错误红色自动当作健康风险色。在该逻辑就绪前，唯一允许的风险状态是“信息不足”。')
      },
      copy: lang === 'zh' ? {
        notEnough: '信息不足',
        reasonMissing: '暂无可用的解释。',
        affectedLabel: '受影响内容',
        nextStepLabel: '建议下一步',
        learnMore: '了解更多',
        note: '仅提供信息支持，不构成医疗诊断。'
      } : undefined,
      note: L('Informational support only — not a medical diagnosis.', '仅提供信息支持，不构成医疗诊断。')
    });

    return demoCard('Risk Indicator', '风险指示',
      L('Designed for validated product logic, but shown here only in the allowed “Not enough information” state: no invented risk labels, no invented thresholds, no automatic error red.',
        '为经过验证的产品逻辑而设计；此处仅展示允许的“信息不足”状态：不虚构风险标签，不虚构阈值，也不自动使用错误红色。'),
      el('div', { class: 'biz-split' },
        el('div', { class: 'risk-stage' }, card),
        notesList(L('Safety boundaries', '安全边界'), [
          L('A text label always carries the meaning; colour and icon are supplemental.', '含义始终由文字标签承载，颜色与图标仅作补充。'),
          L('Levels are only rendered when caller-supplied, validated product logic exists.', '仅当调用方提供经过验证的产品逻辑时，才渲染等级。'),
          L('Error red stays reserved for failed operations, never automatic health risk.', '错误红色仅用于操作失败，绝不自动用于健康风险。'),
          L('No “safe” or “dangerous” medical certainty claims are made.', '不作任何“安全”或“危险”的医学确定性断言。')
        ])
      )
    );
  }

  /* ---------- 21.7 Weighing Status ---------- */

  function renderWeighingDemo() {
    var stateDefs = [
      { value: 'disconnected', label: L('Disconnected', '未连接') },
      { value: 'connecting', label: L('Connecting', '连接中') },
      { value: 'connected', label: L('Connected', '已连接') },
      { value: 'weighing', label: L('Weighing', '称重中') },
      { value: 'captured', label: L('Weight captured', '已记录重量') },
      { value: 'failed', label: L('Connection failed', '连接失败') }
    ];
    var mount = el('div', { class: 'weighing-mount' });
    var buttons = [];

    function paint() {
      var card = GCBusiness.createWeighingStatus({
        state: state.weighing,
        simulated: true,
        weight: 320,
        unit: 'g',
        copy: lang === 'zh' ? zhWeighingCopy() : undefined,
        onAction: function (current) {
          toast(L('Simulation only — no hardware connection is attempted (state: ', '仅模拟——不会尝试连接真实硬件（状态：') + current + '）。');
        }
      });
      mount.replaceChildren(card);
    }

    var selector = el('div', { class: 'state-switch', role: 'group', 'aria-label': L('Weighing states', '称重状态') },
      stateDefs.map(function (def) {
        var btn = el('button', {
          type: 'button',
          class: 'state-switch__btn',
          'aria-pressed': state.weighing === def.value ? 'true' : 'false',
          onClick: function () {
            state.weighing = def.value;
            buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
            paint();
          }
        }, def.label);
        buttons.push(btn);
        return btn;
      })
    );
    paint();

    return demoCard('Weighing Status', '称重状态',
      L('All six device states plus a persistent Simulation Mode badge. Because no scale hardware is connected to this showcase, every measurement is a clearly labelled simulated value — never presented as a real reading.',
        '涵盖全部六种设备状态，并持续显示“模拟模式”徽标。由于展示页未连接任何秤具硬件，所有测量值都明确标为模拟数值，绝不冒充真实读数。'),
      el('div', { class: 'stack-md' },
        el('div', { class: 'weighing-controls' },
          metaLabel(L('Inspect state', '检查状态')),
          selector
        ),
        el('div', { class: 'biz-split' },
          mount,
          notesList(L('State guarantees', '状态保证'), [
            L('Connecting shows progress and “Connecting to scale”; Connected never claims a measurement.', '连接中显示进度与“正在连接秤具”；已连接状态不会声称已获得测量值。'),
            L('Weighing waits for a stable device report; stability is never inferred from elapsed time.', '称重中会等待设备报告稳定读数；绝不根据经过的时间推断稳定。'),
            L('Capture always keeps the value, unit, next action and simulation label together.', '记录重量时始终同时显示数值、单位、下一步操作与模拟标签。'),
            L('Disconnected and failed states provide a clear recovery action.', '未连接与失败状态均提供明确的恢复操作。')
          ])
        )
      )
    );
  }

  /* ---------- 21.8 Meal Record Card ---------- */

  function renderMealDemo() {
    var stateDefs = [
      { value: 'awaiting', label: L('Awaiting portion', '等待份量') },
      { value: 'draft', label: L('Draft', '草稿') },
      { value: 'confirmed', label: L('Confirmed', '已确认') },
      { value: 'edited', label: L('Edited', '已编辑') },
      { value: 'syncing', label: L('Syncing', '同步中') },
      { value: 'sync-failed', label: L('Sync failed', '同步失败') }
    ];
    var mount = el('div', { class: 'meal-mount' });
    var status = el('p', { class: 'live-note', role: 'status', 'aria-live': 'polite' });
    var buttons = [];
    var portionLabels = {
      quarter: L('1/4', '1/4'),
      half: L('1/2', '1/2'),
      'three-quarter': L('3/4', '3/4'),
      all: L('All', '全部')
    };
    var nutritionByPortion = {
      quarter: { value: '130', unit: 'kcal', detail: L('Fat 3.5 g · Saturated fat 1.2 g · Cholesterol 35 mg (sample)', '脂肪 3.5 g · 饱和脂肪 1.2 g · 胆固醇 35 mg（示例）') },
      half: { value: '260', unit: 'kcal', detail: L('Fat 7 g · Saturated fat 2.4 g · Cholesterol 70 mg (sample)', '脂肪 7 g · 饱和脂肪 2.4 g · 胆固醇 70 mg（示例）') },
      'three-quarter': { value: '390', unit: 'kcal', detail: L('Fat 10.5 g · Saturated fat 3.6 g · Cholesterol 105 mg (sample)', '脂肪 10.5 g · 饱和脂肪 3.6 g · 胆固醇 105 mg（示例）') },
      all: { value: '520', unit: 'kcal', detail: L('Fat 14 g · Saturated fat 4.8 g · Cholesterol 140 mg (sample)', '脂肪 14 g · 饱和脂肪 4.8 g · 胆固醇 140 mg（示例）') }
    };

    function mealCopyOverrides() {
      return lang === 'zh' ? zhMealCopy() : undefined;
    }

    function wrapStatusLabel(key) {
      var found = stateDefs.filter(function (d) { return d.value === key; })[0];
      return found ? found.label : key;
    }

    function syncButtons() {
      buttons.forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.dataset.stateValue === state.meal ? 'true' : 'false');
      });
      status.textContent = L('Selected record state: ', '当前记录状态：') + wrapStatusLabel(state.meal);
    }

    function paintMeal(focusAfter) {
      var key = state.meal;
      var awaiting = key === 'awaiting';
      var selected = state.mealPortion || 'all';
      var showNutrition = !awaiting && key !== 'draft';

      var foods = [
        { name: L('Chicken rice bowl', '鸡肉饭'), quantity: 320, unit: 'g', source: 'scale', icon: 'bowl', sourceLabel: sourceLabelFor('scale') },
        { name: L('Olive oil dressing', '橄榄油调味'), quantity: 1, unit: L('tsp', '茶匙'), source: 'manual', icon: 'droplet', sourceLabel: sourceLabelFor('manual') }
      ];

      var card = GCBusiness.createMealRecord({
        status: awaiting ? undefined : key,
        portionStatus: awaiting ? 'awaiting' : undefined,
        selectedPortion: selected,
        occasion: L('Lunch', '午餐'),
        time: '12:40',
        dateLabel: L('Today · fictional sample', '今天 · 虚构示例'),
        foods: foods,
        portion: awaiting ? undefined : portionLabels[selected],
        nutrition: showNutrition ? nutritionByPortion[selected] : undefined,
        copy: mealCopyOverrides(),
        onConfirmPortion: function (result) {
          state.mealPortion = result.value;
          state.meal = 'confirmed';
          syncButtons();
          paintMeal('.gc-meal__actions .gc-button');
          toast(L('Portion confirmed: ', '已确认份量：') + portionLabels[state.mealPortion] + L(' (demo only)', '（仅演示）'), { tone: 'success', icon: 'check-circle' });
        },
        onEdit: function () {
          state.meal = 'awaiting';
          syncButtons();
          paintMeal('.gc-meal__actions .gc-button');
          toast(L('Editing a record returns it to awaiting portion confirmation (demo only).', '编辑记录会使其回到等待份量确认状态（仅演示）。'));
        },
        onDetail: function () {
          toast(L('Details is a demo action only.', '“详情”仅为演示操作。'));
        },
        onRetrySync: function () {
          state.meal = 'syncing';
          syncButtons();
          paintMeal();
          addTimer(function () {
            if (state.meal === 'syncing') {
              state.meal = 'confirmed';
              syncButtons();
              paintMeal();
              toast(L('Demo sync complete. No data was sent.', '演示同步完成，未发送任何数据。'), { tone: 'success', icon: 'check-circle' });
            }
          }, 1200);
        }
      });

      mount.replaceChildren(card);
      if (focusAfter) {
        var target = mount.querySelector(focusAfter);
        if (target) target.focus();
      }
    }

    var selector = el('div', { class: 'state-switch', role: 'group', 'aria-label': L('Meal record states', '餐食记录状态') },
      stateDefs.map(function (def) {
        var btn = el('button', {
          type: 'button',
          class: 'state-switch__btn',
          'aria-pressed': state.meal === def.value ? 'true' : 'false',
          dataset: { stateValue: def.value },
          onClick: function () {
            state.meal = def.value;
            syncButtons();
            paintMeal();
          }
        }, def.label);
        buttons.push(btn);
        return btn;
      })
    );

    paintMeal();
    syncButtons();

    return demoCard('Meal Record Card', '餐食记录卡片',
      L('A multi-food meal record with explicit portion confirmation. While a portion is awaiting confirmation it is labelled “Awaiting portion” and excluded from confirmed intake totals. Try selecting a portion and confirming; then explore the other record states.',
        '包含多种食物的餐食记录，并要求明确确认实际摄入份量。份量等待确认时，卡片标为“等待确认份量”，且不计入已确认摄入总量。可选择份量并确认，再查看其他记录状态。'),
      el('div', { class: 'stack-md' },
        metaLabel(L('Inspect record state', '检查记录状态')),
        selector,
        status,
        el('div', { class: 'biz-split' },
          mount,
          notesList(L('Portion rules', '份量规则'), [
            L('Portion confirmation happens after the meal — never an eating-time interruption.', '份量确认在用餐后进行，不打断用餐过程。'),
            L('Supported demo options: 1/4, 1/2, 3/4 and all. Custom portions are not implemented yet.', '演示支持：1/4、1/2、3/4 与全部；自定义份量尚未实现。'),
            L('Awaiting-portion records are excluded from confirmed totals until confirmed.', '等待份量确认的记录在确认前不计入已确认总量。'),
            L('Sync failure keeps the user’s data and offers retry; demo sync sends no data.', '同步失败会保留用户数据并提供重试；演示同步不发送任何数据。')
          ])
        )
      )
    );
  }

  /* ---------- 21.9 Community Content Card ---------- */

  function renderCommunityDemo() {
    var communityCopy = lang === 'zh' ? zhCommunityCopy() : undefined;
    var primaryCard = GCBusiness.createCommunityContentCard({
      author: 'Mina Park',
      initials: 'MP',
      time: L('2 hours ago', '2 小时前'),
      topic: { label: L('High fiber', '高纤维'), variant: 'supporting', icon: 'leaf' },
      text: L('Meal-prep idea: I roast a tray of vegetables on Sunday, then portion it with grains for easy lunches. What are your favorite make-ahead combinations? (Fictional community post.)',
        '备餐小想法：周日烤一盘蔬菜，分装后搭配主食，工作日午餐就很省心。你最喜欢的提前备餐组合是什么？（虚构社区帖子。）'),
      image: {
        placeholder: true,
        icon: 'bowl',
        alt: L('Fictional editorial image placeholder — grain bowl', '虚构编辑图片占位——谷物碗')
      },
      likes: 24,
      comments: 6,
      copy: communityCopy,
      onLike: function (result) {
        toast(result.liked ? L('Post liked (demo only).', '已点赞（仅演示）。') : L('Like removed (demo only).', '已取消点赞（仅演示）。'));
      },
      onBookmark: function (result) {
        toast(result.bookmarked ? L('Post saved (demo only).', '已收藏帖子（仅演示）。') : L('Post removed from saved (demo only).', '已取消收藏（仅演示）。'));
      },
      onComment: function () { toast(L('Comment composer is not implemented in this demo.', '此演示尚未实现评论输入。')); },
      onShare: function () { toast(L('Share is a demo callback only.', '分享仅为演示回调。')); }
    });

    var textCard = GCBusiness.createCommunityContentCard({
      author: 'Sam Rivera',
      initials: 'SR',
      time: L('Yesterday', '昨天'),
      topic: { label: L('Appointment notes', '复诊笔记'), variant: 'neutral' },
      text: L('A small reminder from my last appointment: write down questions beforehand so I do not forget them. (Fictional peer post — personal experience, not medical advice.)',
        '上次复诊的小提醒：把想问的问题提前记下来，免得现场忘记。（虚构同伴帖子——仅为个人经验，不构成医疗建议。）'),
      likes: 8,
      comments: 2,
      bookmarked: true,
      copy: communityCopy,
      onLike: function (result) {
        toast(result.liked ? L('Post liked (demo only).', '已点赞（仅演示）。') : L('Like removed (demo only).', '已取消点赞（仅演示）。'));
      },
      onBookmark: function (result) {
        toast(result.bookmarked ? L('Post saved (demo only).', '已收藏帖子（仅演示）。') : L('Post removed from saved (demo only).', '已取消收藏（仅演示）。'));
      },
      onComment: function () { toast(L('Comment composer is not implemented in this demo.', '此演示尚未实现评论输入。')); },
      onShare: function () { toast(L('Share is a demo callback only.', '分享仅为演示回调。')); }
    });

    return demoCard('Community Content Card', '社区内容卡片',
      L('Author, time, readable post text, optional media, topic tag and clear named actions. Decorative shapes stay inside the editorial media block, never behind user-generated text, and engagement counts stay visually quieter than the content.',
        '包含作者、时间、清晰可读的帖子正文、可选媒体、主题标签与明确命名的操作。装饰图形仅位于编辑媒体区块内，绝不置于用户生成文字背后；互动数量在视觉上弱于内容本身。'),
      el('div', { class: 'community-grid' }, primaryCard, textCard)
    );
  }

  function renderBusiness() {
    return el('div', { class: 'stack-xl' },
      groupHeading('A', 'Navigation', '导航', L('One shared floating dock across all five primary destinations.', '五个主要目的地共用同一个悬浮底部导航。')),
      renderDockDemo(),
      groupHeading('B', 'Nutrition overview', '营养概览', L('Confirmed intake shown calmly, with explicit target types and no invented thresholds.', '平静呈现已确认摄入，明确目标类型，不虚构阈值。')),
      renderSummaryDemo(),
      renderNutrientProgressDemo(),
      groupHeading('C', 'Recognition & weighing', '识别与称重', L('The review boundary between AI estimates and confirmed records, plus honest scale and simulation states.', 'AI 估算与已确认记录之间的核对边界，以及如实呈现的秤具与模拟状态。')),
      renderRecognitionDemo(),
      renderWeighingDemo(),
      renderRiskDemo(),
      groupHeading('D', 'Records & community', '记录与社区', L('Multi-food meals, portion confirmation, sync states and readable peer content.', '多食物餐食、份量确认、同步状态与易读的同伴内容。')),
      renderMealDemo(),
      renderFoodItemDemo(),
      renderCommunityDemo()
    );
  }

  /* ================================================================
   * RESPONSIVE PREVIEW
   * ================================================================ */

  function renderPreviewFrame(width, label, dockActive) {
    var prefix = width === 320
      ? L('Narrow phone', '窄屏手机')
      : width === 390
        ? L('Standard phone', '标准手机')
        : L('Wider phone', '宽屏手机');

    var summary = GCBusiness.createNutritionSummary({
      copy: lang === 'zh' ? {
        title: '营养摘要',
        contextLabel: '今天',
        confirmedLabel: '已确认',
        prioritiesLabel: '当前重点营养素',
        actionLabel: '详情'
      } : undefined,
      confirmedLabel: L('Confirmed', '已确认'),
      primary: {
        label: L('Confirmed intake', '已确认摄入'),
        value: '1,240',
        unit: 'kcal'
      },
      priorities: [
        {
          name: L('Fat', '脂肪'),
          value: 32,
          target: 60,
          unit: 'g',
          contextLabel: L('Demo goal', '示例目标'),
          size: 'compact',
          helper: L('Illustrative demo target.', '仅作演示目标。')
        }
      ],
      note: L('Fictional sample data', '虚构示例数据'),
      actionLabel: L('Details', '详情'),
      onAction: function () { toast(L('Details is a demo action only.', '“详情”仅为演示操作。')); }
    });

    var miniPage = el('div', { class: 'mini-page' },
      el('div', { class: 'mini-page__top' },
        el('p', { class: 'mini-page__eyebrow' }, L('Today · Fictional preview', '今天 · 虚构预览')),
        el('p', { class: 'mini-page__title' }, L('Good afternoon, Alex', '下午好，Alex'))
      ),
      summary,
      GCComposition.createInlineMessage({
        variant: 'info',
        icon: 'sparkles',
        message: L('AI candidate results always need your review before confirming.', 'AI 候选结果始终需要你核对后再确认。')
      }),
      GCBusiness.createDock({
        contained: true,
        lang: lang,
        active: dockActive,
        ariaLabel: L('Primary navigation — preview', '主导航——预览') + ' ' + width + 'px',
        onChange: function (id, item) {
          toast(L('Preview dock: ', '预览导航：') + (lang === 'zh' ? item.labelZh : item.label));
        }
      })
    );

    return el('div', { class: 'preview-frame-wrap' },
      el('div', { class: 'preview-frame__label' },
        el('span', { class: 'preview-frame__name' }, prefix),
        el('code', null, width + ' px')
      ),
      el('div', { class: 'preview-frame preview-frame--' + width, style: { width: width + 'px' } }, miniPage)
    );
  }

  function renderResponsive() {
    var track = el('div', {
      class: 'responsive-track',
      tabindex: '0',
      role: 'region',
      'aria-label': L('Responsive phone previews — scroll horizontally', '响应式手机预览——可横向滚动')
    },
      renderPreviewFrame(320, 'Narrow', 'home'),
      renderPreviewFrame(390, 'Standard', 'home'),
      renderPreviewFrame(430, 'Wider', 'home')
    );

    return demoCard('Responsive preview', '响应式预览',
      L('The same reusable components inside 320px, 390px and 430px phone widths. The track scrolls horizontally when the viewport is narrower than all three previews; the page itself never overflows.',
        '相同的可复用组件置于 320px、390px 与 430px 手机宽度中。当视口窄于全部三个预览时，预览轨道可横向滚动；页面本身不会横向溢出。'),
      el('div', { class: 'stack-md' },
        track,
        el('p', { class: 'demo-card__caption' }, L('Each preview uses the real Dock, Nutrition Summary Card and Inline Message with fictional sample data. Navigation inside each preview is contained and interactive.',
          '每个预览都使用真实的底部导航、营养摘要卡片与行内消息，并采用虚构示例数据。每个预览内的导航均限定在容器中且可交互。'))
      )
    );
  }

  /* ================================================================
   * INIT
   * ================================================================ */

  function renderAll() {
    runCleanups();
    clearTimers();
    updateStaticText();
    buildToc();

    if (!toaster) toaster = GCComposition.createToaster();
    var content = document.getElementById('showcase-content');
    content.replaceChildren(
      panel('foundations', '01', 'Foundations', '基础规范',
        L('Colour, typography, spacing, radius, shadows, motion and the rounded icon set — every value below is read from the shared token file at runtime.',
          '颜色、字体排印、间距、圆角、阴影、动效与圆角图标集——以下所有数值均在运行时从共享 token 文件读取。'),
        renderFoundations()),
      panel('basic', '02', 'Basic components', '基础组件',
        L('Buttons and form controls. Native semantics, 44px effective targets, visible focus, real loading and error states, and the preserved Button Pilot.',
          '按钮与表单控件。原生语义、44px 有效触控目标、可见焦点、真实的加载与错误状态，并保留 Button Pilot。'),
        renderBasic()),
      panel('composition', '03', 'Composition', '组合组件',
        L('Cards, tabs, segmented control, progress, native dialog and bottom sheet, a single-toast queue and inline messages — all built from basic components and tokens.',
          '卡片、标签页、分段控件、进度条、原生对话框与底部面板、单条短提示队列与行内消息——全部基于基础组件与 token 构建。'),
        renderComposition()),
      panel('business', '04', 'Gall business components', '业务组件',
        L('Gall-specific components composed from lower-level primitives. Sample data is fictional; simulation and AI candidate states are explicitly labelled, and no medical thresholds are invented.',
          '由底层基础组件组成的 Gall 专属组件。示例数据均为虚构；模拟与 AI 候选状态均有明确标识，且不虚构任何医疗阈值。'),
        renderBusiness()),
      panel('responsive', '05', 'Responsive preview', '响应式预览',
        L('The same components at narrow, standard and wider phone widths, with a contained dock and scrollable preview track.',
          '在窄屏、标准与宽屏手机宽度下查看相同组件，并包含限定在容器内的导航与可滚动预览轨道。'),
        renderResponsive())
    );

    document.title = L('Gall Companion — Component Library Showcase', 'Gall Companion — 组件库展示');
    var toggle = document.getElementById('lang-toggle');
    if (toggle) {
      toggle.textContent = lang === 'zh' ? 'EN' : '中文';
      toggle.setAttribute('aria-label', lang === 'zh' ? 'Switch showcase language to English' : 'Switch showcase language to Chinese');
      toggle.setAttribute('lang', lang === 'zh' ? 'en' : 'zh-Hans');
    }
    var sidebarLabel = document.getElementById('sidebar-label');
    if (sidebarLabel) sidebarLabel.textContent = L('Sections', '展区');
    setupTocSpy();
  }

  function init() {
    document.body.dataset.lang = lang;
    renderAll();
    var toggle = document.getElementById('lang-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        lang = lang === 'zh' ? 'en' : 'zh';
        var url = new URL(window.location.href);
        if (lang === 'zh') url.searchParams.set('lang', 'zh');
        else url.searchParams.delete('lang');
        window.history.replaceState(null, '', url);
        document.body.dataset.lang = lang;
        renderAll();
        toggle.focus();
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
