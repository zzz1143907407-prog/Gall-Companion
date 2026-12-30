window.CL_SECTIONS = window.CL_SECTIONS || {};
window.CL_SECTIONS.inputs = {
  title: 'Inputs 输入',
  description: '来源：.field / .input、搜索框（图标 + padding-left:40px）、数字步进输入、.chip 选择器、.seg 分段选择、.switch 开关。Demo 中未使用独立复选框；开关内部即为原生 checkbox。',
  html: `
    <div class="cl-item">
      <div class="cl-item-label">搜索框（菜谱库）</div>
      <div class="cl-item-demo cl-w-full">
        <div class="row" style="position:relative;align-items:center;width:100%">
          <span style="position:absolute;left:12px;color:var(--text-3);pointer-events:none;display:flex">${icon('search',18)}</span>
          <input class="input grow" style="padding-left:40px" placeholder="搜索菜谱">
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">文本输入 .field + .input</div>
      <div class="cl-item-demo cl-w-full">
        <div class="field" style="width:100%">
          <label>菜谱名称</label>
          <input class="input" placeholder="例如：清蒸鲈鱼">
        </div>
        <div class="field" style="width:100%">
          <label>昵称</label>
          <input class="input" value="陈晓">
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">手机号 / 密码输入</div>
      <div class="cl-item-demo cl-w-full">
        <div class="field" style="width:100%">
          <label>手机号</label>
          <input class="input" type="tel" placeholder="请输入手机号" value="13800138000">
        </div>
        <div class="field" style="width:100%">
          <label>Wi-Fi 密码</label>
          <input class="input" type="password" placeholder="演示环境可留空">
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">数字输入（重量 / 步进器）</div>
      <div class="cl-item-demo cl-w-full">
        <div class="field" style="width:100%">
          <label>实际重量 (g)</label>
          <input class="input" type="number" value="180">
        </div>
        <div class="field" style="width:100%">
          <label>预计份数</label>
          <div class="row gap8">
            <button class="iconbtn" style="background:var(--surface)">${icon('minus',18)}</button>
            <input class="input" style="width:70px;text-align:center" type="number" value="2">
            <button class="iconbtn" style="background:var(--surface)">${icon('plus',18)}</button>
            <span class="t-caption">份</span>
          </div>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">选择器 .chip（单选分类）</div>
      <div class="cl-item-demo cl-w-full">
        <div class="row gap8 wrap">
          <button class="chip" onclick="clSelectChip(this)">全部</button>
          <button class="chip active" onclick="clSelectChip(this)">家常菜</button>
          <button class="chip" onclick="clSelectChip(this)">高蛋白</button>
          <button class="chip" onclick="clSelectChip(this)">清淡</button>
          <button class="chip" onclick="clSelectChip(this)">自定义</button>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">选择器 .chip（多选：过敏原）</div>
      <div class="cl-item-demo cl-w-full">
        <div class="row gap8 wrap">
          <button class="chip active" onclick="clToggleChip(this)">花生</button>
          <button class="chip" onclick="clToggleChip(this)">鸡蛋</button>
          <button class="chip" onclick="clToggleChip(this)">大豆</button>
          <button class="chip" onclick="clToggleChip(this)">海鲜</button>
        </div>
      </div>
    </div>

    <div class="cl-item">
      <div class="cl-item-label">开关 .switch（关闭 / 开启）</div>
      <div class="cl-item-demo cl-w-full">
        <div class="row between" style="width:100%">
          <span class="bold" style="font-weight:500">用餐提醒</span>
          <label class="switch"><input type="checkbox" checked><span class="track"></span></label>
        </div>
        <div class="row between" style="width:100%">
          <span class="bold" style="font-weight:500">照片权限</span>
          <label class="switch"><input type="checkbox"><span class="track"></span></label>
        </div>
      </div>
    </div>
  `
};
