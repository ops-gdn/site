---
number: 2
date: 2026-12-04
title: "The questions they should have asked"
subject: "What senators asked Nvidia's Jensen Huang on December 3, where the questions missed how chips and export controls work, and the questions that would have landed"
prepared_for: "Anyone who watched the hearing and wondered whether the people writing the rules understand the hardware"
topic: "Export controls / AI hardware"
venue: "Senate Banking Committee"
stamp: "Plain language"
headline: "23 senators. Three hours."
headline_em: "Nobody asked for the number the law runs on."
dek: >-
  Jensen Huang answered questions for about three hours. The strongest moments came when senators asked
  **how things actually work** — remote access, knowing your customer's customer. The misses came from naming
  the wrong agency and leaning on tools that can't do the job alone. And the figure the newest rule turns on —
  how much computing power a data centre supplies — never came up.
disclaimer: "No official recording or transcript was available when this was written. Hearing quotes come from an automatically generated transcript, cross-checked against a second transcript and news reports; quotes that only one transcript supports are marked or left out."
last_checked: 2026-12-04
updates: []
bluf:
  - >-
    The export rules don't care how many *dollars* of chips went somewhere. They care **who is headquartered
    where** — the company or its ultimate parent — and, under the newest rule, **how much computing power** a
    data centre supplies them. Nobody asked Huang for Megaspeed's computing power, or for the share of it
    China-headquartered customers used.
  - >-
    Two questions cut through. Sen. Britt asked if renting chips remotely is different from owning them: "There's
    largely no difference," Huang said. Sen. McCormick asked how Nvidia knows its end users: "We don't have a system
    that enables that to happen."
  - >-
    Some questions misfired on facts — the wrong agency, a blockchain idea that can't prove location alone — and
    Huang made errors of his own that went unchallenged, including denying a figure printed in his company's own
    filing.
bluf_copy: >-
  At the Dec 3 Senate Banking hearing, the best questions were about mechanism: asked if remote access differs from
  owning chips, Huang said "There's largely no difference," and he said Nvidia has no system for knowing end users.
  Huang wrongly denied Nvidia's own 22% Singapore billing figure. Nobody asked for the number the newest rule turns
  on: how much computing power a data centre supplies China-headquartered firms (12M TPP, roughly 760 H100-class
  GPUs).
numbers:
  - { big: "23", label: "Senators", text: "questioned Huang — from Chair Scott and Ranking Member Warren through Sen. McCormick — plus Warren's closing round." }
  - { big: "~3", accent: "h", label: "About three hours", text: "of testimony: Huang began about 10:13 a.m. and the hearing ended at 1:12 p.m. (NBC)." }
  - { big: "12", accent: "M", label: "Total processing performance", text: "— the compute line in the Nov 19 rule. Our arithmetic from Nvidia's spec sheets: roughly **760 H100-class GPUs**, or just under **3 GB300 NVL72 racks**. A modest cluster, not a mega-campus." }
  - { big: ">50", accent: "%", label: "BIS's own example", text: "of a China-headquartered firm the old control already covered: one that was the primary remote user of a data centre's compute. Nobody asked what share Alibaba used at Megaspeed." }
  - { big: "22", accent: "%", label: "Of Nvidia's revenue billed to Singapore", text: "in one quarter, per its own 10-Q. Huang: “It has never been 22 percent.” The same filing says products billed there are “almost always shipped elsewhere.”" }
  - { big: "Jan 19", label: "Public comments close", text: "on a rule that took effect Nov 19. Huang told senators Commerce shares policy “for comment before it becomes a policy.” This one took effect first." }
quotes_note: "From the automatically generated transcript, each confirmed by a second transcript or news report. Not yet checked against an official recording."
quotes:
  - { text: "There's largely no difference.", who: "Jensen Huang", note: "Asked by Sen. Britt whether remote access to chips differs from owning them" }
  - { text: "Remote access is not a loophole of the last policy. It's a feature of the last policy.", who: "Jensen Huang", note: "Same answer. BIS's own reading of the old rule disagrees (see the memo)." }
  - { text: "We don't have a system that enables that to happen.", who: "Jensen Huang", note: "To Sen. McCormick, on knowing who ends up using Nvidia chips" }
  - { text: "It is nearly impossible for a chip company to understand the end users several layers down the supply chain.", who: "Jensen Huang", note: "To Sen. Kim" }
  - { text: "It has never been 22 percent.", who: "Jensen Huang", note: "To Sen. Alsobrooks. Nvidia's 10-Q says it was, by billing location." }
  - { text: "Do you think Elvis is still alive?", who: "Sen. John Kennedy", note: "Not a technical question. Still on the record." }
weeding:
  - title: "The ledger fallacy."
    text: "A blockchain records what someone *says* about a chip. On its own it cannot tell you where the chip *is*. Proving location is the hard part; a ledger is only as good as the measurement written into it."
  - title: "The billing-address defence."
    text: "“Singapore” in Nvidia's revenue was where invoices went, not where chips went. A senator called it a market; Huang denied the number. The filing they were arguing about answers both, in plain words."
  - title: "The list, and the test."
    text: "Asked about end-user checks, Huang said Alibaba is not on the Entity List. The parent isn't — but its Singapore unit was added on November 23, and the rules that mattered turn on where a company is headquartered. Sen. Gallego was the one who said so."
sources:
  - { who: "Tech Policy Press", what: "Transcript of Huang's testimony before the Senate Banking Committee, Dec 3, 2026 (automatically generated).", url: "https://www.techpolicy.press/transcript-of-nvidia-ceo-jensen-huangs-testimony-before-the-senate-banking-committee/" }
  - { who: "The Singju Post", what: "Edited transcript of the same hearing, used to cross-check quotes (its source is not stated).", url: "https://singjupost.com/nvidia-nvda-ceo-jensen-huang-senate-banking-committee-hearing-transcript/" }
  - { who: "Senate Banking Committee", what: "Hearing page: “Protecting America's AI Advantage: Oversight of U.S. Export Controls,” Dec 3, 2026, 10:00 a.m.", url: "https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls" }
  - { who: "NBC News", what: "Hearing live blog: start and end times; Kennedy's Elvis question.", url: "https://www.nbcnews.com/politics/trump-administration/live-blog/trump-nvidia-jensen-huang-congress-ai-china-live-updates-rcna612436" }
  - { who: "CNBC", what: "Hearing live updates: “We don't have a system that enables that to happen”; the Lutnick subpoena passed by voice vote without opposition.", url: "https://www.cnbc.com/2026/12/03/nvidia-ceo-jensen-huang-testimony-live-updates.html" }
  - { who: "IANS (via SocialNews)", what: "Huang: remote use is “largely no difference” from holding chips; “a feature of the last policy”.", url: "https://www.socialnews.xyz/2026/12/03/huang-tells-senate-there-is-largely-no-difference-between-china-remotely-using-us-ai-chips-holding-them" }
  - { who: "IANS (via SocialNews)", what: "Huang disputes Singapore's 22% share: “It has never been 22 percent.”", url: "https://www.socialnews.xyz/2026/12/03/us-senator-seeks-complete-accounting-of-nvidia-chips-shipped-to-southeast-asia-as-huang-disputes-singapores-22-pc-share" }
  - { who: "Engadget", what: "Hearing live blog: end users “several, several layers down the supply chain”; Teter's House testimony.", url: "https://www.engadget.com/2334274/nvidia-ceo-jensen-huang-senate-testimony-live-blog/" }
  - { who: "Federal Register / BIS", what: "“Addressing Remote Access to Advanced Semiconductors,” interim final rule, 91 FR 74970: 12M aggregate TPP, the headquarters/ultimate-parent test, the red-flag note, the old control's scope; effective Nov 19, 2026; comments due Jan 19, 2027.", url: "https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23529.htm" }
  - { who: "Federal Register / BIS", what: "“Revision to License Review Policy for Advanced Computing Commodities,” 91 FR 1684, Jan 15, 2026 (H200 case-by-case review for China).", url: "https://www.govinfo.gov/content/pkg/FR-2026-01-15/html/2026-00789.htm" }
  - { who: "Political.org", what: "Nov 24, 2026 — Commerce adds Megaspeed firms and Alibaba's Singapore unit to the Entity List.", url: "https://political.org/2026/11/24/commerce-department-adds-megaspeed-firm-tied-to-jensen-huang-scandal-and-an-alibaba-unit-to-trade-blacklist/" }
  - { who: "DOJ / Commerce", what: "Joint statement, Nov 16, 2026: Megaspeed timeline (records request May 2025, “no sell” June 2025, end-use check June 2025).", url: "https://www.justice.gov/opa/media/1472536/dl" }
  - { who: "Nvidia (SEC)", what: "10-Q for the quarter ended Jul 27, 2025: Singapore 22% of revenue by billing location; “almost always shipped elsewhere”; >99% of controlled data-centre compute billed there for US-based customers.", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581025000209/nvda-20250727.htm" }
  - { who: "Nvidia (SEC)", what: "10-Q for the quarter ended Oct 26, 2025: revenue by geography now reported by customer headquarters.", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581025000230/nvda-20251026.htm" }
  - { who: "SEC", what: "Press release 2022-79: Nvidia's 2022 settlement concerned cryptomining disclosures ($5.5M).", url: "https://www.sec.gov/news/press-release/2022-79" }
  - { who: "Nvidia", what: "Q1 FY2026 results: H20 licence requirement and $4.5B charge.", url: "https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-first-quarter-fiscal-2026" }
  - { who: "Nvidia", what: "H100 product page (FP8 3,958 TFLOPS with sparsity).", url: "https://www.nvidia.com/en-us/data-center/h100/" }
  - { who: "Nvidia", what: "GB300 NVL72 product page (72 Blackwell Ultra GPUs; FP4 1,080 PFLOPS without sparsity).", url: "https://www.nvidia.com/en-us/data-center/gb300-nvl72/" }
  - { who: "Anthropic", what: "Feb 2026 — “Detecting and preventing distillation attacks”: over 16 million exchanges through about 24,000 fraudulent accounts.", url: "https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks" }
  - { who: "TechCrunch", what: "Sep 10, 2026 — Anthropic details distillation campaigns: nearly 200 million exchanges across five campaigns.", url: "https://techcrunch.com/2026/09/10/anthropic-details-distillation-campaigns-from-alibaba-moonshot-ai-and-deepseek/" }
watch:
  - date: 2026-12-03
    title: "The hearing"
    text: "About three hours. Tillis moved to subpoena Commerce Secretary Lutnick; the motion passed by voice vote without opposition (CNBC)."
  - date: 2026-12-10
    title: "Questions for the record due"
    text: "Chair Scott set noon on December 10 for senators' written follow-ups; Huang has 30 days to answer. The answers are where the numbers in this brief could finally appear."
  - date: 2027-01-19
    title: "Public comments close on the remote-access rule"
    text: "Comments on a rule already in force. Anyone can file; the docket will show who argued for what."
  - date: 2027-02-17
    title: "Existing data centres: licence or restrictions"
    text: "The rule gives existing providers 90 days from November 19 to obtain a licence or face export restrictions. Watch how many in Malaysia, Singapore and Thailand apply."
---

## Bottom line up front

The export rules don't turn on how many dollars of chips went where. They turn on who is headquartered where — the company or its ultimate parent — and, under the rule that took effect November 19, how much computing power a data centre supplies them. Across about three hours and 23 senators, nobody asked Jensen Huang for Megaspeed's computing power or for the share of it China-headquartered customers used. The best questions were about mechanism and drew the hearing's most important admissions. Some misfired on facts — and Huang's own factual errors mostly went unchallenged.

## Key findings

- **Remote access is the same as ownership, and Huang said so.** Asked by Sen. Britt whether using chips remotely differs from owning them: "There's largely no difference."
- **Nvidia says it has no system for knowing who ends up using its chips.** To Sen. McCormick: "We don't have a system that enables that to happen."
- **Nobody asked for the numbers the rules use.** Not Megaspeed's total computing power, not the share used by China-headquartered customers such as Alibaba, not how many H200 licences have been granted. Sen. McCormick came closest, citing Singapore revenue that grew from $2 billion to $23 billion, "a good bit of that" remote access.
- **Some questions had factual misses.** The wrong agency for the new rule, and a blockchain idea that can't establish location on its own. Two other apparent slips turn out to have better explanations than we first thought; both are explained below.
- **Huang made errors that went unchallenged.** He said Singapore had "never been 22 percent" of Nvidia's revenue — his company's own filing says it was, by billing location, for one quarter. He described a comment process the new rule did not follow. And he said Nvidia changed its revenue reporting to show where chips were shipped, when the filing says it reports by customer headquarters.

## How to read this brief

There is no official transcript, and no committee recording was reachable when this was written. Every hearing quote here comes from an automatically generated transcript published by Tech Policy Press, cross-checked against a second, edited transcript (The Singju Post) and against news reports. A line supported by only one transcript is either marked as such or left out. Each quote will be checked against the official recording when the committee posts it; if a quote changes, the correction goes in the log at the end of this brief.

## What landed

**Britt, on remote access.** The sharpest technical question of the day: if a Chinese company can rent advanced chips sitting in Singapore, is that different from owning them? Huang: "There's largely no difference. Remote access is not a loophole of the last policy. It's a feature of the last policy." The first sentence matches the government's own reasoning. The second is contested by the government — see the technical section.

**McCormick, on knowing the end user.** He put it to Huang that the old rule already required care over who was using chips remotely. Huang: "Knowing the end users is a very complicated problem. We don't have a system that enables that to happen." That is the admission the whole case turns on.

**Kim, on customers' customers.** Sen. Kim asked whether Nvidia tracks who its partners rent computing power to. Huang: "It is nearly impossible for a chip company to understand the end users several layers down the supply chain." The new rule puts the duty on exactly that chain.

**Rounds and Cortez Masto, on the timeline.** Sen. Rounds asked when Commerce learned of Nvidia's concerns about Megaspeed; Huang said he did not know the details. Sen. Cortez Masto set out the sequence — a Commerce records request in May 2025, Megaspeed on Nvidia's "no sell" list in June 2025. Huang said he did not believe the sequence was correct. The Justice and Commerce joint statement of November 16 gives exactly that sequence, though it does not say one caused the other.

**Gallego, on the test that matters.** Sen. Gallego pointed out that US controls cover all China-headquartered companies, and pressed on who owns Megaspeed. Headquarters and ownership are what the rules turn on.

## What missed — and what the record says

**The agency.** Sen. Reed asked about "new interim rules" crafted by "the Treasury Department and the National Security Council". The November rule was issued by the Commerce Department's Bureau of Industry and Security (BIS). Both available transcripts have Reed's wording; Huang said he "barely heard" the question.

**The ledger.** Sen. Tillis said he could "imagine blockchain being used on a high end basis to track every single instance of where these chips are". A ledger can record location reports, including from the chip-level verification Huang described in the same hearing — but on its own it records what someone *reports* about a chip, not where the chip physically is. Proving location is the hard part.

**The 2023 rule.** Sen. Van Hollen described the October 2023 rules as covering companies "owned or controlled by the government of China". BIS describes them as covering companies *headquartered* in China, Macau or the other countries in its D:5 group — any such company, state-owned or not. That is broader, and it is the test that matters for Megaspeed's customers.

**Singapore, both ways.** Sen. Alsobrooks called Singapore "one of your largest markets" at 22% of revenue. Huang: "It is impossible that Singapore is 20% of our company's business … It has never been 22 percent." Nvidia's 10-Q shows Singapore at 22% of that quarter's revenue *by billing location*, so Huang's denial is wrong. But the same filing says customers "use Singapore to centralize invoicing while our products are almost always shipped elsewhere", and that over 99% of controlled data-centre compute billed there was for US-based customers. So it was never a "market" either.

**The comment process.** Sen. Kim asked about reported testimony from Nvidia's own general counsel, Tim Teter, that he had direct access to shape BIS rules before they were issued. Huang said Commerce "typically shares their policy recommendations for comment before it becomes a policy." The November rule is an *interim final* rule: in force from November 19, with public comments due January 19, 2027 — after it took effect.

**Two that were closer than they looked.** Sen. Kim cited "over 160 million exchanges with Claude from 24,000 fraudulent accounts". That matches no single Anthropic figure: its February report said about 16 million exchanges through about 24,000 accounts, and a September report described nearly 200 million exchanges across five campaigns. Sen. Alsobrooks said Nvidia "settled with the SEC in 2022" over inadequate disclosures about its China business; the 2022 settlement was about cryptocurrency-mining disclosures, and "China" for "crypto" may be a mishearing in both transcripts.

## The technical picture, in plain words

**How the law measures a chip.** BIS doesn't count chips or dollars. Among other criteria, it uses "total processing performance" (TPP): roughly, how many operations a chip does per second, weighted by the size of the numbers it works on, measured without the "sparsity" shortcut.

**How big the new line is.** The November rule requires a licence when a data centre, anywhere in the world, supplies more than 12,000,000 aggregate TPP to a company headquartered — or whose ultimate parent is headquartered — in China, Macau or another D:5 country. Our arithmetic, from Nvidia's published specifications: an H100 or H200 does 1,979 trillion operations a second at 8-bit precision without sparsity, so about 15,800 TPP. The line is therefore roughly **760 H100-class GPUs**. A GB300 NVL72 rack — 72 Blackwell Ultra GPUs at 1,080 petaFLOPS of 4-bit compute without sparsity — is about 4.3 million TPP, so the line sits **just under three racks**. This calculation is ours, not the government's, and is open to correction.

**What the old rule already covered.** BIS says the earlier control "is not, and has never been limited only to" physical shipments. It reached sales on behalf of China-headquartered companies — for example, where such a company was the purchaser or "the exclusive or primary (greater than 50 percent of total compute) remote end user" — and applied whenever an exporter *knew* such a company would be an intended remote user. That is why Huang's "feature of the last policy" is contested by the government's own reading, and why the share of compute used by Megaspeed's China-headquartered customers was a question worth asking.

**The red-flag rule.** The new rule says a foreign data centre "declining or being unable to provide information sufficient to verify compliance" is a red flag that presumptively gives the exporter "knowledge". Huang told senators that Megaspeed was unwilling to let Nvidia inspect the hardware.

## The questions they should have asked

1. **When Megaspeed would not let you inspect the hardware, did Nvidia tell BIS, or file a voluntary self-disclosure?** Under the new rule, that refusal alone is a red flag. Nvidia put Megaspeed on its no-sell list in June 2025 — the same month BIS ran an on-site check in Singapore.
2. **What share of Megaspeed's computing power went to China-headquartered customers, Alibaba included?** BIS's own example of what the old rule covered was a company using more than half of a data centre's compute.
3. **How much total compute did Megaspeed and its affiliates hold, in TPP?** It turns "billions of dollars" into the unit the law uses — and tells you whether they cross the 12 million line many times over.
4. **Is location verification on by default for every Blackwell system you ship overseas, and what does it actually prove?** Huang offered it as a remedy and said "Not all of them will accept it." No one asked what share run it.
5. **Who were the US-based customers behind the 99% of controlled compute billed to Singapore, and where were those chips installed?** The new rule's exemption for US-headquartered customers depends on their reporting.
6. **How many H200 licences for China have been requested and granted since January, and how was "recipient security" verified?** "Previous-generation" sales were Huang's main policy argument; nobody asked for the record.
7. **Which draft rule text did Nvidia see before publication, and when?** The rule took effect before public comment; early access is a real advantage.
8. **Which channel supplies China's frontier labs — lawful older chips, smuggled hardware, or rented compute?** The fix for each is different. The hearing never separated them.

## What to watch

- **December 10, noon.** Senators' written questions for the record are due; Huang has 30 days to answer. The answers are where the missing numbers could appear.
- **January 19, 2027.** Public comments close on the remote-access rule. The docket will show who argued for what.
- **February 17, 2027.** Existing data centres serving China-headquartered companies above the line must obtain a licence or face export restrictions.
- **The official recording.** Every quote in this brief gets checked against it when the committee posts it.
