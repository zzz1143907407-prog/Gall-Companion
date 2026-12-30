window.CL_SECTIONS = window.CL_SECTIONS || {};
window.CL_SECTIONS.progress = {
  title: 'Progress 进度与营养指标',
  description: '来源：.meter 进度条、.meter.dark、营养目标完成条、.nut-grid-top / .nut-grid-sub 营养指标、.trend-bar 近 7 天柱状图。Demo 中未发现圆形进度组件。',
  html: `
    <div class="cl-item">
      <div class="cl-item-label">进度条 .meter</div>
      <div class="cl-item-demo cl-w-full">
        <div class="t-caption">今日已确认 237 / 1800 kcal · 13%</div>
        <div class="meter"><span style="width:13%"></span></div>
        <div class="t-caption">饱和脂肪 2.3 / 15 g · 15%</div>
        <div class="meter"><span style="width:15%"></span></div>
        <div class="t-caption">胆固醇 186 / 300 mg · 62%</div>
        <div class="meter"><span style="width:62%"></span></div>
        <div class="t-caption">深色变体 .meter.dark</div>
        <div class="meter dark"><span style="width:50%"></span></div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">营养目标完成情况（营养报告卡片）</div>
      <div class="cl-item-demo cl-w-full">
        <div class="card">
          <div class="mb12"><div class="row between mb4"><span class="t-caption">能量 (kcal)</span><span class="t-caption">237 / 1800</span></div><div class="meter"><span style="width:13%"></span></div></div>
          <div class="mb12"><div class="row between mb4"><span class="t-caption">脂肪 (g)</span><span class="t-caption">10.5 / 45</span></div><div class="meter"><span style="width:23%"></span></div></div>
          <div class="mb12"><div class="row between mb4"><span class="t-caption">饱和脂肪 (g)</span><span class="t-caption">2.3 / 15</span></div><div class="meter"><span style="width:15%"></span></div></div>
          <div class="mb12"><div class="row between mb4"><span class="t-caption">胆固醇 (mg)</span><span class="t-caption">186 / 300</span></div><div class="meter"><span style="width:62%"></span></div></div>
          <div class="mb12"><div class="row between mb4"><span class="t-caption">蛋白质 (g)</span><span class="t-caption">8.4 / 70</span></div><div class="meter"><span style="width:12%"></span></div></div>
          <div><div class="row between mb4"><span class="t-caption">膳食纤维 (g)</span><span class="t-caption">6.1 / 25</span></div><div class="meter"><span style="width:24%"></span></div></div>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">营养指标 .nut-grid-top / .nut-grid-sub</div>
      <div class="cl-item-demo cl-w-full">
        <div class="nut-grid-top">
          <div class="nut-tile"><div class="v">143</div><div class="k">能量 kcal</div></div>
          <div class="nut-tile"><div class="v">10.1</div><div class="k">总脂肪 g</div></div>
          <div class="nut-tile"><div class="v">7.9</div><div class="k">蛋白质 g</div></div>
        </div>
        <div class="nut-grid-sub">
          <div class="nut-tile compact"><div class="v">2.3</div><div class="k">饱和脂肪 g</div></div>
          <div class="nut-tile compact"><div class="v">186</div><div class="k">胆固醇 mg</div></div>
          <div class="nut-tile compact"><div class="v">6.4</div><div class="k">碳水 g</div></div>
          <div class="nut-tile compact"><div class="v">1.8</div><div class="k">膳食纤维 g</div></div>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">近 7 天能量趋势 .trend-bar</div>
      <div class="cl-item-demo cl-w-full">
        <div class="card">
          <div class="trend-bar">
            <div class="tb"><div class="bar" style="height:0%"></div></div>
            <div class="tb"><div class="bar" style="height:0%"></div></div>
            <div class="tb"><div class="bar" style="height:0%"></div></div>
            <div class="tb"><div class="bar" style="height:45%"></div></div>
            <div class="tb"><div class="bar" style="height:52%"></div></div>
            <div class="tb"><div class="bar" style="height:98%"></div></div>
            <div class="tb"><div class="bar" style="height:100%"></div></div>
          </div>
          <div class="row" style="justify-content:space-between;margin-top:6px">
            <div class="t-caption" style="flex:1;text-align:center">12/7</div>
            <div class="t-caption" style="flex:1;text-align:center">12/8</div>
            <div class="t-caption" style="flex:1;text-align:center">12/9</div>
            <div class="t-caption" style="flex:1;text-align:center">12/10</div>
            <div class="t-caption" style="flex:1;text-align:center">12/11</div>
            <div class="t-caption" style="flex:1;text-align:center">12/12</div>
            <div class="t-caption" style="flex:1;text-align:center">12/13</div>
          </div>
        </div>
      </div>
    </div>
  `
};
