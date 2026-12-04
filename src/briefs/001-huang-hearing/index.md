---
number: 1
date: 2026-12-03
title: "Nvidia chips in China"
subject: "Nvidia advanced chips in China — what the Senate Banking Committee hearing established, and what remains open"
prepared_for: "Readers who need the technical facts, without the spin"
topic: "Export controls / AI hardware"
venue: "Senate Banking Committee"
stamp: "On the record"
# Shown in the folder footer. Says what is NOT alleged, so a skim of the snark can't be read as a charge.
disclaimer: "Nvidia is not charged in the matters described; the Attorney General has said the company is not an investigation target."
last_checked: 2026-12-03
# Newest first. Each entry: { date, kind: correction|update, text }. An empty list renders as
# "No corrections", which is a claim — only leave it empty if nothing has needed fixing.
updates: []
headline: "136,000 chips."
headline_em: "And you didn’t know?"
dek: >-
  Advanced Nvidia GPUs — including Blackwell hardware **never authorized for sale in China** — are
  running inside China at scale. On December 3, the Senate Banking Committee put CEO Jensen Huang
  under oath. His answer, in essence: **he did not see clearly.** The paper trail says the diversion
  was large, visible, and going on for nearly two years.
bluf:
  - >-
    The diversion runs three ways: transshipment through third countries with false end-user
    paperwork, remote leasing — the chip stays offshore, the compute goes to China — and stockpiling
    ahead of controls.
  - >-
    Export controls police the sale of *chips*. They do not police the sale of *compute*. That gap is
    the whole story — and the February 17, 2027 compliance deadline is the next thing that matters.
  - >-
    Nvidia is not charged. The Attorney General says the company is not an investigation target. The
    open question is narrower and worse: **how do you build a system where you can plausibly not know?**
bluf_copy: >-
  Advanced Nvidia GPUs, including Blackwell hardware never authorized for sale in China, are operating
  inside China at scale. 136,000+ GPUs moved through Megaspeed's Malaysian subsidiary Speedmatrix
  (Jun 2024–Feb 2026); Blackwell was confirmed in China by serial-number matching against Shanghai loan
  filings. Export controls police the sale of chips, not the sale of compute — the Nov 16 BIS rule tries
  to close that gap, with a compliance deadline of Feb 17, 2027. Nvidia is not charged and the AG says it
  is not an investigation target.
cartoon:
  src: cartoon.webp
  alt: >-
    Editorial cartoon: the Gardener — a hooded figure in dark clothes with glowing phosphor-green circuit
    trim, face lost in shadow — seated as Senator Kennedy at a Senate hearing desk, holds up a glowing
    green Nvidia GPU as evidence toward a sweating Jensen Huang at the witness table. Caption: 136,000
    chips. And you didn't know?
  caption: >-
    **Editorial cartoon № 001.** The Gardener takes the Kennedy chair and enters the GPU into evidence.
    The question is verbatim in spirit and arithmetic: one customer, one Malaysian subsidiary, 136,000
    top-tier GPUs.
numbers:
  - { big: "136,000", accent: "+", label: "Advanced GPUs", text: "(H100, GB200 NVL72) bought by Speedmatrix, Megaspeed’s Malaysian subsidiary, June 2024 – Feb 2026." }
  - { big: "$4.8", accent: "B", label: "In restricted hardware", text: "moved through Megaspeed — an Nvidia Cloud Partner, not a back-alley reseller." }
  - { big: "~2", accent: "×", label: "The smuggling premium.", text: "An 8-GPU B300 server ran ~$1M in China (Apr 2026) vs ~$550K in the US. One video investigation cites B300 systems quoted at $3M in China — either way, the market is paying." }
  - { big: "240,000", label: "Chips in the wider network", text: "per The Information’s reporting as walked through by The Chain Maker — Megaspeed was the big pipe, not the only one." }
  - { big: "~400", label: "Servers", text: "with H100, H200 & Blackwell chips at firms in Inner Mongolia, Shanghai & Anhui linked to the family of Megaspeed executive Alice Huang." }
  - { big: "¥386", accent: "M", label: "Across just three named loans", text: "— Shuoyao ¥96M, Kezhan ¥90M, Long Ji ¥200M — with the hardware pledged as collateral. The wider picture is bigger: Reuters ties ~$270M to 764 servers/modules, and Central Bank records link ~$301M in financing overall." }
  - { big: "$13.3", accent: "B", label: "In Megaspeed contracts", text: "found by Reuters for 2024–25 involving export-controlled Nvidia hardware." }
  - { big: "800,000", label: "Servers", text: "— the planned scale of one Shanghai site discussed in the video investigations. Ambition was not the constraint. Supply was supposed to be." }
videos:
  - id: WYgdgSKkNbo
    title: "Jensen Said These Chips Were Too Big to Smuggle. He Was Wrong."
    by: "The Footnote"
    meta: "Loan filings, read line by line"
    text: "The Footnote reads the Shanghai loan filings line by line: the GB300 pledged as collateral, the Blackwell serial written in full, the H200 serials hidden — and the state-linked lenders who accepted the hardware."
  - id: 2AOvKwVg3sI
    title: "How Banned Nvidia Chips Allegedly Reach China"
    by: "The Chain Maker"
    meta: "The routes, the ~240,000-chip network"
    text: "The Chain Maker maps the routes — transshipment, remote leasing, stockpiling — and the ~240,000-chip network behind them, including the Oracle deal that wasn’t and the European leasing talks."
  - id: LM-w0KHG45w
    title: "Nvidia Blackwell Chips Turn Up at China Site Tied to Alice Huang"
    by: "Bloomberg"
    meta: "Nov 27 · The serial-number story"
    text: "Bloomberg’s November 27 report: Blackwell hardware physically at a China site tied to Alice Huang — the serial-number matching that turned “alleged diversion” into “confirmed, on paper.”"
  - id: kX7jdEyfpHQ
    title: "Nearly 400 servers, at firms linked to Alice Huang’s family"
    by: "NYT / MS NOW"
    meta: "NYT, Dec 1 · Covered on MS NOW"
    text: "The New York Times’ December 1 reporting — H100, H200 and Blackwell servers across Inner Mongolia, Shanghai and Anhui — as covered on MS NOW."
watch:
  - date: 2026-12-01
    title: "The 12-hour closed door"
    text: "House Foreign Affairs + Select Committee on China, behind closed doors. Huang “had seen reports that chip smuggling had occurred” and did not deny it, per the Republican summary. The transcript is not public. If it ever is, compare the private answers to the public ones."
  - date: 2026-12-03
    title: "Senate Banking, in public"
    text: "The hearing this brief covers. Kennedy brought the folksy firing squad; Scott asked “cleanup crew or cover-up crew”; Warren asked why the government let it happen. DOJ subpoenas are already out."
  - date: 2026-12-09
    title: "House Intelligence — classified session with Huang"
    text: "Chair Rep. Rick Crawford’s committee gets Huang behind closed doors. No cameras, no Elvis questions — which is exactly why any public readout matters. Brief 002 material."
  - date: 2026-12-17
    title: "Commerce Secretary Lutnick testifies"
    text: "His department wrote the rules and enforces them. Expect one question in many costumes: why was Megaspeed not caught sooner — and did anyone at Nvidia call him about it? Brief 003 material."
  - date: 2027-02-17
    title: "The remote-compute deadline"
    text: "Compliance deadline for the November 16 BIS rule: licences required for data centres anywhere selling meaningful compute to China-headquartered firms. Watch whether data centres actually report — and whether BIS enforces when they don’t."
  - when: "January 2027"
    title: "New Congress, more hearings"
    text: "Democrats take both chambers in January and have already signalled more hearings. Also open: whether Nvidia makes Fleet Intelligence location verification mandatory for all overseas cloud customers, or keeps it opt-in — and what the DOJ subpoenas actually produce."
quotes:
  - { text: "Do you believe Elvis is still alive?", who: "Sen. John Kennedy", note: "To Jensen Huang, under oath" }
  - { text: "Do you think you can land on the sun if you go at night?", who: "Sen. John Kennedy", note: "Same witness, same energy" }
  - { text: "Does this amuse you?", who: "Sen. John Kennedy", note: "On Huang joking about the scandal with AI colleagues the night before" }
  - { text: "Cheated on their spouse like a rabbit on spring break.", who: "Sen. John Kennedy", note: "On the affair, entered into the record" }
  - { text: "The cleanup crew or the cover-up crew.", who: "Chair Tim Scott", note: "The question Nvidia has to answer" }
  - { text: "I did not see clearly enough, until recently, Nvidia’s place in geopolitics.", who: "Jensen Huang", note: "The defence, in his own words" }
weeding:
  - title: "The toll-booth problem."
    text: "The H200 is now sellable case-by-case with a 25% tariff. A control you can pay to pass is not a control; it’s a revenue line with a flag on it."
  - title: "The serial-number tell."
    text: "Blackwell’s serial: written in full. H200 serials: hidden. Smugglers who redact selectively are telling you they read the rulebook more carefully than the compliance department did."
  - title: "The standard we’ll hold."
    text: "“To the best of my knowledge” did a lot of lifting in that written statement. This desk counts how many GPUs fit inside “the best of my knowledge.” Current count: 136,000, plus change."
# Each source gets a `url` once someone has checked it. The page shows the ones
# without a link as "link pending" rather than dressing them up as receipts.
sources:
  - { who: "Senate Banking Committee", what: "Hearing, December 3, 2026 (public session)." }
  - { who: "House Foreign Affairs / Select Committee on China", what: "Closed-door session, December 1, 2026 (summaries from committee members)." }
  - { who: "Bloomberg", what: "Serial-number matching (GB300 NVL72 / Shanghai Shuoyao; GB200 / Shanghai Kezhan); the $1M vs $550K B300 price." }
  - { who: "Reuters", what: "Megaspeed contracts ($13.3B) and financing records (764 servers/modules, $270M)." }
  - { who: "New York Times", what: "December 1, 2026 — ~400 servers, H100/H200/Blackwell, linked to Alice Huang’s family." }
  - { who: "The Information, via The Chain Maker", what: "The ~240,000-chip network figure." }
  - { who: "BIS", what: "Interim final rule (effective November 19, 2026; compliance deadline February 17, 2027)." }
  - { who: "DOJ", what: "October 2026 indictment ($300M+ via Malaysia/Singapore); December 2025 case ($160M+)." }
  - { who: "Nvidia", what: "Company statements and Huang’s written testimony." }
---

## Bottom line up front

Advanced Nvidia GPUs — including Blackwell hardware never authorized for sale in China — are operating inside China at scale. The diversion runs through third-country resellers, remote leasing, and stockpiling. The Senate Banking Committee hearing on December 3, 2026 put Nvidia CEO Jensen Huang on the record: he says he did not know, and cannot recall the key facts about his company's largest suspect customer. The evidence says the diversion was large, visible, and ongoing for nearly two years.

## Key findings

- **136,000+ advanced Nvidia GPUs** (H100, GB200 NVL72) were bought by Speedmatrix, the Malaysian subsidiary of Megaspeed, between June 2024 and February 2026.
- **~$4.8 billion** in restricted hardware moved through Megaspeed, an Nvidia Cloud Partner with data centres in Malaysia, Thailand, and Indonesia, and Alibaba as its anchor customer.
- **Blackwell is in China.** Bloomberg matched serial numbers: a GB300 NVL72 rack pledged as collateral for a 96-million-yuan loan in Shanghai, and a GB200 server for a 90-million-yuan loan. Blackwell has never been authorized for sale in China.
- **Nearly 400 servers** carrying H100, H200, and Blackwell chips sit at firms in Inner Mongolia, Shanghai, and Anhui linked to the family of Alice Huang, the Megaspeed executive US officials suspect of contact with China's Ministry of State Security (MSS).
- **The smuggling premium is ~2×.** An 8-GPU B300 server cost about $1 million in China in April 2026, versus ~$550,000 in the US.
- **Three routes.** Transshipment through third countries with false end-user paperwork; remote leasing (chips stay offshore, the compute goes to China); and stockpiling ahead of controls.
- **Nvidia's compliance gap is now on the record.** Huang told the House on December 1 that he did not recall how many chips Nvidia sold Megaspeed, what due diligence was done, or why sales were halted. In May 2025 he had said there was no evidence of diversion at all.

::: pull
"The system did not just fail to stop this. It financed it."

— The Footnote, reading the Shanghai loan filings line by line
:::

## Background

Megaspeed was not a fringe reseller. It was an Nvidia Cloud Partner. Its Malaysian subsidiary, Speedmatrix, bought at least 136,000 advanced GPUs from June 2024 to February 2026. Reuters found $13.3 billion in Megaspeed contracts in 2024–25 involving export-controlled Nvidia hardware, and financing records tying up to 764 AI servers or modules — about $270 million — to firms connected to Alice Huang.

The detail that should end every "nobody could have known" defence: the Blackwell serial number was written out *in full* in the Shanghai filings, while the H200 serials were hidden. Someone knew exactly which numbers to hide. And the collateral was accepted by a state-linked bank and a Shanghai-government-owned leasing firm — the hardware wasn't smuggled past the system, it was *underwritten* by it.

The US Bureau of Industry and Security (BIS) has added Megaspeed entities to the Entity List. Two separate US cases frame the scale: an indictment unsealed in October 2026 alleges one California company moved more than $300 million in GPU servers to China via Malaysia and Singapore; a December 2025 DOJ case alleges a network smuggled more than $160 million in chips. Gigabyte traced the Blackwell servers found in Shanghai to its own shipments to a Malaysian customer in late 2025.

Nor was Megaspeed the only door. Oracle reportedly cancelled a ~$7B deal that would have given Tencent access to 100,000 chips through Southeast Asian data centres, and Moonshot AI discussed leasing Blackwell capacity from European data centres. Shanghai Century Li Tong — an Nvidia preferred cloud partner, with reported ties to Alice Huang's sister — served Alibaba and Tencent. The pattern is not one bad customer. It is an industry-shaped hole.

## The hearing — December 3, 2026

The Senate Banking Committee held a public hearing, chaired by Tim Scott, with Elizabeth Warren as ranking member. Huang testified that he "did not see clearly enough, until recently, Nvidia's place in geopolitics," and that he did not know Alice Huang was a spy.

The sharpest questioning came from Senator John Kennedy of Louisiana — see [the Snark Desk](#snark) for the lines, verbatim. Kennedy pressed Huang on the 20-year-old Chinese businesswoman who bought billions of dollars in Nvidia chips, on whether he understood the MSS, and on whether he contacted Commerce Secretary Howard Lutnick about Megaspeed.

Chairman Scott's framing: whether Nvidia is "the cleanup crew or the cover-up crew." Ranking Member Warren's: how Huang "spent years boosting the profits of his company by putting America's national security at risk, and why our government let him do that."

This followed a ~12-hour closed-door session on December 1 with the House Foreign Affairs Committee and the House Select Committee on China. The Republican summary said Huang "had seen reports that chip smuggling had occurred" and did not deny it. Representative Gregory Meeks, the top Democrat, said Huang agreed under oath that some Nvidia chips were diverted to China. Huang's written statement said Nvidia followed the law and that "Megaspeed did not divert chips to China, to the best of my knowledge."

The Justice Department has sent Nvidia subpoenas. Nvidia is not charged, and the Attorney General says the company is not an investigation target.

## What the evidence shows — and what it doesn't

:::: vs
::: established
#### Established

Blackwell hardware is physically in China, confirmed by serial-number matching and loan collateral records. The volume through one customer (136,000 GPUs) is far beyond a paperwork error. The price premium (~2×) confirms a functioning smuggling market.
:::
::: open
#### Not established

That Nvidia as a company knowingly diverted chips, or that Huang personally knew. The DOJ has not charged Nvidia. The gap is between what the company *should* have seen — a Cloud Partner buying 136,000 top-tier GPUs through a Malaysian subsidiary — and what it says it knew.
:::
::::

**The structural problem:** export controls police the sale of chips. They do not police the sale of *compute*. A chip sitting in a Malaysian data centre can be rented remotely to a Chinese firm, and the work still gets done. That is why the Commerce Department moved on November 16, 2026 to require licences for any data centre anywhere selling meaningful compute to China-headquartered firms. The BIS interim final rule took effect November 19, with a compliance deadline of February 17, 2027.

And note the coda already in motion: the H200 is now legal to sell case-by-case — with a 25% tariff attached. The wall became a toll booth. Whether that is policy or surrender with a receipt is a question this garden intends to keep asking.

## Gaps and loopholes

1. **Remote leasing.** The November 16 rule addresses it, but enforcement starts February 17, 2027 — and only for compute sold to China-headquartered firms.
2. **Location verification is voluntary and partial.** Nvidia's "Fleet Intelligence" software tracks location only for enrolled hardware, and only for some overseas cloud providers (100,000+ GPUs). It does not cover the installed base.
3. **Due diligence is the weak link.** A Cloud Partner moving $4.8 billion in restricted hardware through a single subsidiary should have triggered review long before BIS acted.
4. **The affidavit problem.** End-user certificates are paper. The Megaspeed case shows they can be filed and ignored at the same time.

## What to watch

- **Commerce Secretary Lutnick testifies December 17.** His department wrote the rules and enforces them. Expect questions on why Megaspeed was not caught sooner.
- **February 17, 2027.** The compliance deadline for the remote-compute licensing rule. Watch whether data centres actually report, and whether BIS enforces.
- **DOJ subpoenas.** What Nvidia produces — and what it cannot — will shape whether this stays a compliance story or becomes an enforcement one.
- **Fleet Intelligence.** Whether Nvidia makes location verification mandatory for all overseas cloud customers, or keeps it opt-in.
- **The closed-door transcript.** The December 1 House session is not public. If it is released, compare Huang's private answers to his public ones.
