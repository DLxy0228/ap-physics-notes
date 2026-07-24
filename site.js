/* ============================================================
   AP物理备考站 · 全站共用脚本 assets/site.js
   包含：全站搜索 / 深浅色切换 / 公式复制 / 返回顶部 / 移动端菜单 / KaTeX渲染
   ------------------------------------------------------------
   【新增搜索条目】向 SEARCH_INDEX 数组追加一行即可：
   { t:"标题", p:"所属页面", k:"关键词 空格分隔", u:"页面.html#锚点" }
   ============================================================ */
const SEARCH_INDEX = [
  // ---- AP物理1 ----
  {t:"匀变速直线运动", p:"AP物理1", k:"运动学 位移 速度 加速度 自由落体 抛体 v-t图像", u:"physics1.html#kinematics"},
  {t:"牛顿运动定律", p:"AP物理1", k:"牛顿定律 受力分析 FBD 摩擦力 斜面 连接体 圆周 向心力", u:"physics1.html#dynamics"},
  {t:"功能关系与机械能守恒", p:"AP物理1", k:"功 动能 势能 机械能守恒 功率", u:"physics1.html#energy"},
  {t:"动量与碰撞", p:"AP物理1", k:"动量 冲量 动量守恒 弹性碰撞 非弹性 完全非弹性", u:"physics1.html#momentum"},
  {t:"转动基础（物理1 vs C对比）", p:"AP物理1", k:"力矩 转动惯量 角加速度 角动量 纯滚动", u:"physics1.html#rotation"},
  {t:"简谐振动", p:"AP物理1", k:"弹簧振子 单摆 周期 频率 SHM", u:"physics1.html#shm"},
  {t:"流体力学", p:"AP物理1", k:"压强 浮力 伯努利 连续性方程 帕斯卡", u:"physics1.html#fluids"},
  // ---- AP物理2 ----
  {t:"热力学", p:"AP物理2", k:"理想气体 内能 热力学第一定律 PV图 熵 热机", u:"physics2.html#thermo"},
  {t:"电场与电势", p:"AP物理2", k:"库仑定律 电场强度 电势 电势差 等势面", u:"physics2.html#electro"},
  {t:"电路", p:"AP物理2", k:"欧姆定律 串并联 基尔霍夫 电功率 电容", u:"physics2.html#circuits"},
  {t:"磁场与电磁感应", p:"AP物理2", k:"洛伦兹力 安培力 磁通量 法拉第 楞次", u:"physics2.html#magnetism"},
  {t:"波与光学", p:"AP物理2", k:"干涉 衍射 折射 透镜 双缝 驻波 多普勒", u:"physics2.html#optics"},
  {t:"近代物理", p:"AP物理2", k:"光电效应 玻尔模型 能级跃迁 核反应 质能方程", u:"physics2.html#modern"},
  {t:"FRQ答题模板", p:"AP物理2", k:"FRQ 步骤 模板 得分句式 实验设计", u:"physics2.html#frq-template"},
  // ---- 物理C力学 ----
  {t:"微积分运动学", p:"物理C力学", k:"变加速度 积分求位移 导数 瞬时速度 微分方程", u:"physics-c-mechanics.html#calc-kinematics"},
  {t:"变力做功与势能", p:"物理C力学", k:"变力 积分 做功 势能函数 保守力", u:"physics-c-mechanics.html#work-energy"},
  {t:"转动惯量推导", p:"物理C力学", k:"积分 转动惯量 平行轴定理 推导", u:"physics-c-mechanics.html#rotation"},
  {t:"万有引力与轨道", p:"物理C力学", k:"引力势能 轨道 逃逸速度 开普勒 卫星", u:"physics-c-mechanics.html#gravity"},
  {t:"振荡（微分方程）", p:"物理C力学", k:"简谐振动 微分方程 角频率 相量", u:"physics-c-mechanics.html#oscillations"},
  // ---- 物理C电磁 ----
  {t:"高斯定理", p:"物理C电磁", k:"电通量 高斯面 对称性 球对称 柱对称", u:"physics-c-em.html#gauss"},
  {t:"电容与电介质", p:"物理C电磁", k:"平行板电容 储能 电介质 RC电路", u:"physics-c-em.html#capacitor"},
  {t:"安培环路定理", p:"物理C电磁", k:"磁通量 安培环路 螺线管 毕奥萨伐尔", u:"physics-c-em.html#ampere"},
  {t:"电磁感应", p:"物理C电磁", k:"法拉第定律 楞次定律 感生电动势 电感 RL LC", u:"physics-c-em.html#induction"},
  {t:"麦克斯韦方程组", p:"物理C电磁", k:"位移电流 电磁波 麦克斯韦 积分形式", u:"physics-c-em.html#maxwell"},
  {t:"C电磁大题书写格式", p:"物理C电磁", k:"FRQ 书写 格式 推导 步骤", u:"physics-c-em.html#frq-format"},
  // ---- 功能页 ----
  {t:"通用公式大全", p:"公式库", k:"公式 查询 检索 打印 复制", u:"formulas.html"},
  {t:"历年真题分类库", p:"真题库", k:"真题 MCQ FRQ 高频 易错 年份", u:"past-papers.html"},
  {t:"实验专项", p:"实验", k:"实验 数据处理 误差分析 图像 斜率 不确定度", u:"labs.html"},
  {t:"单位换算器", p:"工具", k:"单位 换算 工具 计算器", u:"tools.html#unit"},
  {t:"向量计算器", p:"工具", k:"向量 分量 合成 点乘 叉乘", u:"tools.html#vector"},
  {t:"物理常数表", p:"工具", k:"常数 g G k e c 普朗克", u:"tools.html#constants"},
  {t:"分数小数换算", p:"工具", k:"分数 小数 换算 近似", u:"tools.html#fraction"},
  {t:"备考指南", p:"备考指南", k:"分值 容错 技巧 扣分点 5分率 时间分配", u:"guide.html"}
];

/* ===== 搜索 ===== */
(function(){
  const input = document.getElementById('searchInput');
  const box = document.getElementById('searchResults');
  if(!input || !box) return;
  input.addEventListener('input', function(){
    const q = this.value.trim().toLowerCase();
    if(!q){ box.classList.remove('open'); box.innerHTML=''; return; }
    const hits = SEARCH_INDEX.filter(i => (i.t+' '+i.k+' '+i.p).toLowerCase().includes(q)).slice(0,12);
    box.innerHTML = hits.length
      ? hits.map(h => `<a href="${h.u}">${h.t}<small>${h.p} · ${h.k.split(' ').slice(0,4).join(' / ')}</small></a>`).join('')
      : `<div class="no-result">未找到「${q}」相关内容，换个关键词试试</div>`;
    box.classList.add('open');
  });
  document.addEventListener('click', e => { if(!e.target.closest('.search-box')) box.classList.remove('open'); });
})();

/* ===== 深色/浅色模式（localStorage 记忆）===== */
(function(){
  const btn = document.getElementById('themeToggle');
  function apply(t){
    document.documentElement.setAttribute('data-theme', t);
    if(btn) btn.textContent = t === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('ap-phys-theme', t);
  }
  apply(localStorage.getItem('ap-phys-theme') || 'light');
  if(btn) btn.addEventListener('click', () =>
    apply(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));
})();

/* ===== 公式一键复制（复制 LaTeX 源码）===== */
document.querySelectorAll('.formula-box').forEach(box => {
  const btn = box.querySelector('.copy-btn');
  if(!btn) return;
  btn.addEventListener('click', () => {
    const tex = box.getAttribute('data-tex') || box.textContent.trim();
    navigator.clipboard.writeText(tex).then(() => {
      btn.textContent = '已复制 ✓'; btn.classList.add('copied');
      setTimeout(() => { btn.textContent = '复制'; btn.classList.remove('copied'); }, 1500);
    });
  });
});

/* ===== 返回顶部 ===== */
(function(){
  const b = document.getElementById('backTop');
  if(!b) return;
  window.addEventListener('scroll', () => b.classList.toggle('show', window.scrollY > 400));
  b.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
})();

/* ===== 移动端菜单 ===== */
(function(){
  const m = document.getElementById('menuBtn');
  const nav = document.getElementById('navLinks');
  if(m && nav) m.addEventListener('click', () => nav.classList.toggle('open'));
})();

/* ===== KaTeX 公式自动渲染（本地资源，离线可用）===== */
window.addEventListener('DOMContentLoaded', () => {
  if (typeof renderMathInElement === 'function') {
    renderMathInElement(document.body, {
      delimiters: [
        {left: '$$', right: '$$', display: true},
        {left: '\\(', right: '\\)', display: false},
        {left: '$', right: '$', display: false}
      ],
      throwOnError: false
    });
  }
});
