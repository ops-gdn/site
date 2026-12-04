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
disclaimer: "Nvidia, Megaspeed and Alice Huang have not been charged in the matters described. Megaspeed denies wrongdoing; China calls the espionage allegations fabricated."
last_checked: 2026-12-04
# Newest first. Each entry: { date, kind: correction|update, text }. An empty list renders as
# "No corrections", which is a claim — only leave it empty if nothing has needed fixing.
updates:
  - { date: 2026-12-04, kind: correction, text: "Sen. Kennedy described Alice Huang as a businesswoman \"20 years your junior\", not as \"20-year-old\". Reporting puts her age at about 44." }
  - { date: 2026-12-04, kind: correction, text: "Huang said he did not *believe* Alice Huang was a spy (Boston Globe, NBC). We had written that he \"did not know\" she was one, which presumed she is." }
  - { date: 2026-12-04, kind: correction, text: "\"Nvidia is not an investigation target\" came from people familiar with the matter quoted by Bloomberg, not from the Attorney General, who called Nvidia \"a good corporate citizen\". The DOJ subpoenas were also reported from unnamed sources; DOJ has not confirmed them." }
  - { date: 2026-12-04, kind: correction, text: "The 136,000 figure is Bloomberg's count of Nvidia GPUs Megaspeed imported from 2023 to November 2025 (at least $4.6B). We had attached it to Speedmatrix, to June 2024–February 2026, and to specific models. The $4.8B is a separate NYT figure for computing equipment bought by Megaspeed's Malaysian affiliates in that later window; it is not, by itself, restricted hardware moved to China." }
  - { date: 2026-12-04, kind: correction, text: "Loans: only the GB300 rack's serial number was traced (via Gigabyte). The GB200 appears in the ¥90M Kezhan loan with no serial match reported. The third loan was about $30M to Shanghai Longjie, secured on Hopper servers — not \"Long Ji ¥200M\". \"~$301M\" double-counted Reuters' $270M (plus $31M of networking gear from the same records). The ¥386M total is withdrawn." }
  - { date: 2026-12-04, kind: correction, text: "Removed the claims that H200 serial numbers were hidden in the filings and that someone \"knew exactly which numbers to hide\", and the Snark Desk note built on them. They came from one video we have not been able to verify. Removed the unverified pull quote and the unverified \"$3M\" B300 price." }
  - { date: 2026-12-04, kind: correction, text: "The B300 price comparison (~$1M in China vs ~$550K in the US) is Reuters' reporting (Apr 30, 2026), not Bloomberg's." }
  - { date: 2026-12-04, kind: correction, text: "The remote-access rule took effect November 19, 2026. February 17, 2027 is the deadline only for existing arrangements; we had written that enforcement starts then." }
  - { date: 2026-12-04, kind: correction, text: "Nvidia made Fleet Intelligence location verification mandatory for non-US neocloud providers on November 30 — before we filed. We had called it voluntary and asked whether it would become mandatory." }
  - { date: 2026-12-04, kind: correction, text: "Alice Huang is a *former* Megaspeed executive. The MSS-contact allegation is NYT reporting citing people briefed on intelligence; she has not been charged. Century Li Tong: the shareholder tied to her sister exited in 2024, the company says it has no dealings with Alice Huang, and Nvidia removed it from its partner listing." }
  - { date: 2026-12-04, kind: correction, text: "Quotes: Kennedy asked \"do you *think* Elvis is still alive?\"; the rabbit line was \"spouses\", said of people generally. Huang denied Kennedy's account of him joking about the scandal. We had said Huang testified \"under oath\" in the Senate; we have not confirmed that, and now say \"on the record\"." }
  - { date: 2026-12-04, kind: correction, text: "Smaller fixes: the December 2025 DOJ case alleged an attempt to export at least $160M; Megaspeed's data centres are in Malaysia and Indonesia, with an affiliate in Thailand; Gigabyte traced one GB300 sample rack; the H200 case-by-case policy dates from January 2026; the House Intelligence session on December 9 was requested, not confirmed; two video titles and channels corrected." }
  - { date: 2026-12-04, kind: update, text: "Added context: Huang resigned as CEO on November 12 and was reinstated by Nvidia's board on November 23. Added Reuters' own caveats to its figures. Every source is now linked except the New York Times." }
headline: "136,000 chips."
headline_em: "And you didn’t know?"
dek: >-
  Advanced Nvidia GPUs — including Blackwell hardware **never authorized for sale in China** — have turned up
  inside China. On December 3, the Senate Banking Committee put CEO Jensen Huang on the record. His answer, in
  essence: **he did not see clearly.** The paper trail says the warning signs were large, visible, and there for
  nearly two years.
bluf:
  - >-
    The diversion runs three ways: transshipment through third countries with false end-user
    paperwork, remote leasing — the chip stays offshore, the compute goes to China — and stockpiling
    ahead of controls.
  - >-
    Export controls policed the sale of *chips* far more closely than the sale of *compute*. A rule closing that gap
    took effect on November 19; existing arrangements have until February 17, 2027 to get licensed.
  - >-
    No one has been charged — not Nvidia, not Megaspeed, not Alice Huang. The open question is narrower and
    worse: **how do you build a system where you can plausibly not know?**
bluf_copy: >-
  Advanced Nvidia GPUs, including Blackwell hardware never authorized for sale in China, have turned up inside
  China. Megaspeed, an Nvidia Cloud Partner, imported around 136,000 Nvidia GPUs from 2023 to Nov 2025 (Bloomberg);
  a Blackwell rack traced by serial number was pledged as loan collateral in Shanghai. A rule covering remote
  compute took effect Nov 19; existing arrangements have until Feb 17, 2027. No one has been charged.
cartoon:
  src: cartoon.webp
  alt: >-
    Editorial cartoon: the Gardener — a hooded figure in dark clothes with glowing phosphor-green circuit
    trim, face lost in shadow — seated as Senator Kennedy at a Senate hearing desk, holds up a glowing
    green Nvidia GPU as evidence toward a sweating Jensen Huang at the witness table. Caption: 136,000
    chips. And you didn't know?
  caption: >-
    **Editorial cartoon № 001.** The Gardener takes the Kennedy chair and enters the GPU into evidence.
    The arithmetic is Bloomberg's: one Nvidia Cloud Partner, around 136,000 Nvidia GPUs.
numbers:
  - { big: "136,000", accent: "+", label: "Nvidia GPUs", text: "imported by Megaspeed, an Nvidia Cloud Partner, from 2023 to November 2025 — at least $4.6B of hardware (Bloomberg)." }
  - { big: "$4.8", accent: "B", label: "Of computing equipment", text: "bought by Megaspeed's Malaysian affiliates, June 2024 – February 2026, including Nvidia systems (NYT, trade records). Megaspeed denies wrongdoing." }
  - { big: "~1.8", accent: "×", label: "The China premium.", text: "An 8-GPU B300 server cost about $1M in China in April 2026, versus about $550K in the US (Reuters). Somebody was paying for scarcity." }
  - { big: "240,000", label: "Chips in the wider network", text: "— H100, H200 and some A100s, at least $7.5B — per The Information (Nov 10), citing two people who know Alice Huang. Reuters could not independently verify it." }
  - { big: "~400", label: "Servers", text: "with H100, H200 & Blackwell chips — 28 of them Blackwell — at firms in Inner Mongolia, Shanghai & Anhui linked to the family of former Megaspeed executive Alice Huang (NYT)." }
  - { big: "¥186", accent: "M", label: "Across two Shanghai loans", text: "with Nvidia hardware as collateral: Shuoyao ¥96M (a GB300 rack, serial traced) and Kezhan ¥90M (a GB200 and 32 H200 servers). Reuters separately found ~$270M of AI servers registered by firms linked to Alice Huang — with the caveat that the records don't show the chips were prohibited." }
  - { big: "$13.3", accent: "B", label: "In Megaspeed contracts", text: "for 2024–25 involving Nvidia hardware, the largest with an Alibaba unit (Reuters). Reuters notes the documents do not show hardware reaching China." }
  - { big: "800,000", label: "Servers", text: "— the capacity local media reported for one Shanghai site in the Blackwell story. Ambition was not the constraint. Supply was supposed to be." }
videos:
  - id: WYgdgSKkNbo
    title: "Jensen Said These Chips Were Too Big to Smuggle. He Was Wrong."
    by: "The Footnote"
    meta: "Nov 29 · The loan filings"
    text: "The Footnote walks through the Shanghai loan filings and the lenders that accepted Nvidia hardware as collateral. Its own reading of the filings goes further than we have been able to verify."
  - id: 2AOvKwVg3sI
    title: "Smuggled or Rented? How Banned Nvidia Chips Allegedly Reach China"
    by: "CONNECTED on TaiwanPlus"
    meta: "Nov 30 · The routes"
    text: "TaiwanPlus's CONNECTED (The Chain Maker) maps the routes — transshipment, remote leasing, stockpiling — including the Oracle deal that wasn’t and the European leasing talks."
  - id: LM-w0KHG45w
    title: "Nvidia Blackwell Chips Turn Up at China Site Tied to Alice Huang"
    by: "Bloomberg Television"
    meta: "Nov 27 · The serial-number story"
    text: "Bloomberg’s November 27 report: a Blackwell rack, traced by its serial number, pledged as loan collateral at a Shanghai site tied to Alice Huang's family."
  - id: kX7jdEyfpHQ
    title: "NEW NYT REPORTING: Restricted Nvidia chips FOUND at firms linked to Alice Huang"
    by: "MS NOW"
    meta: "Dec 1 · The ~400 servers"
    text: "The New York Times’ December 1 reporting — H100, H200 and Blackwell servers across Inner Mongolia, Shanghai and Anhui — as covered on MS NOW."
watch:
  - date: 2026-12-01
    title: "The 12-hour closed door"
    text: "House Foreign Affairs + Select Committee on China, behind closed doors and under oath. Per the Republican summary, Huang “had seen reports that chip smuggling had occurred” and did not deny it. Lawmakers say they plan to release the transcript. When they do, compare the private answers to the public ones."
  - date: 2026-12-03
    title: "Senate Banking, in public"
    text: "The hearing this brief covers. Kennedy brought the folksy firing squad; Scott asked “cleanup crew or cover-up crew”; Warren asked why the government let it happen."
  - date: 2026-12-09
    title: "House Intelligence — classified session requested"
    text: "Chair Rep. Rick Crawford asked Huang to appear for a classified hearing. Whether he has agreed is not confirmed. No cameras, no Elvis questions — which is exactly why any public readout matters."
  - date: 2026-12-17
    title: "Commerce Secretary Lutnick testifies"
    text: "A public Senate Banking hearing, after he earlier backed out. His department wrote the rules and enforces them. Expect one question in many costumes: why was Megaspeed not caught sooner?"
  - date: 2027-02-17
    title: "The remote-compute deadline for existing deals"
    text: "Existing data centres supplying China-headquartered firms above the rule's compute line must be licensed by this date. Watch whether they apply — and whether BIS enforces when they don’t."
  - when: "January 2027"
    title: "New Congress, more hearings"
    text: "Democrats take the Senate in January, with Warren in line to chair Banking, and have signalled they will question Huang again. Also open: what the reported DOJ subpoenas produce."
quotes:
  - { text: "Do you think Elvis is still alive?", who: "Sen. John Kennedy", note: "To Jensen Huang" }
  - { text: "Do you think you can land on the sun if you go at night?", who: "Sen. John Kennedy", note: "Same witness, same energy" }
  - { text: "Does this amuse you?", who: "Sen. John Kennedy", note: "Citing TV footage of Huang joking about the scandal the night before. Huang: “That is just not true.”" }
  - { text: "We all know people who have cheated on their spouses like a rabbit on spring break.", who: "Sen. John Kennedy", note: "Said of people in general, while questioning Huang about the affair" }
  - { text: "The cleanup crew or the cover-up crew.", who: "Chair Tim Scott", note: "The question Nvidia has to answer" }
  - { text: "I did not see clearly enough, until recently, Nvidia’s place in geopolitics.", who: "Jensen Huang", note: "The defence, in his own words" }
weeding:
  - title: "The toll-booth problem."
    text: "Since January, the H200 has been licensable to China case-by-case, with a 25% tariff attached. A control you can pay to pass is not a control; it’s a revenue line with a flag on it."
  - title: "The partner-badge problem."
    text: "Megaspeed was an Nvidia Cloud Partner. Century Li Tong was on Nvidia's partner listing until Nvidia took it off. The badge that's supposed to mean “vetted” keeps showing up in the stories about where the chips went."
  - title: "The standard we’ll hold."
    text: "“To the best of my knowledge” did a lot of lifting in that written statement. This desk counts how many GPUs fit inside “the best of my knowledge.” Current count, per Bloomberg: around 136,000."
# One URL per source; a source without a url renders as "link pending".
sources:
  - { who: "Senate Banking Committee", what: "Hearing, “Protecting America’s AI Advantage: Oversight of U.S. Export Controls,” December 3, 2026 (public session).", url: "https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls" }
  - { who: "House Foreign Affairs Committee", what: "“Top Five Takeaways” from Huang's transcribed interview, December 1, 2026 (the Republican summary).", url: "https://foreignaffairs.house.gov/news/press-releases/top-five-takeaways-from-jensen-huang-s-transcribed-interview-with-the-house-foreign-affairs-committee" }
  - { who: "CNBC", what: "Dec 2, 2026 — Rep. Meeks: Huang “admitted under oath” some chips had been diverted; Huang's prepared remarks (“to the best of my knowledge”).", url: "https://www.cnbc.com/2026/12/02/jensen-huang-nvidia-chips-china-testimony.html" }
  - { who: "Bloomberg", what: "Nov 27, 2026 — Blackwell at a China site tied to Alice Huang: GB300 serial traced, ¥96M Shuoyao loan; GB200 and H200s in the ¥90M Kezhan loan.", url: "https://www.bloomberg.com/news/articles/2026-11-27/nvidia-blackwell-chips-turn-up-at-china-site-tied-to-alice-huang" }
  - { who: "Bloomberg", what: "Dec 22, 2025 — Megaspeed imported around 136,000 Nvidia GPUs, at least $4.6B, 2023 to Nov 2025; Nvidia Cloud Partner.", url: "https://www.bloomberg.com/news/features/2025-12-22/nvidia-partner-megaspeed-draws-china-chip-smuggling-concerns-in-us" }
  - { who: "Bloomberg (via MENAFN)", what: "Dec 2, 2026 — DOJ subpoenas to Nvidia, per people familiar; those people say Nvidia is not a target.", url: "https://menafn.com/1112052999/DOJ-Subpoenas-Nvidia-in-Widening-China-Chip-Smuggling-Probe" }
  - { who: "Reuters (via WKZO)", what: "Dec 1, 2026 — Megaspeed records reveal $13.3B in Nvidia deals, the largest with an Alibaba unit; documents do not show hardware reaching China.", url: "https://wkzo.com/2026/12/01/exclusive-megaspeed-records-reveal-13-billion-in-nvidia-deals-with-alibaba-unit-inspur-linked-supplier/" }
  - { who: "Reuters (via Korea Times)", what: "Nov 25, 2026 — firms linked to Alice Huang registered ~$270M of AI servers (764 servers/modules); records do not establish the chips were prohibited.", url: "https://www.koreatimes.co.kr/world/20261125/alice-huang-linked-firms-listed-270-mil-in-ai-servers-in-china-records-show" }
  - { who: "Reuters (via Yahoo Finance)", what: "Apr 30, 2026 — B300 server ~$1M in China vs ~$550K in the US.", url: "https://finance.yahoo.com/sectors/technology/articles/exclusive-prices-nvidias-b300-server-064521420.html" }
  - { who: "New York Times", what: "Dec 1, 2026 — ~400 servers (28 Blackwell) at firms linked to Alice Huang's family; $4.8B of purchases by Megaspeed's Malaysian affiliates; Nov 22 reporting on alleged MSS contact." }
  - { who: "The Information", what: "Nov 10, 2026 — ~240,000 chips / $7.5B+ network; Century Li Tong.", url: "https://www.theinformation.com/articles/jensen-huangs-yearslong-ties-alice-huang-enabled-nvidia-chip-sales-china" }
  - { who: "Federal Register / BIS", what: "“Addressing Remote Access to Advanced Semiconductors,” 91 FR 74970 (released Nov 16; effective Nov 19, 2026; existing arrangements by Feb 17, 2027).", url: "https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors" }
  - { who: "Federal Register / BIS", what: "Entity List additions including Megaspeed entities, 91 FR 76148 (effective Nov 23, 2026).", url: "https://www.federalregister.gov/documents/2026/11/25/2026-23999/additions-to-the-entity-list" }
  - { who: "DOJ", what: "Oct 1, 2026 — California man arrested over $300M+ of export-controlled servers to China via Malaysia/Singapore.", url: "https://www.justice.gov/opa/pr/california-man-arrested-smuggling-more-300-million-export-controlled-computer-servers-china" }
  - { who: "DOJ", what: "Dec 8, 2025 — network that tried to export at least $160M of H100/H200 GPUs shut down.", url: "https://www.justice.gov/opa/pr/us-authorities-shut-down-major-china-linked-ai-tech-smuggling-network" }
  - { who: "Nvidia", what: "Nov 23, 2026 — board reinstates Huang as President and CEO (he resigned Nov 12).", url: "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director" }
  - { who: "Boston Globe", what: "Dec 3, 2026 hearing live updates — Huang “did not believe” Alice Huang was a spy; his denial of Kennedy's joking claim.", url: "https://www.bostonglobe.com/2026/12/03/nation/nvidia-jensen-huang-senate-hearing-live-updates/" }
  - { who: "Tom's Hardware", what: "May 2025 — Huang at Computex: “There's no evidence of any AI chip diversion.”", url: "https://www.tomshardware.com/tech-industry/artificial-intelligence/nvidia-ceo-jensen-huang-says-theres-no-evidence-of-any-ai-chip-diversion" }
  - { who: "Guru3D", what: "Nov 30, 2026 — Nvidia makes GPU location verification mandatory for overseas AI cloud providers (secondary report).", url: "https://www.guru3d.com/story/nvidia-makes-gpu-location-verification-mandatory-for-overseas-ai-cloud-providers/" }
---

## Bottom line up front

Advanced Nvidia GPUs — including Blackwell hardware never authorized for sale in China — have turned up inside China, traced through loan filings and serial numbers. The routes run through third-country resellers, remote leasing, and stockpiling. On December 3, 2026 the Senate Banking Committee put Nvidia CEO Jensen Huang on the record: he says he did not see it clearly, and two days earlier he could not recall the key facts about his company's dealings with Megaspeed, its biggest Southeast Asian partner. No one has been charged. The warning signs were large, visible, and there for nearly two years.

## Key findings

- **Around 136,000 Nvidia GPUs**, at least $4.6 billion of hardware, were imported by Megaspeed, an Nvidia Cloud Partner, from 2023 to November 2025 (Bloomberg). Separately, Megaspeed's Malaysian affiliates bought **$4.8 billion** of computing equipment, including Nvidia systems, between June 2024 and February 2026 (New York Times, trade records). Megaspeed denies wrongdoing.
- **Blackwell is in China.** Bloomberg traced a GB300 NVL72 rack by its serial number — via Gigabyte, to a Malaysian customer — to a Shanghai firm that pledged it as collateral for a 96-million-yuan loan. A GB200 server and 32 H200 servers appear in a separate 90-million-yuan loan. Blackwell has never been authorized for sale in China.
- **Nearly 400 servers** carrying H100, H200 and Blackwell chips — 28 of them Blackwell — sit at firms in Inner Mongolia, Shanghai and Anhui linked to the family of Alice Huang, a former Megaspeed executive (New York Times).
- **The China premium is real.** An 8-GPU B300 server cost about $1 million in China in April 2026, versus about $550,000 in the US (Reuters).
- **Three routes.** Transshipment through third countries with false end-user paperwork; remote leasing (chips stay offshore, the compute goes to China); and stockpiling ahead of controls.
- **Nvidia's compliance gap is now on the record.** According to the House Foreign Affairs Committee's Republican summary, Huang could not recall on December 1 how many chips Nvidia sold Megaspeed, what due diligence was done, or why sales were halted. In May 2025 he had said there was "no evidence of any AI chip diversion".

## Background

Megaspeed was not a fringe reseller. It was an Nvidia Cloud Partner, with data centres in Malaysia and Indonesia and an affiliate in Thailand. Reuters found $13.3 billion in Megaspeed contracts in 2024–25 involving Nvidia hardware, the largest with an Alibaba unit, though Reuters notes the documents do not show hardware reaching China. Reuters also found Chinese registry records listing about 764 AI servers or modules — about $270 million — at firms linked to Alice Huang; the records do not establish that the chips were prohibited.

Alice Huang left Megaspeed in 2025, by the company's account. The New York Times, citing people briefed on intelligence, reported that US officials believe she was in contact with an officer of China's Ministry of State Security (MSS). She has not been charged. China calls the allegations fabricated, and officials told Congress on November 24 there was no evidence the ministry had directed her relationship with Huang.

The Blackwell paper trail matters because it is checkable: a serial number in a Shanghai loan filing, traced by the server's maker to its own shipment to a Malaysian customer in late 2025. The lenders were Shanghai Innovation Bank and a leasing firm owned by a Shanghai government agency. The hardware wasn't hidden from the financial system; it was accepted as collateral by it.

The US Bureau of Industry and Security (BIS) added seven Megaspeed entities in Malaysia, Singapore and Thailand to the Entity List, effective November 23. Two separate US cases frame the wider trade: an indictment announced in October 2026 alleges a California man smuggled more than $300 million in servers to China via Malaysia and Singapore; a December 2025 DOJ case alleges a network tried to export at least $160 million of H100 and H200 GPUs.

Nor was Megaspeed the only door. Oracle reportedly cancelled a ~$7B deal that would have given Tencent access to 100,000 chips through Southeast Asian data centres, and Moonshot AI discussed leasing Blackwell capacity from European data centres. Shanghai Century Li Tong was founded by a shareholder controlled by Alice Huang's sister, who exited in 2024; chips it rented out ultimately served Alibaba, Tencent and smaller labs, according to The Information. The company says it has no dealings with Alice Huang, and Nvidia has removed it from its partner listing. The pattern is not one bad customer. It is an industry-shaped hole.

Huang himself resigned as Nvidia's CEO on November 12 and was reinstated by the board on November 23, which said he had been "the target of a foreign intelligence effort" and that an independent investigation would proceed.

## The hearing — December 3, 2026

The Senate Banking Committee held a public hearing, chaired by Tim Scott, with Elizabeth Warren as ranking member. Huang testified that he "did not see clearly enough, until recently, Nvidia's place in geopolitics," and that he did not believe Alice Huang was a spy.

The sharpest questioning came from Senator John Kennedy of Louisiana — see [the Snark Desk](#snark) for the lines. Kennedy pressed Huang on a Chinese businesswoman "20 years your junior" whose company bought billions of dollars of Nvidia hardware, on whether he understood the MSS, and on whether he called Commerce Secretary Howard Lutnick about Megaspeed.

Chairman Scott's framing: whether Nvidia would be part of "the cleanup crew or the cover-up crew." Ranking Member Warren's: how Huang "spent years boosting the profits of his company by putting America's national security at risk, and why our government let him do that."

This followed a closed-door session of nearly 12 hours on December 1 with the House Foreign Affairs Committee and the House Select Committee on China. The Republican summary said Huang "had seen reports that chip smuggling had occurred" and did not deny it. Representative Gregory Meeks, the top Democrat, said Huang "admitted under oath that he now agrees that some NVIDIA chips had been diverted to China." Huang's prepared remarks said Nvidia followed the law and that "Megaspeed did not divert chips to China, to the best of my knowledge."

Bloomberg and ABC, citing unnamed sources, report that the Justice Department has subpoenaed Nvidia; DOJ has not confirmed it. People familiar with the matter told Bloomberg that Nvidia is not a target. Attorney General Todd Blanche has called Nvidia "a good corporate citizen".

## What the evidence shows — and what it doesn't

:::: vs
::: established
#### Established

Blackwell hardware is physically in China: a GB300 rack's serial number in a Shanghai loan filing, traced by its maker. Nvidia's largest Southeast Asian partner imported around 136,000 Nvidia GPUs in under three years. Top-end servers sold in China at nearly twice the US price this spring.
:::
::: open
#### Not established

That Megaspeed diverted chips, that Nvidia as a company knowingly allowed it, or that Huang personally knew. No one is charged. Reuters' own records don't show hardware reaching China. The gap is between what the company *should* have seen — a Cloud Partner importing six-figure GPU volumes — and what it says it knew.
:::
::::

**The structural problem:** export controls policed the sale of chips far more closely than the sale of *compute*. A chip sitting in a Malaysian data centre can be rented remotely to a Chinese firm, and the work still gets done. That is why Commerce announced on November 16, 2026 a rule requiring licences for exports to data centres, anywhere, that supply a significant volume of computing power to companies headquartered in China, Macau or other D:5 countries. It took effect November 19; existing arrangements have until February 17, 2027.

And note the coda: since January 2026, the H200 has been licensable to China case-by-case, with a 25% tariff attached. The wall became a toll booth. Whether that is policy or surrender with a receipt is a question this garden intends to keep asking.

## Gaps and loopholes

1. **Existing arrangements.** The new rule is in force, but existing data-centre arrangements have until February 17, 2027 to be licensed — and it covers only compute supplied to companies headquartered in the listed countries.
2. **Location verification is partial.** Since November 30, Nvidia requires non-US neocloud providers to use its "Fleet Intelligence" location verification. It covers Blackwell and newer hardware, not US providers, and not the older installed base.
3. **Due diligence is the weak link.** A Cloud Partner importing around 136,000 GPUs in under three years should have triggered review long before BIS acted.
4. **The affidavit problem.** End-user certificates are paper. Paper can be filed and ignored at the same time.

## What to watch

- **Commerce Secretary Lutnick testifies December 17.** His department wrote the rules and enforces them. Expect questions on why Megaspeed was not caught sooner.
- **February 17, 2027.** The licensing deadline for existing remote-compute arrangements. Watch whether data centres actually apply, and whether BIS enforces.
- **The reported DOJ subpoenas.** What Nvidia produces will shape whether this stays a compliance story or becomes an enforcement one.
- **Fleet Intelligence.** Whether verification extends to US providers and older hardware.
- **The closed-door transcript.** Lawmakers say they plan to release the December 1 House transcript. When they do, compare Huang's private answers to his public ones.
