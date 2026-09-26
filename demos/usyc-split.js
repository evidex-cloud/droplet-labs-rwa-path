// Interactive demo: GENIUS fork — pay yield on USDC? illegal vs move yield into an MMF token.
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  const cards = {
    illegal: {
      title: T("分叉 A · 在 USDC 上付息", "Fork A · Pay yield on USDC"),
      badge: T("GENIUS 下不合法", "Illegal under GENIUS"),
      body: T(
        "支付稳定币必须 1:1 HQLA、月度披露，且<strong>不得向持有人付息</strong>。把国债票息塞进 USDC 余额，等于把支付工具做成存款/货币基金，绕开银行法与证券法。OCC 2026 年 2 月 NPRM 还讨论把禁令延伸到关联方/分销渠道——那是<strong>拟议，不是已立法</strong>。",
        "A payment stablecoin must be 1:1 HQLA, monthly-disclosed, and <strong>must not pay holders</strong>. Dropping T-bill income into USDC balances turns the payment tool into a deposit/MMF and sidesteps banking and securities law. The OCC’s Feb 2026 NPRM discusses extending the ban through affiliates/distributors — <strong>proposed, not enacted</strong>."
      ),
    },
    legal: {
      title: T("分叉 B · 把收益放进基金代币", "Fork B · Move yield into a fund token"),
      badge: T("证券法 / MMF 轨道", "Securities / MMF track"),
      body: T(
        "<strong>USYC</strong> 是 Circle/Hashnote 的代币化货币市场基金份额：收益归合格持有人，但要 KYC、资格与转让限制。它与 BUIDL、BENJI、Ondo 同属“收益美元”，不是“生息 USDC”。排名以仪表盘日期为准，核 rwa.xyz。",
        "<strong>USYC</strong> is Circle/Hashnote’s tokenized MMF share: yield to eligible holders, with KYC, eligibility, and transfer limits. It sits with BUIDL, BENJI, and Ondo in the “yield dollar” species — not “yielding USDC.” Rank is dashboard-dated; verify rwa.xyz."
      ),
    },
  };

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("⚖️ 要不要给 USDC 付息？", "⚖️ Pay yield on USDC?")}</div>
      <div class="demo-label">${T("点一个按钮，看 GENIUS 把产品劈成哪一条轨道。", "Hit a button to see which rail GENIUS forces.")}</div>
      <div class="demo-btns" id="usyc-btns">
        <button class="demo-btn" data-k="illegal">${T("给 USDC 付息？", "Pay yield on USDC?")}</button>
        <button class="demo-btn" data-k="legal">${T("把收益放进 USYC", "Put yield in USYC")}</button>
      </div>
      <div id="usyc-card" class="demo-block" style="margin-top:10px"></div>
      <p class="demo-tip">${T("支付美元（USDC）与收益美元（USYC）必须分家。品牌可以相邻，法律物种不行。", "The payment dollar (USDC) and the yield dollar (USYC) must live apart. Brands may sit next to each other; legal species may not.")}</p>
    </div>`;

  const card = root.querySelector("#usyc-card");
  function show(k) {
    root.querySelectorAll("[data-k]").forEach((b) => b.classList.toggle("active", b.dataset.k === k));
    const c = cards[k];
    const bad = k === "illegal";
    card.innerHTML = `
      <div style="border:1px solid ${bad ? "var(--line)" : "var(--orange-line)"};border-radius:10px;padding:12px 14px;background:${bad ? "var(--red-soft)" : "var(--orange-soft)"}">
        <div style="font-weight:700;color:var(--ink)">${c.title}</div>
        <div style="margin-top:4px;font-size:.85em;color:${bad ? "var(--red)" : "var(--orange-ink)"}">${c.badge}</div>
        <div style="margin-top:8px;color:var(--ink);font-size:.92em;line-height:1.45">${c.body}</div>
      </div>`;
  }
  root.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => show(b.dataset.k)));
  show("legal");
}
