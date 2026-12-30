window.CL_SECTIONS = window.CL_SECTIONS || {};
window.CL_SECTIONS.misc = {
  title: '其他基础组件',
  description: '来源：Demo 中已存在的 .alert-allergen / .alert-error、.steps 扫描步骤、.ph-img 图片占位、.date-strip 日期选择、.scan-pad 秤盘、.empty 空状态、.logo-mark、.ob-dots、.viewfinder。',
  html: `
    <div class="cl-item">
      <div class="cl-item-label">过敏原 / 忌口提醒 .alert-allergen</div>
      <div class="cl-item-demo cl-w-full">
        <div class="alert-allergen" style="margin-top:0">
          <span style="flex:0 0 auto;margin-top:2px">${icon('alert',17)}</span>
          <div class="grow"><div class="bold" style="font-size:13px">过敏原 / 忌口提醒（非阻断）</div><div style="margin-top:2px">命中个人偏好设置（过敏原：花生；忌口/少食：油炸）。此提醒与营养 Risk 估算互相独立，请自行核对是否食用。</div></div>
          <button class="iconbtn" style="width:32px;height:32px;color:#78350f" aria-label="关闭提醒">${icon('close',16)}</button>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">错误提示 .alert-error</div>
      <div class="cl-item-demo cl-w-full">
        <div class="alert-error">
          <div class="bold">重量不稳定 (Unstable Weight)</div>
          <div class="t-caption mt4" style="color:#7f1d1d">秤盘读数波动，已暂停自动拍摄，请勿触碰桌面。</div>
          <button class="btn btn-secondary btn-sm mt8">恢复空载等待</button>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">扫码 / 扫描步骤 .steps / .step</div>
      <div class="cl-item-demo cl-w-full">
        <div class="steps">
          <div class="step done"><div class="dot">${icon('check',13)}</div><div class="grow"><div class="st-title">等待食材放置</div><div class="st-sub">将食材放到秤盘上</div></div></div>
          <div class="step done"><div class="dot">${icon('check',13)}</div><div class="grow"><div class="st-title">检测到重量</div><div class="st-sub">已感应到食材</div></div></div>
          <div class="step now"><div class="dot"></div><div class="grow"><div class="st-title">重量稳定</div><div class="st-sub">正在稳定读数</div></div></div>
          <div class="step"><div class="dot"></div><div class="grow"><div class="st-title">自动拍摄</div><div class="st-sub">拍摄食材照片</div></div></div>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">图片占位 .ph-img</div>
      <div class="cl-item-demo cl-w-full">
        <div class="ph-img" style="height:120px">${icon('camera',26)}<span style="margin-left:6px">图片占位</span></div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">日期选择条 .date-strip / .date-pill</div>
      <div class="cl-item-demo cl-w-full">
        <div class="date-strip">
          <button class="date-pill"><span class="dp-w">周一</span><span class="dp-d">9</span></button>
          <button class="date-pill"><span class="dp-w">周二</span><span class="dp-d">10</span></button>
          <button class="date-pill"><span class="dp-w">周三</span><span class="dp-d">11</span></button>
          <button class="date-pill"><span class="dp-w">周四</span><span class="dp-d">12</span></button>
          <button class="date-pill"><span class="dp-w">周五</span><span class="dp-d">13</span></button>
          <button class="date-pill"><span class="dp-w">周六</span><span class="dp-d">14</span></button>
          <button class="date-pill active"><span class="dp-w">今</span><span class="dp-d">15</span></button>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">秤盘显示 .scan-pad / .sp-weight</div>
      <div class="cl-item-demo cl-w-full">
        <div class="scan-pad" style="width:100%">
          <div style="color:var(--text-3)">${icon('scale',34)}</div>
          <div class="sp-weight mt8">200<span style="font-size:16px"> g</span></div>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">空状态 .empty</div>
      <div class="cl-item-demo cl-w-full">
        <div class="empty" style="width:100%"><div class="e-icon">${icon('bowl',30)}</div>没有匹配的菜谱</div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">品牌标识 .logo-mark / 引导圆点 .ob-dots</div>
      <div class="cl-item-demo cl-w-full">
        <div class="row gap12">
          <div class="logo-mark">${icon('scale',36)}</div>
          <div class="ob-dots">
            <span class="active"></span><span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">拍照取景框 .viewfinder</div>
      <div class="cl-item-demo cl-w-full">
        <div class="viewfinder" style="width:100%">
          ${icon('camera',34)}
          <div style="font-size:14px;font-weight:600">手机相机取景模拟</div>
          <div style="font-size:12px;opacity:.75">无智能秤时，拍摄食物后估算重量并识别</div>
        </div>
      </div>
    </div>
  `
};
