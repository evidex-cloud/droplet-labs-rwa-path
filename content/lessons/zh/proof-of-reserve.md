---
id: proof-of-reserve
prereqs: reserves-attestation, oracle-problem
demo: por-monitor
---

# 储备证明：让“钱还在”变成可机读的事实

## @hook
[[reserves-attestation|阶段 4.2]] 的月度鉴证报告是一份给人看的 PDF；储备证明（Proof of Reserve, PoR）把它升级成一条给合约看的持续喂送——储备数字定期上链，任何人随时核对“\(\text{储备} \ge \text{代币供应量}\)”。真正的杀手锏不是“看见”，而是“执行”：把铸币函数和储备喂送焊在一起，储备不够就拒绝铸造——PDF 拦不住一次超发，喂送可以。但也要看清边界：PoR 证明“余额存在”，证明不了“余额没被抵押给别人”。

## @intuition
回想[[reserves-attestation|阶段 4.2]] 的场景：稳定币发行商每月请会计师事务所出一份**鉴证报告**——“截至某月某日，储备为 X 美元”。这套安排有三个天生软肋。**它是快照**：报告说的是月底那一天，月中储备去哪儿了没人知道（历史上真出过“报告日前一天把钱借回来充数”的操作）。**它是给人看的**：PDF 躺在官网上，你的智能合约读不懂它，链上世界对它毫无反应。**它是事后的**：等报告揭穿问题，超发早就发生了。

现在换一个思路。如果储备数字不是每月印在纸上，而是**每天（甚至每小时）由数据源直接签名、经预言机写到链上**呢？这时会发生两件质变的事。

第一，**核对从“人工季度性”变成“机器持续性”**。任何人、任何合约，随时能读到最新的储备数与代币总供应量，做一道小学除法：\(\text{储备} \div \text{供应} \ge 100\%\)？这道题从此有了实时答案。

第二——真正的飞跃——**核对可以变成执行**。既然铸币是一个链上函数（[[stablecoin-anatomy|阶段 4.1]]），而储备数现在也在链上，那就可以在铸币函数里写一行：“若铸造后供应量超过储备，**拒绝执行**。”想超发？交易直接 revert。一份 PDF 永远拦不住键盘上的一次超发，一条喂送加一行 require 可以。这就是从“透明度”到“断路器”的升级——[[trust-bridge|阶段 1.3]] 信任阶梯上实打实的一格。

但学到这个阶段，你应该已经条件反射地问：**这条喂送本身信谁？它证明的到底是什么？**这一课的下半场，就是把 PoR 的能力边界一寸寸量清楚——会用工具的人，首先知道工具在哪里失效。

**这一节，我们拆成五块：**

- **① 从月度 PDF 到持续喂送：PoR 升级了什么**
- **② 架构与杀手锏：数据源 → 鉴证 → 喂送 → “储备不足就拒绝铸造”**
- **③ 能证明什么、不能证明什么：一张专家级对照表**
- **④ 跨链褶皱：一份资产、七条链，供应量怎么对账**
- **⑤ 真实部署与信任阶梯上的位置**

## @mechanics
### ① 从月度 PDF 到持续喂送：PoR 升级了什么

**储备证明（Proof of Reserve, PoR）**的定义：一套**持续、自动化、链上可读**的机制，证明某个代币化资产的储备满足“\(\text{储备} \ge \text{负债}\)（即代币总供应量）”。和[[reserves-attestation|阶段 4.2]] 的鉴证报告逐项对比：

- **频率**：月度/季度快照 → 每日甚至每次心跳更新（[[nav-feeds|阶段 8.2]] 的心跳与偏差机制直接复用到这里）。
- **读者**：人（投资者、监管）→ 机器（任何智能合约可直接读数）。
- **反应速度**：出报告才知道 → 下一次更新就暴露，且可触发自动响应。
- **防作弊窗口**：“报告日前粉饰”有一个月的操作空间 → 高频观察把窗口压缩到小时级，粉饰成本急剧上升。

注意 PoR 没有升级的东西：**它依然依赖源头**。会计师看的银行对账单可能造假，银行 API 返回的余额同样可能造假——PoR 继承其数据源的全部信任假设（[[oracle-problem|阶段 8.1]] 的老话：垃圾进、垃圾出）。它压缩的是**时间维度**上的作弊空间，不是**源头维度**上的。

### ② 架构与杀手锏：四段管道 + 一行 require

标准 PoR 管道四段：

- **数据源**：储备躺在哪里，就从哪里读。三种形态——**托管行/银行 API**（法币储备，如稳定币的银行账户）、**基金管理人报告**（国债类，复用[[nav-feeds|阶段 8.2]] 的 NAV 管道）、**链上钱包直接观察**（储备本身是加密资产时最干净：不需要任何人声明，节点自己数）。
- **鉴证者（attestor）**：谁去读、谁签名。可以是审计/鉴证机构定期取数签发，也可以是预言机网络的多个节点各自去拉数据源、聚合上链（Chainlink PoR 的模型）。
- **链上 PoR 喂送**：存 `(储备数额, 时间戳)`，任何合约可读——到这里为止是“透明度”。
- **执行逻辑**：这是真正的创新。把喂送接进代币合约的铸币路径，业内叫 **secured mint**（受保护铸造）：

> `function mint(to, amount):`
> `  (reserves, updatedAt) = porFeed.latestData()`
> `  require(now - updatedAt < maxAge)         // 喂送不过期`
> `  require(totalSupply + amount <= reserves) // 铸后仍全额背书`
> `  _mint(to, amount)`

两行 require，性质全变：储备证明从“事后新闻”变成**“事前闸门”**。发行方内部人员想违规多铸、私钥被盗想恶意增发、跨链桥想凭空放大供应——只要储备数字没跟上，交易统统 revert。同理还能给**赎回/销毁**方向装闸：储备率跌破阈值时自动暂停铸造、只允许赎回，即**断路器（circuit breaker）**模式。

<figure>
<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="proof-of-reserve-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="var(--orange-line)"/></marker>
  </defs>
  <rect x="12" y="24" width="130" height="58" rx="8" fill="var(--surface-2)" stroke="var(--line)"/>
  <text x="77" y="46" text-anchor="middle" font-size="11" fill="var(--ink)" font-weight="700">数据源</text>
  <text x="77" y="62" text-anchor="middle" font-size="9" fill="var(--muted)">托管行 API / 管理人</text>
  <text x="77" y="74" text-anchor="middle" font-size="9" fill="var(--muted)">/ 链上钱包</text>
  <rect x="182" y="24" width="130" height="58" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)"/>
  <text x="247" y="46" text-anchor="middle" font-size="11" fill="var(--orange-ink)" font-weight="700">鉴证者</text>
  <text x="247" y="62" text-anchor="middle" font-size="9" fill="var(--orange-ink)">取数 · 签名</text>
  <text x="247" y="74" text-anchor="middle" font-size="9" fill="var(--orange-ink)">审计所 / 预言机节点</text>
  <rect x="352" y="24" width="130" height="58" rx="8" fill="var(--green-soft)" stroke="var(--line)"/>
  <text x="417" y="46" text-anchor="middle" font-size="11" fill="var(--ink)" font-weight="700">PoR 喂送</text>
  <text x="417" y="62" text-anchor="middle" font-size="9" fill="var(--muted)">(储备 $102.3M,</text>
  <text x="417" y="74" text-anchor="middle" font-size="9" fill="var(--muted)">2 小时前)</text>
  <rect x="522" y="24" width="106" height="58" rx="8" fill="var(--surface-2)" stroke="var(--line)"/>
  <text x="575" y="46" text-anchor="middle" font-size="11" fill="var(--ink)" font-weight="700">代币合约</text>
  <text x="575" y="64" text-anchor="middle" font-size="9" fill="var(--muted)">mint() 前先查喂送</text>
  <line x1="142" y1="53" x2="180" y2="53" stroke="var(--orange-line)" stroke-width="2" marker-end="url(#proof-of-reserve-arrow)"/>
  <line x1="312" y1="53" x2="350" y2="53" stroke="var(--orange-line)" stroke-width="2" marker-end="url(#proof-of-reserve-arrow)"/>
  <line x1="482" y1="53" x2="520" y2="53" stroke="var(--orange-line)" stroke-width="2" marker-end="url(#proof-of-reserve-arrow)"/>
  <rect x="120" y="120" width="400" height="76" rx="10" fill="var(--red-soft)" stroke="var(--line)"/>
  <text x="320" y="144" text-anchor="middle" font-size="11" fill="var(--ink)" font-weight="700">违规铸造尝试：supply + amount &gt; reserves</text>
  <text x="320" y="166" text-anchor="middle" font-size="12" fill="var(--red)" font-weight="700">✗ REVERT —— PDF 拦不住的，这一行拦住了</text>
  <text x="320" y="184" text-anchor="middle" font-size="9" fill="var(--muted)">secured mint：储备跟不上，铸币就执行不了</text>
  <line x1="575" y1="82" x2="420" y2="118" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#proof-of-reserve-arrow)"/>
</svg>
</figure>

### ③ 能证明什么、不能证明什么：一张专家级对照表

这是本课的专家部分。把 PoR 的能力边界列成表，每一行都值得逐字读：

<table>
<tr><th>维度</th><th>PoR 能证明 ✓</th><th>PoR 不能证明 ✗</th></tr>
<tr><td>存在性</td><td>时刻 T，被观察的账户/地址里确实有 X 数额的资产</td><td>——</td></tr>
<tr><td>比率</td><td>\(\text{储备} \div \text{代币供应量}\)，且是持续更新的</td><td>——</td></tr>
<tr><td>权属负担</td><td>——</td><td>这些资产是否已被质押/抵押给别人（encumbrance）。同一批国债完全可以在余额 API 里安然显示，同时已被拿去做了回购融资——“一女二嫁”对余额查询完全隐形</td></tr>
<tr><td>负债全貌</td><td>代币供应量这一项负债</td><td>发行方的其他负债（银行贷款、法律赔偿、关联方欠款）。\(\text{储备} \ge \text{代币供应}\) ≠ 资不抵债时你能拿回钱——破产时其他债主也在排队（阶段 5.2 的破产隔离为什么重要，就在这里）</td></tr>
<tr><td>源头诚实</td><td>——</td><td>银行 API / 托管方对账单本身可能出错或造假。PoR 完整继承数据源的信任假设（阶段 8.1）</td></tr>
<tr><td>索取权质量</td><td>——</td><td>代币持有人对这些储备有没有法律上可执行的优先索取权——这是阶段 5 整个阶段的问题，任何喂送都答不了</td></tr>
</table>

用一句行话总结：**PoR 证明的是资产端的“存在性快照流”，不是负债端的全貌，更不是法律上的索取权。**FTX 倒闭前夜，交易所们纷纷晒“储备证明”，业内立刻指出：只晒资产不晒负债的 PoR，等于只给你看钱包不给你看账单——这场论战让“PoR 的边界”成了行业常识。

### ④ 跨链褶皱：一份资产、七条链，供应量怎么对账

RWA 的现实是多链发行：BUIDL（[[case-buidl|阶段 10.1]]）已经扩展到以太坊、Solana 等**七条以上的链**；跨链桥出来的包装资产更是天然多链。这给 PoR 加了一道新数学题：**“负债端”不再是一条链上的一个数字，而是 N 条链上供应量之和，必须等于主登记册上的总份额。**

- 每条链各自有一个供应量：\(\text{supply}_{\text{eth}} + \text{supply}_{\text{sol}} + \cdots = \text{主register总额}\)——这个等式没人盯着，就会出事：桥被黑、某条链上被违规增发，其他链毫无感知。
- 解决方案是把 PoR 反过来用：不只喂“储备有多少”，还喂**“各链供应量有多少”**，在每条链上核对全局等式。跨链消息协议（如 Chainlink CCIP）把各链供应量搬运汇总，任何一条链发现全局供应超过主登记册，立即触发本链断路器。
- 记住这个视角转换：单链时代 PoR 核对“\(\text{资产} \ge \text{负债}\)”；多链时代还要核对**“负债的各个分身加起来没有超过本体”**——供应量对账本身成了一个机器问题。

### ⑤ 真实部署与信任阶梯上的位置

看几个真实世界的样本，感受 PoR 的光谱：

- **Chainlink PoR 喂送**：最标准化的形态，被多类资产采用（如 Backed 的代币化证券等）。TUSD 曾是知名用例——它的 PoR 喂送一度显示储备数据异常、引发市场紧张，这个尴尬时刻恰恰是双刃剑的完美展示：**公开喂送让问题被看见了**（PDF 时代根本没人会知道），但也说明喂送只能转述源头给它的数字。
- **Ondo USDY**（[[case-ondo|阶段 10.3]]）：定期公开抵押品报告并接入储备监控——一只生息票据把“超额抵押率”做成可查数字。
- **PAXG 的金条清单**（[[case-gold|阶段 10.6]]）：Paxos 公开每根金条的序列号，持有人可查自己代币对应哪根伦敦金库里的金条——一种“手工艺版 PoR”：机读性弱，但颗粒度直达实物。
- **BUIDL 类代币化基金**：管理人 NAV 喂送（[[nav-feeds|阶段 8.2]]）+ 托管行持仓报告，本质是 PoR 在证券世界的等价物。

最后把 PoR 放回[[trust-bridge|阶段 1.3]] 的信任阶梯上。它完成的升级是：从**“信任季度 PDF”**升到**“信任源头，但持续验证”**——作弊窗口从月压缩到小时，且验证结果可以直接接成执行闸门。这是实打实的一格，但**不是顶峰**：源头诚实、权属负担、法律索取权三个问题原封不动地留在链下，还是要靠托管结构、审计与法律包装（[[reserves-attestation|阶段 4.2]]、[[token-vs-claim|阶段 5]]）去答。把[[reserves-attestation|阶段 4.2]] 的五问清单拿出来对照：PoR 漂亮地回答了“**多久核对一次**”这一问，对“**储备有没有被抵押出去**”这一问则完全沉默。

这一节你只要带走一句话：**PoR 管住了“偷偷增发”——储备跟不上，铸币就执行不了；但它管不住“一女二嫁”——知道工具的边界，才算会用工具。**

## @analogy
把代币发行方想成一家寄存行李的仓库：你存一件行李，它发你一张凭条，凭条总数应该永远等于库里的行李数。

**月度鉴证**（[[reserves-attestation|阶段 4.2]]）像每月请一位公证人来仓库数一次行李，数完贴张告示：“上月末，行李 1000 件，凭条 1000 张。”有用，但告示说的是上月末——月中仓库有没有偷偷多发凭条、行李有没有被搬走过，公证人不知道，你更不知道。

**PoR** 是在仓库里装了一台联网的自动盘点机，每小时把库存数广播到公告屏上，全城可见。更妙的是，**发凭条的打印机被接到了盘点机上**：库存 1000 件时想打第 1001 张凭条，打印机直接卡死不动——这就是 secured mint。想超发凭条？先真的往仓库里搬行李。

但盘点机有两只天生的盲眼。**它数得出行李在架子上，看不出行李上贴着别人的封条**——仓库老板完全可以把 500 件行李抵押给银行换贷款，行李一件没动，盘点机报数依旧漂亮，可真到挤兑那天，银行会先于你把行李拖走（权属负担）。**它信任自己的传感器**——如果老板在传感器上动了手脚，屏幕上的数字再实时也是假的（源头诚实）。所以看到公告屏，你该高兴——但别忘了问：封条谁查？传感器谁校准？这两问的答案，在法律文件和审计报告里，不在屏幕上。

## @misconceptions
- “有 PoR = 储备安全，可以放心买。” —— PoR 只证明被观察账户在时刻 T 有 X 数额资产，以及储备/供应比率。它不证明资产没被抵押（encumbrance）、不证明发行方没有其他负债、不证明你对储备有法律优先索取权。它是尽调清单上的一项，不是全部。
- “PoR 喂送显示 102%，说明我赎回时一定能拿回全款。” —— \(\text{储备} \ge \text{代币供应}\) ≠ 破产时你排在最前面。若发行方另有债务、或储备已被质押，清算时其他债权人一样分蛋糕。能不能优先拿回，取决于[[token-vs-claim|阶段 5]] 的法律结构（破产隔离 SPV、信托），不取决于喂送数字。
- “PoR 比审计弱，只是营销噱头。” —— 方向反了，两者不可互相替代。审计/鉴证覆盖面广（能查负债、权属、内部控制）但频率低；PoR 覆盖面窄（只有余额）但持续且可机读、可接执行闸门。成熟产品两个都要：审计管深度，PoR 管频率。
- “接了 secured mint，超发就绝对不可能了。” —— 它挡住的是“储备数字没跟上时的铸造”。若数据源本身被操纵（银行 API 造假、托管方虚报），喂送会如实转述假数字，闸门照常放行。PoR 继承数据源的信任假设——这正是[[oracle-problem|阶段 8.1]] 预言机问题的又一次现身。
- “多链部署下，各链自己核对自己的储备就够了。” —— 不够。负债端是各链供应量之和，必须与主登记册对账。否则某条链或跨链桥被违规增发，其他链毫无感知。多链 PoR 要喂的不只是储备数，还有各链供应量的全局核对。

## @quiz
1. PoR 相比月度鉴证报告（[[reserves-attestation|阶段 4.2]]），最本质的升级是什么？
   - [ ] PoR 由更权威的机构签发
   - [x] 从“人读的低频快照”变成“机器可读的持续喂送”，且能接入铸币函数变成事前闸门——储备不足时铸造直接 revert
   - [ ] PoR 在法律上效力更强
   - [ ] PoR 不需要信任任何人
   > 频率（月→小时）与读者（人→合约）的双重升级，使核对能变成执行：PDF 拦不住超发，require(supply + amount <= reserves) 可以。

2. 发行方把储备中一半的国债拿去做回购融资（质押给交易对手），PoR 喂送会怎样？
   - [ ] 立即显示储备减半并触发断路器
   - [ ] 显示轻微下降
   - [x] 大概率毫无变化——余额查询看不见权属负担（encumbrance），资产仍在账户里，只是已经“名花有主”
   - [ ] 喂送会自动标记这批资产
   > 双重质押对余额 API 完全隐形——这是 PoR 最重要的盲区。查权属负担要靠审计、托管协议与法律文件，不靠喂送。

3. “secured mint”模式的核心机制是？
   - [ ] 铸币需要多重签名
   - [x] 铸币函数先读 PoR 喂送，要求喂送未过期且\(\text{铸后总供应} \le \text{储备}\)，否则交易 revert
   - [ ] 铸币只能由监管机构执行
   - [ ] 每次铸币自动通知审计师
   > 两行 require 把透明度变成执行力：违规增发、盗铸、桥上凭空放大供应，只要储备数字没跟上就统统失败。

4. FTX 事件后，业内对交易所晒“储备证明”的核心批评是？
   - [ ] 更新频率不够高
   - [x] 只展示资产端不展示负债端——只给你看钱包不给你看账单，储备再多也不等于资能抵债
   - [ ] 用的链不对
   - [ ] 没有请四大会计师事务所
   > PoR 证明的是资产存在性，不是负债全貌。发行方/交易所的其他债务对喂送完全不可见——这场论战让 PoR 的边界成为行业常识。

5. 一份 RWA 资产在 7 条链上发行，PoR 除了核对储备，还必须多做什么？
   - [ ] 在每条链请不同的审计师
   - [x] 把各链供应量汇总对账：所有链的 supply 之和必须等于主登记册总额，任何一条链发现超发即触发断路器
   - [ ] 只在以太坊主网做 PoR 即可
   - [ ] 禁止跨链转移
   > 多链时代负债端碎成 N 个数字，供应量对账本身成了机器问题——跨链消息协议（如 CCIP）搬运各链供应量做全局核对。

## @further
- [Chainlink：Proof of Reserve（PoR 产品页与理念）](https://chain.link/proof-of-reserve)
- [Chainlink 文档：Proof of Reserve Feeds（工程接入细节）](https://docs.chain.link/data-feeds/proof-of-reserve)
- [Paxos：PAXG 透明度页（金条序列号查询——“手工艺版 PoR”）](https://paxos.com/paxg/)
- [Ondo Finance 文档（USDY 抵押与报告机制）](https://docs.ondo.finance/)
- [a16z crypto：Proof of Reserves 的能与不能（业内讨论）](https://a16zcrypto.com/posts/article/proof-of-reserves/)
