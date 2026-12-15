window.CL_SECTIONS = window.CL_SECTIONS || {};
(function(){
  var scrim = '<div class="scrim"></div>';

  var filterSheet = scrim + '<div class="sheet">' +
    '<div class="handle"></div><div class="sheet-title">筛选与排序</div>' +
    '<div class="mt8 mb4"><span class="bold" style="font-size:14px">分类</span></div>' +
    '<div class="row gap8 wrap">' +
      '<button class="chip active" onclick="clSelectChip(this)">全部</button>' +
      '<button class="chip" onclick="clSelectChip(this)">家常菜</button>' +
      '<button class="chip" onclick="clSelectChip(this)">高蛋白</button>' +
      '<button class="chip" onclick="clSelectChip(this)">清淡</button>' +
      '<button class="chip" onclick="clSelectChip(this)">自定义</button>' +
    '</div>' +
    '<div class="mt12 mb4"><span class="bold" style="font-size:14px">烹饪方式</span></div>' +
    '<div class="row gap8 wrap">' +
      '<button class="chip active" onclick="clSelectChip(this)">全部</button>' +
      '<button class="chip" onclick="clSelectChip(this)">焯水</button>' +
      '<button class="chip" onclick="clSelectChip(this)">蒸</button>' +
      '<button class="chip" onclick="clSelectChip(this)">煮</button>' +
      '<button class="chip" onclick="clSelectChip(this)">炒</button>' +
    '</div>' +
    '<div class="mt12 mb4"><span class="bold" style="font-size:14px">排序</span></div>' +
    '<div class="row gap8 wrap">' +
      '<button class="chip active" onclick="clSelectChip(this)">推荐</button>' +
      '<button class="chip" onclick="clSelectChip(this)">低热量</button>' +
      '<button class="chip" onclick="clSelectChip(this)">高蛋白</button>' +
    '</div>' +
    '<div class="row gap8 mt16"><button class="btn btn-secondary" style="flex:1">重置</button><button class="btn btn-primary" style="flex:2">应用</button></div>' +
  '</div>';

  var mealSheet = scrim + '<div class="sheet">' +
    '<div class="handle"></div><div class="sheet-title">选择餐次</div>' +
    '<div class="mt8">' +
      '<div class="list-item"><div class="grow">早餐</div>' + icon('chevR', 18) + '</div>' +
      '<div class="list-item"><div class="grow">午餐</div>' + icon('chevR', 18) + '</div>' +
      '<div class="list-item"><div class="grow">晚餐</div>' + icon('chevR', 18) + '</div>' +
      '<div class="list-item"><div class="grow">加餐</div>' + icon('chevR', 18) + '</div>' +
    '</div>' +
  '</div>';

  var weightDialog = scrim + '<div class="dialog">' +
    '<div class="sheet-title">修正重量</div>' +
    '<div class="field mt12"><label>实际重量 (g)</label><input class="input" type="number" value="180"></div>' +
    '<div class="row gap8 mt8"><button class="btn btn-secondary" style="flex:1" onclick="clCloseModal()">取消</button><button class="btn btn-primary" style="flex:2" onclick="clToast(\'已修正重量\',\'ok\');clCloseModal()">确认</button></div>' +
  '</div>';

  var confirmDialog = scrim + '<div class="dialog">' +
    '<div class="sheet-title">删除摄入记录</div>' +
    '<div class="t-sub mt8" style="text-align:center">确定删除这条已确认摄入记录吗？原始称量与备菜菜品数据不会被删除。</div>' +
    '<div class="row gap8 mt16"><button class="btn btn-secondary" style="flex:1" onclick="clCloseModal()">取消</button><button class="btn btn-danger" style="flex:2" onclick="clCloseModal()">确认</button></div>' +
  '</div>';

  window.clOpenOverlayDemo = function(kind){
    var html = kind === 'meal' ? mealSheet : (kind === 'weight' ? weightDialog : (kind === 'confirm' ? confirmDialog : ''));
    if(html) clOpenModal(html);
  };

  window.CL_SECTIONS.overlays = {
    title: 'Overlays 浮层',
    description: '来源：#modal-root / .scrim / .sheet（Bottom Sheet）/ .dialog（Modal）/ #toast-root / .toast。以下为真实样式的静态预览，下方按钮可打开真实交互浮层。',
    html: `
      <div class="cl-item cl-span-2">
        <div class="cl-item-label">真实交互触发（固定定位 #modal-root / #toast-root）</div>
        <div class="cl-item-demo">
          <div class="row gap8 wrap">
            <button class="btn btn-secondary btn-sm" onclick="clOpenOverlayDemo('meal')">打开 Bottom Sheet（选择餐次）</button>
            <button class="btn btn-secondary btn-sm" onclick="clOpenOverlayDemo('weight')">打开 Modal（修正重量）</button>
            <button class="btn btn-secondary btn-sm" onclick="clOpenOverlayDemo('confirm')">打开 Modal（确认删除）</button>
            <button class="btn btn-ghost btn-sm" onclick="clToast('已收藏菜谱','ok')">Toast（成功）</button>
            <button class="btn btn-ghost btn-sm" onclick="clToast('已取消收藏')">Toast（默认）</button>
          </div>
        </div>
      </div>

      <div class="cl-item">
        <div class="cl-item-label">Bottom Sheet .sheet（筛选与排序）</div>
        <div class="cl-item-demo cl-w-full">
          <div class="cl-overlay-frame cl-overlay-tall">
            ${scrim}
            <div class="sheet">
              <div class="handle"></div><div class="sheet-title">筛选与排序</div>
              <div class="mt8 mb4"><span class="bold" style="font-size:14px">分类</span></div>
              <div class="row gap8 wrap">
                <button class="chip active" onclick="clSelectChip(this)">全部</button>
                <button class="chip" onclick="clSelectChip(this)">家常菜</button>
                <button class="chip" onclick="clSelectChip(this)">高蛋白</button>
                <button class="chip" onclick="clSelectChip(this)">清淡</button>
                <button class="chip" onclick="clSelectChip(this)">自定义</button>
              </div>
              <div class="mt12 mb4"><span class="bold" style="font-size:14px">排序</span></div>
              <div class="row gap8 wrap">
                <button class="chip active" onclick="clSelectChip(this)">推荐</button>
                <button class="chip" onclick="clSelectChip(this)">低热量</button>
                <button class="chip" onclick="clSelectChip(this)">高蛋白</button>
              </div>
              <div class="row gap8 mt16"><button class="btn btn-secondary" style="flex:1">重置</button><button class="btn btn-primary" style="flex:2">应用</button></div>
            </div>
          </div>
        </div>
      </div>

      <div class="cl-item">
        <div class="cl-item-label">Modal Dialog .dialog（删除摄入记录）</div>
        <div class="cl-item-demo cl-w-full">
          <div class="cl-overlay-frame cl-overlay-short">
            <div class="scrim"></div>
            <div class="dialog">
              <div class="sheet-title">删除摄入记录</div>
              <div class="t-sub mt8" style="text-align:center">确定删除这条已确认摄入记录吗？原始称量与备菜菜品数据不会被删除。</div>
              <div class="row gap8 mt16"><button class="btn btn-secondary" style="flex:1">取消</button><button class="btn btn-danger" style="flex:2">确认</button></div>
            </div>
          </div>
        </div>
      </div>

      <div class="cl-item">
        <div class="cl-item-label">Bottom Sheet .sheet（选择餐次）</div>
        <div class="cl-item-demo cl-w-full">
          <div class="cl-overlay-frame cl-overlay-mid">
            <div class="scrim"></div>
            <div class="sheet">
              <div class="handle"></div><div class="sheet-title">选择餐次</div>
              <div class="mt8">
                <div class="list-item"><div class="grow">早餐</div>${icon('chevR',18)}</div>
                <div class="list-item"><div class="grow">午餐</div>${icon('chevR',18)}</div>
                <div class="list-item"><div class="grow">晚餐</div>${icon('chevR',18)}</div>
                <div class="list-item"><div class="grow">加餐</div>${icon('chevR',18)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="cl-item">
        <div class="cl-item-label">Toast .toast / .toast.ok</div>
        <div class="cl-item-demo cl-w-full">
          <div class="cl-toast-frame">
            <div class="toast">已取消收藏</div>
            <div class="toast ok">已保存菜谱</div>
            <div class="toast ok">已创建烹饪任务：西兰花炒鸡胸</div>
          </div>
        </div>
      </div>
    `
  };
})();
