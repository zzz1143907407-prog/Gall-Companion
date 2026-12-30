window.CL_SECTIONS = window.CL_SECTIONS || {};
(function(){
  var names = Object.keys(ICONS);
  var cells = names.map(function(name){
    return '<div class="cl-icon-cell"><span class="cl-icon-glyph">' + icon(name, 24) + '</span><code>' + name + '</code></div>';
  }).join('');
  window.CL_SECTIONS.icons = {
    title: 'Icons 图标',
    description: '来源：Demo 内 ICONS 图标表与 icon(name, size) 函数，共 ' + names.length + ' 个。viewBox 24×24，stroke-width 1.8，默认尺寸 22。',
    html: `
      <div class="cl-item cl-span-all">
        <div class="cl-item-label">常用尺寸（16 / 22 / 36）</div>
        <div class="cl-item-demo">
          <div class="row gap16">
            <span class="cl-icon-glyph">${icon('bowl',16)}</span>
            <span class="cl-icon-glyph">${icon('bowl',22)}</span>
            <span class="cl-icon-glyph">${icon('bowl',36)}</span>
          </div>
        </div>
      </div>
      <div class="cl-item cl-span-all">
        <div class="cl-item-label">全部图标（${names.length}）</div>
        <div class="cl-icon-grid">${cells}</div>
      </div>
    `
  };
})();
