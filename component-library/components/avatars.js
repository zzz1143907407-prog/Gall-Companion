window.CL_SECTIONS = window.CL_SECTIONS || {};
window.CL_SECTIONS.avatars = {
  title: 'Avatars 头像',
  description: '来源：Demo 用户头像（.ph-img 圆形 + avatarInit 首字），仅存在文字头像，无图片头像组件。',
  html: `
    <div class="cl-item">
      <div class="cl-item-label">个人页头像 56px + 用户信息卡片</div>
      <div class="cl-item-demo cl-w-full">
        <div class="card tap">
          <div class="row gap12">
            <div class="ph-img" style="width:56px;height:56px;border-radius:50%;flex:0 0 56px;font-size:20px;font-weight:700;color:var(--text)">晓</div>
            <div class="grow">
              <div class="t-title" style="font-size:18px">陈晓</div>
              <div class="t-caption mt2">胆囊健康关注 · 手机号登录</div>
            </div>
            ${icon('chevR',18)}
          </div>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">账号资料页头像 68px</div>
      <div class="cl-item-demo cl-w-full">
        <div class="ph-img" style="width:68px;height:68px;border-radius:50%;margin:0 auto;font-size:24px;font-weight:700;color:var(--text)">晓</div>
      </div>
    </div>
  `
};
