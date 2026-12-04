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
  Jensen Huang answered questions for just over three hours. The strongest moments came when senators asked
  **how things actually work** — remote access, knowing your customer's customer. The misses came from naming
  the wrong agency, the wrong list, and a technology that can't do what was asked of it. And the figures the
  rules actually turn on never came up.
disclaimer: "Hearing quotes come from an automatically generated transcript and are still being checked against the official recording; where a senator's error could be a transcription error, the brief says so."
last_checked: 2026-12-04
updates: []
bluf:
  - >-
    The export rules don't care how many *dollars* of chips went somewhere. They care **who is headquartered
    where**, **how much computing power** a data centre offers them, and — under the old rule — **whether they
    used more than half of it**. Nobody asked Huang for any of those numbers.
  - >-
    Two questions cut through. Sen. Britt asked if renting chips remotely is different from owning them: "There's
    largely no difference," Huang said. Sen. McCormick asked how Nvidia knows its end users: "We don't have a system
    that enables that to happen."
  - >-
    Several questions misfired on facts — the wrong agency, the wrong list, a number off by ten — and Huang made
    errors of his own that went unchallenged, including denying a figure printed in his company's own filing.
bluf_copy: >-
  At the Dec 3 Senate Banking hearing, the best questions were about mechanism: Huang agreed remote access is
  "largely no different" from owning chips and said Nvidia has no system for knowing end users. Several questions
  named the wrong agency or list, and Huang wrongly denied Nvidia's own 22% Singapore figure. Nobody asked for the
  numbers the rules turn on: headquarters, aggregate compute (12M TPP, roughly 760 H100-class GPUs), and share of
  use.
numbers:
  - { big: "23", label: "Senators", text: "questioned Huang, in order from Chair Tim Scott to Sen. McCormick, before Ranking Member Warren's closing round." }
  - { big: "3", accent: "h+", label: "Just over three hours", text: "of testimony, ending just after 1 p.m. ET (CBC)." }
  - { big: "12", accent: "M", label: "Total processing performance", text: "— the compute line in the Nov 19 rule. Our arithmetic from Nvidia's spec sheets: roughly **760 H100-class GPUs**, or about **3 GB300 NVL72 racks**. A modest cluster, not a mega-campus." }
  - { big: ">50", accent: "%", label: "Share of a data centre's compute", text: "a China-headquartered firm had to use remotely before the old rule required a licence. Nobody asked what share Alibaba used at Megaspeed." }
  - { big: "22", accent: "%", label: "Of Nvidia's revenue billed to Singapore", text: "in one quarter, per its own 10-Q. Huang: “It has never been 22%.” The same filing says products billed there are “almost always shipped elsewhere.”" }
  - { big: "Jan 19", label: "Public comments close", text: "on a rule that took effect Nov 19. Huang told senators Commerce shares policy “for comment before it becomes a policy.” This one took effect first." }
quotes_note: "From the automatically generated transcript; being checked against the official recording."
quotes:
  - { text: "There's largely no difference.", who: "Jensen Huang", note: "Asked by Sen. Britt whether remote access to chips differs from owning them" }
  - { text: "Remote access is not a loophole of the last policy. It's a feature of the last policy.", who: "Jensen Huang", note: "Same answer, half right (see the memo)" }
  - { text: "We don't have a system that enables that to happen.", who: "Jensen Huang", note: "To Sen. McCormick, on knowing who ends up using Nvidia chips" }
  - { text: "It is nearly impossible for a chip company to understand the end users several layers down.", who: "Jensen Huang", note: "To Sen. Kim" }
  - { text: "It has never been 22%.", who: "Jensen Huang", note: "To Sen. Alsobrooks. Nvidia's 10-Q says it was." }
  - { text: "Do you think Elvis is still alive?", who: "Sen. John Kennedy", note: "Not a technical question. Still on the record." }
weeding:
  - title: "The ledger fallacy."
    text: "A blockchain records what someone *says* about a chip. It cannot tell you where the chip *is*. The hard part of tracking hardware is proving location, and a ledger doesn't touch it."
  - title: "The billing-address defence."
    text: "“Singapore” in Nvidia's revenue was where invoices went, not where chips went. Both sides at the hearing treated it as a market. The filing they were arguing about says so in plain words."
  - title: "The wrong list."
    text: "Asked about end-user checks, Huang said “Alibaba is not on the entities list.” True, and beside the point: the rule turns on where a company is headquartered, not on the Entity List. Nobody said so."
sources:
  - { who: "Tech Policy Press", what: "Transcript of Huang's testimony before the Senate Banking Committee, Dec 3, 2026 (automatically generated; source of every hearing quote here).", url: "https://www.techpolicy.press/transcript-of-nvidia-ceo-jensen-huangs-testimony-before-the-senate-banking-committee/" }
  - { who: "Senate Banking Committee", what: "Hearing page: “Protecting America's AI Advantage: Oversight of U.S. Export Controls,” Dec 3, 2026, 10:00 a.m.", url: "https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls" }
  - { who: "Washington Examiner", what: "Huang's written statement to the committee, in full.", url: "https://www.washingtonexaminer.com/policy/technology/4821221/jensen-huang-statement-senate-banking-committee/" }
  - { who: "CBC News", what: "Hearing live story: length, end time, Huang reinstated as CEO, Lutnick subpoena vote.", url: "https://www.cbc.ca/news/world/livestory/nvidia-jensen-huang-us-senate-committee-testimony-alice-spy-9.7444733" }
  - { who: "Federal Register / BIS", what: "“Addressing Remote Access to Advanced Semiconductors,” interim final rule, 91 FR 74970, effective Nov 19, 2026; comments due Jan 19, 2027. Source for the 12M TPP line, the headquarters test, the red-flag note, and the earlier >50% interpretation.", url: "https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors" }
  - { who: "Federal Register / BIS", what: "“Revision to License Review Policy for Advanced Computing Commodities,” 91 FR 1684, Jan 15, 2026 (H200 case-by-case review for China).", url: "https://www.federalregister.gov/documents/2026/01/15/2026-00789/revision-to-license-review-policy-for-advanced-computing-commodities" }
  - { who: "DOJ / Commerce", what: "Joint statement, Nov 16, 2026: Megaspeed investigation timeline (records request May 2025, “no sell” June 2025, end-use check June 2025).", url: "https://www.justice.gov/opa/media/1472536/dl" }
  - { who: "Nvidia (SEC)", what: "10-Q for the quarter ended Jul 27, 2025: Singapore 22% of revenue by billing location; “almost always shipped elsewhere”; >99% of controlled data-centre compute billed there for US-based customers.", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581025000209/nvda-20250727.htm" }
  - { who: "Nvidia (SEC)", what: "10-Q for the quarter ended Oct 26, 2025: switch to reporting by customer headquarters.", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581025000230/nvda-20251026.htm" }
  - { who: "SEC", what: "Press release 2022-79: Nvidia's 2022 settlement concerned cryptomining disclosures ($5.5M).", url: "https://www.sec.gov/news/press-release/2022-79" }
  - { who: "Nvidia", what: "Q1 FY2026 results: H20 licence requirement and $4.5B charge.", url: "https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-first-quarter-fiscal-2026" }
  - { who: "Nvidia", what: "H100 product page (FP8 3,958 TFLOPS with sparsity).", url: "https://www.nvidia.com/en-us/data-center/h100/" }
  - { who: "Nvidia", what: "H200 product page (same compute as H100, 141GB memory).", url: "https://www.nvidia.com/en-us/data-center/h200/" }
  - { who: "Nvidia", what: "GB300 NVL72 product page (72 Blackwell Ultra GPUs; FP4 1,080 PFLOPS without sparsity).", url: "https://www.nvidia.com/en-us/data-center/gb300-nvl72/" }
  - { who: "Anthropic", what: "“Detecting and preventing distillation attacks”: about 16 million exchanges through about 24,000 fraudulent accounts.", url: "https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks" }
watch:
  - date: 2026-12-03
    title: "The hearing"
    text: "Just over three hours. Tillis moved to subpoena Commerce Secretary Lutnick; the motion passed by voice vote (per the transcript and CBC)."
  - date: 2026-12-10
    title: "Questions for the record due"
    text: "Chair Scott set noon on December 10 for senators' written follow-ups. The answers are where the numbers in this brief could finally appear."
  - date: 2027-01-19
    title: "Public comments close on the remote-access rule"
    text: "Comments on a rule already in force. Anyone can file; the docket will show who argued for what."
  - date: 2027-02-17
    title: "Existing data centres must hold a licence"
    text: "The rule gives existing providers 90 days from November 19. Watch how many in Malaysia, Singapore and Thailand apply."
---

## Bottom line up front

The export rules don't turn on how many dollars of chips went where. They turn on who is headquartered where, how much computing power a data centre provides to them, and — under the old rule — whether they used more than half of it. Across three hours and 23 senators, nobody asked Jensen Huang for any of those numbers. The best questions were about mechanism and drew the hearing's most important admissions. The weakest named the wrong agency, the wrong list, or a technology that cannot do what was asked of it — and Huang's own factual errors mostly went unchallenged.

## Key findings

- **Remote access is the same as ownership, and Huang said so.** Asked by Sen. Britt whether using chips remotely differs from owning them: "There's largely no difference."
- **Nvidia says it has no system for knowing who ends up using its chips.** To Sen. McCormick: "We don't have a system that enables that to happen."
- **Nobody asked for the numbers the rules use.** Not Megaspeed's total computing power, not the share used by China-headquartered customers such as Alibaba, not how many H200 licences have been granted.
- **The questioning had factual misses.** The wrong agency for the new rule, the wrong list for end-user checks, a figure off by a factor of ten, and a claim about blockchain tracking that doesn't hold. Some may be transcription errors; each is marked below.
- **Huang made errors that went unchallenged.** He said Singapore had "never been 22%" of Nvidia's revenue — his company's own filing says it was, for one quarter. And he described a comment process the new rule did not follow.

## How to read this brief

There is no official transcript yet. Every hearing quote here comes from an automatically generated transcript published by Tech Policy Press, which warns it may contain errors. Each will be checked against the official recording; if a quote changes, the correction goes in the log at the end of this brief. Where a senator's apparent error could be a mis-transcription, we say so.

## What landed

**Britt, on remote access.** The sharpest technical question of the day: if a Chinese company can rent advanced chips sitting in Singapore, is that different from owning them? Huang: "There's largely no difference. Remote access is not a loophole of the last policy. It's a feature of the last policy." The first sentence matches the government's own reasoning. The second is half right — see the technical section.

**McCormick, on knowing the end user.** He put it to Huang that the old rule already required care over who was using chips remotely. Huang: "Knowing the end users is a very complicated problem. We don't have a system that enables that to happen." That is the admission the whole case turns on.

**Kim, on customers' customers.** Sen. Kim asked whether Nvidia tracks who its partners rent computing power to. Huang: "It is nearly impossible for a chip company to understand the end users several layers down." The new rule puts the duty on exactly that chain.

**Rounds and Cortez Masto, on the timeline.** Sen. Rounds asked when Commerce learned of Nvidia's concerns about Megaspeed; Huang said Megaspeed "was unwilling to let us investigate the boxes" and that he did not know the details of what Commerce was told. Sen. Cortez Masto set out the sequence — a Commerce records request in May 2025, Megaspeed on Nvidia's "no sell" list in June 2025. Huang said the sequence was not correct. The Justice and Commerce joint statement of November 16 gives exactly that sequence, though it does not say one caused the other.

**Britt, on affiliates.** Asked what Nvidia does to stop affiliates of a no-sell company getting chips: "We don't know what we don't know yet."

## What missed — and what the record says

**The agency.** Sen. Reed asked about "new interim rules" crafted by "the Treasury Department and the National Security Council". The November rule was issued by the Commerce Department's Bureau of Industry and Security (BIS). Possibly a slip, possibly the transcript.

**The ledger.** Sen. Tillis suggested blockchain could "track every single instance of where these chips are". A ledger records what someone *reports* about a chip; it cannot establish where the chip physically is. Location is the hard part, and it isn't solved by where you write the answer down.

**The 2023 rule.** Sen. Van Hollen described the October 2023 rules as covering companies "owned or controlled by the government of China". BIS describes them as covering companies *headquartered* in China, Macau or the other countries in its D:5 group — any such company, state-owned or not. That is broader, and it is the test that matters for Megaspeed's customers.

**The number.** Sen. Kim cited "over 160 million exchanges with Claude from 24,000 fraudulent accounts". Anthropic's published figure is about 16 million exchanges through about 24,000 accounts. Off by ten — or a transcription error.

**The list.** McCormick asked about remote users "on the entity list". The earlier rule turned on headquarters, not the Entity List. That let Huang answer "Alibaba is not on the entities list" — true and irrelevant — and nobody pointed it out.

**Singapore, both ways.** Sen. Alsobrooks called Singapore "one of your largest markets" at 22% of revenue. Huang: "It is impossible that Singapore is 20% of our company's business… It has never been 22%." Nvidia's 10-Q shows Singapore at 22% of that quarter's revenue *by billing location*, so Huang's denial is wrong. But the same filing says customers "use Singapore to centralize invoicing while our products are almost always shipped elsewhere", and that over 99% of controlled data-centre compute billed there was for US-based customers. So it was never a "market" either. Alsobrooks also said Nvidia "settled with the SEC in 2022" over China disclosures; the 2022 settlement was about cryptocurrency-mining disclosures. Possibly a transcription error.

**The comment process.** Asked about a former Commerce official's claim to have shaped rules before publication, Huang said Commerce "typically shares their policy recommendations for comment before it becomes a policy." The November rule is an *interim final* rule: in force from November 19, with public comments due January 19, 2027 — after it took effect.

## The technical picture, in plain words

**How the law measures a chip.** BIS doesn't count chips or dollars. It uses "total processing performance" (TPP): roughly, how many operations a chip does per second, weighted by the size of the numbers it works on, measured without the "sparsity" shortcut. A single chip is controlled at a TPP of 4,800 or more.

**How big the new line is.** The November rule requires a licence when a data centre, anywhere in the world, offers more than 12,000,000 aggregate TPP to a company headquartered in China, Macau or another D:5 country. Our arithmetic, from Nvidia's published specifications: an H100 or H200 does 1,979 trillion operations a second at 8-bit precision without sparsity, so about 15,800 TPP. The line is therefore roughly **760 H100-class GPUs**. A GB300 NVL72 rack — 72 Blackwell Ultra GPUs at 1,080 petaFLOPS of 4-bit compute without sparsity — is about 4.3 million TPP, so the line is about **three racks**. This calculation is ours, not the government's, and is open to correction.

**What changed for remote access.** Before this rule, BIS says, the controls already covered a China-headquartered company that bought the chips *or* was the "exclusive or primary (greater than 50 percent of total compute) remote end user". Below half, renting was not licensed. That is why Huang could call remote access a "feature" — and why the share of compute used by Megaspeed's China-headquartered customers was the question that mattered.

**The red-flag rule.** The new rule says a foreign data centre "declining or being unable to provide information sufficient to verify compliance" is a red flag that presumptively gives the exporter "knowledge". Megaspeed, by Huang's own account, would not let Nvidia inspect the boxes.

## The questions they should have asked

1. **When Megaspeed refused to let you inspect the hardware in June 2025, did Nvidia tell BIS, or file a voluntary self-disclosure?** Under the new rule, that refusal alone is a red flag. BIS was on site in Singapore the same month.
2. **What share of Megaspeed's computing power went to China-headquartered customers, Alibaba included?** The old rule turned on whether that share passed 50%.
3. **How much total compute did Megaspeed and its affiliates hold, in TPP?** It turns "billions of dollars" into the unit the law uses — and tells you whether they cross the 12 million line many times over.
4. **Is location verification on by default for every Blackwell system you ship overseas, and what does it actually prove?** Huang offered it as a remedy and said "Not all of them will accept it." No one asked what share run it.
5. **Who were the US-based customers behind the 99% of controlled compute billed to Singapore, and where were those chips installed?** The new rule's exemption for US-headquartered customers depends on their reporting.
6. **How many H200 licences for China have been requested and granted since January, and how was "recipient security" verified?** "Previous-generation" sales were Huang's main policy argument; nobody asked for the record.
7. **Which draft rule text did Nvidia see before publication, and when?** The rule took effect before public comment; early access is a real advantage.
8. **Which channel supplies China's frontier labs — lawful older chips, smuggled hardware, or rented compute?** The fix for each is different. The hearing never separated them.

## What to watch

- **December 10, noon.** Senators' written questions for the record are due. The answers are where the missing numbers could appear.
- **January 19, 2027.** Public comments close on the remote-access rule. The docket will show who argued for what.
- **February 17, 2027.** Existing data centres serving China-headquartered companies above the line must hold a licence.
- **The official recording.** Every quote in this brief gets checked against it when the committee posts it.
