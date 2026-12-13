
'use strict';
/* ============================================================
   Gall Companion — 低保真交互原型 (single-file, no build)
   验证：信息架构 / 核心流程 / 页面层级 / 交互逻辑
   ============================================================ */

/*===ICONS===*/
const ICONS = {
  back:'<path d="M15 18l-6-6 6-6"/>',
  chevR:'<path d="M9 18l6-6-6-6"/>',
  chevD:'<path d="M6 9l6 6 6-6"/>',
  close:'<path d="M18 6L6 18M6 6l12 12"/>',
  check:'<path d="M20 6L9 17l-5-5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>',
  home:'<path d="M3 11l9-7 9 7"/><path d="M5 9.5V20h14V9.5"/>',
  diary:'<path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>',
  scan:'<path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2"/><path d="M7 12h10"/>',
  community:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/>',
  profile:'<circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0116 0"/>',
  scale:'<path d="M12 4v3M6 21h12M12 7l-6 4M12 7l6 4"/><path d="M6 11l-3.2 6.4A3.5 3.5 0 006 22M18 11l3.2 6.4A3.5 3.5 0 0118 22"/>',
  camera:'<path d="M4 8h3l2-2h6l2 2h3a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"/><circle cx="12" cy="13" r="3.5"/>',
  wifi:'<path d="M5 12.5a10 10 0 0114 0M8 15.5a6 6 0 018 0M11 18.5a1.8 1.8 0 012 0"/>',
  filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
  heart:'<path d="M12 20s-7-4.6-9.2-9A5.2 5.2 0 0112 6.6 5.2 5.2 0 0121.2 11C19 15.4 12 20 12 20z"/>',
  comment:'<path d="M21 12a8 8 0 01-8 8 8.5 8.5 0 01-3-.5L4 21l1.5-4A8 8 0 1121 12z"/>',
  bell:'<path d="M6 9a6 6 0 0112 0c0 5 2 6 2 6H4s2-1 2-6z"/><path d="M10 19a2 2 0 004 0"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 11v5"/>',
  alert:'<path d="M12 3l10 18H2z"/><path d="M12 9v5M12 17h.01"/>',
  refresh:'<path d="M21 12a9 9 0 11-2.6-6.3"/><path d="M21 3v6h-6"/>',
  bowl:'<path d="M4 12h16a8 8 0 01-16 0z"/><path d="M12 4v2M8 4c0 1 .5 2 1.5 2M16 4c0 1-.5 2-1.5 2"/>',
  flame:'<path d="M12 3c1 3 5 5 5 9a5 5 0 01-10 0c0-2 1-3.5 2-5 .5 1 1 1.5 1 1.5C10 6 11 4 12 3z"/>',
  leaf:'<path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16z"/><path d="M4 20c4-6 8-10 12-12"/>',
  drop:'<path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cal:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 9h16M8 3v4M16 3v4"/>',
  more:'<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
  arrowR:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  minus:'<path d="M5 12h14"/>',
  spoon:'<path d="M7 3c0 3-1 4-1 7 0 2 1 3 3 3v8M14 3c2 1.5 3 3 3 6 0 3-1.5 5-4 5-1.5 0-2.5-1-3-2"/>',
  swap:'<path d="M7 4v13M7 17l-3-3M17 20V7M17 7l3 3"/>',
  doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
  dot:'<circle cx="12" cy="12" r="4"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6-5.4-2.9L6.6 19.7l1.1-6L3.2 9.4l6.1-.8z"/>',
  heartFill:'<path fill="currentColor" d="M12 20s-7-4.6-9.2-9A5.2 5.2 0 0112 6.6 5.2 5.2 0 0121.2 11C19 15.4 12 20 12 20z"/>',
  phone:'<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M10 18h4"/>',
  logout:'<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/>'
};
function icon(name,size){
  size = size || 22;
  const p = ICONS[name] || ICONS.dot;
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
}

/* ---------- 1. Food database (per 100g, 含饱和脂肪 satFat g 与胆固醇 chol mg) ---------- */
const FOOD_DB = {
  '鸡胸肉':{kcal:165,fat:3.6,satFat:1.0,chol:85,protein:31,carbs:0,fiber:0,cat:'肉类',tags:[]},
  '猪里脊':{kcal:143,fat:6.2,satFat:2.2,chol:65,protein:20,carbs:0,fiber:0,cat:'肉类',tags:[]},
  '牛里脊':{kcal:125,fat:4.2,satFat:1.6,chol:60,protein:20,carbs:0,fiber:0,cat:'肉类',tags:[]},
  '五花肉':{kcal:395,fat:37.0,satFat:13.8,chol:80,protein:13.2,carbs:0,fiber:0,cat:'肉类',tags:['肥肉']},
  '鸡蛋':{kcal:144,fat:9.5,satFat:3.1,chol:372,protein:13,carbs:1.1,fiber:0,cat:'蛋类',tags:['鸡蛋']},
  '北豆腐':{kcal:82,fat:4.8,satFat:0.7,chol:0,protein:8.1,carbs:2,fiber:0.4,cat:'豆制品',tags:['大豆']},
  '大虾':{kcal:93,fat:1.1,satFat:0.3,chol:152,protein:18.6,carbs:0.2,fiber:0,cat:'水产',tags:['海鲜']},
  '西兰花':{kcal:34,fat:0.4,satFat:0.1,chol:0,protein:2.8,carbs:6.6,fiber:2.6,cat:'蔬菜',tags:[]},
  '胡萝卜':{kcal:41,fat:0.2,satFat:0.0,chol:0,protein:0.9,carbs:9.6,fiber:2.8,cat:'蔬菜',tags:[]},
  '番茄':{kcal:18,fat:0.2,satFat:0.0,chol:0,protein:0.9,carbs:3.9,fiber:1.2,cat:'蔬菜',tags:[]},
  '菠菜':{kcal:23,fat:0.4,satFat:0.1,chol:0,protein:2.9,carbs:3.6,fiber:2.2,cat:'蔬菜',tags:[]},
  '青椒':{kcal:22,fat:0.2,satFat:0.0,chol:0,protein:1,carbs:5.4,fiber:1.4,cat:'蔬菜',tags:[]},
  '洋葱':{kcal:40,fat:0.1,satFat:0.0,chol:0,protein:1.1,carbs:9.3,fiber:1.7,cat:'蔬菜',tags:[]},
  '土豆':{kcal:77,fat:0.1,satFat:0.0,chol:0,protein:2,carbs:17,fiber:2.2,cat:'根茎',tags:[]},
  '香菇':{kcal:26,fat:0.3,satFat:0.1,chol:0,protein:2.2,carbs:5.2,fiber:2.5,cat:'菌菇',tags:[]},
  '大米':{kcal:346,fat:0.7,satFat:0.2,chol:0,protein:7.4,carbs:77,fiber:0.8,cat:'主食',tags:[]},
  '燕麦':{kcal:389,fat:6.9,satFat:1.2,chol:0,protein:16.9,carbs:66,fiber:10.6,cat:'主食',tags:['麸质']},
  '玉米':{kcal:96,fat:1.2,satFat:0.2,chol:0,protein:3.4,carbs:21,fiber:2.4,cat:'主食',tags:[]},
  '油条':{kcal:388,fat:17.6,satFat:3.9,chol:0,protein:6.9,carbs:51.0,fiber:0.9,cat:'主食',tags:['油炸','麸质']},
  '香蕉':{kcal:89,fat:0.3,satFat:0.1,chol:0,protein:1.1,carbs:22.8,fiber:2.6,cat:'水果',tags:[]},
  '苹果':{kcal:52,fat:0.2,satFat:0.0,chol:0,protein:0.3,carbs:13.8,fiber:2.4,cat:'水果',tags:[]},
  '花生':{kcal:567,fat:49.2,satFat:6.8,chol:0,protein:25.8,carbs:16.1,fiber:8.5,cat:'坚果',tags:['花生']},
  '全脂牛奶':{kcal:61,fat:3.3,satFat:1.9,chol:10,protein:3.2,carbs:4.8,fiber:0,cat:'乳品',tags:['牛奶']},
  '橄榄油':{kcal:884,fat:100,satFat:13.8,chol:0,protein:0,carbs:0,fiber:0,cat:'油脂',tags:[]},
  '生抽':{kcal:63,fat:0,satFat:0,chol:0,protein:8.9,carbs:6.5,fiber:0,cat:'调味',tags:['大豆']},
  '盐':{kcal:0,fat:0,satFat:0,chol:0,protein:0,carbs:0,fiber:0,cat:'调味',tags:[]},
  '白糖':{kcal:400,fat:0,satFat:0,chol:0,protein:0,carbs:100,fiber:0,cat:'调味',tags:[]},
  '香醋':{kcal:31,fat:0,satFat:0,chol:0,protein:0.3,carbs:1,fiber:0,cat:'调味',tags:[]},
  '大蒜':{kcal:149,fat:0.5,satFat:0.1,chol:0,protein:6.4,carbs:33,fiber:2.1,cat:'香辛',tags:[]},
  '姜':{kcal:46,fat:0.7,satFat:0.2,chol:0,protein:1.3,carbs:10,fiber:2,cat:'香辛',tags:[]}
};
const FOOD_KEYS = Object.keys(FOOD_DB);
const SEASONING_KEYS = ['盐','生抽','白糖','香醋','橄榄油','大蒜','姜'];
const SAT_FAT_HIGH_G = 5.0;
const CHOLESTEROL_MED_MG = 200.0;

/* ---------- 2. Helpers ---------- */
const uid = () => 'id' + Math.random().toString(36).slice(2,9) + Date.now().toString(36).slice(-3);
const r1 = n => Math.round((Number(n)||0)*10)/10;
const r2 = n => Math.round((Number(n)||0)*100)/100;
const r0 = n => Math.round(Number(n)||0);
function dateStrOffset(daysAgo){
  const d = new Date();
  d.setDate(d.getDate() - (daysAgo||0));
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function todayStr(){ return dateStrOffset(0); }
function yesterdayStr(){ return dateStrOffset(1); }
function nowTime(){ const d=new Date(); return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function zeroNut(){ return {kcal:0,fat:0,satFat:0,chol:0,protein:0,carbs:0,fiber:0}; }
function normNut(n){
  const src = n || {};
  return {
    kcal: r0(src.kcal||0),
    fat: r1(src.fat||0),
    satFat: r1(src.satFat||0),
    chol: r0(src.chol||0),
    protein: r1(src.protein||0),
    carbs: r1(src.carbs||0),
    fiber: r1(src.fiber||0)
  };
}
function calcNutrition(items){
  const t = zeroNut();
  (items||[]).forEach(it=>{
    const f = FOOD_DB[it.name];
    if(!f) return;
    const k = (Number(it.grams)||0)/100;
    t.kcal += f.kcal*k;
    t.fat += f.fat*k;
    t.satFat += (f.satFat||0)*k;
    t.chol += (f.chol||0)*k;
    t.protein += f.protein*k;
    t.carbs += f.carbs*k;
    t.fiber += f.fiber*k;
  });
  return normNut(t);
}
function addNut(a,b){
  const x = normNut(a), y = normNut(b);
  return {
    kcal: r0(x.kcal+y.kcal),
    fat: r1(x.fat+y.fat),
    satFat: r1(x.satFat+y.satFat),
    chol: r0(x.chol+y.chol),
    protein: r1(x.protein+y.protein),
    carbs: r1(x.carbs+y.carbs),
    fiber: r1(x.fiber+y.fiber)
  };
}
function scaleNut(n, p){
  const x = normNut(n);
  return {
    kcal: r0(x.kcal*p),
    fat: r1(x.fat*p),
    satFat: r1(x.satFat*p),
    chol: r0(x.chol*p),
    protein: r1(x.protein*p),
    carbs: r1(x.carbs*p),
    fiber: r1(x.fiber*p)
  };
}
function classifyRisk(nut){
  const n = normNut(nut);
  if(n.kcal===0 && n.fat===0 && n.satFat===0 && n.chol===0) return 'NONE';
  if(n.satFat >= SAT_FAT_HIGH_G) return 'HIGH';
  if(n.chol >= CHOLESTEROL_MED_MG) return 'MEDIUM';
  return 'LOW';
}
function riskMeta(level){
  switch(level){
    case 'HIGH': return {label:'高风险估算', cls:'risk-high'};
    case 'MEDIUM': return {label:'中风险估算', cls:'risk-med'};
    case 'LOW': return {label:'低风险估算', cls:'risk-low'};
    default: return {label:'无明显风险估算', cls:'risk-none'};
  }
}
function riskBadge(level, prefix){
  const m = riskMeta(level);
  const txt = prefix ? (prefix + ' · ' + m.label) : m.label;
  return '<span class="badge '+m.cls+'">'+esc(txt)+'</span>';
}
function checkAllergenAlerts(names){
  const hp = state.healthProfile || {};
  const allergies = hp.allergies || [];
  const avoids = hp.avoid || [];
  const hitAllergy = new Set();
  const hitAvoid = new Set();
  (names||[]).forEach(name=>{
    const f = FOOD_DB[name];
    const tags = f && f.tags ? f.tags : [];
    allergies.forEach(a=>{ if(name.includes(a) || tags.includes(a)) hitAllergy.add(a); });
    avoids.forEach(v=>{ if(name.includes(v) || tags.includes(v)) hitAvoid.add(v); });
  });
  return { allergies: Array.from(hitAllergy), avoids: Array.from(hitAvoid) };
}
function dismissAlert(key){ dismissedAlerts[key] = true; render(); }
function allergenBanner(key, names){
  if(dismissedAlerts[key]) return '';
  const hit = checkAllergenAlerts(names);
  if(!hit.allergies.length && !hit.avoids.length) return '';
  const parts = [];
  if(hit.allergies.length) parts.push('过敏原：' + hit.allergies.join('、'));
  if(hit.avoids.length) parts.push('忌口/少食：' + hit.avoids.join('、'));
  return '<div class="alert-allergen mt12">'+
    '<span style="flex:0 0 auto;margin-top:2px">'+icon('alert',17)+'</span>'+
    '<div class="grow"><div class="bold" style="font-size:13px">过敏原 / 忌口提醒（非阻断）</div><div style="margin-top:2px">命中个人偏好设置（'+esc(parts.join('；'))+'）。此提醒与营养 Risk 估算互相独立，请自行核对是否食用。</div></div>'+
    '<button class="iconbtn" style="width:32px;height:32px;color:#78350f" onclick="dismissAlert(\''+esc(key)+'\')" aria-label="关闭提醒">'+icon('close',16)+'</button>'+
  '</div>';
}
function recipeItems(r){ return [].concat((r.ingredients||[]).map(i=>({name:i.name,grams:i.grams})), (r.seasonings||[]).map(s=>({name:s.name,grams:s.grams}))); }
function recipeTotal(r){ return calcNutrition(recipeItems(r)); }
function recipePerServing(r){
  const t = recipeTotal(r);
  const s = Math.max(1, r.servings||1);
  return {
    kcal:r0(t.kcal/s), fat:r1(t.fat/s), satFat:r1(t.satFat/s), chol:r0(t.chol/s),
    protein:r1(t.protein/s), carbs:r1(t.carbs/s), fiber:r1(t.fiber/s)
  };
}
function recipeMethods(r){
  if(!r) return [];
  if(Array.isArray(r.methods) && r.methods.length) return r.methods.slice(0,3);
  if(r.method) return [r.method];
  return [];
}
function formatMethods(methods){
  const arr = (methods||[]).filter(Boolean).slice(0,3);
  return arr.length ? arr.join(' → ') : '未指定';
}
function foodTip(name){
  const f=FOOD_DB[name]; if(!f) return '该食材营养信息来自食品数据库，仅供参考。';
  if((f.satFat||0)>=5) return '该食材每 100g 饱和脂肪较高，建议关注个人确认摄入份量。';
  if((f.chol||0)>=200) return '该食材每 100g 胆固醇较高，建议结合整餐份量与个人偏好控制。';
  if(f.fat>=20) return '该食材脂肪含量较高，建议控制用量并注意总脂肪摄入。';
  if(f.protein>=15) return '该食材蛋白质含量较高，是优质蛋白来源。';
  if(f.fiber>=2) return '该食材膳食纤维较丰富，有助于日常膳食均衡。';
  return '该食材可作为日常均衡饮食的一部分。';
}
function nutTip(){ return '以上营养与 Risk 数值均为基于原型规则的营养估算提示，仅供参考，不构成临床或医疗诊断建议。'; }
const MEALS = [ {id:'breakfast',label:'早餐'}, {id:'lunch',label:'午餐'}, {id:'dinner',label:'晚餐'}, {id:'snack',label:'加餐'} ];
const mealLabel = id => (MEALS.find(m=>m.id===id)||{}).label || '未分类';
const PORTIONS = [ {v:0.25,label:'1/4'}, {v:0.5,label:'1/2'}, {v:0.75,label:'3/4'}, {v:1,label:'全部'} ];
const METHODS = ['焯水','腌制','蒸','煮','炖','炒','煎','炸','烤','凉拌'];
const SCAN_STATES = [
  {id:'waiting',label:'等待食材放置',sub:'将食材放到秤盘上'},
  {id:'detected',label:'检测到重量',sub:'已感应到食材'},
  {id:'stabilized',label:'重量稳定',sub:'正在稳定读数'},
  {id:'capturing',label:'自动拍摄',sub:'拍摄食材照片'},
  {id:'uploading',label:'上传中',sub:'上传图片与重量'},
  {id:'processing',label:'AI 识别中',sub:'匹配食品数据库'},
  {id:'result',label:'结果已就绪',sub:'请确认识别结果'}
];

/* ---------- 3. Seed data ---------- */
const SEED_RECIPES = [
  { id:'r1', name:'番茄炒蛋', img:'tomato-egg', category:'家常菜', methods:['炒'], method:'炒', servings:2, tags:['家常','快手'],
    ingredients:[{name:'番茄',grams:300},{name:'鸡蛋',grams:100},{name:'橄榄油',grams:10}],
    seasonings:[{name:'盐',grams:2}],
    steps:['番茄切块，鸡蛋打散备用','热锅少油，倒入蛋液炒至凝固盛出','下番茄翻炒出汁，加入鸡蛋与盐翻匀'],
    intro:'酸甜开胃的家常菜，注意鸡蛋胆固醇与用油量。' },
  { id:'r2', name:'西兰花炒鸡胸', img:'broccoli-chicken', category:'高蛋白', methods:['焯水','炒'], method:'焯水 → 炒', servings:2, tags:['高蛋白','低脂'],
    ingredients:[{name:'鸡胸肉',grams:200},{name:'西兰花',grams:250},{name:'大蒜',grams:5},{name:'橄榄油',grams:8}],
    seasonings:[{name:'盐',grams:2},{name:'生抽',grams:5}],
    steps:['鸡胸肉切丁，用少许生抽抓匀','西兰花焯水后沥干','热锅少油爆香蒜末，下鸡胸炒至变色，加入西兰花与盐炒匀'],
    intro:'高蛋白低脂，先焯水再少油快炒。' },
  { id:'r3', name:'菠菜豆腐汤', img:'spinach-tofu', category:'清淡', methods:['煮'], method:'煮', servings:2, tags:['清淡','低脂'],
    ingredients:[{name:'菠菜',grams:200},{name:'北豆腐',grams:150}],
    seasonings:[{name:'盐',grams:2}],
    steps:['豆腐切块，菠菜洗净','锅中加水烧开，下豆腐煮 3 分钟','加入菠菜与盐，煮至菠菜变软即可'],
    intro:'清淡易消化，油盐可控。' },
  { id:'r4', name:'香菇鸡胸炖菜', img:'mushroom-chicken', category:'高蛋白', methods:['炒','炖'], method:'炒 → 炖', servings:2, tags:['高蛋白','炖菜'],
    ingredients:[{name:'鸡胸肉',grams:200},{name:'香菇',grams:50},{name:'胡萝卜',grams:100},{name:'洋葱',grams:50}],
    seasonings:[{name:'生抽',grams:10},{name:'盐',grams:2}],
    steps:['鸡胸肉切块，香菇泡发，胡萝卜洋葱切块','锅中少油炒香洋葱，加入鸡胸翻炒','加入香菇、胡萝卜与调味料，加水炖 15 分钟'],
    intro:'先轻炒再慢炖，食材丰富。' }
];
const SEED_ARTICLES = [
  { id:'a1', title:'胆囊健康人群的饮食原则', author:'李医生 · 注册营养师', role:'营养师', type:'精选科普', tags:['胆囊','科普'], source:'平台审核营养知识库',
    body:'胆囊健康关注人群通常建议合理控制总脂肪与饱和脂肪摄入、保持规律进餐、增加膳食纤维。具体目标应结合个人耐受与医生/营养师建议设定，不能将单一固定上限套用到所有人。' },
  { id:'a2', title:'术后恢复期饮食怎么循序过渡', author:'王医生 · 消化内科', role:'医生', type:'精选科普', tags:['术后','科普'], source:'平台审核营养知识库',
    body:'术后饮食通常由清淡流质、半流质逐步过渡到低脂软食，避免高油脂和刺激性食物。每个人的恢复节奏不同，请严格遵医嘱调整。' },
  { id:'a4', title:'看懂营养成分表的三步：重点关注饱和脂肪', author:'李医生 · 注册营养师', role:'营养师', type:'精选科普', tags:['科普','标签'], source:'平台审核营养知识库',
    body:'一看每份克重与实际食用份量，二看总脂肪、饱和脂肪与胆固醇，三看钠与膳食纤维。记录时应以实际吃下去的克重估算，而不是直接按整包或整盘算。' },
  { id:'a6', title:'烹饪用油怎么选与怎么控量', author:'王医生 · 消化内科', role:'医生', type:'精选科普', tags:['科普','油脂'], source:'平台审核营养知识库',
    body:'不饱和脂肪酸比例更高的植物油通常更合适，但无论哪种油，实际入菜总量控制才是关键。建议优先采用蒸、煮、炖或先焯水后快炒。' }
];
const SAMPLE_FOODS = [ {name:'番茄',grams:180}, {name:'鸡蛋',grams:50}, {name:'西兰花',grams:150}, {name:'鸡胸肉',grams:120}, {name:'苹果',grams:180}, {name:'北豆腐',grams:100}, {name:'五花肉',grams:100}, {name:'花生',grams:40}, {name:'大虾',grams:120}, {name:'胡萝卜',grams:80} ];

/* ---------- 4. Persistent state ---------- */
const LS_KEY = 'gall-figma-export-v1';
const store = {
  get(){ try{ const s = localStorage.getItem(LS_KEY); return s?JSON.parse(s):null; }catch(e){ return null; } },
  set(v){ try{ localStorage.setItem(LS_KEY, JSON.stringify(v)); }catch(e){} },
  clear(){ try{ localStorage.removeItem(LS_KEY); }catch(e){} }
};
function seedState(){
  return {
    onboardingDone:false,
    onboardStep:0,
    recipeFilter:{ category:'全部', method:'全部', sort:'推荐', q:'' },
    user:{ name:'陈晓', phone:'13800138000', email:'demo@gall.app', avatarInit:'晓', loginMethod:'phone', loggedIn:true },
    onboardingTasks:{ dismissed:false, healthDone:false, prefsDone:false, deviceDone:false },
    healthProfile:{ condition:'胆囊健康关注', heightCm:168, weightKg:60, sex:'女', goal:'控制脂肪摄入', allergies:['花生'], avoid:['油炸','肥肉'] },
    goals:{ kcal:1800, fat:45, satFat:15, chol:300, protein:70, carbs:220, fiber:25 },
    recipes: SEED_RECIPES.map(r=>({...r, methods:r.methods.slice(), ingredients:r.ingredients.map(i=>({...i})), seasonings:r.seasonings.map(s=>({...s})), steps:(r.steps||[]).slice()})),
    customRecipes:[],
    cookingSessions:[],
    pendingFoods:[],
    dishes:[],
    consumptions:[],
    device:{ name:'Gall Scale 01', model:'GS-100', connected:true, online:true, battery:78, wifi:'Home-WiFi' },
    reminders:{ mealEnabled:true, afterMeal:'30 分钟后' },
    permissions:{ camera:true, photo:false, notification:true, health:true },
    settings:{ language:'简体中文', unit:'克 (g)', darkMode:false },
    favorites:{ recipes:[], articles:[] },
    articles: SEED_ARTICLES.map(a=>({...a})),
    selectedDiaryDate: todayStr()
  };
}
function normalize(s){
  const d = seedState();
  if(!s.recipeFilter) s.recipeFilter = d.recipeFilter;
  if(!s.user) s.user = d.user;
  if(!s.user.phone) s.user.phone = d.user.phone;
  if(s.user.loggedIn==null) s.user.loggedIn = true;
  if(!s.onboardingTasks) s.onboardingTasks = d.onboardingTasks;
  if(!s.goals) s.goals = d.goals;
  if(s.goals.satFat==null) s.goals.satFat = d.goals.satFat;
  if(s.goals.chol==null) s.goals.chol = d.goals.chol;
  if(!s.favorites) s.favorites = d.favorites;
  if(!s.device) s.device = d.device;
  if(!s.reminders) s.reminders = d.reminders;
  if(!s.permissions) s.permissions = d.permissions;
  if(!s.settings) s.settings = d.settings;
  if(!s.pendingFoods) s.pendingFoods = [];
  if(!s.cookingSessions) s.cookingSessions = [];
  if(!s.dishes) s.dishes = [];
  if(!s.consumptions) s.consumptions = [];
  // Keep only formal cooking sessions; migrate legacy recipes to methods[]
  s.cookingSessions = s.cookingSessions.filter(cs => !cs.isFree).map(cs => {
    if(!cs.plannedMethods) cs.plannedMethods = cs.plannedMethod ? [cs.plannedMethod] : [];
    if(!cs.actualMethods) cs.actualMethods = cs.actualMethod ? [cs.actualMethod] : [];
    return cs;
  });
  s.dishes = s.dishes.map(ds => {
    if(!ds.actualMethods) ds.actualMethods = ds.actualMethod ? [ds.actualMethod] : [];
    ds.nutrition = normNut(ds.nutrition);
    if(!ds.risk) ds.risk = classifyRisk(ds.nutrition);
    return ds;
  });
  s.consumptions = s.consumptions.map(c => {
    c.nutrition = normNut(c.nutrition);
    if(!c.risk) c.risk = classifyRisk(c.nutrition);
    return c;
  });
  s.recipes = d.recipes;
  s.customRecipes = (s.customRecipes||[]).map(r => {
    if(!r.methods) r.methods = r.method ? [r.method] : ['炒'];
    r.method = formatMethods(r.methods);
    return r;
  });
  s.articles = d.articles;
  if(!s.selectedDiaryDate) s.selectedDiaryDate = todayStr();
  return s;
}
let state = store.get() ? normalize(store.get()) : seedState();
let view = null;      // {name, params}
let stack = [];       // back history
let modal = null;     // {type, params, query, grams, ...}
let scan = null;      // single runtime scan session
let scanTimer = null;
let flowOrigin = 'home';
let recipeDraft = null;
let consumeDraft = {};
let pairingDraft = null;
let dismissedAlerts = {};
let lastRenderKey = null;

/* ---------- 5. Persistence ---------- */
function save(){ store.set(state); }

/* ---------- 6. Router ---------- */
const TAB_NAMES = ['home','diary','scan','community','profile'];
function isTab(name){ return TAB_NAMES.includes(name); }
function goTab(name, params){
  view = {name, params: params||{}};
  stack = [];
  modal = null;
  render();
}
function push(name, params){
  if(view) stack.push(view);
  view = {name, params: params||{}};
  modal = null;
  render();
}
function replace(name, params){
  view = {name, params: params||{}};
  modal = null;
  render();
}
function back(){
  if(modal){ modal=null; render(); return; }
  if(stack.length){ view = stack.pop(); render(); }
  else if(view && isTab(view.name)){ /* already at root */ }
  else { goTab('home'); }
}
function openModal(type, params){
  modal = {type, params: params||{}, query:'', grams: params&&params.grams!=null?params.grams:'', mealType: params&&params.mealType?params.mealType:'lunch', selectedFood: params&&params.foodName?params.foodName:''};
  render();
}
function closeModal(){ modal = null; render(); }

/* ---------- 7. Toast ---------- */
function toast(msg, kind){
  const root = document.getElementById('toast-root');
  const el = document.createElement('div');
  el.className = 'toast ' + (kind||'');
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(()=>{ if(el.parentNode) el.parentNode.removeChild(el); }, 2600);
}

/* ---------- 8. Data helpers ---------- */
function allRecipes(){ return state.recipes.concat(state.customRecipes); }
function getRecipe(id){ return allRecipes().find(r=>r.id===id); }
function formalSessions(){ return state.cookingSessions.filter(s=>!s.isFree); }
function getSession(id){ return state.cookingSessions.find(s=>s.id===id); }
function getDish(id){ return state.dishes.find(d=>d.id===id); }
function getConsumption(id){ return state.consumptions.find(c=>c.id===id); }
function getPendingFood(id){ return state.pendingFoods.find(f=>f.id===id); }
function sessionNutrition(s){
  const items = (s.actualIngredients||[]).map(i=>({name:i.name,grams:i.grams}))
    .concat((s.seasonings||[]).map(x=>({name:x.name,grams:x.grams})));
  return calcNutrition(items);
}
function dishConsumedPortion(dishId){
  return r2(state.consumptions.filter(c=>c.dishId===dishId).reduce((a,c)=>a+(Number(c.portion)||0), 0));
}
function dishRemainingPortion(d){
  if(!d || d.closedRemaining) return 0;
  return Math.max(0, r2(1 - dishConsumedPortion(d.id)));
}
function dishStatus(d){
  if(!d) return 'pending';
  if(d.closedRemaining || dishRemainingPortion(d) <= 0.001) return 'completed';
  if(dishConsumedPortion(d.id) > 0) return 'partial';
  return 'pending';
}
function pendingDishes(){ return state.dishes.filter(d=>dishStatus(d)!=='completed'); }
function pendingFoods(){ return state.pendingFoods.filter(f=>f.status==='pending'); }
function pendingCount(){ return pendingDishes().length + pendingFoods().length; }
function consumptionsOnDate(dateStr){ return state.consumptions.filter(c=>c.date===dateStr); }
function todayConsumptions(){ return consumptionsOnDate(todayStr()); }
function confirmedOnDate(dateStr){ return consumptionsOnDate(dateStr).reduce((a,c)=>addNut(a,c.nutrition), zeroNut()); }
function confirmedToday(){ return confirmedOnDate(todayStr()); }
function pendingToday(){
  const dishNut = pendingDishes().reduce((a,d)=>addNut(a, scaleNut(d.nutrition, dishRemainingPortion(d))), zeroNut());
  return pendingFoods().reduce((a,f)=>addNut(a, f.nutrition), dishNut);
}
function goalLeft(){
  const c=confirmedToday(); const g=state.goals;
  return {
    kcal:g.kcal-c.kcal, fat:r1(g.fat-c.fat), satFat:r1((g.satFat||15)-c.satFat),
    chol:r0((g.chol||300)-c.chol), protein:r1(g.protein-c.protein), carbs:r1(g.carbs-c.carbs), fiber:r1(g.fiber-c.fiber)
  };
}
function pct(cur,goal){ return goal>0 ? Math.max(0,Math.min(100, Math.round(cur/goal*100))) : 0; }
function currentRootTab(){
  if(view && isTab(view.name)) return view.name;
  for(let i=0;i<stack.length;i++){ if(isTab(stack[i].name)) return stack[i].name; }
  return 'home';
}

/* ---------- 9. Actions ---------- */
function startCookingSession(recipeId){
  const r = getRecipe(recipeId);
  if(!r) return;
  const origin = currentRootTab();
  const methods = recipeMethods(r);
  const s = {
    id: uid(), name: r.name, recipeId: r.id,
    plannedIngredients: r.ingredients.map(i=>({name:i.name, grams:i.grams})),
    plannedMethods: methods.slice(),
    plannedMethod: formatMethods(methods),
    plannedServings: r.servings||1,
    actualMethods: methods.slice(),
    actualIngredients:[], seasonings:[],
    status:'planned', createdAt: nowTime(), mealTypeHint:'dinner', isFree:false,
    originTab: origin
  };
  state.cookingSessions.unshift(s);
  save();
  toast('已创建烹饪任务：'+s.name,'ok');
  push('cooking-plan', {sessionId:s.id});
}
function startFreeScan(){
  flowOrigin = currentRootTab();
  push('device-connection', {sessionId:null, mode:'free', originTab:flowOrigin});
}
function startPhoneCameraScan(sessionId, mode){
  flowOrigin = currentRootTab();
  scan = { sessionId:sessionId||null, mode:mode||'free', status:'waiting', weight:null, measurement:null, errorType:null, originTab:flowOrigin, seasoningMethod:'direct' };
  push('phone-camera-scan', {sessionId:sessionId||null, mode:mode||'free'});
}
function startLinkedScan(sessionId){
  const s = getSession(sessionId);
  const origin = (s && s.originTab) || currentRootTab();
  flowOrigin = origin;
  if(s){
    if(!s.originTab) s.originTab = origin;
    s.status = s.status==='planned' ? 'prepping' : s.status;
    save();
  }
  push('device-connection', {sessionId, mode:'linked', originTab:origin});
}
// OQ-04: Reuse single ActiveScan instance without stacking active-scan frames
function beginScan(sessionId, mode){
  clearScanTimer();
  const s = sessionId ? getSession(sessionId) : null;
  const origin = (s && s.originTab) || flowOrigin || currentRootTab();
  scan = { sessionId:sessionId||null, mode:mode||(s?'linked':'free'), status:'waiting', weight:null, measurement:null, errorType:null, originTab:origin, seasoningMethod:'direct' };
  if(view && view.name === 'active-scan'){
    view = {name:'active-scan', params:{sessionId:scan.sessionId, mode:scan.mode}};
    render();
    return;
  }
  const idx = stack.findIndex(v => v.name === 'active-scan');
  if(idx >= 0){
    stack = stack.slice(0, idx);
    replace('active-scan', {sessionId:scan.sessionId, mode:scan.mode});
    return;
  }
  push('active-scan', {sessionId:scan.sessionId, mode:scan.mode});
}
function clearScanTimer(){ if(scanTimer){ clearInterval(scanTimer); scanTimer=null; } }
function simulatePlacement(name, grams){
  if(!scan) return;
  clearScanTimer();
  scan.errorType = null;
  scan.status='detected'; scan.weight=grams;
  render();
  const seq=['stabilized','capturing','uploading','processing'];
  let i=0;
  scanTimer = setInterval(()=>{
    if(!scan){ clearScanTimer(); return; }
    if(i<seq.length){ scan.status=seq[i++]; render(); }
    else {
      clearScanTimer();
      scan.status='result';
      const nut = calcNutrition([{name:name,grams:grams}]);
      const m = {
        id:uid(), foodName:name, weight:grams, unit:'g',
        nutrition: nut, risk: classifyRisk(nut),
        imageLabel:name, sessionId:scan.sessionId, mode:scan.mode,
        ts:nowTime(), status:'result'
      };
      scan.measurement = m;
      render();
      setTimeout(()=>{
        if(scan && scan.measurement && scan.measurement.id===m.id){
          push('recognition-result', {sessionId:scan.sessionId, mode:scan.mode, measurementId:m.id});
        }
      }, 420);
    }
  }, 360);
}
function simulateScanError(errType){
  if(!scan) return;
  clearScanTimer();
  scan.errorType = errType;
  if(errType === 'unstable'){ scan.status = 'detected'; scan.weight = 118; }
  else if(errType === 'upload_failed'){ scan.status = 'uploading'; scan.weight = scan.weight || 125; }
  else if(errType === 'recognition_failed'){ scan.status = 'processing'; scan.weight = scan.weight || 135; }
  render();
}
function retryUploadFromError(){
  if(!scan) return;
  const weight = scan.weight || 125;
  scan.errorType = null;
  scan.status = 'processing';
  render();
  setTimeout(()=>{
    if(!scan) return;
    const foodName = '鸡胸肉';
    const nut = calcNutrition([{name:foodName,grams:weight}]);
    const m = { id:uid(), foodName, weight, unit:'g', nutrition:nut, risk:classifyRisk(nut), imageLabel:foodName, sessionId:scan.sessionId, mode:scan.mode, ts:nowTime(), status:'result' };
    scan.status = 'result';
    scan.measurement = m;
    push('recognition-result', {sessionId:scan.sessionId, mode:scan.mode, measurementId:m.id});
  }, 450);
}
function resetScanToWaiting(){
  clearScanTimer();
  if(scan){
    scan.status = 'waiting';
    scan.weight = null;
    scan.measurement = null;
    scan.errorType = null;
  }
}
function getMeasurement(id){ return scan && scan.measurement && scan.measurement.id===id ? scan.measurement : null; }
function confirmMeasurement(measurementId){
  const m = getMeasurement(measurementId);
  if(!m) return;
  const s = m.sessionId ? getSession(m.sessionId) : null;
  if(!s){ toast('未关联烹饪任务，请选择自由扫描出口'); return; }
  const planned = (s.plannedIngredients||[]).find(p=>p.name===m.foodName);
  const existing = s.actualIngredients.find(a=>a.name===m.foodName);
  if(existing){
    existing.grams = r0(existing.grams + m.weight);
    existing.nutrition = calcNutrition([{name:existing.name,grams:existing.grams}]);
    existing.measurementIds = (existing.measurementIds||[]).concat([m.id]);
    existing.isExtra = existing.isExtra || !planned;
  } else {
    s.actualIngredients.push({ id:uid(), name:m.foodName, grams:m.weight, nutrition:m.nutrition, isExtra:!planned, measurementIds:[m.id] });
  }
  m.status='confirmed';
  save();
  toast('已保存实际食材：'+m.foodName+' '+m.weight+'g','ok');
  resetScanToWaiting();
  // Keep stack clean: pop active-scan & device-connection so back() never loops
  while(stack.length && (stack[stack.length-1].name==='active-scan' || stack[stack.length-1].name==='device-connection')){
    stack.pop();
  }
  if(stack.length && stack[stack.length-1].name==='ingredient-list'){
    view = stack.pop();
    view.params = {sessionId:s.id};
    render();
  } else {
    replace('ingredient-list', {sessionId:s.id});
  }
}
// OQ-03: Free scan 3 exits (1. join session, 2. stage/pending, 3. direct consumption)
function freeExportJoinSession(measurementId, sessionId){
  const m = getMeasurement(measurementId);
  const s = getSession(sessionId);
  if(!m || !s) return;
  m.sessionId = s.id;
  s.status = s.status==='planned' ? 'prepping' : s.status;
  confirmMeasurement(measurementId);
}
function freeExportStagePending(measurementId){
  const m = getMeasurement(measurementId);
  if(!m) return;
  const p = {
    id: uid(), foodName: m.foodName, grams: m.weight,
    nutrition: normNut(m.nutrition), risk: classifyRisk(m.nutrition),
    source: 'free-scan', measurementId: m.id,
    createdAt: nowTime(), date: todayStr(), status: 'pending'
  };
  state.pendingFoods.unshift(p);
  save();
  resetScanToWaiting();
  const dest = (scan && scan.originTab) || flowOrigin || 'scan';
  toast('已暂存为待处理记录，不计入已确认摄入','ok');
  goTab(dest);
}
function freeExportDirectConsume(measurementId, mealType){
  const m = getMeasurement(measurementId);
  if(!m || !mealType) return;
  const nut = normNut(m.nutrition);
  state.consumptions.unshift({
    id: uid(), dishId: null, pendingFoodId: null,
    dishName: m.foodName, sourceType: 'free-scan',
    mealType: mealType, portion: 1, weightGrams: m.weight,
    nutrition: nut, risk: classifyRisk(nut),
    date: todayStr(), time: nowTime()
  });
  state.selectedDiaryDate = todayStr();
  save();
  resetScanToWaiting();
  toast('已直接记录摄入：'+m.foodName+' '+m.weight+'g（'+mealLabel(mealType)+'）','ok');
  goTab('diary');
}
function updateMeasurementFood(measurementId, newName, newGrams){
  const m = getMeasurement(measurementId);
  if(!m) return;
  m.foodName = newName;
  if(newGrams!=null){ m.weight = newGrams; }
  m.nutrition = calcNutrition([{name:newName,grams:m.weight}]);
  m.risk = classifyRisk(m.nutrition);
}
function reRecognition(){
  resetScanToWaiting();
  if(stack.length && stack[stack.length-1].name==='active-scan'){ back(); }
  else { replace('active-scan',{sessionId:scan?scan.sessionId:null, mode:scan?scan.mode:'free'}); }
}
function cancelRecognition(){
  resetScanToWaiting();
  if(stack.length && stack[stack.length-1].name==='active-scan'){ back(); }
  else if(stack.length){ back(); }
  else { goTab(flowOrigin||'scan'); }
}
function removeIngredient(sessionId, name){
  const s=getSession(sessionId); if(!s) return;
  s.actualIngredients = s.actualIngredients.filter(a=>a.name!==name);
  save(); render();
}
function updateActualIngredientGrams(sessionId, name, newGrams){
  const s=getSession(sessionId); if(!s) return;
  const it = s.actualIngredients.find(a=>a.name===name);
  if(!it || !(newGrams>0)) return;
  it.grams = r1(newGrams);
  it.nutrition = calcNutrition([{name:it.name,grams:it.grams}]);
  save();
}
function addManualIngredient(sessionId, name, grams){
  const s=getSession(sessionId); if(!s) return;
  const planned = (s.plannedIngredients||[]).find(p=>p.name===name);
  const ex = s.actualIngredients.find(a=>a.name===name);
  if(ex){ ex.grams = r0(ex.grams+grams); ex.nutrition = calcNutrition([{name:name,grams:ex.grams}]); }
  else { s.actualIngredients.push({id:uid(), name:name, grams:grams, nutrition:calcNutrition([{name,grams}]), isExtra:!planned, measurementIds:[]}); }
  save();
  toast('已添加实际食材：'+name+' '+grams+'g','ok');
}
function addPlanIngredient(sessionId, name, grams){
  const s=getSession(sessionId); if(!s) return;
  const ex = s.plannedIngredients.find(i=>i.name===name);
  if(ex){ ex.grams = r0(grams); }
  else { s.plannedIngredients.push({name, grams:r0(grams)}); }
  save();
}
function updatePlanIngredientGrams(sessionId, name, grams){
  const s=getSession(sessionId); if(!s) return;
  const ex = s.plannedIngredients.find(i=>i.name===name);
  if(ex){ ex.grams = Math.max(1, r0(grams)); save(); }
}
function removePlanIngredient(sessionId, name){
  const s=getSession(sessionId); if(!s) return;
  s.plannedIngredients = s.plannedIngredients.filter(i=>i.name!==name);
  save();
}
function togglePlannedMethod(sessionId, m){
  const s=getSession(sessionId); if(!s) return;
  if(!s.plannedMethods) s.plannedMethods = [];
  const idx = s.plannedMethods.indexOf(m);
  if(idx>=0) s.plannedMethods.splice(idx,1);
  else if(s.plannedMethods.length < 3) s.plannedMethods.push(m);
  else { toast('组合烹饪方式最多 3 步','err'); return; }
  s.plannedMethod = formatMethods(s.plannedMethods);
  save(); render();
}
function toggleActualMethod(sessionId, m){
  const s=getSession(sessionId); if(!s) return;
  if(!s.actualMethods) s.actualMethods = (s.plannedMethods||[]).slice();
  const idx = s.actualMethods.indexOf(m);
  if(idx>=0) s.actualMethods.splice(idx,1);
  else if(s.actualMethods.length < 3) s.actualMethods.push(m);
  else { toast('组合烹饪方式最多 3 步','err'); return; }
  s.actualMethod = formatMethods(s.actualMethods);
  save(); render();
}
function recordSeasoning(sessionId, name, actualGrams, method, meta){
  const s=getSession(sessionId); if(!s) return;
  meta = meta || {};
  const g = r1(actualGrams);
  const ex = s.seasonings.find(x=>x.name===name && x.method===method && method==='direct');
  if(ex){
    ex.grams = r1(ex.grams + g);
    ex.nutrition = calcNutrition([{name, grams:ex.grams}]);
  } else {
    s.seasonings.push({
      id: uid(), name:name, grams:g, method:method,
      beforeGrams: meta.beforeGrams!=null ? r1(meta.beforeGrams) : null,
      afterGrams: meta.afterGrams!=null ? r1(meta.afterGrams) : null,
      calculatedGrams: meta.calculatedGrams!=null ? r1(meta.calculatedGrams) : g,
      nutrition: calcNutrition([{name, grams:g}])
    });
  }
  save();
}
function updateSeasoningActualGrams(sessionId, seasoningId, newGrams){
  const s=getSession(sessionId); if(!s) return;
  const it = s.seasonings.find(x=>x.id===seasoningId || x.name===seasoningId);
  if(!it) return;
  it.grams = Math.max(0.1, r1(newGrams));
  it.nutrition = calcNutrition([{name:it.name, grams:it.grams}]);
  save();
}
function removeSeasoning(sessionId, seasoningId){
  const s=getSession(sessionId); if(!s) return;
  s.seasonings = s.seasonings.filter(x=>(x.id||x.name)!==seasoningId);
  save(); render();
}
// OQ-04: Complete prep -> Pending Dish -> return to originating tab (do NOT force consumption)
function completePreparation(sessionId){
  const s=getSession(sessionId); if(!s) return;
  const methods = (s.actualMethods && s.actualMethods.length) ? s.actualMethods.slice() : (s.plannedMethods||[]).slice();
  s.actualMethods = methods;
  s.actualMethod = formatMethods(methods);
  s.status = 'prepared';
  if(consumeDraft.prepMeal) s.mealTypeHint = consumeDraft.prepMeal;
  const nut = sessionNutrition(s);
  const dish = {
    id: uid(), sessionId:s.id, name:s.name, mealTypeHint:s.mealTypeHint||'dinner',
    servings: consumeDraft.prepServings || s.plannedServings||1,
    ingredients: s.actualIngredients.map(a=>({name:a.name,grams:a.grams})),
    seasonings: (s.seasonings||[]).map(x=>({name:x.name,grams:x.grams,method:x.method,beforeGrams:x.beforeGrams,afterGrams:x.afterGrams,calculatedGrams:x.calculatedGrams})),
    actualMethods: methods,
    actualMethod: formatMethods(methods),
    nutrition: nut,
    risk: classifyRisk(nut),
    closedRemaining: false,
    originTab: s.originTab || flowOrigin || 'home',
    createdAt: nowTime(), date: todayStr()
  };
  state.dishes.unshift(dish);
  save();
  const dest = dish.originTab || 'home';
  consumeDraft = {};
  resetScanToWaiting();
  toast('备菜完成，已生成待确认菜品（餐后可确认摄入）','ok');
  goTab(isTab(dest) ? dest : 'home');
}
function confirmConsumption(dishId, mealType, portion){
  const d = getDish(dishId);
  if(!d) return;
  const nut = scaleNut(d.nutrition, portion);
  state.consumptions.unshift({
    id:uid(), dishId:d.id, pendingFoodId:null,
    dishName:d.name, sourceType:'dish',
    mealType:mealType, portion:r2(portion), weightGrams:null,
    nutrition:nut, risk:classifyRisk(nut),
    date:todayStr(), time:nowTime()
  });
  save();
}
function closeDishRemaining(dishId){
  const d = getDish(dishId);
  if(!d) return;
  d.closedRemaining = true;
  save();
  toast('已结束该菜品剩余待确认','ok');
  render();
}
function confirmPendingFood(pfId, mealType){
  const pf = getPendingFood(pfId);
  if(!pf) return;
  const nut = calcNutrition([{name:pf.foodName, grams:pf.grams}]);
  state.consumptions.unshift({
    id:uid(), dishId:null, pendingFoodId:pf.id,
    dishName:pf.foodName, sourceType:pf.source||'free-scan',
    mealType:mealType, portion:1, weightGrams:pf.grams,
    nutrition:nut, risk:classifyRisk(nut),
    date:todayStr(), time:nowTime()
  });
  pf.status = 'consumed';
  save();
  toast('已确认摄入：'+pf.foodName,'ok');
  render();
}
function deletePendingFood(pfId){
  state.pendingFoods = state.pendingFoods.filter(f=>f.id!==pfId);
  save();
  toast('已移除暂存记录');
  render();
}
function updateConsumptionRecord(consumptionId, updates){
  const c = getConsumption(consumptionId);
  if(!c) return;
  if(updates.mealType) c.mealType = updates.mealType;
  if(updates.portion != null && c.dishId){
    const d = getDish(c.dishId);
    c.portion = r2(updates.portion);
    if(d){
      c.nutrition = scaleNut(d.nutrition, c.portion);
      c.risk = classifyRisk(c.nutrition);
    }
  } else if(updates.weightGrams != null && !c.dishId){
    c.weightGrams = Math.max(1, r1(updates.weightGrams));
    c.nutrition = calcNutrition([{name:c.dishName, grams:c.weightGrams}]);
    c.risk = classifyRisk(c.nutrition);
  }
  save();
}
function deleteConsumptionRecord(consumptionId){
  // OQ-09: Only remove Consumption; never delete/mutate Dish, Measurement, or IngredientRecord
  state.consumptions = state.consumptions.filter(c=>c.id!==consumptionId);
  save();
}
function quickLogMeal(foodName, grams, mealType, targetDate){
  const nut = calcNutrition([{name:foodName, grams:grams}]);
  state.consumptions.unshift({
    id:uid(), dishId:null, pendingFoodId:null,
    dishName:foodName, sourceType:'manual',
    mealType:mealType||'lunch', portion:1, weightGrams:r1(grams),
    nutrition:nut, risk:classifyRisk(nut),
    date: targetDate || todayStr(), time: nowTime()
  });
  save();
  toast('已记入'+mealLabel(mealType)+'：'+foodName+' '+grams+'g','ok');
}
function saveCustomRecipe(recipe){
  recipe.id = recipe.id || uid();
  recipe.method = formatMethods(recipe.methods);
  const idx = state.customRecipes.findIndex(r=>r.id===recipe.id);
  if(idx>=0) state.customRecipes[idx]=recipe; else state.customRecipes.unshift(recipe);
  save();
}
function removeCustomRecipe(id){
  state.customRecipes = state.customRecipes.filter(r=>r.id!==id);
  save();
}
function toggleFavRecipe(id){ const f=state.favorites.recipes; const i=f.indexOf(id); if(i>=0){ f.splice(i,1); toast('已取消收藏'); } else { f.push(id); toast('已收藏菜谱','ok'); } save(); render(); }
function toggleFavArticle(id){ const f=state.favorites.articles; const i=f.indexOf(id); if(i>=0){ f.splice(i,1); toast('已取消收藏'); } else { f.push(id); toast('已收藏内容','ok'); } save(); render(); }
function deleteSession(id){ state.cookingSessions = state.cookingSessions.filter(s=>s.id!==id); save(); }
function finishOnboarding(loginMethod){
  if(loginMethod){ state.user.loginMethod = loginMethod; }
  state.user.loggedIn = true;
  if(!state.user.avatarInit && state.user.name) state.user.avatarInit = state.user.name.slice(0,1);
  state.onboardingDone=true;
  state.onboardStep=0;
  save();
  goTab('home');
}
function logoutUser(){
  state.user.loggedIn = false;
  state.onboardingDone = false;
  state.onboardStep = 5; // jump straight to Register/Login page
  save();
  modal = null; stack = []; view = {name:'home', params:{}};
  toast('已退出登录');
  render();
}

/* ---------- Recipe draft (create/edit recipe) ---------- */
function initRecipeDraft(recipeId){
  if(recipeId){
    const r = getRecipe(recipeId);
    recipeDraft = { id:r.id, name:r.name, ingredients:r.ingredients.map(i=>({...i})), seasonings:r.seasonings.map(s=>({...s})), methods:recipeMethods(r).slice(), steps:(r.steps||[]).slice(), servings:r.servings||1, isCustom: !!state.customRecipes.find(x=>x.id===r.id) };
  } else {
    recipeDraft = { id:null, name:'', ingredients:[], seasonings:[], methods:['炒'], steps:[], servings:2, isCustom:true };
  }
}
function addDraftIngredient(name, grams){ recipeDraft.ingredients.push({name, grams}); }
function addDraftSeasoning(name, grams){ recipeDraft.seasonings.push({name, grams}); }
function removeDraftIngredient(name){ recipeDraft.ingredients = recipeDraft.ingredients.filter(i=>i.name!==name); }
function removeDraftSeasoning(name){ recipeDraft.seasonings = recipeDraft.seasonings.filter(s=>s.name!==name); }
function toggleDraftMethod(m){
  if(!recipeDraft.methods) recipeDraft.methods = [];
  const idx = recipeDraft.methods.indexOf(m);
  if(idx>=0) recipeDraft.methods.splice(idx,1);
  else if(recipeDraft.methods.length < 3) recipeDraft.methods.push(m);
  else { toast('组合烹饪方式最多 3 步','err'); return; }
  render();
}
function saveDraftRecipe(){
  const d=recipeDraft;
  if(!d.name.trim()){ toast('请填写菜谱名称','err'); return; }
  if(!d.ingredients.length){ toast('请添加至少一种食材','err'); return; }
  if(!d.methods.length){ toast('请选择至少一种烹饪方式','err'); return; }
  const rec = {
    id:d.id||uid(), name:d.name.trim(), img:'custom', category:'自定义',
    methods:d.methods.slice(0,3), method:formatMethods(d.methods),
    servings:Math.max(1,d.servings||1), tags:['自定义'],
    ingredients:d.ingredients.map(i=>({name:i.name,grams:i.grams})),
    seasonings:d.seasonings.map(s=>({name:s.name,grams:s.grams})),
    steps:d.steps.map(s=>String(s).trim()).filter(Boolean), intro:'自定义菜谱'
  };
  saveCustomRecipe(rec);
  const rid = rec.id;
  recipeDraft = null;
  toast('已保存菜谱','ok');
  replace('recipe-detail',{recipeId:rid});
}
function manualAddToFreeResult(name, grams){
  flowOrigin = currentRootTab();
  const nut = calcNutrition([{name:name, grams:grams}]);
  const m = { id:uid(), foodName:name, weight:grams, unit:'g', nutrition:nut, risk:classifyRisk(nut), imageLabel:name, sessionId:null, mode:'free', ts:nowTime(), status:'result' };
  scan = { sessionId:null, mode:'free', status:'result', weight:grams, measurement:m, errorType:null, originTab:flowOrigin, seasoningMethod:'direct' };
  push('recognition-result', {sessionId:null, mode:'free', measurementId:m.id});
}

/*===CORE_END===*/


/* ---------- Shared UI ---------- */
function appbar(title, opts){
  opts = opts||{};
  const left = opts.noBack ? '<div class="ab-side"></div>' : '<div class="ab-side"><button class="iconbtn" onclick="back()" aria-label="返回">'+icon('back')+'</button></div>';
  const right = opts.right ? '<div class="ab-side right">'+opts.right+'</div>' : '<div class="ab-side right"></div>';
  return '<div class="appbar">'+left+'<div class="ab-title ellipsis">'+esc(title)+'</div>'+right+'</div>';
}
function nutGrid(n){
  const x = normNut(n);
  const top = [ ['kcal',x.kcal,'能量'], ['g',x.fat,'总脂肪'], ['g',x.protein,'蛋白质'] ];
  const sub = [ ['g',x.satFat,'饱和脂肪'], ['mg',x.chol,'胆固醇'], ['g',x.carbs,'碳水'], ['g',x.fiber,'膳食纤维'] ];
  return '<div class="nut-grid-top">'+top.map(c=>'<div class="nut-tile"><div class="v">'+c[1]+'</div><div class="k">'+c[2]+' '+c[0]+'</div></div>').join('')+'</div>'+
    '<div class="nut-grid-sub">'+sub.map(c=>'<div class="nut-tile compact"><div class="v">'+c[1]+'</div><div class="k">'+c[2]+' '+c[0]+'</div></div>').join('')+'</div>';
}
function meter(pct, dark){ return '<div class="meter '+(dark?'dark':'')+'"><span style="width:'+pct+'%"></span></div>'; }
function phImg(label, h){ return '<div class="ph-img" style="height:'+(h||120)+'px">'+icon('camera',26)+'<span style="margin-left:6px">'+esc(label||'图片占位')+'</span></div>'; }
function recipeCard(r){
  const ps = recipePerServing(r);
  const mLabel = formatMethods(recipeMethods(r));
  return '<div class="card tap" onclick="push(\'recipe-detail\',{recipeId:\''+r.id+'\'})">'+
    '<div class="row gap12 align-start">'+
      '<div class="ph-img" style="width:72px;height:72px;flex:0 0 72px">'+icon('bowl',22)+'</div>'+
      '<div class="grow">'+
        '<div class="row between"><div class="bold" style="font-size:16px">'+esc(r.name)+'</div>'+riskBadge(classifyRisk(ps))+'</div>'+
        '<div class="row gap6 wrap mt4">'+ (r.tags||[]).map(t=>'<span class="badge">'+esc(t)+'</span>').join('') + '<span class="badge outline">'+esc(mLabel)+'</span></div>'+
        '<div class="row gap12 mt8 t-caption"><span>'+ps.kcal+' kcal/份</span><span>·</span><span>饱和脂肪 '+ps.satFat+'g</span><span>·</span><span>'+r.servings+' 人份</span></div>'+
      '</div>'+
    '</div></div>';
}
function recipeListItem(r){
  const ps = recipePerServing(r);
  const mLabel = formatMethods(recipeMethods(r));
  return '<div class="list-item" onclick="push(\'recipe-detail\',{recipeId:\''+r.id+'\'})">'+
    '<div class="ph-img" style="width:46px;height:46px;flex:0 0 46px;border-radius:9px">'+icon('bowl',20)+'</div>'+
    '<div class="grow"><div class="bold" style="font-size:15px">'+esc(r.name)+'</div><div class="t-caption">'+ps.kcal+' kcal/份 · 饱和脂肪 '+ps.satFat+'g · '+esc(mLabel)+' · '+r.servings+' 人份</div></div>'+
    '<span class="muted">'+icon('chevR',18)+'</span></div>';
}
function switchEl(checked, onchange){
  return '<label class="switch"><input type="checkbox" '+(checked?'checked':'')+' onchange="'+onchange+'"><span class="track"></span></label>';
}

/* ============================================================
   RENDER DISPATCHER
   ============================================================ */
function render(){
  let html = '';
  if(!state.onboardingDone){
    html = renderOnboarding();
  } else {
    const p = view ? view.params : {};
    switch(view ? view.name : 'home'){
      case 'home': html = renderHome(p); break;
      case 'diary': html = renderDiary(p); break;
      case 'scan': html = renderScanHome(p); break;
      case 'community': html = renderCommunity(p); break;
      case 'profile': html = renderProfile(p); break;
      case 'recipe-library': html = renderRecipeLibrary(p); break;
      case 'recipe-detail': html = renderRecipeDetail(p); break;
      case 'create-recipe': html = renderCreateRecipe(p); break;
      case 'cooking-plan': html = renderCookingPlan(p); break;
      case 'device-connection': html = renderDeviceConnection(p); break;
      case 'phone-camera-scan': html = renderPhoneCameraScan(p); break;
      case 'active-scan': html = renderActiveScan(p); break;
      case 'recognition-result': html = renderRecognitionResult(p); break;
      case 'ingredient-list': html = renderIngredientList(p); break;
      case 'seasoning-mode': html = renderSeasoningMode(p); break;
      case 'preparation-summary': html = renderPreparationSummary(p); break;
      case 'meal-detail': html = renderMealDetail(p); break;
      case 'nutrition-report': html = renderNutritionReport(p); break;
      case 'consumption-confirm': html = renderConsumptionConfirm(p); break;
      case 'content-detail': html = renderContentDetail(p); break;
      case 'edit-account': html = renderEditAccount(p); break;
      case 'health-profile': html = renderHealthProfile(p); break;
      case 'dietary-preferences': html = renderDietaryPreferences(p); break;
      case 'nutrition-goals': html = renderNutritionGoals(p); break;
      case 'device-management': html = renderDeviceManagement(p); break;
      case 'device-pairing': html = renderDevicePairing(p); break;
      case 'reminder-settings': html = renderReminderSettings(p); break;
      case 'favorites': html = renderFavorites(p); break;
      case 'privacy-permissions': html = renderPrivacyPermissions(p); break;
      case 'settings': html = renderSettings(p); break;
      case 'help-about': html = renderHelpAbout(p); break;
      default: html = renderHome({}); break;
    }
  }
  const screen = document.getElementById('screen');
  screen.innerHTML = html;
  const showNav = state.onboardingDone && isTab(view ? view.name : 'home');
  screen.classList.toggle('has-nav', showNav);
  screen.classList.toggle('no-nav', !showNav);
  const nav = document.getElementById('bottomnav');
  if(showNav){
    nav.classList.remove('hidden');
    nav.innerHTML = renderNav();
  } else {
    nav.classList.add('hidden');
    nav.innerHTML = '';
  }
  const key = (view ? view.name : 'home') + '|' + JSON.stringify(view ? view.params : null);
  if(key !== lastRenderKey){ screen.scrollTop = 0; lastRenderKey = key; }
  renderModal();
}
function renderNav(){
  const tabs = [
    ['home','首页','home'], ['diary','日记','diary'], ['scan','扫描','scan'], ['community','社区','community'], ['profile','我的','profile']
  ];
  return tabs.map(t=>{
    const active = (view.name===t[0]) ? 'active' : '';
    return '<button class="nav-item '+active+'" onclick="goTab(\''+t[0]+'\')" aria-label="'+t[1]+'"><span class="n-icon">'+icon(t[2],22)+'</span>'+t[1]+'</button>';
  }).join('');
}

/* ============================================================
   ONBOARDING
   ============================================================ */
function onboardingSteps(){
  return [
    {k:'welcome', title:'Gall Companion', sub:'AI 驱动的饮食营养管理', img:'scale', body:'面向胆结石及胆囊健康关注人群，让每一餐都吃得明白。'},
    {k:'product', title:'了解产品', sub:'从计划到摄入的完整闭环', img:'bowl', body:'菜谱规划 → 食材称量 → 烹饪 → 餐后确认 → 饮食管理，帮助你建立可持续的饮食习惯。'},
    {k:'scale', title:'智能营养秤', sub:'自动称重、拍摄与识别', img:'scale', body:'把食材放到秤上，自动检测重量、拍照并上传云端识别，减少手动记录负担。'},
    {k:'workflow', title:'核心流程', sub:'备菜 ≠ 摄入', img:'leaf', body:'智能秤记录备菜食材，餐后你再确认实际食用的比例，App 只统计你确认的摄入量。'},
    {k:'privacy', title:'隐私与健康数据', sub:'你的数据由你掌控', img:'info', body:'食物记录和健康数据仅用于营养计算与反馈，不会用于临床诊断，也不会在未授权时共享。'},
    {k:'register', title:'注册 / 登录', sub:'选择登录方式开始使用', img:'profile', body:''}
  ];
}
function renderOnboarding(){
  const steps = onboardingSteps();
  const i = Math.min(Math.max(0, state.onboardStep||0), steps.length-1);
  const st = steps[i];
  const hero = '<div class="logo-mark">'+icon(st.img,36)+'</div>'+
    '<div class="t-title" style="font-size:24px">'+esc(st.title)+'</div>'+
    '<div class="t-sub">'+esc(st.sub)+'</div>'+
    (st.body ? '<div class="t-caption" style="font-size:14px;line-height:1.7;max-width:280px">'+esc(st.body)+'</div>' : '');
  let inner = '';
  if(st.k==='register'){
    inner = '<div class="ob">'+
      '<div class="ob-hero">'+hero+
        '<div class="card" style="width:100%;text-align:left;margin-top:4px">'+
          '<div class="field"><label>手机号</label><input class="input" type="tel" placeholder="请输入手机号" value="'+esc(state.user.phone||'')+'" oninput="state.user.phone=this.value"></div>'+
          '<div class="field"><label>昵称</label><input class="input" placeholder="你的称呼" value="'+esc(state.user.name||'')+'" oninput="state.user.name=this.value;state.user.avatarInit=(this.value||\'晓\').slice(0,1)"></div>'+
          '<button class="btn btn-primary btn-block" onclick="submitPhoneLogin()">'+icon('phone',18)+' 手机号登录 / 注册</button>'+
          '<div class="divider"></div>'+
          '<div class="col gap8">'+
            '<button class="btn-social" onclick="socialLogin(\'wechat\',\'微信用户\')">'+icon('comment',18)+' 微信登录（UI 演示入口）</button>'+
            '<button class="btn-social" onclick="socialLogin(\'apple\',\'Apple 用户\')">'+icon('shield',18)+' Apple 登录（UI 演示入口）</button>'+
          '</div>'+
          '<div class="t-caption mt12" style="line-height:1.5">演示环境不接真实 OAuth。进入 App 后可在首页新手任务卡中补充健康档案与绑定智能秤。</div>'+
        '</div>'+
      '</div>'+
      (i>0 ? '<button class="textbtn dark mt8" style="width:100%" onclick="onboardPrev()">上一步</button>' : '')+
    '</div>';
  } else {
    inner = '<div class="ob">'+
      '<div class="ob-hero">'+hero+'</div>'+
      '<div class="ob-dots mb16">'+steps.map((_,k)=>'<span class="'+(k===i?'active':'')+'"></span>').join('')+'</div>'+
      '<div class="row gap8">'+
        (i>0 ? '<button class="btn btn-secondary" style="flex:1" onclick="onboardPrev()">上一步</button>' : '')+
        '<button class="btn btn-primary" style="flex:2" onclick="onboardNext()">下一步</button>'+
      '</div>'+
      '<button class="textbtn dark" style="margin-top:4px;width:100%" onclick="finishOnboarding(\'phone\')">跳过引导</button>'+
    '</div>';
  }
  return inner;
}
function onboardNext(){
  const steps = onboardingSteps();
  const i = state.onboardStep||0;
  if(i < steps.length-1){ state.onboardStep = i+1; save(); render(); }
  else { finishOnboarding('phone'); }
}
function onboardPrev(){
  const i = state.onboardStep||0;
  if(i > 0){ state.onboardStep = i-1; save(); render(); }
}
function submitPhoneLogin(){
  if(!(state.user.phone||'').trim()){ toast('请输入手机号','err'); return; }
  if(!(state.user.name||'').trim()){ state.user.name = '陈晓'; state.user.avatarInit = '晓'; }
  finishOnboarding('phone');
  toast('已通过手机号登录（演示）','ok');
}
function socialLogin(method, defaultName){
  if(!(state.user.name||'').trim()){ state.user.name = defaultName; state.user.avatarInit = defaultName.slice(0,1); }
  finishOnboarding(method);
  toast('已模拟 '+(method==='wechat'?'微信':'Apple')+' 账号登录（演示）','ok');
}

/* ============================================================
   TAB: HOME
   ============================================================ */
function greetingText(){
  const h = new Date().getHours();
  if(h<11) return '早上好';
  if(h<14) return '中午好';
  if(h<18) return '下午好';
  return '晚上好';
}
function homeOnboardingCard(){
  const t = state.onboardingTasks || {};
  if(t.dismissed) return '';
  if(t.healthDone && t.prefsDone && t.deviceDone) return '';
  const tasks = [
    { key:'healthDone', label:'完善健康档案', done:!!t.healthDone, go:()=>push('health-profile') },
    { key:'prefsDone', label:'设置饮食偏好 / 过敏原', done:!!t.prefsDone, go:()=>push('dietary-preferences') },
    { key:'deviceDone', label:'绑定智能营养秤', done:!!t.deviceDone, go:()=>push('device-pairing') }
  ];
  return '<div class="card mt12" style="border-color:var(--accent);background:#fafdfb">'+
    '<div class="row between"><div class="bold">新手设置任务</div><button class="textbtn dark" style="min-height:28px;padding:0 4px;font-size:12.5px" onclick="dismissOnboardingTasks()">稍后处理 / 关闭</button></div>'+
    '<div class="t-caption mt2">可按需要单独完成或跳过，不阻塞日常记录</div>'+
    '<div class="list mt8">'+tasks.map((tk,idx)=>(
      '<div class="list-item" style="min-height:46px;padding:8px 12px" onclick="openOnboardingTask('+idx+')">'+
        '<span style="color:'+(tk.done?'var(--accent)':'var(--text-3)')+'">'+icon(tk.done?'check':'dot',16)+'</span>'+
        '<div class="grow" style="font-size:14px;'+(tk.done?'text-decoration:line-through;color:var(--text-3)':'font-weight:500')+'">'+tk.label+'</div>'+
        '<span class="badge '+(tk.done?'accent':'outline')+'">'+(tk.done?'已完成':'去设置')+'</span>'+
      '</div>'
    )).join('')+'</div>'+
  '</div>';
}
function openOnboardingTask(idx){
  if(idx===0) push('health-profile');
  else if(idx===1) push('dietary-preferences');
  else if(idx===2) push('device-pairing');
}
function dismissOnboardingTasks(){
  state.onboardingTasks.dismissed = true;
  save(); render();
}
function renderHome(p){
  const c = confirmedToday(); const pn = pendingToday(); const gl = goalLeft();
  const kcalPct = pct(c.kcal, state.goals.kcal);
  const sessions = formalSessions().filter(s=>s.status!=='prepared');
  const pendCnt = pendingCount();
  const recs = todayConsumptions().slice(0,3);
  const dailyRisk = c.kcal > 0 ? classifyRisk(c) : 'NONE';
  return appbar('首页',{noBack:true}) + '<div class="screen-inner">'+
    '<div class="row between align-start">'+
      '<div><div class="t-title">'+greetingText()+'，'+esc(state.user.name)+'</div><div class="t-sub mt4">'+todayStr()+' · 保持记录，吃得明白</div></div>'+
      '<button class="iconbtn" style="background:var(--surface)" onclick="goTab(\'profile\')" aria-label="我的">'+icon('profile',22)+'</button>'+
    '</div>'+

    homeOnboardingCard()+

    '<div class="card mt16">'+
      '<div class="row between"><div class="bold">今日已确认摄入</div>'+riskBadge(dailyRisk)+'</div>'+
      '<div class="row align-end gap8 mt8"><span class="t-num">'+c.kcal+'</span><span class="t-sub mb4">/ '+state.goals.kcal+' kcal</span></div>'+
      meter(kcalPct)+
      '<div class="t-caption mt4">剩余 '+Math.max(0,gl.kcal)+' kcal'+(pn.kcal>0?' · 待确认 '+pn.kcal+' kcal（不计入已确认）':'')+'</div>'+
      '<div class="divider"></div>'+
      '<div class="row gap8" style="justify-content:space-between">'+
        [['脂肪',c.fat,state.goals.fat,'g'],['饱和脂肪',c.satFat,state.goals.satFat||15,'g'],['胆固醇',c.chol,state.goals.chol||300,'mg']].map(m=>(
          '<div class="col" style="flex:1"><div class="t-caption">'+m[0]+'</div><div class="bold" style="font-size:14px">'+m[1]+'<span class="muted" style="font-weight:400">/'+m[2]+m[3]+'</span></div></div>'
        )).join('')+
      '</div>'+
      '<div class="row gap8 mt8" style="justify-content:space-between">'+
        [['蛋白质',c.protein,state.goals.protein,'g'],['碳水',c.carbs,state.goals.carbs,'g'],['纤维',c.fiber,state.goals.fiber,'g']].map(m=>(
          '<div class="col" style="flex:1"><div class="t-caption">'+m[0]+'</div><div class="bold" style="font-size:14px">'+m[1]+'<span class="muted" style="font-weight:400">/'+m[2]+m[3]+'</span></div></div>'
        )).join('')+
      '</div>'+
      '<div class="t-caption mt8">个人摄入 Risk 按今日已确认份量估算，仅供参考，非临床诊断。</div>'+
    '</div>'+

    '<div class="row gap8 mt12">'+
      '<button class="btn btn-primary grow" onclick="goTab(\'scan\')">'+icon('scan',20)+' 快速扫描</button>'+
      '<button class="btn btn-secondary" onclick="push(\'recipe-library\')">'+icon('bowl',20)+' 菜谱</button>'+
      '<button class="btn btn-ghost" onclick="openModal(\'quick-meal-log\',{mealType:\'lunch\',targetDate:todayStr()})">'+icon('plus',18)+' 补录</button>'+
    '</div>'+

    (pendCnt ? '<div class="card dashed mt12 tap" onclick="enterConsumptionConfirm()">'+
      '<div class="row between"><div class="row gap8"><span class="badge warn">待确认</span><span class="bold">'+pendCnt+' 项待确认摄入</span></div>'+icon('chevR',18)+'</div>'+
      '<div class="t-caption mt4">包含已备菜菜品或暂存自由扫描，确认比例/餐次后计入今日营养</div></div>' : '' )+

    '<div class="mt16 mb8"><div class="row between"><span class="bold">今日烹饪计划</span><button class="textbtn" style="min-height:32px" onclick="push(\'recipe-library\')">去选菜谱</button></div></div>'+
    (sessions.length ? sessions.map(s=>{
      const st = s.status==='prepping' ? '<span class="badge accent">备菜中</span>' : '<span class="badge">已计划</span>';
      return '<div class="card tap mt8" onclick="push(\'cooking-plan\',{sessionId:\''+s.id+'\'})">'+
        '<div class="row between"><div class="row gap8"><div class="li-icon" style="width:34px;height:34px;background:var(--accent-tint);color:var(--accent)">'+icon('bowl',18)+'</div><span class="bold">'+esc(s.name)+'</span></div>'+st+'</div>'+
        '<div class="row gap8 mt8 t-caption"><span>计划 '+s.plannedIngredients.length+' 种食材</span><span>·</span><span>已采集 '+s.actualIngredients.length+' 种</span><span>·</span><span>'+esc(formatMethods(s.plannedMethods))+'</span></div>'+
      '</div>';
    }).join('') : '<div class="card flat empty" style="padding:20px"><div>还没有正式烹饪计划</div><button class="btn btn-secondary btn-sm mt12" onclick="push(\'recipe-library\')">浏览菜谱</button></div>')+

    '<div class="mt16 mb8"><span class="bold">今日已确认饮食</span></div>'+
    (recs.length ? recs.map(c=>'<div class="card flat pad-sm mt8 tap" onclick="push(\'meal-detail\',{type:\'consumption\',id:\''+c.id+'\'})"><div class="row between"><div class="row gap8"><span class="badge outline">'+mealLabel(c.mealType)+'</span><span class="bold">'+esc(c.dishName)+'</span></div>'+riskBadge(c.risk)+'</div><div class="t-caption mt4">'+(c.dishId?(Math.round(c.portion*100)+'% 份量'):(c.weightGrams+'g'))+' · '+c.nutrition.kcal+' kcal · 饱和脂肪 '+c.nutrition.satFat+'g · '+c.time+'</div></div>').join('')
      : '<div class="card flat empty" style="padding:18px"><div class="t-caption">今日还没有已确认的饮食记录</div></div>')+

    '<div class="mt16 mb8"><div class="row between"><span class="bold">推荐菜谱</span><button class="textbtn" style="min-height:32px" onclick="push(\'recipe-library\')">全部</button></div></div>'+
    state.recipes.slice(0,2).map(recipeCard).join('')+

    '<div class="mt16 mb8"><span class="bold">健康内容精选</span></div>'+
    state.articles.slice(0,2).map(a=>'<div class="card tap mt8" onclick="push(\'content-detail\',{articleId:\''+a.id+'\'})"><div class="row gap8"><span class="badge accent">'+esc(a.type)+'</span><span class="t-caption">'+esc(a.author)+'</span></div><div class="bold mt4">'+esc(a.title)+'</div></div>').join('')+
  '</div>';
}

/* ============================================================
   TAB: DIARY (OQ-01, OQ-09: 7天查看 / 修改比例与餐次 / 删除 / 当天补录)
   ============================================================ */
function last7DayItems(){
  const arr = [];
  const wk = ['日','一','二','三','四','五','六'];
  for(let i=6;i>=0;i--){
    const d = new Date(); d.setDate(d.getDate()-i);
    const ds = dateStrOffset(i);
    arr.push({ date:ds, w: i===0?'今':('周'+wk[d.getDay()]), d: String(d.getDate()) });
  }
  return arr;
}
function selectDiaryDate(ds){ state.selectedDiaryDate = ds; save(); render(); }
function renderDiary(p){
  const selDate = state.selectedDiaryDate || todayStr();
  const isToday = selDate === todayStr();
  const c = confirmedOnDate(selDate);
  const pn = isToday ? pendingToday() : zeroNut();
  const pendCnt = isToday ? pendingCount() : 0;
  const meals = ['breakfast','lunch','dinner','snack'];
  const days = last7DayItems();
  const dayCons = consumptionsOnDate(selDate);
  const dayRisk = c.kcal > 0 ? classifyRisk(c) : 'NONE';
  return appbar('日记',{noBack:true, right:'<button class="iconbtn" onclick="push(\'nutrition-report\')" aria-label="营养报告">'+icon('doc')+'</button>'}) + '<div class="screen-inner">'+
    '<div class="date-strip mb12">'+days.map(dy=>(
      '<button class="date-pill '+(dy.date===selDate?'active':'')+'" onclick="selectDiaryDate(\''+dy.date+'\')">'+
        '<span class="dp-w">'+dy.w+'</span><span class="dp-d">'+dy.d+'</span>'+
      '</button>'
    )).join('')+'</div>'+

    '<div class="card">'+
      '<div class="row between"><div class="bold">'+(isToday?'今日营养':'历史记录 · '+selDate)+'</div><button class="textbtn" style="min-height:32px" onclick="push(\'nutrition-report\')">查看报告</button></div>'+
      '<div class="row gap12 mt8" style="justify-content:space-between">'+
        '<div class="col" style="flex:1"><div class="t-num">'+c.kcal+'</div><div class="t-caption">已确认 kcal</div></div>'+
        '<div class="col" style="flex:1"><div class="t-num">'+pn.kcal+'</div><div class="t-caption">待确认 kcal</div></div>'+
        '<div class="col" style="flex:1"><div class="t-num">'+state.goals.kcal+'</div><div class="t-caption">目标 kcal</div></div>'+
      '</div>'+
      '<div class="divider"></div>'+
      '<div class="row between wrap gap8">'+
        '<div class="t-caption">脂肪 '+c.fat+'g · 饱和脂肪 '+c.satFat+'g · 胆固醇 '+c.chol+'mg</div>'+
        riskBadge(dayRisk)+
      '</div>'+
      '<div class="t-caption mt4">仅统计已确认实际摄入；估算提示非临床诊断。</div>'+
    '</div>'+

    (pendCnt ? '<div class="card dashed mt12 tap" onclick="enterConsumptionConfirm()">'+
      '<div class="row between"><div class="row gap8"><span class="badge warn">待确认</span><span class="bold">'+pendCnt+' 项待确认摄入</span></div>'+icon('chevR',18)+'</div>'+
      '<div class="t-caption mt4">备菜完成 ≠ 实际摄入，请按实际食用比例或餐次确认</div></div>' : '')+

    meals.map(m=>{
      const list = dayCons.filter(x=>x.mealType===m);
      const label = mealLabel(m);
      return '<div class="mt16 mb8"><div class="row between">'+
        '<span class="bold">'+label+(list.length?' · '+list.reduce((a,x)=>a+x.nutrition.kcal,0)+' kcal':'')+'</span>'+
        (isToday ? '<button class="textbtn" style="min-height:30px;padding:0 4px;font-size:13px" onclick="openModal(\'quick-meal-log\',{mealType:\''+m+'\',targetDate:\''+selDate+'\'})">+ 补录</button>' : '')+
      '</div></div>'+
        (list.length ? list.map(x=>'<div class="card tap mt8" onclick="push(\'meal-detail\',{type:\'consumption\',id:\''+x.id+'\'})">'+
          '<div class="row between"><span class="bold">'+esc(x.dishName)+'</span>'+riskBadge(x.risk)+'</div>'+
          '<div class="row gap8 mt4 t-caption"><span>'+(x.dishId?(Math.round(x.portion*100)+'% 份量'):(x.weightGrams+'g'))+'</span><span>·</span><span>'+x.nutrition.kcal+' kcal</span><span>·</span><span>饱和脂肪 '+x.nutrition.satFat+'g</span><span>·</span><span>'+x.time+'</span></div></div>').join('')
        : '<div class="card flat" style="padding:12px;border-style:dashed"><div class="t-caption">暂无'+label+'记录'+(isToday?' · 可点右上「+ 补录」或扫描后直接记录':'')+'</div></div>');
    }).join('')+
  '</div>';
}

/* ============================================================
   TAB: SCAN (OQ-03: 关联正式任务 / 自由扫描(不建Session) / 手机拍照 / 手动搜索)
   ============================================================ */
function renderScanHome(p){
  const sessions = formalSessions().filter(s=>s.status==='planned'||s.status==='prepping');
  const d = state.device;
  return appbar('扫描',{noBack:true}) + '<div class="screen-inner">'+
    '<div class="row gap8 wrap">'+
      '<span class="badge '+(d.connected?'accent':'outline')+'">'+icon('scale',14)+' '+esc(d.name)+'</span>'+
      '<span class="badge '+(d.online?'accent':'outline')+'">'+(d.online?'在线':'离线')+'</span>'+
      '<span class="badge outline">电量 '+d.battery+'%</span>'+
    '</div>'+

    '<div class="mt16 mb8"><span class="bold">选择扫描与采集方式</span></div>'+

    '<div class="card">'+
      '<div class="row gap10 align-start">'+
        '<div class="li-icon" style="width:40px;height:40px;background:var(--accent-tint);color:var(--accent)">'+icon('bowl',20)+'</div>'+
        '<div class="grow"><div class="bold">关联菜谱扫描</div><div class="t-caption mt2">将称量结果关联到正式烹饪任务，独立记录实际重量</div></div>'+
      '</div>'+
      (sessions.length ? sessions.map(s=>'<div class="card flat tap mt8" onclick="startLinkedScan(\''+s.id+'\')">'+
        '<div class="row between"><span class="bold" style="font-size:14px">'+esc(s.name)+'</span><span class="badge">'+s.actualIngredients.length+' 已采集</span></div>'+
        '<div class="row gap6 mt4 t-caption"><span>计划 '+s.plannedIngredients.length+' 种</span><span>·</span><span>'+esc(formatMethods(s.plannedMethods))+'</span></div></div>').join('')
      : '<div class="card flat" style="border-style:dashed;padding:14px;margin-top:8px"><div class="t-caption">暂无进行中的正式烹饪任务</div><button class="btn btn-secondary btn-sm mt8" onclick="push(\'recipe-library\')">去选菜谱创建任务</button></div>')+
    '</div>'+

    '<div class="card tap mt12" onclick="startFreeScan()">'+
      '<div class="row gap10 align-start">'+
        '<div class="li-icon" style="width:40px;height:40px;background:var(--surface);color:var(--text-2)">'+icon('scan',20)+'</div>'+
        '<div class="grow"><div class="bold">自由扫描（智能秤）</div><div class="t-caption mt2">无需菜谱或烹饪任务，识别后可加入任务、暂存或直接记录摄入</div></div>'+icon('chevR',18)+
      '</div></div>'+

    '<div class="card tap mt12" onclick="startPhoneCameraScan(null,\'free\')">'+
      '<div class="row gap10 align-start">'+
        '<div class="li-icon" style="width:40px;height:40px;background:var(--surface);color:var(--text-2)">'+icon('camera',20)+'</div>'+
        '<div class="grow"><div class="bold">手机拍照识别</div><div class="t-caption mt2">无智能秤时直接拍照并估算重量（支持三种确认出口）</div></div>'+icon('chevR',18)+
      '</div></div>'+

    '<button class="btn btn-ghost btn-block mt12" onclick="openModal(\'food-search\',{action:\'manual-free\',grams:100})">'+icon('search',18)+' 手动搜索食品数据库</button>'+

    '<div class="card flat mt16"><div class="row between"><span class="t-caption">'+(d.connected?(d.online?'智能秤在线，可直接称量':'智能秤离线，可使用手机拍照或手动搜索'):'尚未绑定智能秤，可使用手机拍照或前往绑定')+'</span>'+
      (!d.connected?'<button class="textbtn" style="min-height:28px;font-size:13px" onclick="push(\'device-pairing\')">去绑定</button>':'')+
    '</div></div>'+
  '</div>';
}

/* ============================================================
   TAB: COMMUNITY (OQ-10: V1.0 只读精选专业内容与收藏，隐藏发帖/评论/点赞/关注)
   ============================================================ */
function renderCommunity(p){
  const list = state.articles;
  return appbar('社区',{noBack:true}) + '<div class="screen-inner">'+
    '<div class="card flat mb12"><div class="t-caption" style="line-height:1.5">V1.0 提供经过审核的专业健康科普只读浏览与收藏。用户发帖、评论、点赞与关注将在 V2.0 开放。</div></div>'+
    '<div class="mt8">'+list.map(a=>{
      const fav = state.favorites.articles.includes(a.id);
      return '<div class="card tap mt8" onclick="push(\'content-detail\',{articleId:\''+a.id+'\'})">'+
        '<div class="row gap8"><span class="badge accent">'+esc(a.type)+'</span><span class="badge outline">'+esc(a.role)+'</span><span class="grow"></span>'+
        '<button class="iconbtn '+(fav?'fav-on':'')+'" style="width:36px;height:36px" onclick="event.stopPropagation();toggleFavArticle(\''+a.id+'\')" aria-label="收藏">'+icon(fav?'heartFill':'heart',18)+'</button></div>'+
        '<div class="bold mt4" style="font-size:15px">'+esc(a.title)+'</div>'+
        '<div class="t-caption mt4 ellipsis">'+esc(a.body.slice(0,60))+'…</div>'+
        '<div class="row gap8 mt8 t-caption"><span>'+esc(a.author)+'</span><span class="grow"></span><span>'+esc(a.source||'专业审核')+'</span></div>'+
      '</div>';
    }).join('')+'</div>'+
  '</div>';
}

/* ============================================================
   TAB: PROFILE
   ============================================================ */
function renderProfile(p){
  const items = [
    ['edit-account','账号与资料', 'profile'],
    ['health-profile','健康档案', 'doc'],
    ['dietary-preferences','饮食偏好与过敏原', 'leaf'],
    ['nutrition-goals','营养目标', 'flame'],
    ['device-management','设备管理', 'scale'],
    ['reminder-settings','提醒设置', 'bell'],
    ['favorites','我的收藏', 'heart'],
    ['privacy-permissions','隐私与授权', 'shield'],
    ['settings','设置', 'doc'],
    ['help-about','帮助与关于', 'info']
  ];
  const lm = state.user.loginMethod==='wechat'?'微信登录':(state.user.loginMethod==='apple'?'Apple 登录':'手机号登录');
  return appbar('我的',{noBack:true}) + '<div class="screen-inner">'+
    '<div class="card tap" onclick="push(\'edit-account\')"><div class="row gap12">'+
      '<div class="ph-img" style="width:56px;height:56px;border-radius:50%;flex:0 0 56px;font-size:20px;font-weight:700;color:var(--text)">'+esc(state.user.avatarInit||'晓')+'</div>'+
      '<div class="grow"><div class="t-title" style="font-size:18px">'+esc(state.user.name)+'</div><div class="t-caption mt2">'+esc(state.healthProfile.condition)+' · '+lm+'</div></div>'+
      icon('chevR',18)+
    '</div></div>'+
    '<div class="list mt16">'+items.map(it=>'<div class="list-item" onclick="push(\''+it[0]+'\')">'+
      '<div class="li-icon">'+icon(it[2],18)+'</div><div class="grow" style="font-weight:500">'+it[1]+'</div>'+icon('chevR',18)+'</div>').join('')+'</div>'+
    '<div class="t-caption mt16" style="text-align:center">Gall Companion · 低保真原型 v2.1 (OQ-01~12 对齐版)</div>'+
  '</div>';
}

/* ============================================================
   RECIPE LIBRARY
   ============================================================ */
function renderRecipeLibrary(p){
  const f = state.recipeFilter;
  let list = allRecipes();
  if(f.q){ list = list.filter(r=>r.name.includes(f.q) || (r.tags||[]).some(t=>t.includes(f.q))); }
  if(f.category && f.category!=='全部') list = list.filter(r=>r.category===f.category);
  if(f.method && f.method!=='全部') list = list.filter(r=>recipeMethods(r).includes(f.method) || r.method===f.method);
  if(f.sort==='低热量') list = list.slice().sort((a,b)=>recipePerServing(a).kcal-recipePerServing(b).kcal);
  if(f.sort==='高蛋白') list = list.slice().sort((a,b)=>recipePerServing(b).protein-recipePerServing(a).protein);
  const cats = ['全部','家常菜','高蛋白','清淡','自定义'];
  return appbar('菜谱库',{right:'<button class="iconbtn" onclick="openModal(\'filter-sort\',{})" aria-label="筛选">'+icon('filter')+'</button>'}) + '<div class="screen-inner">'+
    '<div class="row" style="position:relative;align-items:center">'+
      '<span style="position:absolute;left:12px;color:var(--text-3);pointer-events:none;display:flex">'+icon('search',18)+'</span>'+
      '<input id="rl-search" class="input grow" style="padding-left:40px" placeholder="搜索菜谱" value="'+esc(f.q)+'" oninput="setRecipeQuery(this.value)">'+
    '</div>'+
    '<div class="row gap8 mt12 wrap">'+
      cats.map(c=>'<button class="chip '+(f.category===c?'active':'')+'" onclick="setRecipeCat(\''+c+'\')">'+c+'</button>').join('')+
    '</div>'+
    '<div class="t-caption mt12 mb4">'+list.length+' 个菜谱</div>'+
    (list.length ? list.map(recipeListItem).join('') : '<div class="empty"><div class="e-icon">'+icon('bowl',30)+'</div>没有匹配的菜谱</div>')+
    '<button class="btn btn-secondary btn-block mt16" onclick="initRecipeDraft(null);push(\'create-recipe\')">'+icon('plus',18)+' 创建自定义菜谱</button>'+
  '</div>';
}
function setRecipeQuery(v){
  state.recipeFilter.q=v; render();
  const inp = document.getElementById('rl-search');
  if(inp){ inp.focus(); try{ inp.setSelectionRange(inp.value.length, inp.value.length); }catch(e){} }
}
function setRecipeCat(c){ state.recipeFilter.category=c; save(); render(); }

/* ============================================================
   RECIPE DETAIL (OQ-01, OQ-05, OQ-07)
   ============================================================ */
function renderRecipeDetail(p){
  const r = getRecipe(p.recipeId);
  if(!r) return appbar('菜谱')+'<div class="empty">未找到菜谱</div>';
  const tot = recipeTotal(r); const ps = recipePerServing(r);
  const isCustom = !!state.customRecipes.find(x=>x.id===r.id);
  const fav = state.favorites.recipes.includes(r.id);
  const methods = recipeMethods(r);
  const allNames = [].concat((r.ingredients||[]).map(i=>i.name), (r.seasonings||[]).map(s=>s.name));
  return appbar('菜谱详情',{right:
    '<button class="iconbtn '+(fav?'fav-on':'')+'" onclick="toggleFavRecipe(\''+r.id+'\')" aria-label="收藏">'+icon(fav?'heartFill':'heart',22)+'</button>'}) + '<div class="screen-inner">'+
    phImg(r.name,150)+
    '<div class="row between align-start mt12">'+
      '<div class="grow"><div class="t-title">'+esc(r.name)+'</div><div class="t-caption mt4">'+esc(r.intro||'')+'</div></div>'+
    '</div>'+
    '<div class="row gap6 wrap mt8">'+(r.tags||[]).map(t=>'<span class="badge">'+esc(t)+'</span>').join('')+'<span class="badge outline">'+esc(formatMethods(methods))+'</span><span class="badge outline">'+r.servings+' 人份</span></div>'+

    allergenBanner('recipe-'+r.id, allNames)+

    '<div class="mt16 mb8"><div class="row between"><span class="bold">每份营养估算</span>'+riskBadge(classifyRisk(ps),'每份估算')+'</div></div>'+
    nutGrid(ps)+
    '<div class="card flat mt8"><div class="row between"><span class="t-caption">整道菜估算（'+r.servings+' 份）：'+tot.kcal+' kcal · 饱和脂肪 '+tot.satFat+'g · 胆固醇 '+tot.chol+'mg</span>'+riskBadge(classifyRisk(tot))+'</div></div>'+
    '<div class="t-caption mt4">'+nutTip()+'</div>'+

    '<div class="mt16 mb8"><span class="bold">食材清单</span></div>'+
    '<div class="list">'+(r.ingredients||[]).map(i=>'<div class="list-item static"><div class="grow">'+esc(i.name)+'</div><span class="mono">'+i.grams+' g</span></div>').join('')+'</div>'+

    '<div class="mt16 mb8"><span class="bold">调味料</span></div>'+
    (r.seasonings&&r.seasonings.length ? '<div class="list">'+r.seasonings.map(s=>'<div class="list-item static"><div class="grow">'+esc(s.name)+'</div><span class="mono">'+s.grams+' g</span></div>').join('')+'</div>' : '<div class="card flat t-caption">无</div>')+

    '<div class="mt16 mb8"><span class="bold">默认烹饪方式（有序步骤）</span></div>'+
    '<div class="method-seq">'+methods.map((m,idx)=>'<span class="chip active">'+(idx+1)+'. '+esc(m)+'</span>').join('<span class="t-caption">→</span>')+'</div>'+

    (r.steps&&r.steps.length ? '<div class="mt16 mb8"><span class="bold">烹饪步骤</span></div><div class="list">'+r.steps.map((s,i)=>'<div class="list-item static"><div class="li-icon">'+icon('dot',10)+'</div><div class="grow">'+esc(s)+'</div></div>').join('')+'</div>' : '')+

    '<div class="mt20" style="display:flex;gap:8px">'+
      (isCustom ? '<button class="btn btn-secondary" style="flex:1" onclick="initRecipeDraft(\''+r.id+'\');push(\'create-recipe\',{recipeId:\''+r.id+'\'})">编辑</button>' : '')+
      '<button class="btn btn-primary" style="flex:'+(isCustom?'2':'1')+'" onclick="startCookingSession(\''+r.id+'\')">加入烹饪计划</button>'+
    '</div>'+
    (isCustom ? '<button class="textbtn dark mt8" style="width:100%" onclick="openModal(\'confirm\',{title:\'删除菜谱\',msg:\'确定删除自定义菜谱「'+esc(r.name)+'」吗？\',action:\'delete-recipe\',recipeId:\''+r.id+'\'})">删除菜谱</button>' : '')+
  '</div>';
}

/* ============================================================
   CREATE RECIPE (OQ-07: ordered up to 3 steps)
   ============================================================ */
function renderCreateRecipe(p){
  if(!recipeDraft) initRecipeDraft(p.recipeId || null);
  const d = recipeDraft;
  return appbar(d.id?'编辑菜谱':'创建菜谱') + '<div class="screen-inner">'+
    '<div class="field"><label>菜谱名称</label><input class="input" value="'+esc(d.name)+'" oninput="recipeDraft.name=this.value" placeholder="例如：清蒸鲈鱼"></div>'+

    '<div class="row between mb8"><span class="bold">食材</span><button class="textbtn" style="min-height:32px" onclick="openModal(\'food-search\',{action:\'recipe-ingredient\',grams:100})">+ 添加</button></div>'+
    (d.ingredients.length ? '<div class="list">'+d.ingredients.map(i=>'<div class="list-item static"><div class="grow">'+esc(i.name)+'</div><input class="input" style="width:80px;min-height:36px;height:36px;text-align:right" type="number" value="'+i.grams+'" oninput="updateDraftIngredientGrams(\''+i.name+'\',this.value)"><span class="t-caption">g</span><button class="iconbtn" style="width:34px;height:34px" onclick="removeDraftIngredient(\''+i.name+'\')" aria-label="删除">'+icon('trash',16)+'</button></div>').join('')+'</div>' : '<div class="card flat t-caption" style="border-style:dashed">尚未添加食材</div>')+

    '<div class="row between mt16 mb8"><span class="bold">调味料</span><button class="textbtn" style="min-height:32px" onclick="openModal(\'food-search\',{action:\'recipe-seasoning\',grams:5})">+ 添加</button></div>'+
    (d.seasonings.length ? '<div class="list">'+d.seasonings.map(s=>'<div class="list-item static"><div class="grow">'+esc(s.name)+'</div><input class="input" style="width:80px;min-height:36px;height:36px;text-align:right" type="number" value="'+s.grams+'" oninput="updateDraftSeasoningGrams(\''+s.name+'\',this.value)"><span class="t-caption">g</span><button class="iconbtn" style="width:34px;height:34px" onclick="removeDraftSeasoning(\''+s.name+'\')" aria-label="删除">'+icon('trash',16)+'</button></div>').join('')+'</div>' : '<div class="card flat t-caption" style="border-style:dashed">尚未添加调味料</div>')+

    '<div class="mt16 mb4"><div class="row between"><span class="bold">默认烹饪方式（有序，最多 3 步）</span><span class="t-caption">'+esc(formatMethods(d.methods))+'</span></div></div>'+
    '<div class="row gap8 wrap mt8">'+METHODS.map(m=>{
      const idx = (d.methods||[]).indexOf(m);
      return '<button class="chip '+(idx>=0?'active':'')+'" onclick="toggleDraftMethod(\''+m+'\')">'+(idx>=0?(idx+1)+'. ':'')+m+'</button>';
    }).join('')+'</div>'+

    '<div class="row between mt16 mb8"><span class="bold">烹饪步骤</span><button class="textbtn" style="min-height:32px" onclick="addDraftStep()">+ 添加步骤</button></div>'+
    (d.steps.length ? '<div class="list">'+d.steps.map((s,i)=>'<div class="list-item static"><div class="t-caption" style="width:22px">'+(i+1)+'</div><input class="input grow" value="'+esc(s)+'" oninput="recipeDraft.steps['+i+']=this.value"><button class="iconbtn" style="width:34px;height:34px" onclick="removeDraftStep('+i+')" aria-label="删除">'+icon('trash',16)+'</button></div>').join('')+'</div>' : '<div class="card flat t-caption" style="border-style:dashed">可选，暂未添加步骤</div>')+

    '<div class="field mt16"><label>预计份数</label><div class="row gap8"><button class="iconbtn" style="background:var(--surface)" onclick="stepDraftServings(-1)">'+icon('minus',18)+'</button><input class="input" style="width:70px;text-align:center" type="number" value="'+d.servings+'" oninput="recipeDraft.servings=parseInt(this.value||0)"><button class="iconbtn" style="background:var(--surface)" onclick="stepDraftServings(1)">'+icon('plus',18)+'</button><span class="t-caption">份</span></div></div>'+

    '<div class="mt8" style="display:flex;gap:8px">'+
      '<button class="btn btn-secondary" style="flex:1" onclick="recipeDraft=null;back()">取消</button>'+
      '<button class="btn btn-primary" style="flex:2" onclick="saveDraftRecipe()">保存菜谱</button>'+
    '</div>'+
  '</div>';
}
function updateDraftIngredientGrams(name,v){ const it=recipeDraft.ingredients.find(i=>i.name===name); if(it) it.grams=parseFloat(v)||0; }
function updateDraftSeasoningGrams(name,v){ const it=recipeDraft.seasonings.find(i=>i.name===name); if(it) it.grams=parseFloat(v)||0; }
function addDraftStep(){ recipeDraft.steps.push(''); render(); }
function removeDraftStep(i){ recipeDraft.steps.splice(i,1); render(); }
function stepDraftServings(n){ recipeDraft.servings = Math.max(1,(recipeDraft.servings||1)+n); render(); }

/* ============================================================
   COOKING PLAN DETAIL (OQ-02: 只管理备菜前计划，不修改实际采集数据)
   ============================================================ */
function stepSessionServings(sessionId, delta){
  const s=getSession(sessionId); if(!s) return;
  s.plannedServings = Math.max(1, (s.plannedServings||1)+delta);
  save(); render();
}
function renderCookingPlan(p){
  const s = getSession(p.sessionId);
  if(!s) return appbar('烹饪计划')+'<div class="empty">未找到烹饪任务</div>';
  const r = s.recipeId ? getRecipe(s.recipeId) : null;
  const planned = s.plannedIngredients||[];
  const actual = s.actualIngredients||[];
  const pMethods = s.plannedMethods||[];
  const planNut = calcNutrition(planned);
  return appbar('烹饪计划',{right:'<button class="iconbtn" onclick="openModal(\'confirm\',{title:\'删除烹饪任务\',msg:\'确定删除「'+esc(s.name)+'」烹饪任务吗？\',action:\'delete-session\',sessionId:\''+s.id+'\'})" aria-label="删除任务">'+icon('trash',20)+'</button>'}) + '<div class="screen-inner">'+
    '<div class="card">'+
      '<div class="row between"><div class="t-title" style="font-size:18px">'+esc(s.name)+'</div><span class="badge '+(s.status==='prepping'?'accent':'')+'">'+(s.status==='prepping'?'备菜中':'已计划')+'</span></div>'+
      (r ? '<div class="row gap6 mt8 t-caption">关联菜谱：<span class="accent" style="cursor:pointer" onclick="push(\'recipe-detail\',{recipeId:\''+r.id+'\'})">'+esc(r.name)+' →</span></div>' : '<div class="t-caption mt8">未关联菜谱</div>')+
      '<div class="t-caption mt6">本页仅管理本次「计划」参数；实际称量记录独立保存在食材清单中。</div>'+
    '</div>'+

    '<div class="mt16 mb8"><div class="row between"><span class="bold">计划食材</span><span class="t-caption">'+planned.length+' 种</span></div></div>'+
    (planned.length ? '<div class="list">'+planned.map(pl=>{
      return '<div class="list-item static"><div class="grow"><div class="bold" style="font-weight:500">'+esc(pl.name)+'</div><div class="t-caption">计划重量</div></div>'+
        '<input class="input" style="width:78px;min-height:36px;height:36px;text-align:right" type="number" value="'+pl.grams+'" onchange="updatePlanIngredientGrams(\''+s.id+'\',\''+pl.name+'\',this.value);render()">'+
        '<span class="t-caption">g</span>'+
        '<button class="iconbtn" style="width:34px;height:34px" onclick="openModal(\'confirm\',{title:\'移除计划食材\',msg:\'从本次计划中移除「'+esc(pl.name)+'」？不会影响已采集的实际记录。\',action:\'remove-plan-ingredient\',sessionId:\''+s.id+'\',name:\''+esc(pl.name)+'\'})" aria-label="移除">'+icon('minus',16)+'</button></div>';
    }).join('')+'</div>' : '<div class="card flat t-caption" style="border-style:dashed">暂无计划食材</div>')+
    '<button class="btn btn-ghost btn-sm mt8" onclick="openModal(\'food-search\',{action:\'plan-ingredient\',sessionId:\''+s.id+'\',grams:100})">+ 添加计划食材</button>'+

    '<div class="mt16 mb4"><div class="row between"><span class="bold">计划烹饪方式（有序，最多 3 步）</span><span class="t-caption">'+esc(formatMethods(pMethods))+'</span></div></div>'+
    '<div class="row gap8 wrap mt8">'+METHODS.map(m=>{
      const idx = pMethods.indexOf(m);
      return '<button class="chip '+(idx>=0?'active':'')+'" onclick="togglePlannedMethod(\''+s.id+'\',\''+m+'\')">'+(idx>=0?(idx+1)+'. ':'')+m+'</button>';
    }).join('')+'</div>'+

    '<div class="row between mt16"><span class="bold">计划份数</span><div class="row gap8"><button class="iconbtn" style="background:var(--surface)" onclick="stepSessionServings(\''+s.id+'\',-1)">'+icon('minus',18)+'</button><span class="bold mono" style="min-width:28px;text-align:center">'+s.plannedServings+'</span><button class="iconbtn" style="background:var(--surface)" onclick="stepSessionServings(\''+s.id+'\',1)">'+icon('plus',18)+'</button><span class="t-caption">份</span></div></div>'+

    '<div class="card flat mt12"><div class="row between"><span class="t-caption">计划食材估算总热量</span><span class="bold">'+planNut.kcal+' kcal · 饱和脂肪 '+planNut.satFat+'g</span></div></div>'+

    (actual.length ? '<div class="card dashed mt12 tap" onclick="push(\'ingredient-list\',{sessionId:\''+s.id+'\'})"><div class="row between"><div><div class="bold" style="font-size:14px">已采集实际食材 '+actual.length+' 种</div><div class="t-caption mt2">点击查看或调整实际称量清单</div></div>'+icon('chevR',18)+'</div></div>' : '')+

    '<button class="btn btn-primary btn-block mt16" onclick="startLinkedScan(\''+s.id+'\')">开始备菜（连接智能秤）</button>'+
    '<button class="btn btn-secondary btn-block mt8" onclick="startPhoneCameraScan(\''+s.id+'\',\'linked\')">'+icon('camera',18)+' 改用手机拍照采集</button>'+
  '</div>';
}

/* ============================================================
   SCAN: DEVICE CONNECTION & PHONE CAMERA SCAN (03.7)
   ============================================================ */
function renderDeviceConnection(p){
  const d = state.device;
  return appbar('连接智能秤') + '<div class="screen-inner">'+
    '<div class="card">'+
      '<div class="row gap12">'+
        '<div class="li-icon" style="width:48px;height:48px;background:var(--accent-tint);color:var(--accent)">'+icon('scale',24)+'</div>'+
        '<div class="grow"><div class="bold">'+esc(d.name)+'</div><div class="t-caption mt2">'+esc(d.model)+' · '+esc(d.wifi)+'</div></div>'+
        '<span class="badge '+(d.online&&d.connected?'accent':'outline')+'">'+(d.connected?(d.online?'在线':'离线'):'未绑定')+'</span>'+
      '</div>'+
      '<div class="divider"></div>'+
      '<div class="row gap8"><span class="t-caption">'+icon('wifi',14)+' '+(d.connected&&d.online?'Wi-Fi 已连接':'未连接')+'</span><span class="t-caption">·</span><span class="t-caption">电量 '+d.battery+'%</span></div>'+
    '</div>'+
    (d.online && d.connected
      ? '<div class="card flat mt12" style="border-style:dashed;text-align:center"><div class="t-caption">设备已就绪，开始称量后秤盘会自动检测食材</div></div>'+
        '<button class="btn btn-primary btn-block mt16" onclick="beginScan(\''+(p.sessionId||'')+'\',\''+(p.mode||'linked')+'\')">开始扫描</button>'
      : '<div class="card dashed mt12" style="text-align:center"><div class="t-caption">设备未连接或离线</div></div>'+
        '<button class="btn btn-secondary btn-block mt16" onclick="state.device.connected=true;state.device.online=true;save();render();toast(\'已模拟重连设备\',\'ok\')">重新连接</button>'+
        '<button class="btn btn-ghost btn-block mt8" onclick="startPhoneCameraScan(\''+(p.sessionId||'')+'\',\''+(p.mode||'free')+'\')">'+icon('camera',18)+' 改用手机拍照识别</button>')+
    '<button class="textbtn dark mt8" style="width:100%" onclick="back()">返回</button>'+
  '</div>';
}
function renderPhoneCameraScan(p){
  if(!scan) scan = { sessionId:p.sessionId||null, mode:p.mode||'free', status:'waiting', weight:150, measurement:null, originTab:flowOrigin||'scan' };
  const sample = scan.camFood || '苹果';
  const estGrams = scan.camGrams || 150;
  return appbar('手机拍照识别') + '<div class="screen-inner">'+
    '<div class="viewfinder">'+
      icon('camera',34)+
      '<div style="font-size:14px;font-weight:600">手机相机取景模拟</div>'+
      '<div style="font-size:12px;opacity:.75">无智能秤时，拍摄食物后估算重量并识别</div>'+
    '</div>'+
    '<div class="mt12 mb8"><span class="bold">选择示例拍摄食物</span></div>'+
    '<div class="row gap8 wrap">'+SAMPLE_FOODS.slice(0,6).map(f=>(
      '<button class="chip '+(sample===f.name?'active':'')+'" onclick="scan.camFood=\''+f.name+'\';scan.camGrams='+f.grams+';render()">'+esc(f.name)+'</button>'
    )).join('')+'</div>'+
    '<div class="field mt12"><label>估算重量 (g)</label><input class="input" type="number" value="'+estGrams+'" oninput="scan.camGrams=parseFloat(this.value)||100"></div>'+
    '<button class="btn btn-primary btn-block mt8" onclick="completePhoneCameraCapture()">'+icon('camera',18)+' 拍照并识别</button>'+
    '<div class="t-caption mt8" style="text-align:center">识别结果进入待确认界面，不会直接计入摄入</div>'+
  '</div>';
}
function completePhoneCameraCapture(){
  if(!scan) return;
  const foodName = scan.camFood || '苹果';
  const grams = Math.max(1, r0(scan.camGrams || 150));
  const nut = calcNutrition([{name:foodName, grams:grams}]);
  const m = {
    id:uid(), foodName:foodName, weight:grams, unit:'g',
    nutrition:nut, risk:classifyRisk(nut), imageLabel:foodName+'(手机拍照)',
    sessionId:scan.sessionId, mode:scan.mode||'free', ts:nowTime(), status:'result'
  };
  scan.status = 'result';
  scan.weight = grams;
  scan.measurement = m;
  push('recognition-result', {sessionId:scan.sessionId, mode:scan.mode||'free', measurementId:m.id});
}

/* ============================================================
   SCAN: ACTIVE SCAN (OQ-04 single instance + E01/E02/E03 error states)
   ============================================================ */
function renderActiveScan(p){
  const s = p.sessionId ? getSession(p.sessionId) : null;
  const idx = scan ? SCAN_STATES.findIndex(st=>st.id===scan.status) : 0;
  const cur = Math.max(0, idx);
  const weight = (scan && scan.weight!=null) ? scan.weight : null;
  const err = scan && scan.errorType;
  let candidates = [];
  let candTitle = '模拟：放置食材';
  if(p.mode==='linked' && s){
    const weighed = new Set((s.actualIngredients||[]).map(a=>a.name));
    const pending = (s.plannedIngredients||[]).filter(i=>!weighed.has(i.name));
    candidates = pending.length ? pending : SAMPLE_FOODS.slice(0,5);
    if(!pending.length) candTitle = '计划食材已称量完 · 可继续称量其他食材';
  } else {
    candidates = SAMPLE_FOODS;
  }
  let errBox = '';
  if(err==='unstable'){
    errBox = '<div class="alert-error mt12"><div class="bold">重量不稳定 (Unstable Weight)</div><div class="t-caption mt4" style="color:#7f1d1d">秤盘读数波动，已暂停自动拍摄，请勿触碰桌面。</div><button class="btn btn-secondary btn-sm mt8" onclick="resetScanToWaiting();render()">恢复空载等待</button></div>';
  } else if(err==='upload_failed'){
    errBox = '<div class="alert-error mt12"><div class="bold">上传失败 (Upload Failed)</div><div class="t-caption mt4" style="color:#7f1d1d">图片或重量上传云端超时，已保留称量读数。</div><div class="row gap8 mt8"><button class="btn btn-primary btn-sm" onclick="retryUploadFromError()">重试上传</button><button class="btn btn-secondary btn-sm" onclick="resetScanToWaiting();render()">取消</button></div></div>';
  } else if(err==='recognition_failed'){
    errBox = '<div class="alert-error mt12"><div class="bold">AI 识别失败 (Recognition Failed)</div><div class="t-caption mt4" style="color:#7f1d1d">未能匹配食物类别，已保留当前重量 '+(weight||135)+'g。</div><div class="row gap8 mt8"><button class="btn btn-primary btn-sm" onclick="openModal(\'food-search\',{action:\'fallback-manual-result\',grams:'+(weight||135)+'})">手动选择食物</button><button class="btn btn-secondary btn-sm" onclick="resetScanToWaiting();render()">重新拍摄</button></div></div>';
  }
  return appbar('正在扫描'+(p.mode==='free'?'（自由模式）':'')) + '<div class="screen-inner">'+
    '<div class="scan-pad">'+
      '<div style="color:var(--text-3)">'+icon('scale',34)+'</div>'+
      (weight!=null ? '<div class="sp-weight mt8">'+weight+'<span style="font-size:16px"> g</span></div>' : '<div class="t-caption mt8">秤盘空载 · 等待放置</div>')+
    '</div>'+

    errBox+

    '<div class="steps mt16">'+SCAN_STATES.map((st,i)=>{
      const cls = i<cur ? 'done' : (i===cur ? 'now' : '');
      const mark = i<cur ? icon('check',13) : '';
      return '<div class="step '+cls+'"><div class="dot">'+mark+'</div><div class="grow"><div class="st-title">'+st.label+'</div><div class="st-sub">'+st.sub+'</div></div></div>';
    }).join('')+'</div>'+

    '<div class="divider"></div>'+
    '<div class="mb8"><span class="bold">'+candTitle+'</span></div>'+
    '<div class="row gap8 wrap">'+candidates.map(f=>'<button class="chip" onclick="simulatePlacement(\''+f.name+'\','+f.grams+')">'+esc(f.name)+' '+f.grams+'g</button>').join('')+'</div>'+

    '<div class="mt16 mb6"><span class="t-caption bold">模拟异常状态（测试用）</span></div>'+
    '<div class="row gap6 wrap">'+
      '<button class="btn btn-ghost btn-xs" onclick="simulateScanError(\'unstable\')">重量不稳定</button>'+
      '<button class="btn btn-ghost btn-xs" onclick="simulateScanError(\'upload_failed\')">上传失败</button>'+
      '<button class="btn btn-ghost btn-xs" onclick="simulateScanError(\'recognition_failed\')">识别失败</button>'+
    '</div>'+
    '<div class="t-caption mt12">'+icon('info',13)+' 演示环境用按钮模拟「放置食材」与异常，真实场景由秤自动触发</div>'+
  '</div>';
}

/* ============================================================
   SCAN: RECOGNITION RESULT (OQ-01, OQ-03, OQ-04, OQ-05)
   ============================================================ */
function renderRecognitionResult(p){
  const m = getMeasurement(p.measurementId);
  if(!m) return appbar('识别结果')+'<div class="empty">未找到识别结果</div>';
  const isFree = m.mode === 'free' || !m.sessionId;
  const sessions = formalSessions().filter(s=>s.status!=='prepared');
  return appbar('识别结果（待确认）') + '<div class="screen-inner">'+
    phImg(m.imageLabel||m.foodName+' 图片',136)+
    '<div class="card mt12">'+
      '<div class="row between">'+
        '<div><div class="bold" style="font-size:18px">'+esc(m.foodName)+'</div><div class="t-caption mt2">由 AI 识别生成草稿 · 确认前不计入正式记录</div></div>'+
        '<button class="iconbtn" style="background:var(--surface)" onclick="openModal(\'food-search\',{action:\'edit-measurement\',measurementId:\''+m.id+'\'})" aria-label="修改食物">'+icon('edit',20)+'</button>'+
      '</div>'+
      '<div class="row gap8 mt8 wrap"><span class="badge outline">重量 '+m.weight+' g</span><button class="textbtn" style="min-height:30px;padding:0 4px;font-size:13px" onclick="openModal(\'weight-correction\',{measurementId:\''+m.id+'\'})">修正重量</button>'+riskBadge(m.risk,'当前食材估算')+'</div>'+
    '</div>'+

    allergenBanner('recog-'+m.id, [m.foodName])+

    '<div class="mt16 mb8"><div class="row between"><span class="bold">营养摘要（当前重量估算）</span><span class="t-caption">非个人实际摄入</span></div></div>'+
    nutGrid(m.nutrition)+

    '<div class="card flat mt12"><div class="row gap8 align-start"><span style="color:var(--accent)">'+icon('leaf',16)+'</span><div class="t-caption" style="color:var(--text-2);line-height:1.6">'+esc(foodTip(m.foodName))+'</div></div></div>'+
    '<div class="t-caption mt8">'+nutTip()+'</div>'+

    (isFree ?
      '<div class="mt16 mb8"><span class="bold">选择保存或记录方式（自由扫描出口）</span></div>'+
      '<div class="col gap8">'+
        '<button class="btn btn-primary btn-block" onclick="openModal(\'quick-meal-log\',{action:\'free-direct\',measurementId:\''+m.id+'\',foodName:\''+esc(m.foodName)+'\',grams:'+m.weight+',mealType:\'snack\'})">直接记录摄入（确认餐次后计入日记）</button>'+
        '<button class="btn btn-secondary btn-block" onclick="freeExportStagePending(\''+m.id+'\')">暂存为待处理记录（不计入已确认营养）</button>'+
        (sessions.length
          ? '<button class="btn btn-ghost btn-block" onclick="openModal(\'select-session\',{measurementId:\''+m.id+'\'})">加入现有烹饪任务（'+sessions.length+' 个进行中）</button>'
          : '<button class="btn btn-ghost btn-block" disabled>暂无进行中的正式烹饪任务可加入</button>')+
      '</div>'+
      '<div class="row gap8 mt12">'+
        '<button class="btn btn-secondary" style="flex:1" onclick="reRecognition()">重新识别</button>'+
        '<button class="textbtn dark" style="flex:1" onclick="cancelRecognition()">取消（不保存）</button>'+
      '</div>'
      :
      '<div class="mt16" style="display:flex;gap:8px">'+
        '<button class="btn btn-secondary" style="flex:1" onclick="reRecognition()">重新识别</button>'+
        '<button class="btn btn-primary" style="flex:2" onclick="confirmMeasurement(\''+m.id+'\')">确认加入实际食材</button>'+
      '</div>'+
      '<button class="textbtn dark mt8" style="width:100%" onclick="cancelRecognition()">取消（不保存）</button>'
    )+
  '</div>';
}

/* ============================================================
   SCAN: INGREDIENT LIST (OQ-02: 只管理实际采集与计划差异，不修改计划)
   ============================================================ */
function renderIngredientList(p){
  const s = getSession(p.sessionId);
  if(!s) return appbar('实际食材清单')+'<div class="empty">未找到烹饪任务</div>';
  const planned = s.plannedIngredients||[];
  const actual = s.actualIngredients||[];
  const nut = sessionNutrition(s);
  const extras = actual.filter(a=>a.isExtra);
  const missing = planned.filter(pl=>!actual.find(a=>a.name===pl.name));
  return appbar('实际食材清单') + '<div class="screen-inner">'+
    '<div class="card flat"><div class="row between"><span class="bold">'+esc(s.name)+'</span><button class="textbtn" style="min-height:28px;font-size:13px" onclick="push(\'cooking-plan\',{sessionId:\''+s.id+'\'})">修改计划</button></div><div class="t-caption mt2">本页管理实际采集记录与计划差异，修改实际重量不会覆盖原计划。</div></div>'+

    '<div class="mt16 mb8"><span class="bold">实际食材</span><span class="t-caption ml" style="margin-left:6px">'+actual.length+' 种</span></div>'+
    (actual.length ? '<div class="list">'+actual.map(a=>{
      const pl = planned.find(x=>x.name===a.name);
      const diff = pl ? r1(a.grams-pl.grams) : null;
      return '<div class="list-item static '+(a.isExtra?'diff-row':'')+'"><div class="grow"><div class="bold" style="font-weight:500">'+esc(a.name)+'</div><div class="t-caption">'+(pl?('计划 '+pl.grams+' g'):'计划外新增')+'</div></div>'+
        (a.isExtra?'<span class="badge warn">isExtra</span>':(diff!=null&&diff!==0?'<span class="badge">'+(diff>0?'+':'')+diff+'g</span>':''))+
        '<input class="input" style="width:74px;min-height:34px;height:34px;text-align:right" type="number" value="'+a.grams+'" onchange="updateActualIngredientGrams(\''+s.id+'\',\''+a.name+'\',this.value);render()">'+
        '<span class="t-caption">g</span>'+
        '<button class="iconbtn" style="width:34px;height:34px" onclick="removeIngredient(\''+s.id+'\',\''+a.name+'\')" aria-label="删除">'+icon('trash',16)+'</button></div>';
    }).join('')+'</div>' : '<div class="card flat t-caption" style="border-style:dashed">尚未采集实际食材</div>')+

    (planned.length ? '<div class="mt16 mb8"><span class="bold">计划对照（只读）</span></div><div class="list">'+planned.map(pl=>{
      const act = actual.find(a=>a.name===pl.name);
      return '<div class="list-item static"><div class="grow"><div class="bold" style="font-weight:500">'+esc(pl.name)+'</div><div class="t-caption">计划 '+pl.grams+' g</div></div>'+(act?'<span class="badge accent">已采集 '+act.grams+'g</span>':'<span class="badge warn">待称量</span>')+'</div>';
    }).join('')+'</div>' : '')+

    (extras.length||missing.length ? '<div class="card dashed mt12">'+
      '<div class="row gap8"><span class="badge warn">计划与实际差异</span></div>'+
      (extras.length?'<div class="t-caption mt8">· 计划外新增（标记 isExtra）：'+extras.map(a=>a.name).join('、')+'，未篡改原计划</div>':'')+
      (missing.length?'<div class="t-caption mt8">· 计划中未称量：'+missing.map(m=>m.name).join('、')+'，不会自动判定为未使用</div>':'')+
    '</div>' : '')+

    (s.seasonings.length ? '<div class="mt16 mb8"><span class="bold">已记录调味料</span></div><div class="list">'+s.seasonings.map(x=>'<div class="list-item static"><div class="grow">'+esc(x.name)+' <span class="t-caption">('+(x.method==='diff'?'重量差':'直接')+')</span></div><span class="mono">'+x.grams+' g</span></div>').join('')+'</div>' : '')+

    '<div class="card flat mt12"><div class="row between"><span class="t-caption">当前已采集估算总热量</span><span class="bold">'+nut.kcal+' kcal · 饱和脂肪 '+nut.satFat+'g</span></div></div>'+

    '<div class="row gap8 mt16">'+
      '<button class="btn btn-secondary" style="flex:1" onclick="beginScan(\''+s.id+'\',\'linked\')">'+icon('scan',18)+' 继续称量</button>'+
      '<button class="btn btn-secondary" style="flex:1" onclick="openModal(\'food-search\',{action:\'manual-ingredient\',sessionId:\''+s.id+'\',grams:100})">'+icon('plus',18)+' 手动添加</button>'+
    '</div>'+
    '<button class="btn btn-ghost btn-block mt8" onclick="push(\'seasoning-mode\',{sessionId:\''+s.id+'\'})">'+icon('drop',18)+' 添加/修改调味料</button>'+
    '<button class="btn btn-primary btn-block mt8" onclick="enterPreparationSummary(\''+s.id+'\')">下一步：备菜总结</button>'+
  '</div>';
}
function enterPreparationSummary(sessionId){
  const s = getSession(sessionId);
  if(!s) return;
  consumeDraft = { prepServings: s.plannedServings||1, prepMeal: s.mealTypeHint||'dinner' };
  push('preparation-summary',{sessionId});
}

/* ============================================================
   SCAN: SEASONING MODE (OQ-08: 保存前后重量、计算取用量与可编辑实际入菜量)
   ============================================================ */
function renderSeasoningMode(p){
  const s = getSession(p.sessionId);
  if(!s) return appbar('调味料')+'<div class="empty">未找到任务</div>';
  if(!scan) scan = {};
  if(!scan.seasoningMethod) scan.seasoningMethod = 'direct';
  const method = scan.seasoningMethod;
  const bNum = parseFloat(scan.diffBefore), aNum = parseFloat(scan.diffAfter);
  const calcDiff = (!isNaN(bNum) && !isNaN(aNum)) ? Math.max(0, r1(bNum - aNum)) : null;
  const actualVal = scan.diffActualEdited ? (scan.diffActual||'') : (calcDiff!=null ? String(calcDiff) : '');
  return appbar('调味料称量') + '<div class="screen-inner">'+
    '<div class="seg">'+
      '<button class="'+(method==='direct'?'active':'')+'" onclick="scan.seasoningMethod=\'direct\';render()">直接称量</button>'+
      '<button class="'+(method==='diff'?'active':'')+'" onclick="scan.seasoningMethod=\'diff\';render()">前后重量差</button>'+
    '</div>'+

    (method==='direct' ?
      '<div class="card flat mt12">'+
        '<div class="t-caption mb8">方式 A：将容器放在秤上，去皮后加入调味料，记录加入量</div>'+
        '<div class="mb8"><span class="bold" style="font-size:14px">选择调味料</span></div>'+
        '<div class="row gap8 wrap">'+SEASONING_KEYS.map(k=>'<button class="chip '+(scan.selSeasoning===k?'active green':'')+'" onclick="scan.selSeasoning=\''+k+'\';render()">'+k+'</button>').join('')+'</div>'+
        '<div class="row gap8 mt12"><input class="input" style="width:110px" type="number" placeholder="克数" value="'+(scan.seasoningGrams||'')+'" oninput="scan.seasoningGrams=this.value"><span class="t-caption">g</span></div>'+
        '<button class="btn btn-primary btn-block mt12" '+(scan.selSeasoning?'':'disabled')+' onclick="doRecordSeasoning(\''+s.id+'\')">记录调味料</button>'+
      '</div>'
      :
      '<div class="card flat mt12">'+
        '<div class="t-caption mb8">方式 B：称量容器前后重量差计算取用量，并允许修正实际入菜量</div>'+
        '<div class="field"><label>容器取用前重量 (g)</label><input class="input" type="number" placeholder="例如 250" value="'+(scan.diffBefore||'')+'" oninput="onSeasoningDiffInput(\'before\',this.value)"></div>'+
        '<div class="field"><label>容器取用后重量 (g)</label><input class="input" type="number" placeholder="例如 240" value="'+(scan.diffAfter||'')+'" oninput="onSeasoningDiffInput(\'after\',this.value)"></div>'+
        '<div class="row between mb12"><span class="t-caption">计算取用量（前重 − 后重）</span><span class="bold mono">'+(calcDiff!=null? calcDiff+' g':'—')+'</span></div>'+
        '<div class="field"><label>用户确认实际入菜量 (g) · 用于营养计算</label><input class="input" type="number" placeholder="可修正实际入菜克数" value="'+esc(actualVal)+'" oninput="scan.diffActual=this.value;scan.diffActualEdited=true"></div>'+
        '<div class="mb8 mt12"><span class="bold" style="font-size:14px">选择调味料</span></div>'+
        '<div class="row gap8 wrap">'+SEASONING_KEYS.map(k=>'<button class="chip '+(scan.selSeasoning===k?'active green':'')+'" onclick="scan.selSeasoning=\''+k+'\';render()">'+k+'</button>').join('')+'</div>'+
        '<button class="btn btn-primary btn-block mt12" '+(scan.selSeasoning?'':'disabled')+' onclick="doRecordSeasoningDiff(\''+s.id+'\')">确认记录调味料</button>'+
      '</div>')+

    '<div class="t-caption mt8">'+icon('info',13)+' 营养计算严格采用用户确认的「实际入菜量」，而非容器取用差值。</div>'+

    (s.seasonings.length ? '<div class="mt16 mb8"><span class="bold">已记录调味料（可微调实际入菜量）</span></div><div class="list">'+s.seasonings.map(x=>{
      const sid = x.id || x.name;
      return '<div class="list-item static"><div class="grow"><div class="bold" style="font-weight:500">'+esc(x.name)+'</div>'+
        '<div class="t-caption">'+(x.method==='diff'?('前后差 '+x.beforeGrams+'→'+x.afterGrams+'g · 计算 '+x.calculatedGrams+'g'):'直接称量')+'</div></div>'+
        '<input class="input" style="width:70px;min-height:34px;height:34px;text-align:right" type="number" value="'+x.grams+'" onchange="updateSeasoningActualGrams(\''+s.id+'\',\''+sid+'\',this.value);render()"><span class="t-caption">g</span>'+
        '<button class="iconbtn" style="width:34px;height:34px" onclick="removeSeasoning(\''+s.id+'\',\''+sid+'\')" aria-label="删除">'+icon('trash',16)+'</button></div>';
    }).join('')+'</div>' : '')+

    '<button class="btn btn-secondary btn-block mt16" onclick="enterPreparationSummary(\''+s.id+'\')">完成调味料，进入备菜总结</button>'+
  '</div>';
}
function onSeasoningDiffInput(which, val){
  if(which==='before') scan.diffBefore = val;
  else scan.diffAfter = val;
  const b = parseFloat(scan.diffBefore), a = parseFloat(scan.diffAfter);
  if(!scan.diffActualEdited && !isNaN(b) && !isNaN(a)){
    scan.diffActual = String(Math.max(0, r1(b-a)));
  }
  render();
}
function doRecordSeasoning(sessionId){
  const g = parseFloat(scan.seasoningGrams)||0;
  if(!scan.selSeasoning || g<=0){ toast('请输入克数','err'); return; }
  recordSeasoning(sessionId, scan.selSeasoning, g, 'direct');
  scan.selSeasoning=null; scan.seasoningGrams='';
  toast('已记录调味料','ok');
  render();
}
function doRecordSeasoningDiff(sessionId){
  const before=parseFloat(scan.diffBefore), after=parseFloat(scan.diffAfter);
  const calc = (!isNaN(before) && !isNaN(after)) ? Math.max(0, r1(before-after)) : 0;
  const actual = scan.diffActualEdited ? parseFloat(scan.diffActual) : calc;
  if(!scan.selSeasoning || isNaN(before) || isNaN(after) || calc<=0){ toast('请填写有效的前后重量','err'); return; }
  if(isNaN(actual) || actual<=0){ toast('请填写有效的实际入菜量','err'); return; }
  recordSeasoning(sessionId, scan.selSeasoning, r1(actual), 'diff', { beforeGrams:before, afterGrams:after, calculatedGrams:calc });
  scan.selSeasoning=null; scan.diffBefore=''; scan.diffAfter=''; scan.diffActual=''; scan.diffActualEdited=false;
  toast('已记录调味料（实际入菜 '+r1(actual)+'g）','ok');
  render();
}

/* ============================================================
   SCAN: PREPARATION SUMMARY (OQ-01, OQ-04, OQ-07)
   ============================================================ */
function renderPreparationSummary(p){
  const s = getSession(p.sessionId);
  if(!s) return appbar('备菜总结')+'<div class="empty">未找到任务</div>';
  const actual = s.actualIngredients||[];
  const nut = sessionNutrition(s);
  const totalGrams = r1(actual.reduce((a,x)=>a+x.grams,0) + (s.seasonings||[]).reduce((a,x)=>a+x.grams,0));
  const planned = s.plannedIngredients||[];
  const extras = actual.filter(a=>a.isExtra);
  const missing = planned.filter(pl=>!actual.find(a=>a.name===pl.name));
  const aMethods = (s.actualMethods && s.actualMethods.length) ? s.actualMethods : (s.plannedMethods||[]);
  const dishRisk = classifyRisk(nut);
  return appbar('备菜总结') + '<div class="screen-inner">'+
    '<div class="card">'+
      '<div class="row between"><div class="t-title" style="font-size:18px">'+esc(s.name)+'</div><span class="badge accent">备菜完成前</span></div>'+
      '<div class="row gap12 mt8 t-caption"><span>实际食材 '+actual.length+' 种</span><span>·</span><span>调味料 '+(s.seasonings||[]).length+' 种</span><span>·</span><span>实际总重 '+totalGrams+' g</span></div>'+
    '</div>'+

    '<div class="mt16 mb8"><span class="bold">实际食材总清单</span></div>'+
    (actual.length ? '<div class="list">'+actual.map(a=>{
      return '<div class="list-item static '+(a.isExtra?'diff-row':'')+'"><div class="grow"><span class="bold" style="font-weight:500">'+esc(a.name)+'</span></div><span class="mono">'+a.grams+' g</span>'+(a.isExtra?'<span class="badge warn">新增</span>':'')+'</div>';
    }).join('')+'</div>' : '<div class="card flat t-caption" style="border-style:dashed">暂无食材</div>')+

    '<div class="mt16 mb8"><span class="bold">调味料清单（按实际入菜量）</span></div>'+
    ((s.seasonings||[]).length ? '<div class="list">'+s.seasonings.map(x=>'<div class="list-item static"><div class="grow">'+esc(x.name)+' <span class="t-caption">('+(x.method==='diff'?('计算'+x.calculatedGrams+'g→确认'+x.grams+'g'):'直接')+')</span></div><span class="mono">'+x.grams+' g</span></div>').join('')+'</div>' : '<div class="card flat t-caption" style="border-style:dashed">暂无调味料</div>')+

    (extras.length||missing.length ? '<div class="card dashed mt12">'+
      '<div class="row gap8"><span class="badge warn">计划与实际差异</span></div>'+
      (extras.length?'<div class="t-caption mt8">· 新增（计划外）：'+extras.map(a=>a.name+' '+a.grams+'g').join('、')+'</div>':'')+
      (missing.length?'<div class="t-caption mt8">· 计划未称量：'+missing.map(m=>m.name).join('、')+'</div>':'')+
    '</div>' : '')+

    '<div class="mt16 mb8"><div class="row between"><span class="bold">整道菜营养估算</span>'+riskBadge(dishRisk,'整道菜估算')+'</div></div>'+
    nutGrid(nut)+
    '<div class="t-caption mt4">个人实际摄入 Risk 将在餐后按确认比例重新计算。'+nutTip()+'</div>'+

    '<div class="mt16 mb4"><div class="row between"><span class="bold">实际烹饪方式（有序，最多 3 步）</span><span class="t-caption">'+esc(formatMethods(aMethods))+'</span></div></div>'+
    '<div class="row gap8 wrap mt8">'+METHODS.map(m=>{
      const idx = aMethods.indexOf(m);
      return '<button class="chip '+(idx>=0?'active':'')+'" onclick="toggleActualMethod(\''+s.id+'\',\''+m+'\')">'+(idx>=0?(idx+1)+'. ':'')+m+'</button>';
    }).join('')+'</div>'+
    '<div class="t-caption mt4">计划方式：'+esc(formatMethods(s.plannedMethods))+' · 实际方式：'+esc(formatMethods(aMethods))+'</div>'+

    '<div class="row between mt16"><span class="bold">预计份数</span><div class="row gap8"><button class="iconbtn" style="background:var(--surface)" onclick="consumeDraft.prepServings=Math.max(1,(consumeDraft.prepServings||1)-1);render()">'+icon('minus',18)+'</button><span class="bold mono" style="min-width:28px;text-align:center">'+(consumeDraft.prepServings||1)+'</span><button class="iconbtn" style="background:var(--surface)" onclick="consumeDraft.prepServings=(consumeDraft.prepServings||1)+1;render()">'+icon('plus',18)+'</button></div></div>'+

    '<div class="row between mt8"><span class="bold">预设餐次</span><button class="btn btn-ghost btn-xs" onclick="openModal(\'meal-type\',{action:\'prep-meal\'})">'+mealLabel(consumeDraft.prepMeal||s.mealTypeHint||'dinner')+'</button></div>'+

    '<button class="btn btn-primary btn-block mt16" onclick="tryCompletePreparation(\''+s.id+'\')">完成备菜（生成待确认菜品）</button>'+
    '<div class="t-caption mt8" style="text-align:center">完成后将生成 Pending Dish 并返回原场景，不强制立即确认摄入</div>'+
  '</div>';
}
function tryCompletePreparation(sessionId){
  const s = getSession(sessionId);
  if(!s) return;
  if(!(s.actualIngredients||[]).length && !(s.seasonings||[]).length){
    toast('请至少采集一种食材后再完成备菜','err'); return;
  }
  completePreparation(sessionId);
}

/* ============================================================
   DIARY: MEAL DETAIL (02.2a 已确认摄入详情 / 02.2b 待确认菜品详情)
   ============================================================ */
function renderMealDetail(p){
  if(p.type==='consumption'){
    const c = getConsumption(p.id);
    if(!c) return appbar('餐次详情')+'<div class="empty">未找到记录</div>';
    const d = c.dishId ? getDish(c.dishId) : null;
    const qtyText = c.dishId ? ('实际食用 '+Math.round(c.portion*100)+'%') : ('实际重量 '+c.weightGrams+' g');
    return appbar('摄入记录详情') + '<div class="screen-inner">'+
      '<div class="card"><div class="row between"><span class="bold" style="font-size:17px">'+esc(c.dishName)+'</span><span class="badge outline">'+mealLabel(c.mealType)+'</span></div>'+
      '<div class="row between mt6"><span class="t-caption">'+c.date+' '+c.time+' · '+qtyText+'</span>'+riskBadge(c.risk,'个人摄入估算')+'</div></div>'+

      '<div class="mt16 mb8"><span class="bold">实际摄入营养（按当前确认份量计算）</span></div>'+
      nutGrid(c.nutrition)+
      '<div class="t-caption mt4">'+nutTip()+'</div>'+

      '<div class="row gap8 mt16">'+
        (c.dishId
          ? '<button class="btn btn-secondary" style="flex:1" onclick="openModal(\'portion\',{action:\'edit-consumption-portion\',consumptionId:\''+c.id+'\'})">修改比例</button>'
          : '<button class="btn btn-secondary" style="flex:1" onclick="openModal(\'weight-correction\',{action:\'edit-consumption-weight\',consumptionId:\''+c.id+'\'})">修改重量</button>')+
        '<button class="btn btn-secondary" style="flex:1" onclick="openModal(\'meal-type\',{action:\'edit-consumption-meal\',consumptionId:\''+c.id+'\'})">修改餐次</button>'+
      '</div>'+
      '<button class="btn btn-ghost btn-block mt8" style="color:#991b1b" onclick="openModal(\'confirm\',{title:\'删除摄入记录\',msg:\'确定删除这条已确认摄入记录吗？原始称量与备菜菜品数据不会被删除。\',action:\'delete-consumption\',consumptionId:\''+c.id+'\'})">删除此摄入记录</button>'+

      (d ? '<div class="mt16 mb8"><span class="bold">来源菜品原始食材（只读）</span></div><div class="list">'+(d.ingredients||[]).map(i=>'<div class="list-item static"><div class="grow">'+esc(i.name)+'</div><span class="mono">'+i.grams+' g</span></div>').join('')+'</div>'+
        '<div class="mt16 mb8"><span class="bold">来源调味料记录（只读）</span></div>'+(d.seasonings&&d.seasonings.length?'<div class="list">'+d.seasonings.map(x=>'<div class="list-item static"><div class="grow">'+esc(x.name)+'</div><span class="mono">'+x.grams+' g</span></div>').join('')+'</div>':'<div class="card flat t-caption">无</div>') : '')+
    '</div>';
  }
  const d = getDish(p.id);
  if(!d) return appbar('菜品详情')+'<div class="empty">未找到菜品</div>';
  const st = dishStatus(d);
  const rem = dishRemainingPortion(d);
  const stBadge = st==='completed' ? '<span class="badge accent">已确认完成</span>' : (st==='partial'?'<span class="badge warn">部分确认 · 剩余'+Math.round(rem*100)+'%</span>':'<span class="badge warn">待确认</span>');
  return appbar('菜品详情') + '<div class="screen-inner">'+
    '<div class="card"><div class="row between"><span class="bold" style="font-size:17px">'+esc(d.name)+'</span>'+stBadge+'</div>'+
    '<div class="row between mt6"><span class="t-caption">'+esc(d.actualMethod||'未指定')+' · '+d.servings+' 人份</span>'+riskBadge(d.risk,'整道菜估算')+'</div></div>'+
    '<div class="mt16 mb8"><span class="bold">整道菜营养估算</span></div>'+nutGrid(d.nutrition)+
    '<div class="t-caption mt4">个人实际摄入 Risk 将按确认的食用比例计算。'+nutTip()+'</div>'+
    '<div class="mt16 mb8"><span class="bold">食材记录</span></div><div class="list">'+(d.ingredients||[]).map(i=>'<div class="list-item static"><div class="grow">'+esc(i.name)+'</div><span class="mono">'+i.grams+' g</span></div>').join('')+'</div>'+
    '<div class="mt16 mb8"><span class="bold">调味料记录</span></div>'+(d.seasonings&&d.seasonings.length?'<div class="list">'+d.seasonings.map(x=>'<div class="list-item static"><div class="grow">'+esc(x.name)+'</div><span class="mono">'+x.grams+' g</span></div>').join('')+'</div>':'<div class="card flat t-caption">无</div>')+
    (st!=='completed' ? '<button class="btn btn-primary btn-block mt16" onclick="enterConsumptionConfirm()">去确认食用比例</button>' : '')+
  '</div>';
}

/* ============================================================
   DIARY: NUTRITION REPORT (V1.0 日统计与近7天趋势)
   ============================================================ */
function renderNutritionReport(p){
  const selDate = state.selectedDiaryDate || todayStr();
  const c = confirmedOnDate(selDate);
  const pn = selDate===todayStr() ? pendingToday() : zeroNut();
  const g = state.goals;
  const rows = [
    ['能量 (kcal)', c.kcal, g.kcal],
    ['总脂肪 (g)', c.fat, g.fat],
    ['饱和脂肪 (g)', c.satFat, g.satFat||15],
    ['胆固醇 (mg)', c.chol, g.chol||300],
    ['蛋白质 (g)', c.protein, g.protein],
    ['碳水 (g)', c.carbs, g.carbs],
    ['膳食纤维 (g)', c.fiber, g.fiber]
  ];
  const trend = last7days();
  const maxKcal = Math.max(1, ...trend.map(t=>t.kcal), g.kcal);
  return appbar('营养报告',{right:'<button class="iconbtn" onclick="openModal(\'date-picker\',{})" aria-label="日期">'+icon('cal')+'</button>'}) + '<div class="screen-inner">'+
    '<div class="card">'+
      '<div class="row between"><div class="bold">当日已确认统计</div><span class="t-caption">'+selDate+'</span></div>'+
      '<div class="row gap12 mt8" style="justify-content:space-between">'+
        '<div class="col" style="flex:1"><div class="t-num">'+c.kcal+'</div><div class="t-caption">已确认</div></div>'+
        '<div class="col" style="flex:1"><div class="t-num">'+pn.kcal+'</div><div class="t-caption">待确认</div></div>'+
        '<div class="col" style="flex:1"><div class="t-num">'+g.kcal+'</div><div class="t-caption">目标</div></div>'+
      '</div>'+
      '<div class="row between mt8"><span class="t-caption">当日摄入 Risk</span>'+riskBadge(c.kcal>0?classifyRisk(c):'NONE')+'</div>'+
    '</div>'+

    '<div class="mt16 mb8"><span class="bold">营养目标完成情况</span></div>'+
    '<div class="card">'+rows.map(r=>{
      const pp = pct(r[1], r[2]);
      return '<div class="mb12"><div class="row between mb4"><span class="t-caption">'+r[0]+'</span><span class="t-caption">'+r[1]+' / '+r[2]+'</span></div>'+meter(pp)+'</div>';
    }).join('')+'</div>'+

    '<div class="mt16 mb8"><span class="bold">近 7 天能量趋势</span></div>'+
    '<div class="card">'+
      '<div class="trend-bar">'+trend.map(t=>'<div class="tb"><div class="bar" style="height:'+Math.round(t.kcal/maxKcal*100)+'%"></div></div>').join('')+'</div>'+
      '<div class="row" style="justify-content:space-between;margin-top:6px">'+trend.map(t=>'<div class="t-caption" style="flex:1;text-align:center">'+t.label+'</div>').join('')+'</div>'+
    '</div>'+
    '<div class="t-caption mt8">'+nutTip()+' · 月度趋势与营养来源分析将于 V1.5 提供。</div>'+
  '</div>';
}
function last7days(){
  const arr=[]; const now=new Date();
  const dmap={};
  state.consumptions.forEach(c=>{ dmap[c.date]=(dmap[c.date]||0)+c.nutrition.kcal; });
  for(let i=6;i>=0;i--){
    const d=new Date(now); d.setDate(d.getDate()-i);
    const ds=dateStrOffset(i);
    arr.push({ date:ds, label: (d.getMonth()+1)+'/'+d.getDate(), kcal: dmap[ds]||0 });
  }
  return arr;
}

/* ============================================================
   DIARY: CONSUMPTION CONFIRMATION (支持 Pending Dish 分次摄入 + 暂存食物确认)
   ============================================================ */
function enterConsumptionConfirm(){
  consumeDraft = {};
  pendingDishes().forEach(d=>{
    const rem = dishRemainingPortion(d);
    consumeDraft[d.id] = { portion: rem >= 0.5 ? 0.5 : rem, mealType: d.mealTypeHint||'dinner' };
  });
  pendingFoods().forEach(f=>{
    consumeDraft['pf_'+f.id] = { mealType: 'snack' };
  });
  push('consumption-confirm');
}
function renderConsumptionConfirm(p){
  const pDishes = pendingDishes();
  const pFoods = pendingFoods();
  if(!pDishes.length && !pFoods.length){
    return appbar('确认摄入') + '<div class="screen-inner"><div class="empty">'+icon('check',36)+'<div class="bold mt8" style="color:var(--text)">所有待确认项已处理</div><div class="t-caption mt4">今日营养已按实际摄入更新</div></div><button class="btn btn-primary btn-block mt12" onclick="goTab(\'diary\')">查看日记</button></div>';
  }
  return appbar('确认实际摄入') + '<div class="screen-inner">'+
    '<div class="t-caption mb12">备菜完成与暂存记录不会自动计入今日营养。确认实际食用比例/餐次后生成 Consumption，并按实际份量计算个人摄入 Risk。</div>'+

    pDishes.map(d=>{
      const rem = dishRemainingPortion(d);
      const consumed = r2(1 - rem);
      if(!consumeDraft[d.id]) consumeDraft[d.id] = { portion: rem>=0.5?0.5:rem, mealType:d.mealTypeHint||'dinner' };
      const dd = consumeDraft[d.id];
      const curPortion = Math.min(rem, Math.max(0.01, dd.portion || rem));
      dd.portion = curPortion;
      const est = scaleNut(d.nutrition, curPortion);
      const estRisk = classifyRisk(est);
      const presets = PORTIONS.filter(pp=>pp.v < rem - 0.001).concat([{v:rem, label: rem<1?('全部剩余 '+Math.round(rem*100)+'%'):'全部'}]);
      return '<div class="card mt12">'+
        '<div class="row between"><span class="bold" style="font-size:16px">'+esc(d.name)+'</span><span class="badge warn">'+(consumed>0?('部分确认 · 剩'+Math.round(rem*100)+'%'):'待确认菜品')+'</span></div>'+
        '<div class="row between mt4"><span class="t-caption">整道菜 '+d.nutrition.kcal+' kcal · '+d.servings+' 人份</span><button class="textbtn" style="min-height:28px;font-size:12.5px;padding:0 2px" onclick="push(\'meal-detail\',{type:\'dish\',id:\''+d.id+'\'})">菜品详情 →</button></div>'+
        '<div class="mt12 mb8"><span class="bold" style="font-size:14px">本次食用比例</span></div>'+
        '<div class="row gap6 wrap">'+presets.map(pp=>'<button class="chip '+(Math.abs(curPortion-pp.v)<0.005?'active':'')+'" onclick="consumeDraft[\''+d.id+'\'].portion='+pp.v+';render()">'+pp.label+'</button>').join('')+
          '<button class="chip '+(presets.every(x=>Math.abs(x.v-curPortion)>=0.005)?'active':'')+'" onclick="openModal(\'portion\',{dishId:\''+d.id+'\'})">自定义</button></div>'+
        '<div class="row between mt12"><span class="bold" style="font-size:14px">归入餐次</span><button class="btn btn-ghost btn-xs" onclick="openModal(\'meal-type\',{action:\'consume-meal\',dishId:\''+d.id+'\'})">'+mealLabel(dd.mealType)+'</button></div>'+
        '<div class="card flat mt12 pad-sm">'+
          '<div class="row between"><span class="t-caption">本次摄入估算</span>'+riskBadge(estRisk,'个人摄入估算')+'</div>'+
          '<div class="t-caption mt4">能量 '+est.kcal+' kcal · 脂肪 '+est.fat+'g · 饱和脂肪 '+est.satFat+'g · 胆固醇 '+est.chol+'mg</div>'+
        '</div>'+
        '<button class="btn btn-primary btn-block mt12" onclick="confirmDish(\''+d.id+'\')">确认本次摄入</button>'+
        (consumed>0 ? '<button class="textbtn dark mt4" style="width:100%;font-size:13px" onclick="closeDishRemaining(\''+d.id+'\')">剩余部分不再食用（结束待确认）</button>' : '')+
      '</div>';
    }).join('')+

    (pFoods.length ? '<div class="mt16 mb4"><span class="bold">暂存自由扫描记录</span></div>'+
      pFoods.map(pf=>{
        const key = 'pf_'+pf.id;
        if(!consumeDraft[key]) consumeDraft[key] = { mealType:'snack' };
        const meal = consumeDraft[key].mealType;
        return '<div class="card mt8">'+
          '<div class="row between"><span class="bold">'+esc(pf.foodName)+' ('+pf.grams+'g)</span><span class="badge outline">暂存记录</span></div>'+
          '<div class="row between mt6"><span class="t-caption">'+pf.nutrition.kcal+' kcal · 饱和脂肪 '+pf.nutrition.satFat+'g · 胆固醇 '+pf.nutrition.chol+'mg</span>'+riskBadge(pf.risk)+'</div>'+
          '<div class="row between mt10"><span class="t-caption">归入餐次</span><button class="btn btn-ghost btn-xs" onclick="openModal(\'meal-type\',{action:\'pending-food-meal\',pfId:\''+pf.id+'\'})">'+mealLabel(meal)+'</button></div>'+
          '<div class="row gap8 mt10">'+
            '<button class="btn btn-primary btn-sm" style="flex:2" onclick="confirmPendingFood(\''+pf.id+'\',\''+meal+'\')">确认计入摄入</button>'+
            '<button class="btn btn-secondary btn-sm" style="flex:1" onclick="deletePendingFood(\''+pf.id+'\')">移除</button>'+
          '</div>'+
        '</div>';
      }).join('') : '')+
  '</div>';
}
function confirmDish(dishId){
  const d = getDish(dishId);
  if(!d) return;
  const rem = dishRemainingPortion(d);
  const dd = consumeDraft[dishId] || {portion:rem, mealType:d.mealTypeHint||'dinner'};
  const pVal = Math.min(rem, Math.max(0.01, dd.portion||rem));
  confirmConsumption(dishId, dd.mealType, pVal);
  const nextRem = dishRemainingPortion(d);
  if(nextRem > 0.001){
    consumeDraft[dishId] = { portion: nextRem, mealType: dd.mealType };
    toast('已确认本次摄入 '+Math.round(pVal*100)+'%，该菜品还剩 '+Math.round(nextRem*100)+'% 待确认','ok');
  } else {
    delete consumeDraft[dishId];
    toast('已确认该菜品全部摄入','ok');
  }
  render();
}

/* ============================================================
   COMMUNITY: CONTENT DETAIL (OQ-10: V1.0 只读详情与收藏)
   ============================================================ */
function renderContentDetail(p){
  const a = state.articles.find(x=>x.id===p.articleId);
  if(!a) return appbar('内容')+'<div class="empty">未找到内容</div>';
  const fav = state.favorites.articles.includes(a.id);
  return appbar('内容详情',{right:'<button class="iconbtn '+(fav?'fav-on':'')+'" onclick="toggleFavArticle(\''+a.id+'\')" aria-label="收藏">'+icon(fav?'heartFill':'heart',22)+'</button>'}) + '<div class="screen-inner">'+
    '<div class="t-title" style="font-size:20px">'+esc(a.title)+'</div>'+
    '<div class="row gap8 mt8 wrap"><span class="badge accent">'+esc(a.type)+'</span><span class="badge outline">'+esc(a.role)+'</span><span class="grow"></span><span class="t-caption">'+esc(a.author)+'</span></div>'+
    '<div class="divider"></div>'+
    '<div class="t-sub" style="line-height:1.8;color:var(--text)">'+esc(a.body)+'</div>'+
    '<div class="card flat mt16"><div class="t-caption" style="line-height:1.6">'+icon('info',13)+' 来源：'+esc(a.source||'专业审核知识库')+' · '+esc(a.author)+'。本内容为健康科普参考，不构成医疗诊断或治疗建议。</div></div>'+
    '<div class="t-caption mt16" style="text-align:center">V1.0 仅开放精选内容只读与收藏；发帖、评论、点赞与关注将在 V2.0 开放。</div>'+
  '</div>';
}

/* ============================================================
   PROFILE SUB-PAGES (OQ-05, OQ-06, OQ-11, OQ-12)
   ============================================================ */
function renderEditAccount(p){
  const u = state.user;
  const lm = u.loginMethod==='wechat'?'微信授权登录（演示）':(u.loginMethod==='apple'?'Apple ID 登录（演示）':'手机号登录（演示）');
  return appbar('账号与资料') + '<div class="screen-inner">'+
    '<div class="card" style="text-align:center">'+
      '<div class="ph-img" style="width:68px;height:68px;border-radius:50%;margin:0 auto;font-size:24px;font-weight:700;color:var(--text)">'+esc(u.avatarInit||'晓')+'</div>'+
      '<div class="t-caption mt8">当前登录方式：'+lm+'</div>'+
    '</div>'+
    '<div class="field mt16"><label>昵称</label><input class="input" value="'+esc(u.name)+'" oninput="state.user.name=this.value;state.user.avatarInit=(this.value||\'晓\').slice(0,1)"></div>'+
    '<div class="field"><label>头像字符</label><input class="input" maxlength="2" value="'+esc(u.avatarInit||'')+'" oninput="state.user.avatarInit=this.value"></div>'+
    '<div class="field"><label>手机号</label><input class="input" type="tel" value="'+esc(u.phone||'')+'" oninput="state.user.phone=this.value"></div>'+
    '<div class="field"><label>邮箱</label><input class="input" value="'+esc(u.email||'')+'" oninput="state.user.email=this.value"></div>'+
    '<button class="btn btn-primary btn-block" onclick="save();toast(\'个人资料已保存\',\'ok\');back()">保存资料</button>'+
    '<button class="btn btn-secondary btn-block mt12" style="color:#991b1b" onclick="openModal(\'confirm\',{title:\'退出登录\',msg:\'退出登录后将返回登录界面，本地饮食记录保留。\',action:\'logout\'})">'+icon('logout',18)+' 退出登录</button>'+
  '</div>';
}
function renderHealthProfile(p){
  const h = state.healthProfile;
  return appbar('健康档案') + '<div class="screen-inner">'+
    '<div class="field"><label>健康关注</label><input class="input" value="'+esc(h.condition)+'" oninput="state.healthProfile.condition=this.value"></div>'+
    '<div class="field"><label>身高 (cm)</label><input class="input" type="number" value="'+h.heightCm+'" oninput="state.healthProfile.heightCm=parseInt(this.value||0)"></div>'+
    '<div class="field"><label>体重 (kg)</label><input class="input" type="number" value="'+h.weightKg+'" oninput="state.healthProfile.weightKg=parseInt(this.value||0)"></div>'+
    '<div class="field"><label>性别</label><div class="seg"><button class="'+(h.sex==='女'?'active':'')+'" onclick="state.healthProfile.sex=\'女\';render()">女</button><button class="'+(h.sex==='男'?'active':'')+'" onclick="state.healthProfile.sex=\'男\';render()">男</button></div></div>'+
    '<div class="field"><label>饮食目标</label><input class="input" value="'+esc(h.goal)+'" oninput="state.healthProfile.goal=this.value"></div>'+
    '<div class="t-caption mb12">'+icon('info',13)+' 健康档案仅用于个性化营养目标，不用于医疗诊断。</div>'+
    '<button class="btn btn-primary btn-block" onclick="state.onboardingTasks.healthDone=true;save();toast(\'健康档案已保存\',\'ok\');back()">保存</button>'+
  '</div>';
}
function renderDietaryPreferences(p){
  const h = state.healthProfile;
  const allAllergens = ['花生','鸡蛋','牛奶','大豆','海鲜','麸质'];
  const allAvoid = ['油炸','肥肉','内脏','高糖','酒精','生冷'];
  return appbar('饮食偏好与过敏原') + '<div class="screen-inner">'+
    '<div class="t-caption mb12">设置后将在菜谱详情与识别结果中触发轻量、非阻断的过敏原/忌口提醒（独立于营养 Risk）。</div>'+
    '<div class="mb8"><span class="bold">过敏原</span></div>'+
    '<div class="row gap8 wrap">'+allAllergens.map(a=>'<button class="chip '+(h.allergies.includes(a)?'active':'')+'" onclick="toggleAllergen(\''+a+'\')">'+a+'</button>').join('')+'</div>'+
    '<div class="mt16 mb8"><span class="bold">忌口 / 少食</span></div>'+
    '<div class="row gap8 wrap">'+allAvoid.map(a=>'<button class="chip '+(h.avoid.includes(a)?'active':'')+'" onclick="toggleAvoid(\''+a+'\')">'+a+'</button>').join('')+'</div>'+
    '<button class="btn btn-primary btn-block mt20" onclick="state.onboardingTasks.prefsDone=true;save();toast(\'饮食偏好已保存\',\'ok\');back()">保存</button>'+
  '</div>';
}
function toggleAllergen(a){ const arr=state.healthProfile.allergies; const i=arr.indexOf(a); if(i>=0)arr.splice(i,1); else arr.push(a); render(); }
function toggleAvoid(a){ const arr=state.healthProfile.avoid; const i=arr.indexOf(a); if(i>=0)arr.splice(i,1); else arr.push(a); render(); }
function renderNutritionGoals(p){
  const g = state.goals;
  const rows = [
    ['kcal','能量目标 (kcal)'],
    ['fat','总脂肪目标 (g)'],
    ['satFat','饱和脂肪参考上限 (g)'],
    ['chol','胆固醇参考上限 (mg)'],
    ['protein','蛋白质目标 (g)'],
    ['carbs','碳水目标 (g)'],
    ['fiber','膳食纤维目标 (g)']
  ];
  return appbar('营养目标') + '<div class="screen-inner">'+
    rows.map(r=>'<div class="field"><label>'+r[1]+'</label><input class="input" type="number" value="'+(g[r[0]]||0)+'" oninput="state.goals.'+r[0]+'=parseInt(this.value||0)"></div>').join('')+
    '<div class="t-caption mb12">目标仅供个人营养参考，具体数值应结合专业医生或营养师建议设置。</div>'+
    '<button class="btn btn-primary btn-block" onclick="save();toast(\'营养目标已保存\',\'ok\');back()">保存</button>'+
  '</div>';
}
function renderDeviceManagement(p){
  const d = state.device;
  return appbar('设备管理') + '<div class="screen-inner">'+
    '<div class="card">'+
      '<div class="row gap12">'+
        '<div class="li-icon" style="width:48px;height:48px;background:var(--accent-tint);color:var(--accent)">'+icon('scale',24)+'</div>'+
        '<div class="grow"><div class="bold">'+esc(d.name)+'</div><div class="t-caption mt2">'+esc(d.model)+'</div></div>'+
        '<span class="badge '+(d.connected?'accent':'outline')+'">'+(d.connected?'已绑定':'未绑定')+'</span>'+
      '</div>'+
      '<div class="divider"></div>'+
      '<div class="row gap8"><span class="badge '+(d.online&&d.connected?'accent':'outline')+'">'+(d.connected?(d.online?'在线':'离线'):'未连接')+'</span><span class="badge outline">电量 '+d.battery+'%</span><span class="badge outline">'+esc(d.wifi)+'</span></div>'+
    '</div>'+
    (d.connected
      ? '<button class="btn btn-ghost btn-block mt16" onclick="openModal(\'device-prompt\',{})">测试网络连接</button>'+
        '<button class="btn btn-danger btn-block mt8" onclick="openModal(\'confirm\',{title:\'解绑设备\',msg:\'确定解绑「'+esc(d.name)+'」吗？解绑后需重新配网。\',action:\'unbind-device\'})">解绑设备</button>'
      : '<button class="btn btn-primary btn-block mt16" onclick="startDevicePairing()">添加智能秤（四步配网）</button>')+
    '<div class="t-caption mt12" style="text-align:center">'+icon('info',13)+' 演示环境模拟设备状态；具体通信协议待硬件验证</div>'+
  '</div>';
}
function startDevicePairing(){
  pairingDraft = { step:1, found:false, selectedId:null, ssid:state.device.wifi||'Home-WiFi', pass:'', testOk:false };
  push('device-pairing');
}
function renderDevicePairing(p){
  if(!pairingDraft) pairingDraft = { step:1, found:false, selectedId:null, ssid:state.device.wifi||'Home-WiFi', pass:'', testOk:false };
  const pd = pairingDraft;
  const stepNames = ['发现设备','选择并确认','配置网络','连接测试'];
  return appbar('智能秤配网绑定') + '<div class="screen-inner">'+
    '<div class="row gap4 mb16">'+stepNames.map((nm,idx)=>{
      const n = idx+1;
      return '<div class="col grow" style="align-items:center"><span class="badge '+(pd.step===n?'accent':(pd.step>n?'outline':''))+'" style="width:100%;justify-content:center">'+n+'. '+nm+'</span></div>';
    }).join('')+'</div>'+

    (pd.step===1 ?
      '<div class="card">'+
        '<div class="bold">步骤 1：发现附近设备</div>'+
        '<div class="t-caption mt4">请开启智能秤电源。当前展示通用设备发现流程（具体 BLE/热点/扫码方案待硬件选型验证）。</div>'+
        (!pd.found
          ? '<button class="btn btn-primary btn-block mt16" onclick="pairingDraft.found=true;render()">搜索附近设备</button>'
          : '<div class="list mt12"><div class="list-item" onclick="pairingDraft.selectedId=\'GS-100-01\';pairingDraft.step=2;render()">'+
              '<div class="li-icon">'+icon('scale',18)+'</div>'+
              '<div class="grow"><div class="bold">Gall Scale 01</div><div class="t-caption">型号 GS-100 · 待绑定</div></div>'+
              '<span class="badge accent">选择</span>'+
            '</div></div>') +
      '</div>' : '')+

    (pd.step===2 ?
      '<div class="card">'+
        '<div class="bold">步骤 2：选择并确认设备</div>'+
        '<div class="card flat mt12"><div class="bold">Gall Scale 01</div><div class="t-caption mt4">设备标识：'+esc(pd.selectedId||'GS-100-01')+'</div></div>'+
        '<div class="t-caption mt8">确认后将与当前账号进行安全绑定，防止未授权访问设备数据。</div>'+
        '<div class="row gap8 mt16"><button class="btn btn-secondary" style="flex:1" onclick="pairingDraft.step=1;render()">上一步</button><button class="btn btn-primary" style="flex:2" onclick="pairingDraft.step=3;render()">确认设备并下一步</button></div>'+
      '</div>' : '')+

    (pd.step===3 ?
      '<div class="card">'+
        '<div class="bold">步骤 3：配置网络</div>'+
        '<div class="t-caption mt4">输入厨房可用 Wi-Fi 网络，以便智能秤直接上传识别照片与称量数据。</div>'+
        '<div class="field mt12"><label>Wi-Fi 名称 (SSID)</label><input class="input" value="'+esc(pd.ssid)+'" oninput="pairingDraft.ssid=this.value"></div>'+
        '<div class="field"><label>Wi-Fi 密码</label><input class="input" type="password" placeholder="演示环境可留空" value="'+esc(pd.pass)+'" oninput="pairingDraft.pass=this.value"></div>'+
        '<div class="row gap8"><button class="btn btn-secondary" style="flex:1" onclick="pairingDraft.step=2;render()">上一步</button><button class="btn btn-primary" style="flex:2" onclick="pairingStepToTest()">保存并测试连接</button></div>'+
      '</div>' : '')+

    (pd.step===4 ?
      '<div class="card">'+
        '<div class="bold">步骤 4：连接与称重测试</div>'+
        '<div class="t-caption mt4">验证设备在线状态与基础称重读数。</div>'+
        '<div class="scan-pad mt12"><div class="sp-weight">'+(pd.testOk?'100.0 g':'0.0 g')+'</div><div class="t-caption mt4">'+(pd.testOk?'网络连接正常 · 基础称重测试通过':'请点击下方按钮模拟测试')+'</div></div>'+
        (!pd.testOk
          ? '<button class="btn btn-secondary btn-block mt12" onclick="pairingDraft.testOk=true;render()">运行连接与称重测试</button>'
          : '<button class="btn btn-primary btn-block mt12" onclick="finishDevicePairing()">完成绑定</button>')+
        '<button class="textbtn dark mt8" style="width:100%" onclick="pairingDraft.step=3;render()">上一步</button>'+
      '</div>' : '')+
  '</div>';
}
function pairingStepToTest(){
  if(!(pairingDraft.ssid||'').trim()){ toast('请填写 Wi-Fi 名称','err'); return; }
  pairingDraft.step = 4; render();
}
function finishDevicePairing(){
  state.device.connected = true;
  state.device.online = true;
  state.device.battery = 100;
  state.device.wifi = (pairingDraft && pairingDraft.ssid) || 'Home-WiFi';
  state.onboardingTasks.deviceDone = true;
  pairingDraft = null;
  save();
  toast('已绑定 Gall Scale 01','ok');
  back();
}
function renderReminderSettings(p){
  const r = state.reminders;
  return appbar('提醒设置') + '<div class="screen-inner">'+
    '<div class="card"><div class="row between"><div class="grow"><div class="bold" style="font-weight:500">进食时间提醒</div><div class="t-caption mt2">在设定时间提醒记录饮食</div></div>'+switchEl(r.mealEnabled,'state.reminders.mealEnabled=this.checked;save()')+'</div></div>'+
    '<div class="card mt12"><div class="row between"><div class="grow"><div class="bold" style="font-weight:500">餐后确认提醒</div><div class="t-caption mt2">餐后提醒确认实际食用比例</div></div>'+switchEl(r.afterMeal!=='关闭','toggleAfterMeal(this.checked)')+'</div>'+
    '<div class="row gap8 mt8">'+['10 分钟后','30 分钟后','1 小时后'].map(t=>'<button class="chip '+(r.afterMeal===t?'active':'')+'" onclick="state.reminders.afterMeal=\''+t+'\';save();render()">'+t+'</button>').join('')+'</div></div>'+
    '<div class="t-caption mt12">'+icon('info',13)+' 系统不能仅凭备菜完成时间推断真实进食时间，餐后确认需你主动操作。</div>'+
  '</div>';
}
function toggleAfterMeal(v){ state.reminders.afterMeal = v ? '30 分钟后' : '关闭'; save(); render(); }
function renderFavorites(p){
  const favRecipes = allRecipes().filter(r=>state.favorites.recipes.includes(r.id));
  const favArticles = state.articles.filter(a=>state.favorites.articles.includes(a.id));
  return appbar('我的收藏') + '<div class="screen-inner">'+
    '<div class="mb8"><span class="bold">收藏菜谱</span></div>'+
    (favRecipes.length ? favRecipes.map(recipeListItem).join('') : '<div class="card flat t-caption" style="border-style:dashed">暂无收藏菜谱</div>')+
    '<div class="mt16 mb8"><span class="bold">收藏科普内容</span></div>'+
    (favArticles.length ? favArticles.map(a=>'<div class="card tap mt8" onclick="push(\'content-detail\',{articleId:\''+a.id+'\'})"><div class="bold" style="font-size:15px">'+esc(a.title)+'</div><div class="t-caption mt4">'+esc(a.author)+'</div></div>').join('') : '<div class="card flat t-caption" style="border-style:dashed">暂无收藏内容</div>')+
  '</div>';
}
function renderPrivacyPermissions(p){
  const pm = state.permissions || {};
  const perms = [
    ['camera','相机','用于手机拍照识别食材', !!pm.camera],
    ['photo','相册','用于从相册选择食物图片', !!pm.photo],
    ['notification','通知','用于餐后摄入确认提醒', !!pm.notification],
    ['health','健康数据','用于个性化营养目标设置', !!pm.health]
  ];
  return appbar('隐私与授权') + '<div class="screen-inner">'+
    '<div class="card flat mb12"><div class="t-caption" style="line-height:1.6">你的食物记录与健康数据仅用于营养计算和反馈，不会用于医疗诊断，也不会在未授权时共享给第三方。</div></div>'+
    perms.map(pp=>'<div class="card mt8"><div class="row between"><div class="grow"><div class="bold" style="font-weight:500">'+pp[1]+'</div><div class="t-caption mt2">'+pp[2]+'</div></div>'+switchEl(pp[3],'openModal(\'permission\',{key:\''+pp[0]+'\',name:\''+pp[1]+'\'})')+'</div></div>').join('')+
  '</div>';
}
function renderSettings(p){
  return appbar('设置') + '<div class="screen-inner">'+
    '<div class="list">'+
      '<div class="list-item static"><div class="grow">语言</div><span class="t-caption">'+esc(state.settings.language||'简体中文')+'（V1.0 固定）</span></div>'+
      '<div class="list-item static"><div class="grow">计量单位</div><span class="t-caption">'+esc(state.settings.unit||'克 (g)')+'</span></div>'+
      '<div class="list-item static"><div class="grow">深色模式</div>'+switchEl(false,'toast(\'低保真原型固定浅色模式\');render()')+'</div>'+
    '</div>'+
    '<button class="btn btn-secondary btn-block mt16" onclick="openModal(\'confirm\',{title:\'重置演示数据\',msg:\'清除所有本地数据并重新开始（重新进入首次引导）。\',action:\'reset-data\'})">重置演示数据</button>'+
  '</div>';
}
function renderHelpAbout(p){
  return appbar('帮助与关于') + '<div class="screen-inner">'+
    '<div class="card" style="text-align:center"><div class="logo-mark" style="margin:0 auto">'+icon('scale',34)+'</div><div class="t-title mt8">Gall Companion</div><div class="t-caption mt4">AI 驱动的饮食营养管理 · 低保真原型 v2.1</div></div>'+
    '<div class="list mt16">'+
      '<div class="list-item" onclick="openModal(\'intro\',{})"><div class="grow">重新查看产品介绍</div>'+icon('chevR',18)+'</div>'+
      '<div class="list-item" onclick="openModal(\'confirm\',{title:\'重新进入引导\',msg:\'重新播放首次引导流程（不会清除饮食数据）。\',action:\'reset-onboarding\'})"><div class="grow">重新进入引导</div>'+icon('chevR',18)+'</div>'+
    '</div>'+
    '<div class="t-caption mt16" style="text-align:center;line-height:1.7">本 Demo 用于验证信息架构与交互流程。<br>营养数据与 Risk 提示为原型估算规则，仅供参考，不构成临床或医疗诊断建议。</div>'+
  '</div>';
}

/* ============================================================
   MODALS
   ============================================================ */
function renderModal(){
  const root = document.getElementById('modal-root');
  if(!modal){ root.className=''; root.innerHTML=''; return; }
  root.className = 'open';
  const m = modal;
  let inner = '';
  switch(m.type){
    case 'food-search': inner = modalFoodSearch(m); break;
    case 'weight-correction': inner = modalWeight(m); break;
    case 'meal-type': inner = modalMealType(m); break;
    case 'portion': inner = modalPortion(m); break;
    case 'date-picker': inner = modalDate(m); break;
    case 'filter-sort': inner = modalFilter(m); break;
    case 'confirm': inner = modalConfirm(m); break;
    case 'permission': inner = modalPermission(m); break;
    case 'device-prompt': inner = modalDevice(m); break;
    case 'intro': inner = modalIntro(m); break;
    case 'quick-meal-log': inner = modalQuickMealLog(m); break;
    case 'select-session': inner = modalSelectSession(m); break;
    default: inner = '';
  }
  root.innerHTML = inner;
}
function scrim(){ return '<div class="scrim" onclick="closeModal()"></div>'; }
function sheetHead(title){ return '<div class="handle"></div><div class="sheet-title">'+esc(title)+'</div>'; }

function modalFoodSearch(m){
  const p = m.params||{};
  const q = (m.query||'').trim();
  const list = q ? FOOD_KEYS.filter(k=>k.includes(q)) : FOOD_KEYS;
  const needGrams = ['manual-free','recipe-ingredient','recipe-seasoning','plan-ingredient','manual-ingredient','seasoning-add'].includes(p.action);
  return scrim() + '<div class="sheet">'+sheetHead(p.action==='edit-measurement'?'修改食物名称':'搜索食品数据库')+
    '<div class="row gap8 mt8"><div style="position:relative">'+icon('search',18)+'</div><input class="input grow" id="m-food-q" placeholder="输入食物名称搜索" value="'+esc(q)+'" oninput="modalSearchInput(this.value)"></div>'+
    (needGrams ? '<div class="row gap8 mt8"><input class="input" id="m-food-g" style="width:120px" type="number" placeholder="克数" value="'+esc(m.grams||'')+'" oninput="modal.grams=this.value"><span class="t-caption">克数 (g)</span></div>' : '')+
    '<div class="t-caption mt8 mb4">'+list.length+' 个候选 · 点击选择</div>'+
    '<div class="list">'+list.slice(0,40).map(k=>{
      const f=FOOD_DB[k];
      return '<div class="list-item" onclick="selectFood(\''+k+'\')"><div class="grow"><span class="bold" style="font-weight:500">'+esc(k)+'</span><span class="t-caption ml" style="margin-left:6px">'+esc(f.cat)+'</span></div><span class="t-caption">'+f.kcal+' kcal/100g</span>'+icon('chevR',16)+'</div>';
    }).join('')+'</div>'+
    (list.length===0?'<div class="empty">没有匹配的候选，换个关键词试试</div>':'')+
  '</div>';
}
function modalSearchInput(v){
  modal.query = v;
  renderModal();
  const inp = document.getElementById('m-food-q');
  if(inp){ inp.focus(); try{ inp.setSelectionRange(inp.value.length, inp.value.length); }catch(e){} }
}
function selectFood(name){
  const m = modal; if(!m) return;
  const p = m.params||{};
  const grams = parseFloat(m.grams)||0;
  switch(p.action){
    case 'edit-measurement': updateMeasurementFood(p.measurementId, name, null); break;
    case 'manual-free':
      modal = null;
      manualAddToFreeResult(name, grams||100);
      return;
    case 'fallback-manual-result':
      if(scan){
        const w = grams || scan.weight || 135;
        const nut = calcNutrition([{name, grams:w}]);
        const newM = { id:uid(), foodName:name, weight:w, unit:'g', nutrition:nut, risk:classifyRisk(nut), imageLabel:name, sessionId:scan.sessionId, mode:scan.mode||'free', ts:nowTime(), status:'result' };
        scan.errorType = null; scan.status = 'result'; scan.weight = w; scan.measurement = newM;
        modal = null;
        push('recognition-result', {sessionId:scan.sessionId, mode:scan.mode||'free', measurementId:newM.id});
        return;
      }
      break;
    case 'recipe-ingredient': addDraftIngredient(name, grams||100); break;
    case 'recipe-seasoning': addDraftSeasoning(name, grams||5); break;
    case 'plan-ingredient': addPlanIngredient(p.sessionId, name, grams||100); break;
    case 'manual-ingredient': addManualIngredient(p.sessionId, name, grams||100); break;
    case 'seasoning-add': recordSeasoning(p.sessionId, name, grams||10, 'direct'); break;
  }
  modal = null;
  render();
}

function modalQuickMealLog(m){
  const p = m.params || {};
  const isFreeDirect = p.action === 'free-direct';
  const curFood = m.selectedFood || p.foodName || '';
  const curGrams = m.grams !== '' ? m.grams : (p.grams || 150);
  const curMeal = m.mealType || p.mealType || 'lunch';
  const q = (m.query || '').trim();
  const list = q ? FOOD_KEYS.filter(k=>k.includes(q)) : FOOD_KEYS.slice(0,12);
  const gNum = parseFloat(curGrams) || 0;
  const estNut = curFood && gNum>0 ? calcNutrition([{name:curFood, grams:gNum}]) : null;
  return scrim() + '<div class="sheet">'+sheetHead(isFreeDirect?'直接记录摄入（确认餐次）':'补录今日饮食')+
    '<div class="t-caption mt4 mb8">必须确认食物名称、实际重量与餐次后，才会写入日记并统计营养。</div>'+
    (!isFreeDirect
      ? '<div class="field"><label>选择食物</label><input class="input" id="m-qm-q" placeholder="搜索食物（如：苹果、鸡胸肉）" value="'+esc(q)+'" oninput="modal.query=this.value;renderModal();var el=document.getElementById(\'m-qm-q\');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}"></div>'+
        '<div class="row gap6 wrap mb8">'+list.map(k=>'<button class="chip '+(curFood===k?'active green':'')+'" onclick="modal.selectedFood=\''+k+'\';renderModal()">'+esc(k)+'</button>').join('')+'</div>'
      : '<div class="card flat mb12"><div class="bold">'+esc(curFood)+'</div><div class="t-caption mt2">如刚才已修改名称则按当前结果计算</div></div>')+
    '<div class="field"><label>实际重量 (g)</label><input class="input" type="number" value="'+esc(curGrams)+'" oninput="modal.grams=this.value;renderModal()"></div>'+
    '<div class="mb8"><span class="bold" style="font-size:13px">归入餐次</span></div>'+
    '<div class="row gap8 wrap mb12">'+MEALS.map(mm=>'<button class="chip '+(curMeal===mm.id?'active':'')+'" onclick="modal.mealType=\''+mm.id+'\';renderModal()">'+mm.label+'</button>').join('')+'</div>'+
    (estNut ? '<div class="card flat pad-sm mb12"><div class="row between"><span class="t-caption">本次摄入估算</span>'+riskBadge(classifyRisk(estNut))+'</div><div class="t-caption mt4">'+estNut.kcal+' kcal · 饱和脂肪 '+estNut.satFat+'g · 胆固醇 '+estNut.chol+'mg</div></div>' : '')+
    '<button class="btn btn-primary btn-block" onclick="submitQuickMealLog()">确认记录到日记</button>'+
  '</div>';
}
function submitQuickMealLog(){
  const p = (modal&&modal.params) || {};
  const food = modal.selectedFood || p.foodName || '';
  const grams = parseFloat(modal.grams !== '' ? modal.grams : (p.grams||0));
  const meal = modal.mealType || p.mealType || 'lunch';
  if(!food || !FOOD_DB[food]){ toast('请选择一种食物','err'); return; }
  if(!(grams > 0)){ toast('请输入有效重量 (g)','err'); return; }
  if(p.action === 'free-direct' && p.measurementId){
    updateMeasurementFood(p.measurementId, food, r1(grams));
    modal = null;
    freeExportDirectConsume(p.measurementId, meal);
    return;
  }
  quickLogMeal(food, r1(grams), meal, p.targetDate || todayStr());
  modal = null;
  render();
}

function modalSelectSession(m){
  const p = m.params || {};
  const sessions = formalSessions().filter(s=>s.status!=='prepared');
  return scrim() + '<div class="sheet">'+sheetHead('加入现有烹饪任务')+
    '<div class="t-caption mt4 mb8">选择一个进行中的正式烹饪任务，将本次称量归入其实际食材清单：</div>'+
    (sessions.length ? '<div class="list">'+sessions.map(s=>(
      '<div class="list-item" onclick="freeExportJoinSession(\''+p.measurementId+'\',\''+s.id+'\')">'+
        '<div class="grow"><div class="bold">'+esc(s.name)+'</div><div class="t-caption">已采集 '+s.actualIngredients.length+' 种 · '+esc(formatMethods(s.plannedMethods))+'</div></div>'+
        icon('chevR',18)+
      '</div>'
    )).join('')+'</div>' : '<div class="empty">暂无进行中的烹饪任务</div>')+
  '</div>';
}

function modalWeight(m){
  const p = m.params||{};
  const isCons = p.action === 'edit-consumption-weight';
  const cur = isCons ? getConsumption(p.consumptionId) : getMeasurement(p.measurementId);
  const curVal = cur ? (isCons ? cur.weightGrams : cur.weight) : '';
  return scrim() + '<div class="dialog">'+
    '<div class="sheet-title">修正重量</div>'+
    '<div class="field mt12"><label>实际重量 (g)</label><input class="input" id="m-weight" type="number" value="'+curVal+'" oninput="modal.grams=this.value"></div>'+
    '<div class="row gap8 mt8"><button class="btn btn-secondary" style="flex:1" onclick="closeModal()">取消</button><button class="btn btn-primary" style="flex:2" onclick="applyWeight()">确认</button></div>'+
  '</div>';
}
function applyWeight(){
  const p = (modal&&modal.params) || {};
  const g = parseFloat(modal.grams);
  if(!(g>0)){ toast('请输入有效重量','err'); return; }
  if(p.action === 'edit-consumption-weight'){
    updateConsumptionRecord(p.consumptionId, { weightGrams: g });
    modal = null; render();
    toast('已更新重量并重算营养与 Risk','ok');
    return;
  }
  const m = getMeasurement(p.measurementId);
  if(!m) return;
  updateMeasurementFood(p.measurementId, m.foodName, g);
  modal=null; render();
  toast('已修正重量','ok');
}

function modalMealType(m){
  const p = m.params||{};
  return scrim() + '<div class="sheet">'+sheetHead('选择餐次')+
    '<div class="mt8">'+MEALS.map(mm=>'<div class="list-item" onclick="applyMealType(\''+mm.id+'\')"><div class="grow">'+mm.label+'</div>'+icon('chevR',18)+'</div>').join('')+'</div>'+
  '</div>';
}
function applyMealType(mealId){
  const p = (modal&&modal.params)||{};
  if(p.action==='prep-meal'){ consumeDraft.prepMeal = mealId; }
  else if(p.action==='consume-meal'){ if(consumeDraft[p.dishId]) consumeDraft[p.dishId].mealType=mealId; }
  else if(p.action==='pending-food-meal'){ if(consumeDraft['pf_'+p.pfId]) consumeDraft['pf_'+p.pfId].mealType=mealId; }
  else if(p.action==='edit-consumption-meal'){ updateConsumptionRecord(p.consumptionId, {mealType:mealId}); toast('已修改餐次','ok'); }
  modal=null; render();
}

function modalPortion(m){
  const p = m.params||{};
  const isEdit = p.action === 'edit-consumption-portion';
  let curPct = 50;
  if(isEdit){
    const c = getConsumption(p.consumptionId);
    if(c) curPct = Math.round(c.portion*100);
  } else if(consumeDraft[p.dishId]){
    curPct = Math.round(consumeDraft[p.dishId].portion*100);
  }
  return scrim() + '<div class="sheet">'+sheetHead(isEdit?'修改实际食用比例':'自定义食用比例')+
    '<div class="t-caption mt8">输入实际食用的百分比 (1–100%)</div>'+
    (isEdit ? '<div class="row gap6 wrap mt10">'+PORTIONS.map(pp=>'<button class="chip" onclick="applyPresetConsPortion(\''+p.consumptionId+'\','+pp.v+')">'+pp.label+'</button>').join('')+'</div>' : '')+
    '<div class="row gap8 mt10"><input class="input" id="m-portion" style="width:120px" type="number" value="'+curPct+'" oninput="modal.grams=this.value"><span class="t-caption">%</span></div>'+
    '<button class="btn btn-primary btn-block mt12" onclick="applyPortion()">确认</button>'+
  '</div>';
}
function applyPresetConsPortion(consId, v){
  updateConsumptionRecord(consId, { portion: v });
  modal = null; render();
  toast('已更新比例并重算摄入营养与 Risk','ok');
}
function applyPortion(){
  const p = (modal&&modal.params) || {};
  const v = parseFloat(modal.grams);
  if(!(v>0 && v<=100)){ toast('请输入 1-100 的比例','err'); return; }
  if(p.action === 'edit-consumption-portion'){
    updateConsumptionRecord(p.consumptionId, { portion: r2(v/100) });
    modal = null; render();
    toast('已更新比例并重算摄入营养与 Risk','ok');
    return;
  }
  const d = getDish(p.dishId);
  const rem = d ? dishRemainingPortion(d) : 1;
  const val = Math.min(rem, r2(v/100));
  if(consumeDraft[p.dishId]) consumeDraft[p.dishId].portion = val;
  modal=null; render();
}

function modalDate(m){
  const days = last7DayItems().slice().reverse();
  return scrim() + '<div class="sheet">'+sheetHead('选择最近 7 天日期')+
    '<div class="mt8">'+days.map((dy,i)=>{
      const label = i===0 ? '今天' : (i===1 ? '昨天' : dy.w);
      return '<div class="list-item" onclick="selectDiaryDate(\''+dy.date+'\');closeModal()"><div class="grow">'+label+'</div><span class="t-caption">'+dy.date+'</span></div>';
    }).join('')+'</div>'+
  '</div>';
}

function modalFilter(m){
  const f = state.recipeFilter;
  const cats = ['全部','家常菜','高蛋白','清淡','自定义'];
  return scrim() + '<div class="sheet">'+sheetHead('筛选与排序')+
    '<div class="mt8 mb4"><span class="bold" style="font-size:14px">分类</span></div>'+
    '<div class="row gap8 wrap">'+cats.map(c=>'<button class="chip '+(f.category===c?'active':'')+'" onclick="state.recipeFilter.category=\''+c+'\';renderModal()">'+c+'</button>').join('')+'</div>'+
    '<div class="mt12 mb4"><span class="bold" style="font-size:14px">烹饪方式</span></div>'+
    '<div class="row gap8 wrap">'+['全部'].concat(METHODS).map(mm=>'<button class="chip '+(f.method===mm?'active':'')+'" onclick="state.recipeFilter.method=\''+mm+'\';renderModal()">'+mm+'</button>').join('')+'</div>'+
    '<div class="mt12 mb4"><span class="bold" style="font-size:14px">排序</span></div>'+
    '<div class="row gap8 wrap">'+['推荐','低热量','高蛋白'].map(s=>'<button class="chip '+(f.sort===s?'active':'')+'" onclick="state.recipeFilter.sort=\''+s+'\';renderModal()">'+s+'</button>').join('')+'</div>'+
    '<div class="row gap8 mt16"><button class="btn btn-secondary" style="flex:1" onclick="resetRecipeFilter()">重置</button><button class="btn btn-primary" style="flex:2" onclick="applyRecipeFilter()">应用</button></div>'+
  '</div>';
}
function resetRecipeFilter(){ state.recipeFilter={category:'全部',method:'全部',sort:'推荐',q:''}; modal=null; render(); }
function applyRecipeFilter(){ save(); modal=null; render(); }

function modalConfirm(m){
  const p = m.params||{};
  return scrim() + '<div class="dialog">'+
    '<div class="sheet-title">'+esc(p.title||'确认')+'</div>'+
    '<div class="t-sub mt8" style="text-align:center">'+esc(p.msg||'')+'</div>'+
    '<div class="row gap8 mt16"><button class="btn btn-secondary" style="flex:1" onclick="closeModal()">取消</button><button class="btn btn-danger" style="flex:2" onclick="confirmAction()">确认</button></div>'+
  '</div>';
}
function confirmAction(){
  const p = (modal&&modal.params)||{};
  modal = null;
  switch(p.action){
    case 'delete-recipe': removeCustomRecipe(p.recipeId); toast('已删除菜谱'); back(); return;
    case 'remove-plan-ingredient': removePlanIngredient(p.sessionId, p.name); toast('已移除计划食材'); break;
    case 'delete-session': deleteSession(p.sessionId); toast('已删除烹饪任务'); back(); return;
    case 'delete-consumption': deleteConsumptionRecord(p.consumptionId); toast('已删除摄入记录（原始备菜数据保留）'); back(); return;
    case 'unbind-device': state.device.connected=false; state.device.online=false; state.onboardingTasks.deviceDone=false; save(); toast('已解绑设备'); break;
    case 'logout': logoutUser(); return;
    case 'reset-data': store.clear(); state=seedState(); view={name:'home',params:{}}; stack=[]; modal=null; recipeDraft=null; consumeDraft={}; scan=null; pairingDraft=null; dismissedAlerts={}; toast('已重置，重新进入首次引导'); render(); return;
    case 'reset-onboarding': state.onboardingDone=false; state.onboardStep=0; save(); render(); return;
    default: break;
  }
  render();
}

function modalPermission(m){
  const p = m.params||{};
  return scrim() + '<div class="dialog">'+
    '<div class="sheet-title">'+esc(p.name||'权限请求')+'</div>'+
    '<div class="t-sub mt8" style="text-align:center;line-height:1.6">App 需要相应权限才能提供服务。演示环境不会真正访问系统权限。</div>'+
    '<div class="row gap8 mt16"><button class="btn btn-secondary" style="flex:1" onclick="applyPermission(\''+esc(p.key||'')+'\',false)">拒绝</button><button class="btn btn-primary" style="flex:2" onclick="applyPermission(\''+esc(p.key||'')+'\',true)">允许</button></div>'+
  '</div>';
}
function applyPermission(key, granted){
  if(key && state.permissions){ state.permissions[key] = !!granted; save(); }
  toast(granted?'已授权':'已拒绝');
  closeModal();
}

function modalIntro(m){
  return scrim() + '<div class="sheet">'+sheetHead('产品介绍')+
    '<div class="t-sub mt8" style="line-height:1.8;color:var(--text)">Gall Companion 面向胆结石及胆囊健康关注人群，通过智能营养秤 + AI 识别降低饮食记录成本，帮助建立可持续的饮食习惯。</div>'+
    '<div class="steps mt12">'+['菜谱规划 → 创建烹饪任务','智能秤称量 → AI 识别食材','备菜总结 → 整道菜营养','餐后确认摄入比例','饮食日志与营养报告'].map(t=>'<div class="step"><div class="dot" style="background:var(--accent);border-color:var(--accent);color:#fff">'+icon('check',12)+'</div><div class="grow"><div class="st-title">'+t+'</div></div></div>').join('')+'</div>'+
    '<div class="t-caption mt12">'+nutTip()+'</div>'+
    '<button class="btn btn-primary btn-block mt12" onclick="closeModal()">知道了</button>'+
  '</div>';
}
function modalDevice(m){
  return scrim() + '<div class="dialog">'+
    '<div class="sheet-title">网络连接测试</div>'+
    '<div class="t-sub mt8" style="text-align:center">'+icon('wifi',22)+'</div>'+
    '<div class="t-sub mt8" style="text-align:center">Wi-Fi 信号正常 · 云端连接正常</div>'+
    '<button class="btn btn-primary btn-block mt16" onclick="closeModal()">知道了</button>'+
  '</div>';
}

/* ============================================================
   BOOT
   ============================================================ */
function boot(){
  var page = window.GALL_PAGE || {name:'home', params:{}};
  if(window.GALL_SEED){
    try{ state = normalize(JSON.parse(JSON.stringify(window.GALL_SEED))); }catch(e){ console.error('seed failed', e); }
  }
  if(typeof page.init === 'function'){
    try{ page.init(); }catch(e){ console.error('page init failed', e); }
  }
  view = {name:(page.view && page.view.name) || 'home', params:(page.view && page.view.params) || {}};
  stack = (page.stack || []).slice();
  modal = null;
  render();
}
boot();
