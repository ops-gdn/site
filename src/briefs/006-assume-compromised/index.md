---
number: 6
date: 2026-12-10
title: "Assume everything compromised"
subject: "How a claim that Cloudflare had been breached spread on X on December 8 and 9, what each post said and when, what Cloudflare and its status page said, and what is still unknown"
prepared_for: "Anyone who runs a site behind Cloudflare, and anyone who saw that it had been breached"
topic: "Security / rumour"
venue: "Posts of Dec 8–9"
stamp: "Read at source"
# Shown in the folder footer. The brief traces a claim; it must not read as proof that nothing happened.
disclaimer: "We found no evidence of a breach, and Cloudflare has disclosed none. That is not proof there was none. The timeline is built from the posts themselves, read on December 10; posts can be edited or deleted."
last_checked: 2026-12-10
# Newest first. Each entry: { date, kind: correction|update, text }. An empty list renders as
# "No corrections", which is a claim — only leave it empty if nothing has needed fixing.
updates: []
headline: "“Assume everything compromised.”"
headline_em: "Borrowed from the CEO."
dek: >-
  The Cloudflare breach rumour began with "credible rumors" and **no evidence**, then spread in **the words
  of Cloudflare's own CEO**.
bluf:
  - >-
    The claim began at 17:30 UTC on December 8 with a post about "credible rumors". Thirty-two minutes and two
    quote-posts later it read "I can confirm that the problem is real". No post we could read named a specific
    flaw or a checkable source.
  - >-
    The post that Dark Web Informer said it trusted repeats four sentences of Matthew Prince's December 3 warning,
    with Cloudflare put in place of the cryptography.
  - >-
    Cloudflare says it is "operating normally". Its status page shows only minor incidents on December 8 and 9,
    and it has filed no breach notice with the SEC.
bluf_copy: >-
  On December 8, a post said its author was "hearing credible rumors" of "existential vulnerabilities" in Cloudflare.
  Within three hours others had posted that the problem was "real" and that Cloudflare had been "breached by
  AI". The version Dark Web Informer said it trusted, "Assume everything compromised", copies the wording Cloudflare's
  CEO used on December 3 to tell everyone to move to post-quantum cryptography. No post identified a specific flaw or a
  checkable source; Cloudflare says it is operating
  normally and has disclosed no incident.
numbers:
  - { big: "32", accent: " min", label: "From rumour to “real”", text: "from “I'm hearing credible rumors” (17:30 UTC) to “I can confirm that the problem is real” (18:02), by way of “I can confirm that there are rumors”." }
  - { big: "12", label: "Posts spreading the claim", text: "that we could read. None identified a specific flaw, file or source anyone could check; one spoke of “a broken cryptographic tool”. Three carried images we could not see." }
  - { big: "458", label: "Downdetector reports", text: "at the peak on December 9, according to Investing.com. These are users' reports of problems, not a count of affected customers, and one of the loudest posters asked people to file them." }
  - { big: "8", label: "Status incidents on Dec 9", text: "opened that day, all rated minor: errors at single data centres, the dashboard in the EU, WARP sign-ins, audit-log ingestion. The most on any day the status page still lists (from November 27); next was six, on December 1." }
  - { big: "11", accent: " h", label: "Before the first rumour", text: "Prince posted, about Bitcoin's cryptography: “And it won't even require a quantum computer it turns out…”" }
quotes:
  - { text: "Do not ignore this. Do not underestimate it. Yes, we were briefed on something. Yes, it's a big deal.", who: "Matthew Prince, Cloudflare CEO", note: "On X, Dec 3, 03:25 UTC" }
  - { text: "Just got off a call. Do not ignore this. Do not underestimate it. Yes, it's a big deal. It is urgent to move systems off Cloudflare.", who: "@IceSolst", note: "On X, Dec 8, 20:48 UTC" }
  - { text: "I can confirm that there are rumors about this.", who: "@beeforbacon1", note: "On X, Dec 8, 17:35 UTC, quoting the first rumour" }
  - { text: "Two things are true: 1. Cloudflare is \"operating normally\" today. 2. The vulnerability is existential and potentially terminal.", who: "Matt Cole, Strive CEO", note: "On X, Dec 8, 23:26 UTC" }
  - { text: "It is so easy to look it up. No, it is not true.", who: "@davevermilion", note: "On X, Dec 8, 22:30 UTC" }
weeding:
  - title: "Confirmed, then confirmed."
    text: "“I can confirm that there are rumors about this” confirms only that people are talking. Twenty-eight minutes later, quoting it, came “I can confirm that the problem is real.” Neither said what had been confirmed, or how."
  - title: "The warning, turned round."
    text: "Prince's December 3 post told the world to move off RSA and elliptic curves. On December 8 the same sentences, with Cloudflare in place of the cryptography, told the world to move off Cloudflare, and were quoted by an account that said it trusted the author."
  - title: "Normal and terminal."
    text: "Strive's CEO allowed that Cloudflare was “operating normally” and called its vulnerability “existential and potentially terminal” in the same post, then asked people to report problems on Downdetector. Downdetector reports were then cited as the situation “worsening at an exponential pace”."
watch_intro: "What would settle it, one way or the other."
watch:
  - when: "No fixed date"
    title: "An 8-K, if there is a breach"
    text: "A US-listed company must report a material cybersecurity incident on Form 8-K, generally within four business days of deciding it is material; disclosure can be delayed on national-security grounds. As of December 10, Cloudflare's latest filing is a Form 4 insider ownership report, and its last 8-K was on November 5."
  - when: "Open"
    title: "What Prince was briefed on"
    text: "On December 3 Prince said Cloudflare had been briefed, that it was “a big deal”, and that Cloudflare could not give all the details “yet”. If Prince does, it will say whether it has any bearing on Cloudflare's own systems."
  - when: "Open"
    title: "The authors"
    text: "Whether @callebtc, @LaurentMT or @IceSolst publish what they heard, or say their posts were jokes. We did not contact them."
  - when: "About December 11"
    title: "Google's chains, and ours"
    text: "Google Trust Services aims to stop issuing from its P-256 chains. cloudflare.com was on one when we checked it on December 8 (Brief 005). We will re-run that survey after the change."
# One URL per source; a source without a url renders as "link pending".
sources:
  - { who: "DevOps Garden", what: "The 27 posts we followed (25 readable), in order: time (UTC, from the post ID), author, link, the post it quotes, and its text as X's embed service returned it on December 10 (CSV).", url: "/data/006-posts.csv" }
  - { who: "Matthew Prince", what: "On X, Dec 3, 03:25 UTC: “Do not ignore this. Do not underestimate it…”", url: "https://x.com/eastdakota/status/2128329678633287903" }
  - { who: "Matthew Prince", what: "On X, Dec 3, 03:41 UTC: “Assume anything that uses RSA or Elliptic Curve cryptography.”", url: "https://x.com/eastdakota/status/2128333858798186982" }
  - { who: "Matthew Prince", what: "On X, Dec 3, 06:52 UTC: “We're not doomed… but this is no longer a drill.”", url: "https://x.com/eastdakota/status/2128381823898337691" }
  - { who: "Matthew Prince", what: "On X, Dec 8, 06:17 UTC: “And it won't even require a quantum computer it turns out…”, quoting a post about Bitcoin.", url: "https://x.com/eastdakota/status/2130185082015305914" }
  - { who: "Sulat", what: "“Cloudflare CEO says encryption briefing is separate”, Dec 3, 2026: quotes Prince's replies, including “There are things worse than that” and “Two completely separate things”.", url: "https://news.sulat.com/2026/12/03/cloudflare-prince-briefing/" }
  - { who: "Cloudflare", what: "On X, Dec 3, 03:23 UTC: the joint statement from Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, Oracle and SpaceX on moving to post-quantum cryptography.", url: "https://x.com/Cloudflare/status/2128329287031800088" }
  - { who: "Cloudflare", what: "“Adapting to AI penetration testing orchestrators”, Cloudforce One, Nov 13, 2026: AI pentesting tools used in incidents that pivoted into customers' Cloudflare environments.", url: "https://blog.cloudflare.com/adapting-to-ai-penetration-testing-orchestrators/" }
  - { who: "Kingy AI", what: "Fact-check of the breach claims, Dec 8, 2026: traces “breached by AI” to a model-written cve.now entry about the November customer incidents.", url: "https://kingy.ai/blog/cloudflare-ai-breach-fact-check/" }
  - { who: "@callebtc", what: "On X, Dec 8, 17:30 UTC: the earliest post we found.", url: "https://x.com/callebtc/status/2130354357082210566" }
  - { who: "@beeforbacon1", what: "On X, Dec 8, 17:35 UTC: “I can confirm that there are rumors about this.”", url: "https://x.com/beeforbacon1/status/2130355487040237586" }
  - { who: "@LaurentMT", what: "On X, Dec 8, 18:02 UTC: “I can confirm that the problem is real.”", url: "https://x.com/LaurentMT/status/2130362486054699177" }
  - { who: "@MDBitcoin", what: "On X, Dec 8, 20:07 UTC: “CLOUDFLARE SYSTEMS HAVE BEEN BREACHED BY AI.”", url: "https://x.com/MDBitcoin/status/2130393752808362015" }
  - { who: "@IceSolst", what: "On X, Dec 8, 20:48 UTC: “Assume everything compromised”.", url: "https://x.com/IceSolst/status/2130404176186482971" }
  - { who: "@DarkWebInformer", what: "On X, Dec 8, 20:54 UTC: “I trust IceSolst word though.”", url: "https://x.com/DarkWebInformer/status/2130405803647500496" }
  - { who: "Kalshi", what: "On X, Dec 8, 22:24 UTC: Cloudflare says it is “operating normally”.", url: "https://x.com/Kalshi/status/2130428272395866365" }
  - { who: "Matt Cole", what: "On X, Dec 8, 23:26 UTC, and Dec 9, 00:14 UTC: “existential and potentially terminal”; “CODE RED”.", url: "https://x.com/ColeMacro/status/2130443968748175786" }
  - { who: "Changpeng Zhao", what: "On X, Dec 9, 00:36 and 03:31 UTC: “Their CEO was worried about bitcoin…”; a list of alternatives.", url: "https://x.com/cz_binance/status/2130461567041114132" }
  - { who: "IBTimes UK", what: "Cloudflare hack rumours and Prince's Bitcoin warnings, Dec 9, 2026: the spokesperson's “operating normally” to Investing.com, the Downdetector peak of 458, and the status incidents.", url: "https://www.ibtimes.co.uk/cloudflare-hack-rumours-bitcoin-cryptography-warnings-1837652" }
  - { who: "The Crypto Times", what: "“Binance's CZ mocks Cloudflare CEO after outage reports amid quantum fears”, Dec 9, 2026: could not confirm any breach, data compromise or major outage.", url: "https://www.cryptotimes.io/2026/12/09/binances-cz-mocks-cloudflare-ceo-after-outage-reports-amid-quantum-fears/" }
  - { who: "Cybernews", what: "“Cloudflare AI hack rumors spread, but no breach confirmed”, Dec 9, 2026: Cloudflare “not aware of any widespread severe incidents”.", url: "https://cybernews.com/security/cloudflare-breach-outage-rumors/" }
  - { who: "Cloudflare", what: "Status page incident history (the last 50 incidents, Nov 27 – Dec 10, 2026), read Dec 10.", url: "https://www.cloudflarestatus.com/history" }
  - { who: "SEC EDGAR", what: "Cloudflare, Inc. (CIK 1477333) filings: none since December 4, and no 8-K, as of December 10.", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001477333&type=8-K" }
  - { who: "SEC", what: "Cybersecurity incident disclosure rule (2023): material incidents reported on Form 8-K, Item 1.05, within four business days of the materiality decision.", url: "https://www.sec.gov/newsroom/press-releases/2023-139" }
  - { who: "DevOps Garden", what: "Brief 005, “The curves, counted”, Dec 8, 2026, and its survey data, including cloudflare.com as served on December 8.", url: "/briefs/005-curves-counted/" }
---

## Bottom line up front

On the evening of December 8, a claim spread on X that Cloudflare, which handles traffic for a large share of
the web, had been breached. We read the posts it spread through, in the order they were written. It began as a
report of "credible rumors" and became "the problem is real" thirty-two minutes later, without anyone adding a
fact. Its most trusted version, the one Dark Web Informer reposted, copies the wording Cloudflare's own CEO had used
five days earlier to tell everyone their cryptography was at risk. Cloudflare says it is operating normally, its
status page shows only minor incidents, and it has filed nothing with the SEC. None of that proves there was no
breach. It does mean there is still no evidence that there was one.

## Key findings

- **It started with a rumour.** The earliest post we found, from @callebtc at 17:30 UTC on December 8, says: "I'm hearing credible rumors that there are currently existential vulnerabilities in Cloudflare's systems." It names no flaw and no source.
- **"Rumors" became "real" in two steps.** At 17:35 @beeforbacon1 quoted it: "I can confirm that there are rumors about this. Cloudflare might be imminently compromised." At 18:02 @LaurentMT quoted that: "I can confirm that the problem is real. Huge #MITM risks resulting from a broken cryptographic tool that is at the core of their system."
- **The trusted version borrowed the CEO's words.** At 20:48 @IceSolst posted: "Just got off a call. Do not ignore this. Do not underestimate it. Yes, it's a big deal. It is urgent to move systems off Cloudflare. Assume everything compromised". Matthew Prince had posted on December 3: "Do not ignore this. Do not underestimate it. Yes, we were briefed on something. Yes, it's a big deal… it is urgent to move encrypted systems to post-quantum". Six minutes later Dark Web Informer reposted it: "I trust IceSolst word though."
- **Cloudflare says it is operating normally.** A spokesperson told Investing.com so, according to IBTimes and The Crypto Times, and Kalshi relayed it at 22:24 UTC. Cloudflare's status page lists 11 incidents on December 8 and 9, all minor. Its latest SEC filings are insider-trading forms.
- **Some of the loudest posts came after the denial.** Strive's CEO, Matt Cole, posted at 23:26 that Cloudflare was "operating normally" and its vulnerability "existential and potentially terminal", then "CODE RED". Binance's founder, Changpeng Zhao, posted "Their CEO was worried about bitcoin..." and a list of Cloudflare's competitors.

## Background

This brief follows [Brief 005](/briefs/005-curves-counted/), which counted how much of the web still relies on the
elliptic curves that the AI labs' reported weakness may affect.

*Disclosure: DevOps Garden's research uses AI tools, as our standards say. This brief was researched and drafted
with Claude, a model made by Anthropic; Anthropic and Cloudflare both signed the industry's joint statement on
post-quantum cryptography. Our own domain's DNS is hosted by Cloudflare; the site itself is served by GitHub Pages.*

The rumour fell on ground Cloudflare's CEO had prepared. On **December 1** Prince wrote that "post-quantum
strategies are still safe. And more around traditional crypto is coming." On **December 3** at 03:25 UTC, the evening of the NSA's
advisory in Washington, Prince posted that Cloudflare had been "briefed on something", that "it's a big deal", and that it was "urgent
to move encrypted systems to post-quantum (maybe more appropriately called post-AI) standards". Asked what was
affected, Prince answered: "Assume anything that uses RSA or Elliptic Curve cryptography." Sulat reports that, asked if
RSA-2048 had been cracked, the reply was "There are things worse than that." Hours later Prince added: "We're not doomed,
the researchers have been responsible and we have time before any potential techniques are released, but this is
no longer a drill."

On **December 8** at 06:17 UTC, Prince quoted a post about Bitcoin's exposure to quantum computers and added: "And
it won't even require a quantum computer it turns out…" Bitcoin holders took it badly: Gemini's Cameron Winklevoss
asked "Do you have a short position?", and Prince denied ever shorting Bitcoin, IBTimes reports, and noted that
many crypto firms are Cloudflare customers. The first rumour about Cloudflare itself came eleven hours later. Several
of the accounts that spread it refer to Bitcoin in their handle or profile name (@callebtc, @MDBitcoin, "Stack Sats",
"BIP 54"), and Strive, whose CEO posted "CODE RED", is a Bitcoin treasury company. IBTimes reports that some posts
presented the claimed breach as retaliation for Prince's comments, with attackers demanding an apology and Prince's
resignation; we did not find those posts ourselves.

It was also not the first "Cloudflare breached by AI" story. In November, Cloudflare's Cloudforce One described
incidents in which AI penetration-testing tools pivoted into *customers'* Cloudflare environments using stolen
tokens. Kingy AI traces the "breached by AI" phrasing to a model-written cve.now entry that called those a confirmed
Cloudflare breach.

## The timeline

Times are UTC, taken from each post's ID, which records when it was written. Every post below is in the
[CSV](/data/006-posts.csv), with its link and the post it quotes.

::: text-table

| Time (Dec 8–9) | Who | What they posted |
|---|---|---|
| 06:17 | Matthew Prince | "And it won't even require a quantum computer it turns out…" (about Bitcoin) |
| 17:20 | Cloudflare status | Opens a minor incident: Access configuration updates delayed (resolved 17:57). |
| 17:30 | @callebtc | "I'm hearing credible rumors that there are currently existential vulnerabilities in Cloudflare's systems." |
| 17:35 | @beeforbacon1 | "I can confirm that there are rumors about this. Cloudflare might be imminently compromised." |
| 18:02 | @LaurentMT | "I can confirm that the problem is real. Huge #MITM risks…" |
| 18:14 | Cloudflare status | Opens a minor incident: network-interconnect configuration changes failing (resolved 00:07). |
| 19:07 | @noshitcoins | "Cloudflare has been compromised. Do not interact with any website displaying this message." (with an image) |
| 20:07 | @MDBitcoin | "CLOUDFLARE SYSTEMS HAVE BEEN BREACHED BY AI. MAXIMUM ALERT." |
| 20:48 | @IceSolst | "Just got off a call. Do not ignore this… Assume everything compromised" |
| 20:54 | Dark Web Informer | "Rumors that Cloudflare is compromised. I trust IceSolst word though." |
| 22:24 | Kalshi | "Cloudflare says it is ‘operating normally’…" |
| 22:30 | @davevermilion | "It is so easy to look it up. No, it is not true." |
| 23:26 | Matt Cole, Strive | "1. Cloudflare is \"operating normally\" today. 2. The vulnerability is existential and potentially terminal." |
| 00:14 | Matt Cole, Strive | "CODE RED… user reports now officially \"show problems with Cloudflare\"" |
| 00:36 | Changpeng Zhao | "Their CEO was worried about bitcoin..." |

:::

## The copied post

Set side by side, the post Dark Web Informer said it trusted follows Prince's warning and a reply sixteen minutes
later.

::: text-table

| Matthew Prince, Dec 3, 03:25 UTC | @IceSolst, Dec 8, 20:48 UTC |
|---|---|
| Do not ignore this. | Just got off a call. Do not ignore this. |
| Do not underestimate it. | Do not underestimate it. |
| Yes, we were briefed on something. Yes, it's a big deal. | Yes, it's a big deal. |
| …it is urgent to move encrypted systems to post-quantum… | It is urgent to move systems off Cloudflare. |
| (reply, 03:41) Assume anything that uses RSA or Elliptic Curve cryptography. | Assume everything compromised |

:::

The post quotes IceSolst's own December 3 complaint that Cloudflare still supports TLS 1.0. On December 3 IceSolst
had also answered Prince's reply "There are things worse than that", a post X no longer serves, with "Btw if this
attack takes a quantum computer 1000 years to brute force, I am blowing up the cloudflare office*", and Cloudflare's
new deadline with "1. Spread fear 2. “Buy my product” Every.
Single. Time." Read with those, the December 8 post looks like a parody of Prince. IceSolst has not said so in
any post we read. Dark Web Informer reposted it as a rumour, adding: "I trust IceSolst word though."

## What Cloudflare has said

- **To the press:** "Cloudflare is operating normally", a spokesperson told Investing.com, as reported by IBTimes
  and The Crypto Times. Cybernews reports that Cloudflare said it was "not aware of any widespread severe incidents
  affecting Cloudflare services". The statement does not address the breach claim directly.
- **On its status page:** by the time Cloudflare opened them, three incidents on December 8 and eight on December
  9, all rated minor. Several were posted after they had ended, and one more, a 40-minute delay in log delivery on
  December 9, was posted on December 10. They
  include delayed Access configuration updates, failed network-interconnect configuration changes, errors at the
  Paris, Karachi, Los Angeles and Oran data centres, dashboard problems in the EU, failed WARP sign-ins and delayed
  logs. The status page lists only its last 50 incidents, back to November 27; in that window no other day had more than
  six. The same window also holds a major and a critical incident, on December 1 and November 28.
- **To the SEC:** nothing. A material cybersecurity incident must be reported on Form 8-K within four business
  days of the company deciding it is material. Cloudflare's latest filing is a Form 4 on December 4.
- **About Prince's briefing:** nothing more. Asked if it was the same as Anthropic's published research, Prince
  replied, as Sulat quotes it: "Two completely separate things. What we were briefed on today was siloed from what
  was announced yesterday." Sulat reads that as separate from Anthropic's papers; IBTimes as separate from the
  government's December 2 statement. Prince has not said what it was.

Our own [Brief 005 survey](/data/005-tls-survey.csv) happened to connect to cloudflare.com between 19:17 and 19:22
UTC on December 8, between the first rumour and the copied post. It served an ordinary certificate chain through Google
Trust Services that verified, and negotiated post-quantum key exchange. One connection from one network shows
nothing about Cloudflare's internal systems; it does show that its own front door looked normal while the claims
were spreading.

## What happened, side by side

:::: vs
::: established
#### Established

A claim that Cloudflare was breached spread on X from 17:30 UTC on December 8. The posts we read contain no
evidence: no flaw, system, file or checkable source. The post Dark Web Informer said it trusted repeats Prince's
December 3 wording. Cloudflare says it is operating normally, its status page shows only minor incidents, and it
has filed no 8-K.
:::
::: open
#### Not established

Whether anything was wrong at Cloudflare. What @callebtc heard, and from whom. Whether @LaurentMT knew anything more
than the post they quoted. Whether @IceSolst's post was a parody. Whether the reported access problems had anything to
do with the claims. What Prince was briefed on.
:::
::::

## What it means for you

- **If your site is behind Cloudflare:** there is no public reason to move. If you want to check for yourself,
  watch Cloudflare's status page and its SEC filings, not X. A material breach would have to appear in an 8-K,
  though only once Cloudflare decides it is material.
- **If you saw the claim and reposted it:** the posts gave nothing to check. "I can confirm that there are rumors"
  confirms only that there are rumors.
- **If you hold Bitcoin:** the rumour arrived among people already angry at Prince for saying Bitcoin's
  cryptography is at risk. That is a reason to read both Prince's warnings and the claims against Cloudflare more
  carefully, not a reason to believe either.

## Gaps

1. **We read X through its embed service.** x.com itself needs a browser, so we fetched each post from X's public
   embed endpoint. It returns the text, not images, replies or edit history. We could not see the image in
   @noshitcoins' post.
2. **Two posts were not available.** X's embed service returned "not found" for Prince's December 3 reply at
   03:42 UTC, "There are things worse than that", which Sulat linked and IceSolst quoted; Cybernews describes it as
   deleted. It also failed for one post by @CrumbOSRS, which a search engine's copy shows calling the claim
   "still unverified". That one may be deleted or restricted. Prince's replies quoted here that are not in our CSV come
   from Sulat.
3. **The first post may not be the first.** We followed quotes back as far as they went. Someone may have posted
   earlier, or said it somewhere else first, and the November cve.now entry may have seeded the phrase.
4. **We did not contact anyone.** We have not asked the authors what they heard, or asked Cloudflare about the claim.
5. **Downdetector counts are users' reports.** The peak of 458 is from Investing.com. We could not read
   Investing.com's article or Downdetector's data ourselves.

## What to watch

- **An 8-K from Cloudflare**, which a material breach would require within four business days.
- **What Prince was briefed on**, if Prince says.
- **Whether the authors say what they heard**, or that they were joking.
- **Around December 11**, Google Trust Services aims to stop issuing from the P-256 chains that cloudflare.com used on
  December 8. We will re-run the Brief 005 survey after that.
