window.CL_SECTIONS = window.CL_SECTIONS || {};
window.CL_SECTIONS.cards = {
  title: 'Cards 卡片',
  description: '来源：.card / .card.flat / .card.dashed / .card.tap / .card.pad-sm / 食谱卡片 / 营养卡片 / 状态卡片 / .list 列表卡片。',
  html: `
    <div class="cl-item">
      <div class="cl-item-label">食谱卡片 .card.tap（番茄炒蛋）</div>
      <div class="cl-item-demo cl-w-full">
        <div class="card tap">
          <div class="row gap12 align-start">
            <div class="ph-img" style="width:72px;height:72px;flex:0 0 72px">${icon('bowl',22)}</div>
            <div class="grow">
              <div class="row between"><div class="bold" style="font-size:16px">番茄炒蛋</div><span class="badge risk-low">低风险估算</span></div>
              <div class="row gap6 wrap mt4"><span class="badge">家常</span><span class="badge">快手</span><span class="badge outline">炒</span></div>
              <div class="row gap12 mt8 t-caption"><span>143 kcal/份</span><span>·</span><span>饱和脂肪 2.3g</span><span>·</span><span>2 人份</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">营养卡片（首页已确认摄入）</div>
      <div class="cl-item-demo cl-w-full">
        <div class="card">
          <div class="row between"><div class="bold">今日已确认摄入</div><span class="badge risk-low">低风险估算</span></div>
          <div class="row align-end gap8 mt8"><span class="t-num">237</span><span class="t-sub mb4">/ 1800 kcal</span></div>
          <div class="meter"><span style="width:13%"></span></div>
          <div class="t-caption mt4">剩余 1563 kcal · 待确认 621 kcal（不计入已确认）</div>
          <div class="divider"></div>
          <div class="row gap8" style="justify-content:space-between">
            <div class="col" style="flex:1"><div class="t-caption">脂肪</div><div class="bold" style="font-size:14px">10.5<span class="muted" style="font-weight:400">/45g</span></div></div>
            <div class="col" style="flex:1"><div class="t-caption">饱和脂肪</div><div class="bold" style="font-size:14px">2.3<span class="muted" style="font-weight:400">/15g</span></div></div>
            <div class="col" style="flex:1"><div class="t-caption">胆固醇</div><div class="bold" style="font-size:14px">186<span class="muted" style="font-weight:400">/300mg</span></div></div>
          </div>
          <div class="row gap8 mt8" style="justify-content:space-between">
            <div class="col" style="flex:1"><div class="t-caption">蛋白质</div><div class="bold" style="font-size:14px">8.4<span class="muted" style="font-weight:400">/70g</span></div></div>
            <div class="col" style="flex:1"><div class="t-caption">碳水</div><div class="bold" style="font-size:14px">31.2<span class="muted" style="font-weight:400">/220g</span></div></div>
            <div class="col" style="flex:1"><div class="t-caption">纤维</div><div class="bold" style="font-size:14px">6.1<span class="muted" style="font-weight:400">/25g</span></div></div>
          </div>
          <div class="t-caption mt8">个人摄入 Risk 按今日已确认份量估算，仅供参考，非临床诊断。</div>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">状态卡片：待确认 .card.dashed.tap</div>
      <div class="cl-item-demo cl-w-full">
        <div class="card dashed tap">
          <div class="row between">
            <div class="row gap8"><span class="badge warn">待确认</span><span class="bold">3 项待确认摄入</span></div>
            ${icon('chevR',18)}
          </div>
          <div class="t-caption mt4">包含已备菜菜品或暂存自由扫描，确认比例/餐次后计入今日营养</div>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">状态卡片：备菜中 .card.tap</div>
      <div class="cl-item-demo cl-w-full">
        <div class="card tap">
          <div class="row between">
            <div class="row gap8">
              <div class="li-icon" style="width:34px;height:34px;background:var(--accent-tint);color:var(--accent)">${icon('bowl',18)}</div>
              <span class="bold">西兰花炒鸡胸</span>
            </div>
            <span class="badge accent">备菜中</span>
          </div>
          <div class="row gap8 mt8 t-caption"><span>计划 4 种食材</span><span>·</span><span>已采集 3 种</span><span>·</span><span>焯水 → 炒</span></div>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">平面卡片 .card.flat.pad-sm</div>
      <div class="cl-item-demo cl-w-full">
        <div class="card flat pad-sm tap">
          <div class="row between">
            <div class="row gap8"><span class="badge outline">午餐</span><span class="bold">番茄炒蛋</span></div>
            <span class="badge risk-low">低风险估算</span>
          </div>
          <div class="t-caption mt4">50% 份量 · 143 kcal · 饱和脂肪 2.3g · 10:48</div>
        </div>
      </div>
    </div>

    <div class="cl-item cl-span-2">
      <div class="cl-item-label">列表卡片 .list / .list-item / .li-icon</div>
      <div class="cl-item-demo cl-w-full">
        <div class="list">
          <div class="list-item">
            <div class="li-icon">${icon('profile',18)}</div>
            <div class="grow" style="font-weight:500">账号与资料</div>
            ${icon('chevR',18)}
          </div>
          <div class="list-item">
            <div class="li-icon">${icon('doc',18)}</div>
            <div class="grow" style="font-weight:500">健康档案</div>
            ${icon('chevR',18)}
          </div>
          <div class="list-item">
            <div class="ph-img" style="width:46px;height:46px;flex:0 0 46px;border-radius:9px">${icon('bowl',20)}</div>
            <div class="grow"><div class="bold" style="font-size:15px">番茄炒蛋</div><div class="t-caption">143 kcal/份 · 饱和脂肪 2.3g · 炒 · 2 人份</div></div>
            <span class="muted">${icon('chevR',18)}</span>
          </div>
        </div>
      </div>
    </div>
  `
};
