---
id: case-usyc
prereqs: case-buidl, stablecoin-regulation
demo: usyc-split
---

# Circle USYC：支付美元旁边的收益美元

## @hook
GENIUS 禁止支付稳定币向持有人付息，于是 Circle 把产品拆成两条轨：USDC 继续当现金轨道（不付息），USYC 作为 Hashnote 代币化货币市场基金份额去吃国债收益。两者都姓 Circle，法律物种完全不同——把 USYC 叫成“会付息的 USDC”就是把[[stablecoin-regulation|阶段 4.4]] 的分叉口走反了。规模排名会在仪表盘上搬家（有的二次来源称 2026 年 3 月前后 USYC 约 29–30 亿美元、个别表上短暂超过 BUIDL），排名不是法律身份。

## @intuition
上一课的 BUIDL 是贝莱德把一只货币市场式基金的名册搬上链。这一课换发行人，看 **Circle** 怎么回答同一道法律题。

2025 年 7 月签署的 **GENIUS 法案**把“支付稳定币”钉死为：**1:1 高质量流动资产、月度披露、不得向持有人付息**（[[stablecoin-regulation|阶段 4.4]]）。Circle 的旗舰 **USDC** 要继续当全球支付美元，就不能把国债票息分给持有人。市场需求却没消失——链上金库仍想吃短期美债收益。Circle 的解法不是给 USDC 偷偷加息，而是再发一只**证券/基金产品**：**USYC**（Circle 与 Hashnote 的代币化货币市场基金）。

所以这一课的主线只有一句：**支付美元与收益美元必须分家；USYC 是那只收益美元，不是“升级版 USDC”。**

**这一节，我们拆成五块：**

- **① 法律分叉——为什么不能给 USDC 付息**
- **② USYC 是什么——代币化 MMF，不是稳定币**
- **③ 对照 BUIDL——同类收益，不同发行人与分发**
- **④ 规模与排名——仪表盘会搬家，身份不会**
- **⑤ 资格与用途——KYC、抵押品场景、别编 TVL**

## @mechanics
### ① 法律分叉：为什么不能给 USDC 付息

[[stablecoin-regulation|阶段 4.4]] 已经把笼子画清楚：获准支付稳定币发行人**不得向持有人支付任何形式的利息或收益**。原因不是“监管讨厌收益”，而是付息的数字美元在功能上会变成银行存款或货币基金，从而掏空银行法与证券法。

Circle 因此面对一道产品设计题：

- 若在 **USDC** 上向持有人付息 → 在 GENIUS 框架下**不合法**（支付稳定币路径）。
- 若把收益放进一只 **1940 年《投资公司法》世界里的货币市场基金份额**（或同等证券包装）→ 可以付息，但必须走证券法：披露、合格投资者/基金规则、KYC、转让限制。

2026 年 2 月，美国货币监理署（OCC）曾讨论以 **NPRM（拟议规则）**把付息禁令延伸到**关联方与分销渠道**——标签必须写清楚：**拟议，尚未成为生效法**。课程不把 NPRM 当成已立法。

<figure>
<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<defs><marker id="usyc-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--orange-line)"/></marker></defs>
<rect x="200" y="12" width="240" height="44" rx="10" fill="var(--surface-2)" stroke="var(--line)"/>
<text x="320" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Circle 手里的美元需求</text>
<text x="320" y="48" text-anchor="middle" font-size="10" fill="var(--muted)">支付 vs 收益——GENIUS 分叉</text>
<line x1="260" y1="56" x2="150" y2="100" stroke="var(--orange-line)" stroke-width="1.5" marker-end="url(#usyc-arr)"/>
<line x1="380" y1="56" x2="490" y2="100" stroke="var(--orange-line)" stroke-width="1.5" marker-end="url(#usyc-arr)"/>
<rect x="20" y="108" width="250" height="110" rx="10" fill="var(--green-soft)" stroke="var(--line)"/>
<text x="145" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">USDC · 支付美元</text>
<text x="145" y="152" text-anchor="middle" font-size="10" fill="var(--muted)">GENIUS 式支付稳定币</text>
<text x="145" y="170" text-anchor="middle" font-size="10" fill="var(--muted)">不向持有人付息</text>
<text x="145" y="188" text-anchor="middle" font-size="10" fill="var(--muted)">现金轨道 · 自由流通</text>
<rect x="370" y="108" width="250" height="110" rx="10" fill="var(--orange-soft)" stroke="var(--orange-line)"/>
<text x="495" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="var(--orange-ink)">USYC · 收益美元</text>
<text x="495" y="152" text-anchor="middle" font-size="10" fill="var(--muted)">代币化货币基金 / 证券</text>
<text x="495" y="170" text-anchor="middle" font-size="10" fill="var(--muted)">收益归持有人</text>
<text x="495" y="188" text-anchor="middle" font-size="10" fill="var(--muted)">资格 · KYC · 不是“生息 USDC”</text>
</svg>
</figure>

### ② USYC 是什么：代币化 MMF，不是稳定币

公开产品叙事（以 Circle / Hashnote 披露为准，细节以发行文件为准）：**USYC 是代币化的货币市场基金份额**，底层是短期高质量债务（国债/回购一类），目标是把**基金收益**交给合格持有人。它与 USDC 共享品牌与分发入口，但：

- USDC = 对 Circle 的**支付索赔**（稳定币）；
- USYC = 对一只**基金**的份额收据（证券/基金）。

赎回、NAV、合格投资者门槛、转让限制，都按**基金/证券**读，不按稳定币读。[[funds-nav|阶段 3.3]] 的 NAV、[[kyc-aml|阶段 7]] 的资格、[[redemption-peg|阶段 9.4]] 的赎回窗口，全部适用。

### ③ 对照 BUIDL：同类收益，不同发行人与分发

两边吃的都是**短期美国国债世界里的收益**（收益率是快照时的短端利率，不是永恒的 4–5%）。差别在发行人、品牌与管道：

- **BUIDL**：BlackRock 管理、BVI 基金、Securitize 过户代理、BNY Mellon 托管、QP / 约 500 万美元起投（[[case-buidl|阶段 10.1]]）。
- **USYC**：Circle / Hashnote 代币化 MMF 路径，面向已经在 Circle 轨道上的机构与平台——**分发**才是它相对 BUIDL 的真正变量，不是“更神奇的链”。

Ondo 的 OUSG/USDY、Franklin **BENJI** 仍是同一赛道的具名对手（[[case-ondo|阶段 10.3]]）。OUSG 可能持有 BUIDL 等基金份额——双层包装，不要把包装层的规模加总成“新的国债”。

### ④ 规模与排名：仪表盘会搬家

**不要背一个冻结的第一名。**

- 2025 年课程快照：代币化国债/MMF 约 **70–80 亿美元**量级；BUIDL 约 **20–30 亿美元**量级。
- 2026 年中二次来源：品类常被引为约 **148–160 亿美元**（CoinChange 称 2026 年 6 月约 148 亿；Spark/新闻约 150–160 亿）——**区间，不混合成一个假精确数**；以 [rwa.xyz](https://app.rwa.xyz) 为准核对。
- USYC：二次报道称 **2026 年 3 月前后约 29–30 亿美元**，**部分仪表盘**上短暂超过 BUIDL。写法必须是：“某仪表盘、某日期、排名会动”，不是“USYC 从此永远第一”。
- BUIDL 2026 年中二次来源大约 **25–29 亿美元**——仍与 2025 的 20–30 亿同属一个数量级。

贝莱德 AUM 是**实时数字**，不要冻成“管理着 10 万亿美元”。

### ⑤ 资格、抵押品、别编 TVL

USYC 仍是**要资格的基金产品**：KYC、转让限制、可能的合格投资者门槛——与“稳定币人人能持有”相反。部分交易场所接受代币化国债/MMF 份额作**保证金/抵押品**，这是**用例**，不是你可以写进课里的冻结 TVL。没有一级来源，就不编链上锁仓数字。

这一节你只要带走一句话：**GENIUS 把收益从支付稳定币里拆走；Circle 用 USDC 当现金、用 USYC 当国债收益——看文件，看资格，看仪表盘日期，不要把两只代币叠成一只。**

## @analogy
把 Circle 想成一家**既开收银台、又开理财柜**的银行网点。

收银台（USDC）只收付现金：你把钞票放进去，取出来还是面值，柜员依法**不能**把国债利息塞进你的活期本。理财柜（USYC）卖的是货币基金份额：要填风险揭示、核身份，利息进份额，赎回走基金规则。

客人常问：“能不能活期也给我理财收益？” GENIUS 的回答是：不能。你若把两个窗口的牌子摘下来混成一个产品，监管看到的不是创新，是无照吸收存款或无照发行证券。

## @misconceptions
- “USYC 就是会付息的 USDC。” —— 不是。USDC 是支付稳定币（GENIUS：不向持有人付息）；USYC 是代币化货币基金份额（证券/基金）。品牌相邻，法律物种相反。
- “给 USDC 持有人分一点国债利息，GENIUS 会默许。” —— 法案禁止获准支付稳定币发行人向持有人付息。要把收益给用户，必须换一条证券法/基金产品轨道。
- “USYC 已经永远超过 BUIDL，是新的第一。” —— 部分仪表盘在某个日期上排过名；排名会动。核对 rwa.xyz 与发行方披露，不要把二次快照冻成教条。
- “Circle 有美国 GENIUS 牌照，所以 Tether 也有。” —— 课程不声称 Tether 持有美国 GENIUS 牌照。Tether 拒绝 MiCA 授权、Circle 持有法国电子货币牌照，是已经教过的辖区选择，不是美国牌照对等。
- “场上拿 USYC 做保证金，所以它的 TVL 等于抵押余额。” —— 抵押是用例。没有一级来源就不要编锁定金额；规模看基金份额/仪表盘，并标注日期。

## @quiz
1. GENIUS 法案下，Circle 为什么不能直接给 USDC 持有人付国债利息？
   - [ ] 因为国债利息太低，不值得
   - [x] 获准支付稳定币发行人不得向持有人支付利息或收益——付息会把稳定币变成存款/基金
   - [ ] 因为 SEC 指定必须用 ERC-3643
   - [ ] 因为 USDC 没有储备
   > [[stablecoin-regulation|阶段 4.4]]：付息禁令把支付工具与证券劈开。收益要给持有人，就走 USYC 这类基金/证券包装。

2. USYC 在法律上最准确的身份是？
   - [ ] 支付稳定币，GENIUS 合规的生息美元
   - [x] 代币化货币市场基金份额（证券/基金产品），不是支付稳定币
   - [ ] 无储备算法稳定币
   - [ ] 贝莱德 BUIDL 的再发行
   > Circle/Hashnote 路径是把 MMF 份额代币化。KYC 与资格规则跟稳定币不是同一套。

3. 关于 2026 年 USYC 与 BUIDL 的规模，正确说法是？
   - [ ] USYC 已法定成为永久第一，无需再查
   - [x] 二次来源称 2026 年 3 月前后 USYC 约 29–30 亿美元，部分仪表盘短暂超过 BUIDL；排名会动，以 rwa.xyz 与披露为准
   - [ ] 两者合计正好 1000 亿美元
   - [ ] BUIDL 已清盘
   > 准确纪律：区间 + 日期 + 来源；冲突时给范围，不捏一个假精确数。

4. OCC 2026 年 2 月关于把付息禁令延伸到关联方/分销渠道的动作，课程应如何标注？
   - [ ] 已签署成为法律，与 GENIUS 同等效力
   - [x] NPRM / 拟议规则，尚未成为生效法
   - [ ] SEC 已通过的创新豁免
   - [ ] 香港 SFC 的牌照条件
   > 拟议不是立法。把 NPRM 写成已生效，是本课明确禁止的发明。

5. USYC 与 BUIDL 最重要的相同点与不同点？
   - [ ] 相同：都是支付稳定币；不同：颜色
   - [x] 相同：都把短期国债世界的收益给合格持有人；不同：发行人、品牌与分发管道（Circle/Hashnote vs BlackRock/Securitize）
   - [ ] 相同：都无 KYC；不同：链
   - [ ] 相同：都是 GENIUS 支付工具；不同：费率
   > 收益同类，法律包装都是基金/证券侧；分发与发行人是竞争变量。

## @further
- [Circle 官网（USDC 与产品线入口）](https://www.circle.com)
- [rwa.xyz：代币化国债/基金规模（核对本课区间）](https://app.rwa.xyz)
- [GENIUS Act 法案文本（美国国会）](https://www.congress.gov/bill/119th-congress/senate-bill/1582)
