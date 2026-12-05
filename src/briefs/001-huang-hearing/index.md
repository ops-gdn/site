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
disclaimer: "Nvidia, Megaspeed and Alice Huang have not been charged in the matters described. Megaspeed denies wrongdoing; China has denied the spy allegations."
last_checked: 2026-12-05
# Newest first. Each entry: { date, kind: correction|update, text }. An empty list renders as
# "No corrections", which is a claim — only leave it empty if nothing has needed fixing.
updates:
  - { date: 2026-12-05, kind: update, text: "Added our comparison of Nvidia's two ways of reporting revenue by region: from February 2023 to July 2025, at least $15.3 billion of revenue from customers headquartered in China (including Hong Kong) was billed somewhere else." }
  - { date: 2026-12-05, kind: update, text: "Added Nvidia's December 4 late-filing notice (an independent board investigation, material weaknesses, a re-evaluation of shipments of controlled products in Taiwan); how Nvidia's own filings describe the revenue-reporting change Huang explained under oath; our calculation from UN Comtrade of Thailand's server exports to China and Hong Kong in April–May 2025; the shared addresses in the Entity List entries; the US-headquarters carve-out in the remote-access rule; and the December 10 deadline for senators' written questions." }
  - { date: 2026-12-05, kind: correction, text: "Huang said Nvidia got \"the impression they did not want us to look at *some of* the boxes\", and in that answer called it a \"no ship list\". We had quoted \"look at the boxes\" and called it a no-sell list only." }
  - { date: 2026-12-05, kind: correction, text: "Lutnick's December 17 appearance is public: Chair Scott said he \"has agreed publicly to testify in open session\", and the subpoena the committee authorized is for \"an open and public hearing\". We had written that whether the session is public was disputed." }
  - { date: 2026-12-05, kind: correction, text: "The Entity List entry for Apex Enterprise Solutions (Singapore) does not mention Alibaba; that link comes from press reports. We had called it \"Alibaba's Singapore unit\" without attribution." }
  - { date: 2026-12-04, kind: correction, text: "Sen. Kennedy described Alice Huang as a businesswoman \"20 years your junior\". We had written \"the 20-year-old Chinese businesswoman\"; she is reported to be in her early forties." }
  - { date: 2026-12-04, kind: correction, text: "Huang said he did not *believe* Alice Huang was a spy (Boston Globe). We had written that he \"did not know\" she was one, which presumed she is." }
  - { date: 2026-12-04, kind: correction, text: "\"Nvidia is not an investigation target\" came from people familiar with the matter quoted by Bloomberg, not from the Attorney General, who called Nvidia \"a good corporate citizen\". The DOJ subpoenas are also reported by Bloomberg from unnamed sources; DOJ has not confirmed them." }
  - { date: 2026-12-04, kind: correction, text: "The 136,000 figure is Bloomberg's count of Nvidia GPUs that Megaspeed imported from 2023 to November 2025 (at least $4.6B). Bloomberg said it found no evidence those chips were diverted to China. We had attached the figure to Speedmatrix, to June 2024–February 2026 and to specific models, and implied it was diverted hardware. The $4.8B is a separate New York Times figure for computing equipment bought by Megaspeed's Malaysian affiliates; it is not, by itself, restricted hardware moved to China." }
  - { date: 2026-12-04, kind: correction, text: "Loans: only the GB300 rack's serial number was traced. The GB200 appears in the ¥90M Kezhan loan with no serial match reported. The third loan, ¥200M from Shanghai Innovation Bank, went to Shanghai Longjie (we had \"Long Ji\") and was secured on Hopper-generation servers, not Blackwell. \"~$301M\" double-counted Reuters' $270M with $31M of networking gear from the same records, and has been removed." }
  - { date: 2026-12-04, kind: correction, text: "Removed the claims that H200 serial numbers were hidden in the filings and that someone \"knew exactly which numbers to hide\", and the Snark Desk note built on them. They came from one video we have not been able to verify. Removed an unverified pull quote and an unverified \"$3M\" B300 price." }
  - { date: 2026-12-04, kind: correction, text: "The B300 price comparison (~$1M in China vs ~$550K in the US) is Reuters' reporting (Apr 30, 2026), not Bloomberg's." }
  - { date: 2026-12-04, kind: correction, text: "The remote-access rule took effect November 19, 2026; February 17, 2027 is the deadline only for existing arrangements. It covers companies headquartered in the listed countries or whose ultimate parent is. We had written that enforcement starts in February." }
  - { date: 2026-12-04, kind: correction, text: "On November 30 — before we filed — Nvidia announced it would require non-US neocloud providers to use its Fleet Intelligence location verification. We had called it voluntary and asked whether it would become mandatory." }
  - { date: 2026-12-04, kind: correction, text: "Alice Huang is a *former* Megaspeed executive; the MSS-contact allegation is New York Times reporting citing people briefed on intelligence, and she has not been charged. Shanghai Century Litong (we had \"Li Tong\"): Alice Huang's sister reportedly stepped away from it in 2024, and Nvidia's listing for it was gone by December 1, the Times reported." }
  - { date: 2026-12-04, kind: correction, text: "Quotes: Kennedy asked \"do you *think* Elvis is still alive?\"; the rabbit line was \"spouses\", said of people generally. Huang denied Kennedy's account of him joking about the scandal." }
  - { date: 2026-12-04, kind: correction, text: "Smaller fixes: the December 2025 DOJ case alleged an attempt to export at least $160M; Gigabyte says the GB300 rack was a sample shipped with export licences to a Malaysian customer; the H200 case-by-case policy dates from January 2026; the House Intelligence session on December 9 was requested, not confirmed; the House closed-door session ran more than 11 hours; Megaspeed's \"Nvidia Cloud Partner\" status is its own description; two video titles and channels corrected." }
  - { date: 2026-12-04, kind: update, text: "Added Huang's November 12 resignation and November 23 reinstatement, Nvidia's own account of its checks on Megaspeed, Bloomberg's and Reuters' own caveats on their figures, and denials where they exist. Every source is now linked except the New York Times, which we could not reach." }
headline: "136,000 chips."
headline_em: "And you didn’t know?"
dek: >-
  Advanced Nvidia GPUs — including Blackwell hardware **never authorized for sale in China** — have turned up
  inside China. On December 3, the Senate Banking Committee put CEO Jensen Huang under oath. His answer, in
  essence: **he did not see clearly.** The paper trail says the warning signs were large, visible, and there for
  nearly two years.
bluf:
  - >-
    Chips reach China three ways: transshipment through third countries with false end-user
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
  China. Megaspeed, which describes itself as an Nvidia Cloud Partner, imported around 136,000 Nvidia GPUs from 2023
  to Nov 2025 (Bloomberg, which found no evidence they were diverted); a Blackwell rack traced by serial number was
  pledged as loan collateral in Shanghai. A rule covering remote compute took effect Nov 19; existing arrangements
  have until Feb 17, 2027. No one has been charged.
cartoon:
  src: cartoon.webp
  alt: >-
    Editorial cartoon: the Gardener — a hooded figure in dark clothes with glowing phosphor-green circuit
    trim, face lost in shadow — seated as Senator Kennedy at a Senate hearing desk, holds up a glowing
    green Nvidia GPU as evidence toward a sweating Jensen Huang at the witness table. Caption: 136,000
    chips. And you didn't know?
  caption: >-
    **Editorial cartoon № 001.** The Gardener takes the Kennedy chair and enters the GPU into evidence.
    The 136,000 is Bloomberg's count of Nvidia GPUs imported by one partner, Megaspeed.
numbers:
  - { big: "136,000", accent: "+", label: "Nvidia GPUs", text: "imported by Megaspeed from 2023 to November 2025 — at least $4.6B of hardware (Bloomberg). Bloomberg said it found no evidence those chips were diverted." }
  - { big: "$15.3", accent: "B", label: "Billed outside China", text: "— revenue from China-headquartered customers that Nvidia booked to other billing locations, February 2023 to July 2025. Our sum from Nvidia's original and restated regional tables; a lower bound." }
  - { big: "$1.6", accent: "B", label: "Thailand → China & Hong Kong", text: "of server-class exports (HS 847150) in April and May 2025 — 92% of everything Thailand exported in that category in those two months. May alone was about 21× Thailand's 2024 monthly average. Our calculation from Thailand's own figures in UN Comtrade; the code covers all servers, not only GPU servers." }
  - { big: "$4.8", accent: "B", label: "Of computing equipment", text: "bought by Megaspeed's Malaysian affiliates, June 2024 – February 2026, including Nvidia systems (NYT, trade records). Megaspeed denies wrongdoing." }
  - { big: "~1.8", accent: "×", label: "The China premium.", text: "An 8-GPU B300 server cost about $1M in China in April 2026, versus about $550K in the US (Reuters). Somebody was paying for scarcity." }
  - { big: "240,000", label: "Chips in the wider network", text: "— H100, H200 and some A100s — per The Information (Nov 10). Reuters could not independently verify it." }
  - { big: "~400", label: "Servers", text: "with H100, H200 & Blackwell chips at firms in Inner Mongolia, Shanghai & Anhui linked to the family of former Megaspeed executive Alice Huang (NYT)." }
  - { big: "¥386", accent: "M", label: "Across three Shanghai loans", text: "with Nvidia servers as collateral (Bloomberg): Shuoyao ¥96M (a GB300 rack, serial traced), Kezhan ¥90M (a GB200 and 32 H200 servers), Longjie ¥200M (Hopper servers). Separately, Reuters found ~$270M of AI servers registered by firms linked to Alice Huang, noting the records don't show the chips were prohibited." }
  - { big: "$13.3", accent: "B", label: "In Megaspeed contracts", text: "for 2024–25 involving Nvidia hardware, the largest with an Alibaba unit (Reuters). Reuters notes the documents do not show hardware reaching China." }
  - { big: "800,000", label: "Servers", text: "— the capacity reported for one Shanghai site in the Blackwell story. Ambition was not the constraint. Supply was supposed to be." }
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
videos_intro: "Independent walk-throughs — filings, serials, and routes, on camera."
watch_intro: "Dates that decide whether this stays a compliance story or becomes an enforcement one."
watch:
  - date: 2026-12-01
    title: "The 11-hour closed door"
    text: "House Foreign Affairs + Select Committee on China, behind closed doors for more than 11 hours; Rep. Meeks says Huang answered under oath. Per the Republican summary, Huang “had seen reports that chip smuggling had occurred” and did not deny it. The transcript has not been released."
  - date: 2026-12-03
    title: "Senate Banking, in public"
    text: "The hearing this brief covers. Kennedy brought the folksy firing squad; Scott asked “cleanup crew or cover-up crew”; Warren asked why the government let it happen."
  - date: 2026-12-09
    title: "House Intelligence — classified session requested"
    text: "Chair Rep. Rick Crawford asked Huang to appear for a classified hearing. Huang has not said publicly whether he will. No cameras, no Elvis questions — which is exactly why any public readout matters."
  - when: "By about December 9"
    title: "Nvidia's delayed 10-Q"
    text: "Nvidia says it will file its quarterly report within the extension period. Watch what it says about the Taiwan shipments it is re-evaluating, and about the board's investigation."
  - date: 2026-12-10
    title: "Senators' written questions due"
    text: "Questions for the record are due at noon; Huang answers in writing within 30 days. The answers are where vague hearing replies get pinned down."
  - date: 2026-12-17
    title: "Commerce Secretary Lutnick, in public"
    text: "Chair Scott says Lutnick \"has agreed publicly to testify in open session\"; the committee also authorized a subpoena for \"an open and public hearing\" if he doesn't. His department wrote the rules and enforces them."
  - date: 2027-02-17
    title: "The remote-compute deadline for existing deals"
    text: "Existing data centres supplying covered companies above the rule's compute line must be licensed by this date. Watch whether they apply — and whether BIS enforces when they don’t."
  - when: "January 2027"
    title: "New Congress"
    text: "Democrats take the Senate in January, with Warren poised to chair Banking. Also open: what the reported DOJ subpoenas produce."
quotes:
  - { text: "Do you think Elvis is still alive?", who: "Sen. John Kennedy", note: "To Jensen Huang" }
  - { text: "Do you think you can land on the sun if you go at night?", who: "Sen. John Kennedy", note: "Same witness, same energy" }
  - { text: "Does this amuse you?", who: "Sen. John Kennedy", note: "Citing TV footage of Huang joking about the scandal the night before. Huang: “That is just not true.”" }
  - { text: "We all know people who have cheated on their spouses like a rabbit on spring break.", who: "Sen. John Kennedy", note: "Said of people in general, while questioning Huang about the affair" }
  - { text: "The cleanup crew or the cover-up crew.", who: "Chair Tim Scott", note: "The question Nvidia has to answer" }
  - { text: "I did not see clearly enough, until recently, Nvidia’s place in geopolitics.", who: "Jensen Huang", note: "The defence, in his own words" }
weeding:
  - title: "The toll-booth problem."
    text: "Since January, the H200 has been licensable to China case-by-case — and a separate proclamation puts a 25% tariff on it. A control you can pay to pass is not a control; it’s a revenue line with a flag on it."
  - title: "The partner-badge problem."
    text: "Megaspeed called itself an Nvidia Cloud Partner. Century Litong was on Nvidia's partner listing until the listing disappeared. The badge that's supposed to mean “vetted” keeps showing up in the stories about where the chips went."
  - title: "The standard we’ll hold."
    text: "“To the best of my knowledge” did a lot of lifting in that written statement. This desk will keep asking what Nvidia's knowledge covered — and what its checks on a partner that imported around 136,000 GPUs were designed to catch."
# One URL per source; a source without a url renders as "link pending".
sources:
  - { who: "Tech Policy Press", what: "Transcript of the December 3, 2026 Senate Banking hearing (automatically generated).", url: "https://www.techpolicy.press/transcript-of-nvidia-ceo-jensen-huangs-testimony-before-the-senate-banking-committee/" }
  - { who: "Senate Banking Committee", what: "Hearing page, “Protecting America’s AI Advantage: Oversight of U.S. Export Controls,” December 3, 2026.", url: "https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls" }
  - { who: "House Foreign Affairs Committee", what: "“Top Five Takeaways” from Huang's transcribed interview, December 1, 2026 (the Republican summary).", url: "https://foreignaffairs.house.gov/news/press-releases/top-five-takeaways-from-jensen-huang-s-transcribed-interview-with-the-house-foreign-affairs-committee" }
  - { who: "CNBC", what: "Dec 2, 2026 — Rep. Meeks: Huang “admitted under oath” some chips had been diverted; Huang's prepared remarks (“to the best of my knowledge”).", url: "https://www.cnbc.com/2026/12/02/jensen-huang-nvidia-chips-china-testimony.html" }
  - { who: "Boston Globe", what: "Dec 3, 2026 hearing live updates — Huang sworn in; “did not believe” Alice Huang was a spy; his account of site visits and the no-sell list; Lutnick's Dec 17 plans; Warren poised to chair Banking.", url: "https://www.bostonglobe.com/2026/12/03/nation/nvidia-jensen-huang-senate-hearing-live-updates/" }
  - { who: "Bloomberg", what: "Nov 27, 2026 — Blackwell at a China site tied to Alice Huang: GB300 serial traced, ¥96M Shuoyao loan; GB200 and H200s in the ¥90M Kezhan loan; ¥200M Longjie loan on Hopper servers.", url: "https://www.bloomberg.com/news/articles/2026-11-27/nvidia-blackwell-chips-turn-up-at-china-site-tied-to-alice-huang" }
  - { who: "Bloomberg", what: "Dec 22, 2025 — Megaspeed imported around 136,000 Nvidia GPUs, at least $4.6B, 2023 to Nov 2025; no evidence found of diversion.", url: "https://www.bloomberg.com/news/features/2025-12-22/nvidia-partner-megaspeed-draws-china-chip-smuggling-concerns-in-us" }
  - { who: "Bloomberg (via MENAFN)", what: "Dec 2, 2026 — DOJ subpoenas to Nvidia, per people familiar, who say Nvidia is not a target; Attorney General Blanche's “good corporate citizen”.", url: "https://menafn.com/1112052999/DOJ-Subpoenas-Nvidia-in-Widening-China-Chip-Smuggling-Probe" }
  - { who: "Reuters (via WKZO)", what: "Dec 1, 2026 — Megaspeed records reveal $13.3B in Nvidia deals, the largest with an Alibaba unit; documents do not show hardware reaching China; Megaspeed says Alice Huang left in August 2025.", url: "https://wkzo.com/2026/12/01/exclusive-megaspeed-records-reveal-13-billion-in-nvidia-deals-with-alibaba-unit-inspur-linked-supplier/" }
  - { who: "Reuters (via Korea Times)", what: "Nov 25, 2026 — firms linked to Alice Huang registered ~$270M of AI servers (764 servers/modules); records do not establish the chips were prohibited.", url: "https://www.koreatimes.co.kr/world/20261125/alice-huang-linked-firms-listed-270-mil-in-ai-servers-in-china-records-show" }
  - { who: "Reuters (via Yahoo Finance)", what: "Apr 30, 2026 — B300 server ~$1M in China vs ~$550K in the US.", url: "https://finance.yahoo.com/sectors/technology/articles/exclusive-prices-nvidias-b300-server-064521420.html" }
  - { who: "Reuters (via TimesLive)", what: "Nov 30, 2026 — Gigabyte traces the GB300 rack to a sample shipped with export licences to a Malaysian customer; it does not know how it reached China.", url: "https://www.timeslive.co.za/news/world/2026-11-30-taiwans-gigabyte-traces-banned-nvidia-chips-reportedly-in-china-to-malaysian-customer/" }
  - { who: "New York Times", what: "Dec 1, 2026 — ~400 servers at firms linked to Alice Huang's family; $4.8B of purchases by Megaspeed's Malaysian affiliates; Century Litong delisted; Nov 22 reporting on alleged MSS contact." }
  - { who: "The Information", what: "Nov 10, 2026 — the ~240,000-chip network.", url: "https://www.theinformation.com/articles/jensen-huangs-yearslong-ties-alice-huang-enabled-nvidia-chip-sales-china" }
  - { who: "Reuters (via HuffPost)", what: "Nov 2026 — summary of The Information's report; Reuters could not independently verify it.", url: "https://www.huffpost.com/entry/nvidia-ceo-affair-china-chip-shipments_n_6af30b81e4b0a8468d8a9853" }
  - { who: "Federal Register / BIS", what: "“Addressing Remote Access to Advanced Semiconductors,” 91 FR 74970 (filed Nov 16; effective Nov 19, 2026; existing arrangements within 90 days).", url: "https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23529.htm" }
  - { who: "Nvidia (SEC)", what: "Form 12b-25 (NT 10-Q), Dec 4, 2026: board investigation, material weaknesses, controls conclusions no longer to be relied on, Taiwan shipments under re-evaluation.", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000095/q3fy27nt10-q.htm" }
  - { who: "Nvidia (SEC)", what: "Form 10-Q, quarter ended Oct 26, 2025: revenue by customer headquarters; \"end customer and shipping location may be different\".", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581025000230/nvda-20251026.htm" }
  - { who: "Nvidia (SEC)", what: "Form 10-K for FY2025, revenue by region on the billing-location basis (FY2024–FY2025).", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581025000023/R85.htm" }
  - { who: "Nvidia (SEC)", what: "Form 10-K for FY2026, revenue by region on the customer-headquarters basis, with FY2024–FY2025 restated.", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/R84.htm" }
  - { who: "Nvidia (SEC)", what: "Form 10-Q, quarter ended Apr 27, 2025: revenue by region, billing-location basis.", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581025000116/R68.htm" }
  - { who: "Nvidia (SEC)", what: "Form 10-Q, quarter ended Apr 26, 2026: Feb–Apr 2025 restated on the headquarters basis.", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000052/R64.htm" }
  - { who: "Nvidia (SEC)", what: "Form 10-Q, quarter ended Jul 26, 2026: May–Jul 2025 restated on the headquarters basis.", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/R65.htm" }
  - { who: "Nvidia (SEC)", what: "Form 10-Q, quarter ended Jul 27, 2025: revenue by billing location; Singapore used \"to centralize invoicing\"; over 99% of controlled revenue billed to Singapore from US-based customers.", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581025000209/nvda-20250727.htm" }
  - { who: "DOJ", what: "Mar 19, 2026 — three charged over diverting a US manufacturer's servers to China via a Southeast Asian company; at least ~$510M between late April and mid-May 2025.", url: "https://www.justice.gov/opa/pr/three-charged-conspiring-unlawfully-divert-cutting-edge-us-artificial-intelligence" }
  - { who: "UN Comtrade", what: "Thailand's reported trade in HS 847150, monthly, 2024–2025, partners China, Hong Kong and Taiwan (\"Other Asia, nes\"), all customs procedures. Our sums; query reporterCode=764, cmdCode=847150, flowCode=X,M.", url: "https://comtradeapi.un.org/public/v1/preview/C/M/HS?reporterCode=764&period=202505&partnerCode=0,156,344,490&cmdCode=847150&flowCode=X,M" }
  - { who: "Federal Register / BIS", what: "Entity List additions — seven entities in Malaysia, Singapore and Thailand, including three Megaspeed companies — 91 FR 76148, effective Nov 23, 2026.", url: "https://www.govinfo.gov/content/pkg/FR-2026-11-25/html/2026-23999.htm" }
  - { who: "DOJ", what: "Oct 1, 2026 — California man arrested over $300M+ of export-controlled servers to China via Malaysia/Singapore.", url: "https://www.justice.gov/opa/pr/california-man-arrested-smuggling-more-300-million-export-controlled-computer-servers-china" }
  - { who: "DOJ", what: "Dec 8, 2025 — network that exported and attempted to export at least $160M of H100/H200 GPUs shut down.", url: "https://www.justice.gov/opa/pr/us-authorities-shut-down-major-china-linked-ai-tech-smuggling-network" }
  - { who: "Nvidia (SEC)", what: "Form 8-K: Huang resigned as President and CEO, Nov 12, 2026.", url: "https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000082/nvidiaannouncesceotransiti.htm" }
  - { who: "Nvidia", what: "Nov 23, 2026 — board reinstates Huang, citing recent reporting that he was the target of a foreign intelligence effort.", url: "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director" }
  - { who: "Tom's Hardware", what: "May 2025 — Huang at Computex: “There's no evidence of any AI chip diversion.”", url: "https://www.tomshardware.com/tech-industry/artificial-intelligence/nvidia-ceo-jensen-huang-says-theres-no-evidence-of-any-ai-chip-diversion" }
  - { who: "Channel Insider", what: "Nov 30, 2026 — Nvidia to require location verification for non-US AI cloud providers (secondary report).", url: "https://www.channelinsider.com/infrastructure/news-nvidia-ai-chip-controls-cloud-providers/" }
---

## Bottom line up front

Advanced Nvidia GPUs — including Blackwell hardware never authorized for sale in China — have turned up inside China, traced through loan filings and serial numbers. The routes run through third-country resellers, remote leasing, and stockpiling. On December 3, 2026 the Senate Banking Committee put Nvidia CEO Jensen Huang under oath: he says he did not see it clearly. Two days earlier, according to the House Foreign Affairs Committee's Republican summary, he could not recall the key facts about Nvidia's dealings with Megaspeed, a major Southeast Asian buyer. No one has been charged. The warning signs were large, visible, and there for nearly two years.

## Key findings

- **Around 136,000 Nvidia GPUs**, at least $4.6 billion of hardware, were imported by Megaspeed from 2023 to November 2025 (Bloomberg, which said it found no evidence those chips were diverted to China). Separately, Megaspeed's Malaysian affiliates bought **$4.8 billion** of computing equipment, including Nvidia systems, between June 2024 and February 2026 (New York Times, trade records). Megaspeed denies wrongdoing.
- **Blackwell is in China.** Bloomberg traced a GB300 NVL72 rack by its serial number to a Shanghai firm that pledged it as collateral for a 96-million-yuan loan. Gigabyte, which built it, says it was a sample shipped with export licences to a Malaysian customer in late 2025, and that it does not know how it reached China. A GB200 server and 32 H200 servers appear in a separate 90-million-yuan loan. Blackwell has never been authorized for sale in China.
- **Nearly 400 servers** carrying H100, H200 and Blackwell chips sit at firms in Inner Mongolia, Shanghai and Anhui linked to the family of Alice Huang, a former Megaspeed executive (New York Times).
- **The China premium is real.** An 8-GPU B300 server cost about $1 million in China in April 2026, versus about $550,000 in the US (Reuters).
- **Three routes.** Transshipment through third countries with false end-user paperwork; remote leasing (chips stay offshore, the compute goes to China); and stockpiling ahead of controls.
- **Nvidia's compliance gap is now on the record.** According to the House Foreign Affairs Committee's Republican summary, Huang could not recall on December 1 how many chips Nvidia sold Megaspeed, what due diligence was done, or why sales were halted. In May 2025 he had said there was "no evidence of any AI chip diversion".
- **Nvidia now says its own controls failed.** In a December 4 SEC notice delaying its quarterly report, Nvidia disclosed an independent board investigation of Huang's relationship with a former Megaspeed executive, including "whether there have been violations of export control rules"; material weaknesses in its internal controls, starting with "tone at the top"; and that it is "re-evaluating certain shipments of controlled products in Taiwan". See [Since the hearing](#since-the-hearing-nvidias-own-filings).

## Background

Megaspeed was not a fringe reseller. It describes itself as an Nvidia Cloud Partner, and Bloomberg called it Nvidia's biggest Southeast Asian partner; at the hearing, Huang called it "a customer of a customer". It has data centres in Malaysia and Indonesia and an affiliate in Thailand. Reuters found $13.3 billion in Megaspeed contracts in 2024–25 involving Nvidia hardware, the largest with an Alibaba unit, though Reuters notes the documents do not show hardware reaching China. Reuters also found Chinese registry records listing about 764 AI servers or modules — about $270 million — at firms linked to Alice Huang; the records do not establish that the chips were prohibited.

Alice Huang left Megaspeed in August 2025, according to the company. The New York Times, citing people briefed on intelligence, reported that US officials believe she was in contact with an officer of China's Ministry of State Security (MSS). She has not been charged, and China has denied the spy allegations.

The Blackwell paper trail matters because it is checkable: a serial number in a Shanghai loan filing, traced to a rack its maker says it shipped, with licences, to a Malaysian customer. The lenders were Shanghai Innovation Bank and a leasing firm owned by a Shanghai government agency. Whatever route the hardware took, it wasn't hidden from the financial system; it was accepted as collateral by it.

Huang told senators that Nvidia made frequent site visits to Megaspeed and that "we got the impression they did not want us to look at some of the boxes", after which Nvidia's general counsel "put them on no ship list". Senator Mike Rounds put the date at June 2025, and Huang agreed. BIS added seven entities in Malaysia, Singapore and Thailand to the Entity List, effective November 23 — three Megaspeed companies, its Malaysian affiliate Speedmatrix, and others including Apex Enterprise Solutions (Singapore), which press reports describe as an Alibaba unit. Two of the Malaysian entries, Speedmatrix and PT Megaspeed International, list the same three addresses, starting with unit B0342 of Block B, Eko Galleria, in Johor; a third, MSFusion, lists unit B0341 next door. Two separate US cases frame the wider trade: an indictment announced in October 2026 alleges a California man smuggled more than $300 million in servers to China via Malaysia and Singapore; a December 2025 DOJ case alleges a network exported and tried to export at least $160 million of H100 and H200 GPUs.

Nor was Megaspeed the only door. Oracle reportedly cancelled a ~$7B deal that would have given Tencent access to up to 100,000 chips through Southeast Asian data centres (Financial Times), and Moonshot AI discussed leasing Blackwell capacity from European data centres (CNBC). Shanghai Century Litong, an Nvidia preferred cloud partner, had Alice Huang's sister as an early shareholder; she reportedly stepped away in 2024. Some chips it and Megaspeed obtained later ran in data centres used by Alibaba and Tencent, according to The Information, and Nvidia's listing for Century Litong was gone by December 1, the New York Times reported. The pattern is not one bad customer. It is an industry-shaped hole.

Huang himself resigned as Nvidia's CEO on November 12 and was reinstated by the board on November 23. The board cited recent reporting that he had been "the target of a foreign intelligence effort" and said an independent committee's investigation would proceed to conclusion.

## The hearing — December 3, 2026

The Senate Banking Committee held a public hearing, chaired by Tim Scott, with Elizabeth Warren as ranking member. Huang was sworn in. He testified that he "did not see clearly enough, until recently, Nvidia's place in geopolitics," and that he did not believe Alice Huang was a spy.

The sharpest questioning came from Senator John Kennedy of Louisiana — see [the Snark Desk](#snark) for the lines. Kennedy pressed Huang on a Chinese businesswoman "20 years your junior" whose company bought billions of dollars of Nvidia hardware, on whether he understood the MSS, and on whether he called Commerce Secretary Howard Lutnick about Megaspeed.

Chairman Scott's framing: whether Nvidia would be part of "the cleanup crew or the cover-up crew." Ranking Member Warren's: how Huang "spent years boosting the profits of his company by putting America's national security at risk, and why our government let him do that."

This followed a closed-door session of more than 11 hours on December 1 with the House Foreign Affairs Committee and the House Select Committee on China. The Republican summary said Huang "had seen reports that chip smuggling had occurred" and did not deny it. Representative Gregory Meeks, the top Democrat, said Huang "admitted under oath that he now agrees that some NVIDIA chips had been diverted to China." Huang's prepared remarks said Nvidia followed the law and that "Megaspeed did not divert chips to China, to the best of my knowledge."

Bloomberg, citing unnamed sources, reports that the Justice Department has subpoenaed Nvidia; DOJ has not confirmed it. People familiar with the matter told Bloomberg that Nvidia is not a target. Attorney General Todd Blanche has called Nvidia "a good corporate citizen".

## Since the hearing: Nvidia's own filings

**The day after the hearing, Nvidia told the SEC its quarterly report would be late.** Its notice, filed December 4 and signed by CFO Colette Kress, says:

- On November 8 the board began an independent investigation of Huang's "relationship with a former executive of Megaspeed International Pte. Ltd. and whether such relationship resulted in any violation of U.S. law or its policies". It also covers Huang's relationships with Nvidia employees; a relationship between Ajay K. Puri, Nvidia's former head of worldwide field operations, and "a former sales leader at Super Micro Computer, Inc."; and "whether there have been violations of export control rules".
- Nvidia found **material weaknesses** in its internal control over financial reporting: senior management "failed to set an appropriate tone at the top" and "failed to report their relationships as required", and outcomes of earlier Speak Up Hotline reports "involving the former executive officer were not escalated".
- On December 3, the day Huang testified, Nvidia concluded that its management's and PwC's conclusions on those controls in its last annual report, and its disclosure-control conclusions for the two quarters since, "should no longer be relied upon". It says the weaknesses did not cause a misstatement of past financial statements.
- "NVIDIA is re-evaluating certain shipments of controlled products in Taiwan for compliance with U.S. rules and regulations", and "re-evaluating and reviewing its disclosures following recent hearings before U.S. Congressional committees."

The notice does not say which shipments, how many, or what they were worth.

**Huang's explanation of the Singapore numbers, against the filing.** Asked for an accounting of chips sold or shipped to Southeast Asia, Huang said under oath that Nvidia "changed the reporting of Singapore billing and procurement entity because it was more helpful to the shareholders to understand where our chips were being shipped to". Nvidia's 10-Q for the quarter ending October 26, 2025, where the change appears, says something narrower: revenue is now assigned by "the location of the customers' headquarters", and "the end customer and shipping location may be different from our customers' headquarters location." Before the change, Nvidia had written that "customers use Singapore to centralize invoicing while our products are almost always shipped elsewhere." Neither method reports where the chips go. Senator Scott dated the change to June 2025; the filings show the billing-location basis still in use in the 10-Q for the quarter ending July 27, 2025.

**What the two methods show side by side.** When Nvidia switched, it restated earlier periods on the new basis, so the same quarters now exist in both versions. Comparing them, revenue from customers headquartered in China, including Hong Kong, is consistently larger than revenue billed to China:

| Period ($ millions) | Billed to China | China-head­quartered customers | Billed else­where |
|---|---|---|---|
| Feb 2023 – Jan 2024 (FY2024) | 10,306 | 12,330 | 2,024 |
| Feb 2024 – Jan 2025 (FY2025) | 17,108 | 25,048 | 7,940 |
| Feb – Apr 2025 | 5,522 | 9,659 | 4,137 |
| May – Jul 2025 | 2,769 | 3,985 | 1,216 |
| **Total** | | | **15,317** |

So at least $15.3 billion of sales to China-headquartered customers was billed through Singapore, the US, Taiwan or elsewhere over those two and a half years. It is a lower bound, because the tables only show net totals by region. It is not a measure of smuggling: a Chinese company's overseas subsidiary could lawfully buy chips and run them outside China, and Nvidia's H20 could be sold to China until April 2025. What it measures is how much of Nvidia's China business its old geographic reporting did not show as China — the reporting Nvidia itself said reflected "centralized invoicing" while products were "almost always shipped elsewhere".

## Our numbers: the Thailand spike

The Justice Department alleges that "between late April 2025 and mid-May 2025 alone, at least approximately $510 million worth" of a US manufacturer's servers were diverted to China through "a company based in Southeast Asia". It does not name the country. Thailand's own trade figures, as reported to UN Comtrade, show what happened to its exports of HS 847150 (processing units, the customs code servers fall under) in those weeks:

- **Exports to China and Hong Kong:** about $54 million a month on average in 2024; **$464.5 million in April 2025; $1,139.5 million in May 2025.**
- April and May together, $1.6 billion, were **92%** of everything Thailand exported under that code in those two months.
- Over the same two months Thailand imported **$1.5 billion** of the same code from Taiwan, where the DOJ says the servers were sent first.
- By June, exports to China and Hong Kong were back to $118 million.

What this does and does not show: the code covers every kind of server, not only GPU servers; Nvidia's H20 could still be sold to China until a licence requirement in April 2025, so some of the surge may have been lawful buying ahead of it; and the timing matching the DOJ's window does not identify the company. It is a size and a shape that anyone can check, not a finding of guilt. We have not yet checked these figures against Thai Customs' own database.

## What the evidence shows — and what it doesn't

:::: vs
::: established
#### Established

Blackwell hardware is physically in China: a GB300 rack's serial number in a Shanghai loan filing, traced to its maker. A buyer that called itself an Nvidia Cloud Partner imported around 136,000 Nvidia GPUs in under three years. Top-end servers sold in China at nearly twice the US price this spring.
:::
::: open
#### Not established

That Megaspeed diverted chips, that Nvidia as a company knowingly allowed it, or that Huang personally knew. No one is charged. Bloomberg found no evidence Megaspeed's chips were diverted, and Reuters' records don't show hardware reaching China. The gap is between what the company *should* have seen and what it says it knew.
:::
::::

**The structural problem:** export controls policed the sale of chips far more closely than the sale of *compute*. A chip sitting in a Malaysian data centre can be rented remotely to a Chinese firm, and the work still gets done. That is why Commerce issued a rule, filed November 16, 2026, requiring licences for exports to data centres, anywhere, that supply a significant volume of computing power to companies headquartered — or whose ultimate parent is headquartered — in China, Macau or other D:5 countries. It took effect November 19; existing arrangements have until February 17, 2027. The same rule adds a licence requirement for advanced chips to Indonesia, Malaysia, Singapore, Thailand and Brazil.

And note the coda: since January 2026, the H200 has been licensable to China case-by-case, and a separate proclamation puts a 25% tariff on it. The wall became a toll booth. Whether that is policy or surrender with a receipt is a question this garden intends to keep asking.

## Gaps and loopholes

1. **Existing arrangements.** The new rule is in force, but existing data-centre arrangements have until February 17, 2027 to be licensed — and it covers only compute supplied to companies headquartered, or whose ultimate parent is headquartered, in the listed countries.
2. **Location verification is partial.** On November 30 Nvidia announced it would require non-US neocloud providers to use its "Fleet Intelligence" location verification. No start date has been reported, its strongest checks are reported to work only on Blackwell-generation hardware and newer, and US providers are not covered.
3. **Due diligence is the weak link.** Nvidia says it visited Megaspeed often and put it on a no-sell list when it was refused a look at the hardware. The question is why a partner importing around 136,000 GPUs in under three years got that far before anyone looked.
4. **The affidavit problem.** End-user certificates are paper. Paper can be filed and ignored at the same time.
5. **The US-headquarters carve-out.** The rule's new licence requirement for chips going to Indonesia, Malaysia, Singapore, Thailand and Brazil "will not apply to semiconductors destined to companies headquartered in, or whose ultimate parent company is headquartered in, the United States, provided certain reporting requirements are met." Nvidia has said that over 99% of its controlled data-centre revenue billed to Singapore came from orders by US-based customers.

## What to watch

- **Nvidia's delayed 10-Q, due within days.** What it says about the Taiwan shipments under review, and whether the board's investigation reaches any conclusion before it is filed.
- **Commerce Secretary Lutnick, December 17.** He has agreed to testify in open session, and a subpoena for a public hearing is authorized if he doesn't. Expect questions on why Megaspeed was not caught sooner.
- **February 17, 2027.** The licensing deadline for existing remote-compute arrangements. Watch whether data centres actually apply, and whether BIS enforces.
- **The reported DOJ subpoenas.** What Nvidia produces will shape whether this stays a compliance story or becomes an enforcement one.
- **Fleet Intelligence.** When the requirement starts, and whether it extends to US providers and older hardware.
- **The closed-door transcript.** The December 1 House transcript has not been released. When it is, compare Huang's private answers to his public ones.
