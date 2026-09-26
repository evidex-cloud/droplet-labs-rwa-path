---
id: case-usyc
prereqs: case-buidl, stablecoin-regulation
demo: usyc-split
---

# Circle USYC: Yield Next to the Payment Dollar

## @hook
GENIUS forbids payment stablecoins from paying yield to holders, so Circle splits the stack: USDC stays the cash rail (no yield to the holder); USYC is Hashnote’s tokenized money-market fund share that earns Treasury-world yield. Same brand, opposite legal species — calling USYC “yield-bearing USDC” walks the [[stablecoin-regulation|Stage 4.4]] fork the wrong way. Dashboard ranks move (some secondary prints put USYC around $2.9–3B near March 2026 and briefly ahead of BUIDL on some tables); rank is not legal identity.

## @intuition
Last lesson, BUIDL was BlackRock putting a money-market-style fund register on-chain. This lesson changes the issuer and watches **Circle** answer the same legal question.

The **GENIUS Act**, signed July 2025, nails the “payment stablecoin” as **1:1 HQLA, monthly disclosure, no yield to holders** ([[stablecoin-regulation|Stage 4.4]]). Circle’s flagship **USDC** cannot rebate T-bill income if it wants to remain a global payment dollar. Demand did not vanish — on-chain treasuries still want short-Treasury yield. Circle’s answer is not a quiet coupon on USDC. It is a second product: **USYC**, a Circle / Hashnote **tokenized money-market fund**.

The through-line is one sentence: **the payment dollar and the yield dollar must live apart; USYC is the yield dollar, not “USDC with interest.”**

**This lesson in five parts:**

- **① The legal fork — why USDC cannot pay yield**
- **② What USYC is — a tokenized MMF, not a stablecoin**
- **③ Versus BUIDL — same yield family, different issuer and pipes**
- **④ Size and rank — dashboards move; identity does not**
- **⑤ Eligibility and use — KYC, collateral, no invented TVL**

## @mechanics
### ① The legal fork: why USDC cannot pay yield

[[stablecoin-regulation|Stage 4.4]] already drew the cage: a permitted payment-stablecoin issuer **may not pay holders any form of interest or yield**. Legislators are not allergic to yield; a yielding digital dollar would function as a bank deposit or a money-market fund and hollow out those statutes.

Circle therefore faces a product-design fork:

- Pay yield **on USDC** → **illegal** under GENIUS (the payment-stablecoin path).
- Put the yield inside a **1940-Act (or equivalent) money-market fund share** → yield is allowed, but you take securities law: disclosure, eligibility, KYC, transfer limits.

In February 2026 the OCC discussed an **NPRM** that would extend the yield ban through **affiliates and distributors**. Label it clearly: **proposed, not enacted.** This course does not treat an NPRM as law.

<figure>
<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<defs><marker id="usyc-arr-en" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--orange-line)"/></marker></defs>
<rect x="200" y="12" width="240" height="44" rx="10" fill="var(--surface-2)" stroke="var(--line)"/>
<text x="320" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Dollar demand at Circle</text>
<text x="320" y="48" text-anchor="middle" font-size="10" fill="var(--muted)">Pay vs yield — the GENIUS fork</text>
<line x1="260" y1="56" x2="150" y2="100" stroke="var(--orange-line)" stroke-width="1.5" marker-end="url(#usyc-arr-en)"/>
<line x1="380" y1="56" x2="490" y2="100" stroke="var(--orange-line)" stroke-width="1.5" marker-end="url(#usyc-arr-en)"/>
<rect x="20" y="108" width="250" height="110" rx="10" fill="var(--green-soft)" stroke="var(--line)"/>
<text x="145" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">USDC · payment dollar</text>
<text x="145" y="152" text-anchor="middle" font-size="10" fill="var(--muted)">GENIUS-style payment stablecoin</text>
<text x="145" y="170" text-anchor="middle" font-size="10" fill="var(--muted)">No yield to the holder</text>
<text x="145" y="188" text-anchor="middle" font-size="10" fill="var(--muted)">Cash rail · freely transferable</text>
<rect x="370" y="108" width="250" height="110" rx="10" fill="var(--orange-soft)" stroke="var(--orange-line)"/>
<text x="495" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="var(--orange-ink)">USYC · yield dollar</text>
<text x="495" y="152" text-anchor="middle" font-size="10" fill="var(--muted)">Tokenized MMF / security</text>
<text x="495" y="170" text-anchor="middle" font-size="10" fill="var(--muted)">Yield to the holder</text>
<text x="495" y="188" text-anchor="middle" font-size="10" fill="var(--muted)">Eligibility · KYC · not “yield USDC”</text>
</svg>
</figure>

### ② What USYC is: a tokenized MMF, not a stablecoin

Public product narrative (Circle / Hashnote; always defer to offering docs): **USYC is a tokenized money-market fund share**. The portfolio is short, high-quality debt (Treasuries/repo-class). Holders who are allowed in receive **fund yield**. It may share Circle’s front door with USDC, but:

- USDC = a **payment claim** on Circle (stablecoin);
- USYC = a **receipt for a fund share** (security/fund).

Redemption, NAV, investor gates, transfer limits — read them as **fund/securities**, not as a stablecoin. [[funds-nav|Stages 3.3]], 7, and 9.4 all apply.

### ③ Versus BUIDL: same yield family, different pipes

Both eat **short US Treasury-world yield** (the coupon is the short rate **at the snapshot**, not a permanent 4–5%). The split is issuer, brand, and distribution:

- **BUIDL**: BlackRock manager, BVI fund, Securitize transfer agent, BNY Mellon custody, QP / ~$5M minimum ([[case-buidl|Stage 10.1]]).
- **USYC**: Circle / Hashnote tokenized-MMF path, aimed at institutions and venues already on Circle rails — **distribution** is the competitive variable, not a more magical chain.

Ondo’s OUSG/USDY and Franklin **BENJI** remain named peers ([[case-ondo|Stage 10.3]]). OUSG may hold BUIDL — do not add wrapper layers into a fake “new Treasury” AUM.

### ④ Size and rank: dashboards move

**Do not freeze an eternal #1.**

- 2025 course snapshot: tokenized Treasuries/MMFs on the order of **$7–8B**; BUIDL on the order of **$2–3B**.
- Mid-2026 secondary prints: the category is often cited around **$14.8–16B** (CoinChange “$14.8B by June 2026”; Spark/press ~$15–16B) — a **range**, not a blended fake exact; verify on [rwa.xyz](https://app.rwa.xyz).
- USYC: secondary reports of **~$2.9–3B around March 2026**, **briefly ahead of BUIDL on some dashboards**. Write it as “some dashboards, date X, ranks move.”
- BUIDL mid-2026 secondary **~$2.5–2.9B** — still the same order as the 2025 $2–3B print.

BlackRock AUM is a **live figure**. Do not freeze “$10 trillion.”

### ⑤ Eligibility, collateral, no invented TVL

USYC is still a **gated fund product**: KYC, transfer limits, likely accredited/QP-style gates — the opposite of “anyone can hold a stablecoin.” Some venues accept tokenized Treasury/MMF shares as **margin/collateral**. That is a **use-case**, not a TVL you may invent. No primary source, no locked-amount number.

Takeaway: **GENIUS stripped yield off the payment stablecoin; Circle keeps USDC as cash and USYC as Treasury-fund yield — read the docs, the gates, and the dashboard date; never stack the two tokens into one.**

## @analogy
Think of Circle as a bank branch with a **teller window** and a **wealth desk**.

The teller (USDC) only moves cash: what you put in, you take out at par. The law says the teller **may not** drop T-bill interest into your checking account. The wealth desk (USYC) sells money-market fund shares: risk disclosure, identity checks, yield in the share, redemptions on fund rules.

Customers always ask: “Can checking pay fund yield?” GENIUS says no. Take the two signs down and merge the products, and the examiner does not see innovation — they see unlicensed deposit-taking or an unregistered security.

## @misconceptions
- “USYC is just USDC that pays interest.” —— No. USDC is a payment stablecoin (GENIUS: no yield to holders); USYC is a tokenized MMF share (security/fund). Adjacent brands, opposite legal species.
- “GENIUS will wink at a small coupon on USDC.” —— The statute bars permitted payment-stablecoin issuers from paying holders. Yield for users requires a securities/fund track.
- “USYC has permanently overtaken BUIDL.” —— Some dashboards ranked it ahead on some dates. Ranks move. Check rwa.xyz and issuer disclosures; do not freeze a secondary snapshot.
- “Circle has a US GENIUS license, so Tether does too.” —— This course does not claim Tether holds a US GENIUS license. Tether declining MiCA vs Circle’s French e-money license is a jurisdiction choice, not US-license equivalence.
- “USYC as margin means its TVL equals collateral locked.” —— Collateral is a use-case. Do not invent a lockup number. Size the fund share / dashboard, and date it.

## @quiz
1. Under GENIUS, why can Circle not rebate T-bill interest to USDC holders?
   - [ ] T-bill yields are too low to bother
   - [x] A permitted payment-stablecoin issuer may not pay holders interest or yield — paying it would turn the token into a deposit/fund
   - [ ] The SEC requires ERC-3643
   - [ ] USDC has no reserves
   > [[stablecoin-regulation|Stage 4.4]]: the interest ban splits payment tools from securities. Holder yield lives on products like USYC.

2. What is USYC, legally, at the accurate level of this course?
   - [ ] A payment stablecoin — GENIUS-compliant yielding dollars
   - [x] A tokenized money-market fund share (security/fund product), not a payment stablecoin
   - [ ] An unreserved algorithmic stablecoin
   - [ ] A reissue of BlackRock BUIDL
   > The Circle/Hashnote path tokenizes MMF shares. KYC and eligibility are fund rules, not stablecoin rules.

3. Which statement about 2026 USYC vs BUIDL size is accurate?
   - [ ] USYC is legally permanent #1; no need to check again
   - [x] Secondary sources cite ~$2.9–3B for USYC around March 2026, briefly ahead of BUIDL on some dashboards; ranks move — verify rwa.xyz and disclosures
   - [ ] The two sum to exactly $100B
   - [ ] BUIDL has been wound down
   > Accuracy rule: range + date + source; on conflicting prints, show a range, do not blend.

4. How should the course label the OCC’s February 2026 move to extend the yield ban via affiliates/distributors?
   - [ ] Signed law, same force as GENIUS
   - [x] NPRM / proposed rule, not enacted
   - [ ] An SEC innovation exemption already adopted
   - [ ] An SFC licensing condition in Hong Kong
   > Proposed is not enacted. Treating an NPRM as law is an invention this course refuses.

5. The most important sameness and difference between USYC and BUIDL?
   - [ ] Same: both payment stablecoins; different: color
   - [x] Same: both pass short-Treasury-world yield to eligible holders; different: issuer, brand, and distribution (Circle/Hashnote vs BlackRock/Securitize)
   - [ ] Same: no KYC; different: chain
   - [ ] Same: both GENIUS payment tools; different: fees
   > Yield family is shared; both sit on the fund/securities side. Issuer and pipes are the competitive variables.

## @further
- [Circle (USDC and product lineup)](https://www.circle.com)
- [rwa.xyz — tokenized Treasuries/funds (verify ranges)](https://app.rwa.xyz)
- [GENIUS Act text (Congress.gov)](https://www.congress.gov/bill/119th-congress/senate-bill/1582)
