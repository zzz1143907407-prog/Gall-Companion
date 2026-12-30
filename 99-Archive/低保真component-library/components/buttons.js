window.CL_SECTIONS = window.CL_SECTIONS || {};
window.CL_SECTIONS.buttons = {
  title: 'Buttons 按钮',
  description: '来源：.btn / .btn-primary / .btn-secondary / .btn-ghost / .btn-danger / .btn-block / .btn-sm / .btn-xs / .textbtn / .iconbtn / .btn-social。样式与 Demo 一致。',
  html: `
    <div class="cl-item">
      <div class="cl-item-label">主要按钮 .btn.btn-primary</div>
      <div class="cl-item-demo">
        <button class="btn btn-primary">${icon('scan',20)} 快速扫描</button>
        <button class="btn btn-primary">下一步</button>
        <button class="btn btn-primary dark">确认</button>
        <button class="btn btn-primary" disabled>下一步（禁用）</button>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">次要 / 幽灵 / 危险按钮</div>
      <div class="cl-item-demo">
        <button class="btn btn-secondary">${icon('bowl',20)} 菜谱</button>
        <button class="btn btn-ghost">${icon('plus',18)} 补录</button>
        <button class="btn btn-danger">确认</button>
        <button class="btn btn-secondary" disabled>禁用</button>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">按钮尺寸与通栏 .btn-sm / .btn-xs / .btn-block</div>
      <div class="cl-item-demo cl-w-full">
        <button class="btn btn-primary btn-block">${icon('plus',18)} 创建自定义菜谱</button>
        <button class="btn btn-secondary btn-block">${icon('filter',18)} 筛选与排序</button>
        <div class="row gap8 wrap">
          <button class="btn btn-secondary btn-sm">重试上传</button>
          <button class="btn btn-ghost btn-xs">重量不稳定</button>
          <button class="btn btn-ghost btn-xs">上传失败</button>
          <button class="btn btn-ghost btn-xs">识别失败</button>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">文字按钮 .textbtn</div>
      <div class="cl-item-demo">
        <div class="row gap12 wrap align-start">
          <button class="textbtn">去选菜谱</button>
          <button class="textbtn dark">稍后处理 / 关闭</button>
          <button class="textbtn" disabled>禁用</button>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">图标按钮 .iconbtn</div>
      <div class="cl-item-demo">
        <div class="row gap8 wrap">
          <button class="iconbtn" aria-label="返回">${icon('back')}</button>
          <button class="iconbtn" style="background:var(--surface)" aria-label="我的">${icon('profile',22)}</button>
          <button class="iconbtn fav-on" aria-label="收藏">${icon('heartFill',22)}</button>
          <button class="iconbtn" style="width:34px;height:34px" aria-label="删除">${icon('trash',16)}</button>
        </div>
      </div>
    </div>

    <div class="cl-item cl-span-2">
      <div class="cl-item-label">第三方登录按钮 .btn-social</div>
      <div class="cl-item-demo cl-w-full">
        <button class="btn-social">${icon('comment',18)} 微信登录（UI 演示入口）</button>
        <button class="btn-social">${icon('shield',18)} Apple 登录（UI 演示入口）</button>
      </div>
    </div>
  `
};
