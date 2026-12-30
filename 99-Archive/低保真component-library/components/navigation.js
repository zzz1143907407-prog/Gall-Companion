window.CL_SECTIONS = window.CL_SECTIONS || {};
window.CL_SECTIONS.navigation = {
  title: 'Navigation 导航',
  description: '来源：.appbar 顶部导航、#bottomnav + .nav-item 底部五项导航、.seg 分段切换。',
  html: `
    <div class="cl-item">
      <div class="cl-item-label">顶部导航 .appbar（返回 + 标题 + 右侧操作）</div>
      <div class="cl-item-demo cl-w-full">
        <div class="cl-phone-preview">
          <div class="appbar">
            <div class="ab-side"><button class="iconbtn" aria-label="返回">${icon('back')}</button></div>
            <div class="ab-title ellipsis">菜谱库</div>
            <div class="ab-side right"><button class="iconbtn" aria-label="筛选">${icon('filter')}</button></div>
          </div>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">顶部导航 .appbar（无返回 / 一级页）</div>
      <div class="cl-item-demo cl-w-full">
        <div class="cl-phone-preview">
          <div class="appbar">
            <div class="ab-side"></div>
            <div class="ab-title ellipsis">首页</div>
            <div class="ab-side right"></div>
          </div>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">顶部导航 .appbar（右侧图标：日记）</div>
      <div class="cl-item-demo cl-w-full">
        <div class="cl-phone-preview">
          <div class="appbar">
            <div class="ab-side"></div>
            <div class="ab-title ellipsis">日记</div>
            <div class="ab-side right"><button class="iconbtn" aria-label="营养报告">${icon('doc')}</button></div>
          </div>
        </div>
      </div>
    </div>

    <div class="cl-item cl-span-all">
      <div class="cl-item-label">底部五项导航 #bottomnav / .nav-item（可点击切换选中态）</div>
      <div class="cl-item-demo cl-w-full">
        <div class="cl-nav-frame">
          <div id="bottomnav">
            <button class="nav-item active" onclick="clSelectNav(this)" aria-label="首页"><span class="n-icon">${icon('home',22)}</span>首页</button>
            <button class="nav-item" onclick="clSelectNav(this)" aria-label="日记"><span class="n-icon">${icon('diary',22)}</span>日记</button>
            <button class="nav-item" onclick="clSelectNav(this)" aria-label="扫描"><span class="n-icon">${icon('scan',22)}</span>扫描</button>
            <button class="nav-item" onclick="clSelectNav(this)" aria-label="社区"><span class="n-icon">${icon('community',22)}</span>社区</button>
            <button class="nav-item" onclick="clSelectNav(this)" aria-label="我的"><span class="n-icon">${icon('profile',22)}</span>我的</button>
          </div>
        </div>
      </div>
    </div>

    <div class="cl-item cl-span-all">
      <div class="cl-item-label">分段切换 .seg（Tab / 分段控制）</div>
      <div class="cl-item-demo cl-w-full">
        <div class="seg" style="width:100%;max-width:320px">
          <button class="active" onclick="clSelectSeg(this)">女</button>
          <button onclick="clSelectSeg(this)">男</button>
        </div>
        <div class="seg" style="width:100%;max-width:320px">
          <button class="active" onclick="clSelectSeg(this)">推荐</button>
          <button onclick="clSelectSeg(this)">低热量</button>
          <button onclick="clSelectSeg(this)">高蛋白</button>
        </div>
      </div>
    </div>
  `
};
