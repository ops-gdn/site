# BRIEFING MEMORANDUM

**DATE:** December 3, 2026
**SUBJECT:** Nvidia advanced chips in China — what the Senate Banking Committee hearing established, and what remains open
**PREPARED FOR:** Readers who need the technical facts, without the spin

---

## Bottom line up front

Advanced Nvidia GPUs — including Blackwell hardware never authorized for sale in China — are operating inside China at scale. The diversion runs through third-country resellers, remote leasing, and stockpiling. The Senate Banking Committee hearing on December 3, 2026 put Nvidia CEO Jensen Huang on the record: he says he did not know, and cannot recall the key facts about his company's largest suspect customer. The evidence says the diversion was large, visible, and ongoing for nearly two years.

---

## Key findings

- **136,000+ advanced Nvidia GPUs** (H100, GB200 NVL72) were bought by Speedmatrix, the Malaysian subsidiary of Megaspeed, between June 2024 and February 2026.
- **~$4.8 billion** in restricted hardware moved through Megaspeed, an Nvidia Cloud Partner with data centres in Malaysia, Thailand, and Indonesia, and Alibaba as its anchor customer.
- **Blackwell is in China.** Bloomberg matched serial numbers: a GB300 NVL72 rack was pledged as collateral for a 96-million-yuan loan in Shanghai, and a GB200 server for a 90-million-yuan loan. Blackwell has never been authorized for sale in China.
- **Nearly 400 servers** carrying H100, H200, and Blackwell chips sit at firms in Inner Mongolia, Shanghai, and Anhui linked to the family of Alice Huang, the Megaspeed executive US officials suspect of contact with China's Ministry of State Security (MSS).
- **The smuggling premium is ~2x.** An 8-GPU B300 server cost about $1 million in China in April 2026, versus ~$550,000 in the US.
- **Three routes.** Transshipment through third countries with false end-user paperwork; remote leasing (chips stay offshore, the compute goes to China); and stockpiling ahead of controls.
- **Nvidia's own compliance gap is now on the record.** Huang told the House on December 1 that he did not recall how many chips Nvidia sold Megaspeed, what due diligence was done, or why sales were halted. In May 2025 he had said there was no evidence of diversion at all.

---

## Background

Megaspeed was not a fringe reseller. It was an Nvidia Cloud Partner. Its Malaysian subsidiary, Speedmatrix, bought at least 136,000 advanced GPUs from June 2024 to February 2026. Reuters found $13.3 billion in Megaspeed contracts in 2024–25 involving export-controlled Nvidia hardware, and financing records tying up to 764 AI servers or modules — about $270 million — to firms connected to Alice Huang.

The US Bureau of Industry and Security (BIS) has added Megaspeed entities to the Entity List. Two separate US cases frame the scale: an indictment unsealed in October 2026 alleges one California company moved more than $300 million in GPU servers to China via Malaysia and Singapore; a December 2025 DOJ case alleges a network smuggled more than $160 million in chips.

Gigabyte traced the Blackwell servers found in Shanghai to its own shipments to a Malaysian customer in late 2025.

---

## The hearing — December 3, 2026

The Senate Banking Committee held a public hearing, chaired by Tim Scott, with Elizabeth Warren as ranking member. Huang testified that he "did not see clearly enough, until recently, Nvidia's place in geopolitics," and that he did not know Alice Huang was a spy.

The sharpest questioning came from Senator John Kennedy of Louisiana. His lines, verbatim:

- "Do you believe Elvis is still alive?"
- "Do you think you can land on the sun if you go at night?"
- "Does this amuse you?" — on Huang joking about the scandal with AI colleagues the night before.
- On the affair: "cheated on their spouse like a rabbit on spring break."

Kennedy pressed Huang on the 20-year-old Chinese businesswoman who bought billions of dollars in Nvidia chips, on whether he understood the MSS, and on whether he contacted Commerce Secretary Howard Lutnick about Megaspeed.

Chairman Scott's framing: the question is whether Nvidia is "the cleanup crew or the cover-up crew." Ranking Member Warren's framing: how Huang "spent years boosting the profits of his company by putting America's national security at risk, and why our government let him do that."

The Justice Department has sent Nvidia subpoenas. Nvidia is not charged, and the Attorney General says the company is not an investigation target.

This followed a ~12-hour closed-door session on December 1 with the House Foreign Affairs Committee and the House Select Committee on China. The Republican summary said Huang "had seen reports that chip smuggling had occurred" and did not deny it. Representative Gregory Meeks, the top Democrat, said Huang agreed under oath that some Nvidia chips were diverted to China. Huang's written statement said Nvidia followed the law and that "Megaspeed did not divert chips to China, to the best of my knowledge."

---

## What the evidence shows — and what it doesn't

**Established:** Blackwell hardware is physically in China, confirmed by serial-number matching and loan collateral records. The volume through one customer (136,000 GPUs) is far beyond a paperwork error. The price premium (~2x) confirms a functioning smuggling market.

**Not established:** That Nvidia as a company knowingly diverted chips, or that Huang personally knew. The DOJ has not charged Nvidia. The gap is between what the company should have seen (a Cloud Partner buying 136,000 top-tier GPUs through a Malaysian subsidiary) and what it says it knew.

**The structural problem:** Export controls police the sale of chips. They do not police the sale of *compute*. A chip sitting in a Malaysian data centre can be rented remotely to a Chinese firm, and the work still gets done. That is why the Commerce Department moved on November 16, 2026 to require licences for any data centre anywhere selling meaningful compute to China-headquartered firms. The BIS interim final rule took effect November 19, with a compliance deadline of February 17, 2027.

---

## Gaps and loopholes

1. **Remote leasing.** The November 16 rule addresses it, but enforcement starts February 17, 2027 — and only for compute sold to China-headquartered firms.
2. **Location verification is voluntary and partial.** Nvidia's "Fleet Intelligence" software tracks location only for enrolled hardware, and only for some overseas cloud providers (100,000+ GPUs). It does not cover the installed base.
3. **Due diligence is the weak link.** A Cloud Partner moving $4.8 billion in restricted hardware through a single subsidiary should have triggered review long before BIS acted.
4. **The affidavit problem.** End-user certificates are paper. The Megaspeed case shows they can be filed and ignored at the same time.

---

## What to watch

- **Commerce Secretary Lutnick testifies December 17.** His department wrote the rules and enforces them. Expect questions on why Megaspeed was not caught sooner.
- **February 17, 2027.** The compliance deadline for the remote-compute licensing rule. Watch whether data centres actually report, and whether BIS enforces.
- **DOJ subpoenas.** What Nvidia produces — and what it cannot — will shape whether this stays a compliance story or becomes an enforcement one.
- **Fleet Intelligence.** Whether Nvidia makes location verification mandatory for all overseas cloud customers, or keeps it opt-in.
- **The closed-door transcript.** The December 1 House session is not public. If it is released, compare Huang's private answers to his public ones.

---

## Sources

- Senate Banking Committee hearing, December 3, 2026 (public session).
- House Foreign Affairs / Select Committee on China closed-door session, December 1, 2026 (summaries from committee members).
- Bloomberg reporting on serial-number matching (GB300 NVL72 / Shanghai Shuoyao; GB200 / Shanghai Kezhan) and the $1M vs $550K B300 price.
- Reuters reporting on Megaspeed contracts ($13.3B) and financing records (764 servers/modules, $270M).
- New York Times, December 1, 2026 (~400 servers, H100/H200/Blackwell, linked to Alice Huang's family).
- BIS interim final rule (effective November 19, 2026; compliance deadline February 17, 2027).
- DOJ cases: October 2026 indictment ($300M+ via Malaysia/Singapore); December 2025 case ($160M+).
- Nvidia statements and Huang's written testimony.

*This brief is an independent summary of public reporting and public testimony. It is not affiliated with any government body, committee, or company named in it.*
