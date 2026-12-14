---
number: 5
date: 2026-12-08
title: "The curves, counted"
subject: "What the AI labs, the New York Times, Mozilla and the Ethereum Foundation have said since December 3 about the weakness in elliptic curves, what the NSA wants to do about the research, and how much of the web and the federal government still depends on 256-bit curves, by our own measurement"
prepared_for: "Anyone who runs a website or a .gov domain, and anyone who read that the curves are broken"
topic: "Cryptography / post-quantum"
venue: "Measured Dec 8"
stamp: "Our own numbers"
# Shown in the folder footer. The survey measures exposure to a weakness nobody has described; it must not read as proof that these sites can be broken.
disclaimer: "No one has published the weakness or said which curves it affects. Our survey shows which sites use 256-bit curves, not that any of them can be broken. Counts are one connection per site on December 8, and again on December 14, and can change with the next certificate renewal."
last_checked: 2026-12-14
# Newest first. Each entry: { date, kind: correction|update, text }. An empty list renders as
# "No corrections", which is a claim — only leave it empty if nothing has needed fixing.
updates:
  - { date: 2026-12-14, kind: update, text: "We ran the survey again on December 14. Google moved google.com, youtube.com, gmail.com and 18 more of its own sites from its P-256 intermediate WE2 to an RSA chain. Sites on WE1, including chatgpt.com, fbi.gov and CISA's get.gov, did not move, and Google Trust Services was still issuing WE1 certificates on December 14, after the “about December 11” we gave. See “December 14: the re-run”." }
headline: "The reports say curves."
headline_em: "A third still lean on them."
dek: >-
  Anthropic and OpenAI say their models found weaknesses in the maths; the Times reports it is **elliptic
  curves**. We checked the top 1,000 sites and every federal .gov domain: a third, and two in five federal
  ones, **still exchange keys with a 256-bit curve alone**.
bluf:
  - >-
    The labs confirm a weakness "in the underlying mathematics". The Times, citing unnamed people, says it is in
    elliptic curves, found by Anthropic in October. Nobody has said which curves.
  - >-
    253 of 759 top sites and 412 of 1,044 federal sites agreed keys with X25519 or P-256 alone. Almost none of
    them can do post-quantum key exchange at all.
  - >-
    145 top sites and 128 federal ones, the FBI's among them, chain to a P-256 certificate authority that Chrome
    plans to stop trusting on March 15.
bluf_copy: >-
  On Dec 5 Anthropic and OpenAI said their models found weaknesses "in the underlying mathematics" of some internet
  cryptography; on Dec 7 the New York Times, citing unnamed sources, reported it concerns elliptic curves. On Dec 8
  we connected to the Tranco top 1,000 and 1,322 federal .gov domains: 33% of verified top sites and 39% of federal
  ones negotiated key exchange with X25519 or P-256 only, and 19% and 12% chain to a P-256 CA that Chrome plans to
  distrust on March 15, 2027.
numbers:
  - { big: "33", accent: "%", label: "Of top sites", text: "— 253 of the 759 we could verify — agreed their session key with X25519 or P-256 alone when offered post-quantum first. Offered nothing but post-quantum, 268 of the 269 without it failed outright." }
  - { big: "39", accent: "%", label: "Of federal .gov sites", text: "— 412 of 1,044 — did the same. 215 federal sites still speak only TLS 1.2, which cannot carry the post-quantum exchange." }
  - { big: "145", label: "Top sites", text: "whose certificate chain runs through a P-256 certificate authority, the test Chrome set for March 15. 134 of them go through two Google Trust Services intermediates, WE1 and WE2." }
  - { big: "128", label: "Federal sites", text: "on a P-256 chain, including fbi.gov, justice.gov, vote.gov, congress.gov and CISA's own get.gov and us-cert.gov. 115 of them go through Google's WE1." }
  - { big: "97", label: "Days", text: "from our survey to March 15, 2027, when Chrome intends to show a full-page warning on sites that chain to a P-256 CA." }
  - { big: "52", accent: "%", label: "Of Firefox handshakes", text: "are already post-quantum, Mozilla says. In our survey, 65% of top sites and 56% of federal ones negotiated it." }
quotes:
  - { text: "The weaknesses are in the underlying mathematics and have always existed.", who: "Anthropic and OpenAI", note: "Joint statement, Dec 5" }
  - { text: "…a substantial advance in classical cryptanalysis of at least one widely deployed public-key cryptosystem.", who: "Mozilla", note: "Accelerating Mozilla's post-quantum cryptography transition, Dec 3. The discoveries were not disclosed to Mozilla." }
  - { text: "There is no way to maintain a monopoly over math.", who: "Christopher Soghoian", note: "To Reuters, on the NSA's proposed limits on AI cryptography research, Dec 6" }
  - { text: "…slowing legitimate research will not prevent adversaries from making similar discoveries.", who: "Anthropic and OpenAI", note: "Same statement, citing Shafi Goldwasser" }
  - { text: "The problem with the NSA is you never know whether it is the sword or the shield calling the shots.", who: "Christopher Soghoian", note: "To Reuters, Dec 6" }
weeding:
  - title: "The warning came from inside the chain."
    text: "CISA co-signed the December 2 statement telling the country to upgrade. As served on December 8, get.gov, the registry CISA runs for .gov domains, and us-cert.gov both chain through a P-256 certificate authority. cisa.gov itself does not."
  - title: "Google's deadline, Google's intermediates."
    text: "Chrome set the P-256 deadline. Of the 145 top sites that would fail it, 134 run through Google Trust Services, including google.com and youtube.com. Google's CA says it aims to stop issuing from those chains by about December 11."
  - title: "Secret maths, public deadline."
    text: "The labs will not publish their methods, the NSA may require clearances for this kind of research, and Chrome has set a date anyway. Site owners are being asked to migrate away from a weakness they are not allowed to see."
watch_intro: "Dates that will move our numbers, or explain them."
watch:
  - when: "Past its goal"
    title: "Google Trust Services stops its ECC chains"
    text: "GTS set a goal of no more issuance from the chains behind WE1 and WE2 by the end of the week after December 3. On December 14 Google's own sites had left WE2, but WE1 certificates were still being issued that day. We will check again."
  - when: "No date given"
    title: "Mozilla's P-256 plan"
    text: "Mozilla says it is evaluating interim moves away from P-256 in the Web PKI and will coordinate with the affected certificate authorities before sharing a plan."
  - when: "Soon"
    title: "NIST's revised timeline"
    text: "NIST says a “more aggressive deprecation timeline” is coming. Its current plan, IR 8547, deprecates RSA and elliptic curves on the same schedule."
  - when: "Open"
    title: "The NSA's rules"
    text: "Whether the clearance and first-look proposals become requirements, and who would enforce them. One official told the Times the NSA did not believe it had the legal authority to issue binding restrictions on the research."
  - date: 2027-03-15
    title: "Chrome's P-256 deadline"
    text: "Sites still chaining to a P-256 CA get a full-page warning in Chrome. Still not stated: which version enforces it, and whether users can click through."
  - when: "First half of 2027"
    title: "The labs' own migration"
    text: "Anthropic and OpenAI say they are moving their own systems to post-quantum cryptography by then, critical systems earlier. chatgpt.com and openai.com currently chain through Google's P-256 WE1."
# One URL per source; a source without a url renders as "link pending".
sources:
  - { who: "DevOps Garden", what: "Our survey: per-site results, 2,322 rows for 2,311 domains; 11 federal domains are also in the top 1,000 (CSV). Columns include the negotiated key exchange, the post-quantum-only retry, the site key, any P-256 CA in the chain, and the root.", url: "/data/005-tls-survey.csv" }
  - { who: "DevOps Garden", what: "The December 14 re-run: the same 2,322 rows, same columns (CSV). Made with scripts/tls-survey in the site's repository, which also compares two runs.", url: "/data/005-tls-survey-dec14.csv" }
  - { who: "DevOps Garden", what: "The survey and comparison scripts, in the site's public repository.", url: "https://github.com/ops-gdn/site/tree/main/scripts/tls-survey" }
  - { who: "Anthropic", what: "Joint statement from Anthropic and OpenAI on recent advances in cryptography, Dec 5, 2026 (the same text is on openai.com).", url: "https://www.anthropic.com/news/joint-statement-cryptography" }
  - { who: "The New York Times", what: "Dec 7, 2026: the weakness concerns elliptic curves; Anthropic found it in October, OpenAI largely replicated it in November. The Times refused our requests (HTTP 403), so its reporting here is as summarised by Decrypt.", url: "https://www.nytimes.com/2026/12/07/us/politics/nsa-encryption-ai.html" }
  - { who: "Decrypt", what: "“Anthropic, OpenAI Found Flaw in Weaker Version of Elliptic Curve Cryptography: Report”, Dec 8, 2026 — summarises the Times, including the official on the NSA's legal authority.", url: "https://decrypt.co/384794/anthropic-openai-found-flaw-in-weaker-version-of-elliptic-curve-cryptography-report" }
  - { who: "CNBC (Reuters)", what: "“NSA is weighing restrictions on AI-powered cryptography work”, Dec 6, 2026: clearances, limits on commercial users, a first look at findings; Google paused in November, Anthropic since October. Reuters' own page refused our requests (HTTP 401).", url: "https://www.cnbc.com/2026/12/06/nsa-ai-restrictions-cryptography.html" }
  - { who: "CISA", what: "Joint ONCD/NSA/CISA statement, Dec 2, 2026: recent SI advances “do not present an immediate and widespread threat”.", url: "https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities" }
  - { who: "Mozilla", what: "“Accelerating Mozilla's post-quantum cryptography transition”, Dennis Jackson and John Schanck, Dec 3, 2026: 52% of Firefox TLS handshakes post-quantum; P-384 to be preferred over X25519 and P-256 where hybrid is unavailable.", url: "https://blog.mozilla.org/en/mozilla/post-quantum-transition/" }
  - { who: "Ethereum Foundation", what: "“A security warning about the BN254 curve”, Justin Drake and Antonio Sanso, Dec 6, 2026: BN254 “should now be treated as insecure, including against classical, non-quantum attackers”.", url: "https://blog.ethereum.org/2026/12/06/bn254-security-warning" }
  - { who: "Chrome Security Team", what: "“Keeping HTTPS Connections Safe in Chrome”, Dec 3, 2026: CA keys using ECDSA P-256 distrusted from March 15, 2027; site owners encouraged to adopt X25519MLKEM768.", url: "https://blog.google/security/keeping-https-connections-safe-in-chrome/" }
  - { who: "Google Trust Services", what: "Status notice, Dec 3, 2026: RSA recommended; issuance from GTS Root R4 and GlobalSign ECC Root R4 chains to stop “by the end of next week”.", url: "https://status.pki.goog/incidents/VSQyEJ7pzBoGYGBAkbUG" }
  - { who: "NIST", what: "IR 8547 (final), the transition plan: quantum-vulnerable public-key cryptography deprecated after 2030 and disallowed after 2035, RSA and elliptic curves alike.", url: "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf" }
  - { who: "NIST", what: "Statement on Implications of Recent Research on Cryptographic Security, Dec 3, 2026: a “revised and more aggressive deprecation timeline” is coming.", url: "https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security" }
  - { who: "Filippo Valsorda", what: "“What to Make of the NSA Advisory”, Dec 2, 2026: reads the advisory as saying 256-bit curves “are likely broken or significantly weaker than we thought”.", url: "https://words.filippo.io/nsa-advisory/" }
  - { who: "Tranco", what: "Research ranking of popular domains, list 648YX (Nov 8 – Dec 7, 2026), top 1,000 as downloaded Dec 8.", url: "https://tranco-list.eu/list/648YX/1000" }
  - { who: "CISA", what: "dotgov-data, current-federal.csv (1,322 federal domains, all branches), commit 2fcdced as of Dec 8, 2026.", url: "https://github.com/cisagov/dotgov-data/blob/2fcdced21c90c4a72b0d4dc77e1c271a8073450f/current-federal.csv" }
  - { who: "curl", what: "CA certificates extracted from Mozilla, as of Dec 3, 2026 — used to identify the root each chain anchors to.", url: "https://curl.se/docs/caextract.html" }
  - { who: "DevOps Garden", what: "Brief 002, “The curves, not RSA”, Dec 4, 2026 — what the NSA list named, and the first three chains we checked.", url: "/briefs/002-curves-not-rsa/" }
---

## Bottom line up front

Last week, "the curves" was a reading of what the NSA left off a list. Now it is reported, though still not
proven. On December 5 Anthropic and OpenAI said their models had found weaknesses "in the underlying mathematics"
of some of the internet's cryptography. On December 7 the New York Times, citing unnamed people, reported that the
weakness is in elliptic-curve cryptography and that Anthropic found it first. Nobody has said which curves, or how
bad it is. So we measured who would be exposed if it is the 256-bit curves everyone suspects. A third of the most
popular sites, and two in five federal ones, still agree their session keys with X25519 or P-256 alone. Almost none
of those can do post-quantum key exchange at all.

## Key findings

- **The labs confirm a weakness, not where it is.** Their joint statement says researchers at both companies "separately found weaknesses in some of the cryptography that protects the internet", that the weaknesses "have always existed", and that they "do not affect NIST's post-quantum standards". They are "not publishing our methods or exact discovery timelines".
- **The Times says elliptic curves.** As summarised by Decrypt, the Times reports that Anthropic found the weakness in October and OpenAI "largely replicated it in November", that some sources said it needs no quantum computer, and that one said it "appeared to affect only a weaker version of ECC". The Times could not determine how severe it is.
- **One curve has been declared unsafe in public.** The Ethereum Foundation said on December 6 that BN254, a pairing curve used by Tornado Cash and other privacy tools, "should now be treated as insecure, including against classical, non-quantum attackers". It did not say how the weakness was found. Pairing-based cryptography was on the NSA's inventory list, as Valsorda quotes it.
- **A third of popular sites rely on a 256-bit curve alone.** Of 759 top sites whose chains we could verify, 253 (33%) agreed keys with X25519 or P-256 alone. Offered only the post-quantum option, 268 of the 269 sites without it failed. Federal .gov was worse: 412 of 1,044 (39%).
- **One in five popular sites would fail Chrome's March test today.** 145 top sites and 128 federal sites chain to a P-256 certificate authority. Most of them, 134 and 115, go through Google Trust Services, which says it aims to stop issuing from those chains this week.
- **The NSA wants the research slowed.** Reuters reports the agency is weighing security clearances for AI cryptography researchers and a first look at their findings, and that Google, OpenAI and Anthropic have paused the work. The labs had argued a day earlier, citing the cryptographer Shafi Goldwasser, that "slowing legitimate research will not prevent adversaries from making similar discoveries".

## Background

This brief follows [Brief 002](/briefs/002-curves-not-rsa/), which reported on December 4 that every concrete step
taken after the NSA's December 2 advisory pointed at elliptic curves rather than RSA, and that nobody had said why.

*Disclosure: DevOps Garden's research uses AI tools, as our standards say. This brief was researched and drafted
with Claude, a model made by Anthropic, which the Times reports found the weakness. Every claim below was checked
against the source it cites, and the survey numbers come from our own connections, not from any company.*

Four things have been added to the public record since then.

On **December 3**, Mozilla said that "the nature of the discoveries has not been disclosed to Mozilla, but we
understand there has been a substantial advance in classical cryptanalysis of at least one widely deployed public-key
cryptosystem". It plans to reconfigure Firefox to prefer P-384 over X25519 and P-256 when a server cannot do post-quantum key exchange. (Our
December 4 brief could not read this post; it is readable now.)

On **December 5**, Anthropic and OpenAI published the same statement on both their sites. They "promptly reported
these weaknesses to the US government", are moving their own systems to post-quantum cryptography "from several years
out to the first half of 2027", and have tightened safeguards so their models do not help "develop new attacks on
widely used cryptography".

On **December 6**, the Ethereum Foundation declared BN254 insecure, and Reuters reported the NSA's proposed limits on
AI cryptography research. According to Reuters, Google "effectively brought its cryptography research to a standstill
in November", and Anthropic has been "in a holding pattern" since October, according to one of Reuters' sources.

On **December 7**, the Times reported the curve. US officials' main concern, it said, is that a nation-state such as
China could find the same weakness and use it to break into data that relies on ECC. They also worry that China
could eventually decrypt data it has stolen over the past 15 years or so.

## Our numbers: who still depends on 256-bit curves

Nobody has said which curves are weak. Chrome and Google Trust Services have acted against **P-256**. Mozilla also
ranks **X25519**, built on Curve25519, below P-384, and Valsorda reads the NSA's list as implicating both. So we
measured how much of the web still relies on those two, in two places that matter.

**Key exchange** is how a browser and a site agree the secret that encrypts the session. If it uses a curve alone,
someone who records the traffic now could decrypt it later if that curve falls. This is the "harvest now, decrypt
later" risk, and the reason hybrid post-quantum key exchange (X25519MLKEM768) exists: it stays safe if either half
holds.

**The certificate chain** is how the browser knows it is talking to the real site. Chrome's March 15 rule is about
this: any certificate authority in the chain with a P-256 key.

::: text-table

| | Top 1,000 sites | Federal .gov |
|---|---|---|
| Answered, with a chain that verified | 759 | 1,044 |
| Post-quantum key exchange (X25519MLKEM768) | 490 (65%) | 589 (56%) |
| X25519 or P-256 alone | 253 (33%) | 412 (39%) |
| P-384, P-521, finite-field or RSA exchange | 16 | 43 |
| Only TLS 1.2, which cannot carry post-quantum exchange | 116 | 215 |
| Chain includes a P-256 CA key (Chrome's March test) | 145 (19%) | 128 (12%) |
| … of which through Google Trust Services WE1/WE2 | 134 | 115 |
| Site's own key is P-256 (Chrome "encourages" moving) | 265 | 293 |

:::

The gap is not a preference. When a site chose a classical exchange, we connected again offering **only** the
post-quantum option. 268 of the 269 top sites and 452 of the 455 federal sites failed; the rest timed out, except
one federal site that had support but preferred the classical exchange. For these sites, a post-quantum session is
not available at all.

Among the 75 sites in the top 100 that answered with a verified chain, 26 have no post-quantum key exchange, including **amazon.com**,
**github.com**, **office.com**, **live.com**, **bing.com**, **azure.com**, **netflix.com** and **yahoo.com**.
github.com also chains to a P-256 CA (Sectigo's E36), so it is on both lists.

On the federal side, the main sites of the NSA, CISA and the White House, which signed the December 2 statement,
plus **nist.gov** and **defense.gov**, all negotiated post-quantum key exchange and none chains to a P-256 CA, though
four of the five (all but **nsa.gov**) still use a P-256 key for the site itself. CISA's own **get.gov** and
**us-cert.gov** do chain through Google's P-256 WE1, as do **fbi.gov**, **justice.gov**, **congress.gov**,
**vote.gov**, **uspto.gov** and **ai.gov**. **treasury.gov**, **va.gov** and **state.gov** have no post-quantum key
exchange.

The two lists mostly don't overlap. Of the 145 top sites on a P-256 chain, 139 already negotiate post-quantum key
exchange; of the 128 federal ones, 125 do. The FBI's session keys are post-quantum; its certificate chain is what
Chrome objects to.

### How we measured

On December 8, between 19:17 and 19:22 UTC, we made one ordinary HTTPS connection to each domain, trying the bare
name and then `www`. The client was OpenSSL 3.5.9, which offers X25519MLKEM768 first and X25519 as a fallback. Firefox, by
Mozilla's account, offers those plus P-256. We recorded the protocol, the agreed key exchange and every certificate the server sent.
We counted only chains that OpenSSL verified against the trust store it ships with, and named each chain's root
from Mozilla's root store. We did not check that the certificate matched the hostname. The post-quantum-only retries
ran at 19:37–19:38 UTC.

- **The lists.** Tranco list 648YX, top 1,000, and the 1,322 domains in CISA's federal .gov list for all three
  branches.
- **Who didn't answer.** 232 of the top 1,000 gave no answer. 185 of those have no DNS record at either address,
  mostly infrastructure names such as akamaiedge.net and gtld-servers.net; the rest refused or timed out. 252 federal
  domains gave no answer, 198 of them with no DNS record. The network we measured from filters some names: four
  (domaincontrol.com, kaspersky-labs.com, www.beian.gov.cn, www.rocket-cdn.com) resolved to 127.0.0.1 and count as
  no answer. None of the counted sites was affected.
- **Our own mistakes, caught before publishing.**
  - The first tally counted every certificate after the first as a CA. sdr.gov and papahanaumokuakea.gov serve their
    own certificate twice, which inflated the federal P-256 count from 128 to 130. We now use each certificate's CA flag.
  - A re-parse briefly reported 1 site instead of 145 because of Windows line endings. The script now refuses to
    count a certificate it could not read.
- **The data.** Every row is in the [CSV](/data/005-tls-survey.csv).

### December 14: the re-run

On December 14, between 16:36 and 16:40 UTC, we asked the same 2,322 rows again with the same client and the same
Mozilla root file, using [scripts in the site's repository](https://github.com/ops-gdn/site/tree/main/scripts/tls-survey)
in place of the scratch scripts of December 8. Every row is in the [December 14 CSV](/data/005-tls-survey-dec14.csv).

Our own network had changed. It now blocks advertising and analytics domains in DNS, even when we ask a public
resolver, so 25 top sites that answered on December 8 did not answer, among them doubleclick.net and
google-analytics.com; seven of them had been on Google's P-256 chains. So the comparison below counts only the sites
whose chain verified in both runs.

::: text-table

| Verified in both runs | Top 1,000 sites (730) | Federal .gov (1,036) |
|---|---|---|
| Chain includes a P-256 CA key, Dec 8 → Dec 14 | 138 → 116 | 128 → 129 |
| … of which through Google Trust Services WE1/WE2 | 127 → 106 | 115 → 121 |
| Post-quantum key exchange | 467 → 476 | 588 → 590 |

:::

- **Google moved its own sites.** 21 top sites went from WE2 to Google's RSA root, GTS Root R1: among them
  **google.com**, **youtube.com**, **gmail.com**, **blogspot.com** and **pki.goog**, Google Trust Services' own site.
  Four more (apnews.com, perplexity.ai, nexusmods.com, attn.tv) left WE1 for Let's Encrypt's P-384 root, and
  statuspage.io left Amazon's P-256 chain.
- **Everyone else stayed on WE1, and some joined.** chatgpt.com, openai.com, fbi.gov, justice.gov and CISA's get.gov
  and us-cert.gov still chain through WE1. Six Justice Department sites, including usdoj.gov and foia.gov, moved from
  Cloudflare's own P-256 CA to WE1; ncpc.gov and three top sites moved to WE1 from RSA chains; recaptcha.net, a
  Google domain, moved to WE2. That is why the federal count went up.
- **Google Trust Services was still issuing from WE1.** We read the Certificate Transparency timestamps in every
  WE1 and WE2 certificate served to us (226 hosts); they record when the certificate was logged, which the
  certificate's own start date, set an hour earlier, does not. The newest WE2 certificate was logged on November 30.
  19 WE1 certificates were logged on or after December 11 UTC, nine of them on or after December 12, the latest for
  ndstudio.gov at 03:14 UTC on December 14, which was still Sunday evening, December 13, in California. GTS called the
  end of that week a goal, not a deadline.
- **Post-quantum key exchange moved a little.** Ten top sites gained it, including cisco.com and roblox.com, and one
  lost it; four federal sites gained it and two lost it.
- **Who stopped answering, apart from our filter.** Three top sites timed out (chinamobile.com, kwai.net,
  inkuai.com). ssa.gov now answers on its bare name, with a chain OpenSSL cannot verify; on December 8 only
  www.ssa.gov answered, and our method stops at the first name that answers. www.ssa.gov still verifies. On the
  federal side, eight sites that verified on December 8 did not: five gave no answer, earthquake.gov's certificate
  has expired, and nigc.gov and ssa.gov could not be verified.

## What happened next, side by side

:::: vs
::: established
#### Established

Anthropic and OpenAI say they found weaknesses in mathematics underlying some internet cryptography, that the
weaknesses do not affect NIST's post-quantum standards, and that they reported them to the US government. BN254
should be treated as insecure, the Ethereum Foundation says. Chrome will distrust P-256 CA keys from March 15, 2027. As of December 8, a
third of popular sites and two in five federal sites agreed keys with X25519 or P-256 alone.
:::
::: open
#### Not established

Which curves the labs' weakness affects. "Elliptic curves" and "a weaker version of ECC" come from the Times' unnamed
sources, and the Times could not say how severe it is. Whether P-256 or X25519 is affected at all. Whether BN254's
weakness is the same one. Whether the NSA's restrictions will become rules.
:::
::::

So the curves are now the reported answer, not just the inferred one, but the specific curves are still a guess.
That is why we measured both the 256-bit curves everyone is moving away from and the post-quantum exchange that
protects you whichever curve it turns out to be.

## What it means for you

- **If you browse the web:** nothing to do yourself. Firefox already offers post-quantum key exchange, Mozilla says;
  whether you get it depends on the site.
- **If you run a website:** check two things. Does your server offer X25519MLKEM768? It needs TLS 1.3 and a current
  TLS library. Does any certificate in your chain have a P-256 CA key? If you use Google Trust Services or a CDN that
  issues through it, your next automatic renewal may move you to RSA without your doing anything. As of December
  14, renewals through WE1 were still coming back on WE1, so check your chain rather than assume.
- **If you run a .gov site:** you are more likely than a top site to have no post-quantum key exchange (39% on a
  256-bit curve alone, against 33%), though less likely to be on a P-256 chain (12% against 19%).
  The [CSV](/data/005-tls-survey.csv) has a row for every federal domain.
- **If you hold Bitcoin or use Tornado Cash:** BN254 is not Bitcoin's curve. Bitcoin uses secp256k1, which no source
  has said is affected. Tornado Cash users are told to "calmly withdraw their funds in the coming weeks".

## Gaps

1. **The weakness itself is secret.** The labs won't publish, and the NSA wants a first look at future findings.
   Everything about which curves are affected is reported or inferred, not shown.
2. **We could not read the Times or Reuters.** Their pages refused our requests. The Times' reporting is summarised
   here through Decrypt, and Reuters' through CNBC, which carries Reuters' text.
3. **One connection per site.** Large sites serve different certificates by region, CDN edge and client. Our result
   is what one client on one network got on December 8, not every visitor's chain.
4. **Our client is not a browser.** OpenSSL offers a post-quantum share and a classical fallback, as Firefox does,
   but browsers can build different certificate chains from the ones a server sends.
5. **Conflict of interest.** This brief was written with Anthropic's model about a discovery attributed to
   Anthropic. See the disclosure under Background. Decrypt, through which we read the Times' report, says its article
   was also "drafted with the assistance of Claude".

## What to watch

- **Google Trust Services' WE1.** Its goal was to stop issuing from it by the end of the week after December 3; on
  December 14 it still was. We will run the survey again.
- **Mozilla's plan for P-256 in the Web PKI**, for which it has given no date.
- **NIST's revised deprecation timeline.**
- **Whether the NSA's proposals become rules**, and under whose authority.
- **March 15, 2027**, Chrome's P-256 deadline.
