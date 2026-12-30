window.CL_SECTIONS = window.CL_SECTIONS || {};
window.CL_SECTIONS.tags = {
  title: 'Tags 标签',
  description: '来源：.badge（状态 / 分类 / 风险）、.chip（筛选与烹饪方式标签）、.method-seq 步骤标签。',
  html: `
    <div class="cl-item">
      <div class="cl-item-label">状态标签 .badge</div>
      <div class="cl-item-demo">
        <div class="row gap8 wrap">
          <span class="badge">家常</span>
          <span class="badge accent">备菜中</span>
          <span class="badge outline">炒</span>
          <span class="badge warn">待确认</span>
        </div>
        <div class="row gap8 wrap">
          <span class="badge risk-low">低风险估算</span>
          <span class="badge risk-med">中风险估算</span>
          <span class="badge risk-high">高风险估算</span>
          <span class="badge risk-none">无明显风险估算</span>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">风险标签 .badge.risk-*</div>
      <div class="cl-item-demo cl-w-full">
        <div class="card flat pad-sm">
          <div class="row between"><span class="bold">番茄炒蛋</span><span class="badge risk-low">低风险估算</span></div>
          <div class="row between mt4"><span class="bold">香菇鸡胸炖菜</span><span class="badge risk-med">中风险估算</span></div>
          <div class="row between mt4"><span class="bold">高风险示例</span><span class="badge risk-high">高风险估算</span></div>
          <div class="row between mt4"><span class="bold">空记录</span><span class="badge risk-none">无明显风险估算</span></div>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">分类 / 筛选标签 .chip</div>
      <div class="cl-item-demo cl-w-full">
        <div class="row gap8 wrap">
          <button class="chip" onclick="clSelectChip(this)">全部</button>
          <button class="chip active" onclick="clSelectChip(this)">家常菜</button>
          <button class="chip" onclick="clSelectChip(this)">高蛋白</button>
          <button class="chip" onclick="clSelectChip(this)">低脂</button>
        </div>
        <div class="row gap8 wrap">
          <button class="chip">盐</button>
          <button class="chip active green">生抽</button>
          <button class="chip active green">橄榄油</button>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">烹饪步骤标签 .method-seq</div>
      <div class="cl-item-demo cl-w-full">
        <div class="method-seq">
          <span class="chip active">1. 焯水</span>
          <span class="t-caption">→</span>
          <span class="chip active">2. 炒</span>
        </div>
      </div>
    </div>
  `
};
