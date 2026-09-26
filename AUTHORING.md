# RWA 之路 · 课程编写指南（Authoring Guide · v2, 2026-09）

写课的人（人或 AI 子代理）先读这份，再照着黄金范例填空：
`content/lessons/zh/erc4626-vaults.md`、`content/lessons/en/erc4626-vaults.md`（课文与公式写法），`demos/rwa-sorter.js`（演示）。
**内容与代码分离**：你只写 Markdown 课文和演示 mount 函数，绝不改 `app.js` / `styles.css` / `math.js` / `content/manifest.js` 的内核逻辑。
UI 与姊妹课程（Satoshi Path、Options Path、Finance Path、Austrian Path）共用 Droplet Labs 设计语言；本课的强调色是青绿（`--orange*` 变量）。

## 0. 课程的灵魂（写每一节之前先读）

这门课的目标是把读者从零带到「能像专家一样评估、设计一个 RWA 代币化项目」。贯穿全课的主线只有四句话：

1. **代币是一张请求权**——代币本身不是资产，而是对某个法律实体里资产的请求权；决定它值不值钱的是 SPV、破产隔离与投资者权利（阶段 0、1、5、10）。
2. **信任之桥**——链上无法自己知道链下的真相；托管、鉴证、预言机与 NAV 喂价，把“金库里真的有东西”持续、可验证地搬上链（阶段 1、4、8、12）。
3. **规则写进代码**——谁能持有、谁能转让、出事时谁能冻结：代币标准与合规机器把法规变成每笔转账都要通过的检查（阶段 2、6、7、11）。
4. **出口决定价值**——能不能按净值赎回、二级市场有没有人接盘，决定代币离底层资产有多近；切得碎不等于有流动性（阶段 3、4、9、13）。

每一节都要让读者感到「这节课落在这四个观念中的哪一个上」，并用 `[[lesson-id|阶段 X.Y]]` 交叉引用把前后串起来（见 §3）。

**2026 快照**：市场规模、产品、机构动态与监管进展一律写“截至 2026 年 X 月”，不确定就写量级或“约”，不要编造精确数字；失败案例与成功案例同样认真对待。**不构成投资、法律或税务建议**，涉及具体产品时只讲结构与风险。

## 1. 一节课 = 两个 Markdown 文件

`content/lessons/zh/<id>.md` 与 `content/lessons/en/<id>.md`（同一个 id，UTF-8，LF 换行）：

```markdown
---
id: erc4626-vaults
prereqs: erc20-tokens, funds-nav
demo: vault-shares
---

# ERC-4626 金库：把“会生息的份额”标准化

## @hook
一句话点睛（150–250 字），讲清这节课解决的那个问题；可含 **加粗**。

## @intuition
直觉解释：零基础也能懂。结尾用「**这一节，我们拆成 N 块：**」+ 一组 - 列表当主干地图（N = 4~6，与 mechanics 的 ### 小标题一一对应，用 ①②③ 编号）。

## @mechanics
### ① 第一个分支
……（4~6 个 ### 小标题；至少一张内联 SVG 图；计算与方程用公式，见 §2）

## @analogy
一个贴近生活的类比（300–600 字），把整节课压成一个画面。

## @misconceptions
- **“误解原文。”** —— 纠正……
（4~5 条）

## @quiz
1. 题干？
   - [ ] 错误选项
   - [x] 正确选项
   - [ ] 错误选项
   - [ ] 错误选项
   > **解析**……（答题后显示）
（4~5 题，每题 4 个选项、恰好一个 [x]；界面会打乱选项顺序，所以题干里别写“选项 A/B”）

## @further
- [来源名（一句话说明）](https://…)
（3~5 条权威外链：监管机构原文、发行方文件与链上合约、标准的 EIP 页面、研究报告）
```

- `# 标题` 必须与 manifest 的 `title`（中文）/ `titleEn`（英文）**逐字一致**。`prereqs` 用逗号分隔；`demo` 是 `demos/<name>.js` 的文件名。
- 可选区块（渲染器支持，旧课没有也没关系）：`## @bridge`（我们走到哪了）、`## @takeaways`（本节要点列表）、`## @next`（引出下一课的问题）。
- **英文版**是同一课的完整英文重写（不是逐句翻译）：同样的结构、同样的 id / demo / 数字例子 / 图示 / 公式 / 测验（同样的题、同样的顺序）；SVG 图里的文字换成英文；英文文件里不出现中文字符（引用中文人名时例外）。

### 1.1 正文支持的 Markdown

`**加粗**`（渲染为荧光高亮）· `*斜体*`（书名、强调）· `` `代码` `` · `[文字](https://…)` · `- 列表` / `1. 有序列表`（可缩进 2 格嵌套一层）·
`> 引用` · `### 小标题` / `#### 小标题` · GFM 表格 `| a | b |` · 空行分段。行内只允许 `<sub> <sup> <kbd> <br> <mark> <small>` 标签。

- **注意单个星号**：`*` 成对出现会变成斜体。写变量 r*、P* 时一律用公式 `\(r^{*}\)`，不要写裸的 `r*`。
- **提示框（callout）**：以 `> [!TYPE] 可选标题` 开头的引用块：`KEY` 核心结论 · `EXAMPLE` 算一算 · `THINK` 想一想（问题与答案之间放一行 `> ---`，答案点开才显示）·
  `RECALL` 回顾 · `WARN` 注意 · `HISTORY` 历史 · `DEEP` 深挖一层 · `FACT` 最新现状（写明日期）· `FORMULA` 公式卡。
- **内联演示**：独占一行的 `::demo[名字]` 会把 `demos/名字.js` 挂在那个位置（主演示仍写在 front matter 的 `demo:` 里，显示在「动手玩一玩」）。
- **内联图示**：以 `<figure>` 开头、独立成段的块原样透传（块内不能有空行）：
  `<figure><svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg">…</svg><figcaption>一句话图注</figcaption></figure>`
  颜色只用 CSS 变量：`var(--ink)` 标题、`var(--muted)` 次要字、`var(--orange)`/`var(--orange-ink)`/`var(--orange-soft)`/`var(--orange-line)` 青绿强调、
  `var(--blue)`/`var(--blue-soft)` 冷色对照、`var(--green)`/`var(--green-soft)`、`var(--red)`/`var(--red-soft)`、`var(--surface-2)` 浅底、`var(--line)` 边线；
  深色底上的白字用 `fill="#fff"`。字体不用写（样式表统一成 Outfit）。`<marker id>` 等 SVG id 以本课 id 开头，避免同页冲突。图注里可以用 `\( … \)` 公式和 `**加粗**`。
  **每节 mechanics 至少一张图**，画“机制”而不是装饰：代币的一生、SPV 结构、合规闸门、预言机数据流、赎回队列、对比表。

## 2. 公式：写成真正的数学式（KaTeX）

所有公式、方程与分步计算都用 KaTeX 排版（`vendor/katex`，离线可用；`math.js` 被 app 与校验器共用，所见即所验）。**不要**把公式写成纯文本或 `代码`。

- **行内公式**：`\( … \)`，例：`\(MV = PT\)`、`\(Q_{d} = 100 - 2P\)`、`\(r^{*}\)`。
- **独立公式块**：独占一段的 `$$ … $$`（可跨多行）。多行计算用 `aligned` 对齐：

```markdown
$$
\begin{aligned}
\text{现值} &= \dfrac{\text{未来值}}{1 + \text{利率}} \\
100 &= \dfrac{105}{1.05}
\end{aligned}
$$
```

- **`$` 永远只是美元符号**：`$100` 写在正文里就是钱；公式里的美元写 `\$2.00`。行内公式只能用 `\( … \)`，不能用 `$x$`。
- 文字放进 `\text{…}`（中文也一样：`\text{净现值}`）；单字母变量保持斜体（P、Q、r、g、M、V）；缩写用 `\text{MC}` 或宏 `\NPV`、`\PV`、`\GDP`（定义在 `math.js`）。
- 符号：× → `\times`，÷ → `\div` 或 `\dfrac{}{}`，≈ → `\approx`，− → `-`，→ → `\;\rightarrow\;`，% → `\%`，½ → `\tfrac{1}{2}`，上下标 `^{2}` / `_{d}`（不要用 ² ₁ 之类的 Unicode 上下标）。
- 版面：正文栏约 660px 宽。长式子拆成多行对齐，不要让一行超出；中英两版拆法保持一致。
- 份额、净值、折现、派息这类多步计算用 `aligned` 分行对齐；资产负债表之类的“表”直接用 GFM 表格。
- **用 Edit / Write 工具改公式，别用 shell heredoc / sed**——shell 会吞掉反斜杠。

## 3. 知识卡片与超链接

- **术语小卡片**：`content/glossary.js` 里的词，在每节**首次出现**时自动加虚线下划线 + 悬浮释义。你只要在正文**自然地用上这些术语**（SPV、破产隔离、NAV、储备证明、ERC-3643、白名单……）即可。
  若用到术语表里没有的重要新词，可在 `glossary.js` 追加一条（`{ zh:{n:[…],d:"…"}, en:{n:[…],d:"…"} }`，def 内用弯引号 “ ”）。**不要改已有条目。**
- **课程交叉引用**：写成 `[[lesson-id|阶段 X.Y]]`（英文版 `[[lesson-id|Stage X.Y]]`）——显示为你写的文字，悬浮显示课名，点击跳转；
  写成 `[[lesson-id]]` 则显示“编号 + 课名”的小标签。id 必须存在于 manifest（校验器会查）。
  **多用它把知识串成网**：每节至少 3 处，至少一处回指前面、一处前指后面（尤其要前指阶段 10 的真实案例与阶段 12 的尽调清单）。

## 4. 写作风格（务必遵守）

- **既专业有深度，又用大白话和例子讲清**。每个抽象概念都配一个**具体例子**：一张 182 天国债的折现价、一只代币化基金的每日 NAV、一次 5% 年息的季度派息、一个被冻结的地址。
- 直觉版要让**零基础**也能懂；深入原理可以上合约接口、法律结构与监管条文，但每个术语都要先说“它在说什么”。
- **事实要准**：产品名、发行方、链、标准编号（ERC-3643、ERC-4626）、法规名称与年份（GENIUS 法案、MiCA、Howey 测试）要对；时间敏感的数字写明“截至 2026 年”。
- 多用 **加粗** 标出关键结论；列表化、口语化；避免空话套话。
- **平衡与诚实**：代币化解决的是记录、结算与可编程问题，不解决信任问题——每节都别把它说成万能药；失败案例要写清楚输在哪一层。
- 不构成投资、法律或税务建议；讲产品时只讲结构、机制与风险。

## 5. 演示 = `demos/<name>.js`，默认导出 `mount(root, lang)`

- 双语：`const en = lang === "en"; const T = (zh, e) => (en ? e : zh);` 然后所有可见文案都走 `T()`。
- 需要在演示里显示公式时：`import { tex } from "../math.js";` 然后 ``tex(String.raw`\frac{a}{b}`, true)``（与课文同一套 KaTeX）。
- 只用 `styles.css` 里已有的类：`.demo`、`.demo-head`、`.demo-block`、`.demo-label`、`.demo-row`、`.demo-grid`、`.demo-grid-3`、`.demo-slider`、`.demo-seg`（`button.on`）、`.demo-btn`（`.active`）、`.demo-btns`、`.demo-out`、`.demo-log`（`.ok/.bad/.warn`）、`.demo-tip`、`.demo-meta`、`.demo-bar`、`.stat-row/.stat`（`.k/.v`，`.v.pos/.neg/.acc`）、`.bar2`（`.lab/.track/.fill/.val`）、`.cmp/.cmp-3/.cmp-cell`（`.hl/.cold`）、`.scn/.scn-q/.scn-meta`、`.pill`（`.ok/.bad`）、`.stages/.stage-bar`（`.lab/.track/.fill/.fill.ghost/.val`）、`.person`（`.yr`）、`.tl/.tl-item`（`.when`）、`.strip/.strip-cell`、`.chart`、`.done-banner`。需要新类就加到 styles.css 末尾，别改旧类。
- 演示要**真算**、可交互（滑块/按钮/分段切换），并给一句 `.demo-tip` 点出“看什么”。演示的 DOM id 用本演示专属前缀（如 `vs-`），避免与页面其它元素冲突。
- 共享引擎（如果以后需要）文件名以 `_` 开头，不会被当作课程演示直接加载；仓库根目录的 `.nojekyll` 让 GitHub Pages 正常发布这类文件。
- 演示是**动手的沙盘**：代币生命周期、合规闸门、金库份额计算、NAV 喂价、储备证明、AMM 定价、赎回挤兑、尽调清单……让读者动手改参数看结论怎么变。

## 6. 缓存（开发时）

改了 `content/lessons/` 或 `demos/` 后，把 `app.js` 里的 `const V` +1；改 `app.js` / `styles.css` 后把 `index.html` 里对应的 `?v=` +1；
改 `manifest.js` / `glossary.js` 后把 `app.js` 顶部对应 import 的 `?v=` 与 `index.html` 的 `app.js?v=` 一起 +1。

## 7. 质量自检

先跑 `node tools/check.mjs <lesson-id>`（不带 id = 全课程）：它检查 front matter、标题与 manifest 一致、区块齐全、测验格式与中英一致、
`[[链接]]` 目标存在、`<figure>` 内无空行、演示能 import，并用与网页相同的 KaTeX **逐个排版检查每个公式**。必须 0 个 ✗。然后人工核对：

- [ ] 七个区块齐全（hook、直觉、原理、类比、误解、自测、延伸），与范例深度相当。
- [ ] 时间敏感的事实写明“截至 2026 年”，没有编造的精确数字。
- [ ] intuition 结尾的「拆成 N 块」列表与 mechanics 的 ### 小标题一一对应。
- [ ] 至少 3 处 `[[…]]` 交叉引用；自然用上若干术语表词。
- [ ] mechanics 至少一张内联 SVG 图，颜色只用 CSS 变量；英文版的 SVG 文字是英文。
- [ ] 每个计算都是 KaTeX 公式，桌面宽度下不溢出正文栏。
- [ ] 演示能跑、真算、双语、用既有 CSS 类，且有 `.demo-tip`；`export default function mount(root, lang)`。
- [ ] 数字例子正确；产品名、标准编号、法规名称与年份正确。
- [ ] 在浏览器里打开这一课（`launch.bat` 或 `python -m http.server 8785`），中英各看一遍。
