---
number: 2
date: 2026-12-04
title: "The curves, not RSA"
subject: "The NSA's post-quantum warning: what it names, what it leaves out, and why the fixes so far point at elliptic curves rather than RSA"
prepared_for: "Anyone who runs a website, a server or a wallet, and anyone who read that RSA was cracked"
topic: "Cryptography / post-quantum"
venue: "NSA advisory, Dec 2"
stamp: "On the record"
# Shown in the folder footer. Says what is NOT established, so a skim of the headline can't be read as "curves are broken".
disclaimer: "No one has publicly shown that any elliptic curve, or RSA-2048, is broken. The NSA has not said which algorithm the disclosures affect, or who made them."
last_checked: 2026-12-04
# Newest first. Each entry: { date, kind: correction|update, text }. An empty list renders as
# "No corrections", which is a claim — only leave it empty if nothing has needed fixing.
updates:
  - { date: 2026-12-08, kind: update, text: "Since this brief: Anthropic and OpenAI confirmed on Dec 5 that their models found weaknesses \"in the underlying mathematics\"; the New York Times reported on Dec 7, citing unnamed sources, that they concern elliptic curves; the Ethereum Foundation declared the pairing curve BN254 insecure. Mozilla's Dec 3 post, which we could not read here, is now readable. See Brief 005, which also measures how many sites still rely on 256-bit curves." }
headline: "The rumor said RSA."
headline_em: "The fixes say curves."
dek: >-
  A viral post said an AI lab had **cracked RSA-2048**. Nobody has shown that. Then the NSA told agencies
  to inventory their cryptography, and its list **names elliptic curves, not RSA**. Within a day Chrome set a date
  to stop trusting P-256 certificate authorities, and Google's own CA pointed customers to RSA.
  What nobody has said is **why**.
bluf:
  - >-
    The rumor was about RSA, and it is unsupported. The largest public AI-assisted factoring is RSA-896, and the
    engineer who ran it says it "does not impact the security of deployed RSA-2048 keys".
  - >-
    Every concrete move since points at elliptic curves: the NSA's inventory list, Chrome's March 15, 2027 distrust of
    P-256 CA keys, Google Trust Services steering customers to RSA, Let's Encrypt recommending 384-bit keys.
  - >-
    None of them says a curve is broken. That reading is an inference by respected cryptographers, disputed by others.
    The government says the disclosures are not "an immediate and widespread threat".
bluf_copy: >-
  The late-November rumor that an AI lab cracked RSA-2048 is unsupported. The NSA's Dec 2 advisory lists elliptic
  curves other than P-384 and P-521 (and EdDSA) for inventory, not RSA, and still allows RSA for certificate roots.
  On Dec 3 Chrome said it will stop trusting P-256 CA keys from March 15, 2027. No public source says any curve is
  broken, and the NSA has not said what the AI companies disclosed.
numbers:
  - { big: "102", label: "Days", text: "from Chrome's December 3 post to March 15, 2027, when it intends to show a full-page warning on sites whose certificates chain to a P-256 certificate authority." }
  - { big: "256", label: "Bits", text: "— the size of the curves in the frame: P-256, and Curve25519 behind X25519 and Ed25519. The NSA list spares only P-384 and P-521." }
  - { big: "2", accent: "K", label: "RSA, still allowed", text: "for certificate roots “for legacy support in certain instances”, per the advisory's footnote as quoted by Filippo Valsorda. The curves get no such footnote." }
  - { big: "896", label: "Bits", text: "— RSA-896, the largest AI-assisted factoring made public: about 30 GPU-years on up to 2,048 GPUs (Stephen Weis, Sep 2026). RSA-2048 has not been factored." }
  - { big: "2", label: "of 3 chains we checked", text: "google.com and github.com, as served on December 4, pass through a CA with a P-256 key. This site's chain is RSA throughout." }
  - { big: "9", accent: "%+", label: "Bitcoin's drop", text: "on Thursday, December 3, to about $53,500 (Reuters, via The Next Web). Bitcoin signs with secp256k1, a 256-bit curve no source has said is weakened." }
quotes:
  - { text: "I've heard this from a few people.", who: "Elon Musk", note: "On X, Nov 29, replying to the claim that a lab had cracked RSA-2048. No evidence given." }
  - { text: "They are not calling out RSA.", who: "Filippo Valsorda", note: "Cryptographer, reading the NSA's inventory list, Dec 2" }
  - { text: "I just heard from a reliable source that ECC P-256 was broken.", who: "Bruce Schneier", note: "Added to his blog post, Dec 3 — with “cryptographers have a different definition of ‘broken’ than normal people do”" }
  - { text: "…the rest is Chinese whispers on a misreading.", who: "Adam Back", note: "In a comment on Schneier's post, Dec 3, arguing the curve exclusion dates to 2015" }
  - { text: "Assume anything that uses RSA or Elliptic Curve cryptography.", who: "Matthew Prince", note: "Cloudflare CEO on X, as quoted by The Next Web. Asked what it means for someone emailing on an iPhone: “Hopefully nothing.”" }
  - { text: "The scale of the new attack is galactic.", who: "Cryptography Incident Review Group", note: "On Anthropic's lattice papers, Nov 30 — the one AI-lab result that is public" }
weeding:
  - title: "The checklist that explains nothing."
    text: "The NSA's list says what to look for, not why. Readers are left to work out from what it leaves out which algorithm is in trouble. That is how a rumor about RSA becomes a rumor about curves in 48 hours."
  - title: "Google versus Google."
    text: "Chrome will distrust P-256 certificate authorities. As served on December 4, google.com's own chain runs through WE2, a Google Trust Services CA with a P-256 key. The afternoon of Chrome's post, Google Trust Services told customers to move to RSA."
  - title: "The rumor's revenge."
    text: "The viral post said RSA was cracked. The fallback the NSA, Google Trust Services and Let's Encrypt now point to includes RSA."
watch_intro: "Dates that decide whether \"points at the curves\" becomes a finding or falls away."
watch:
  - when: "Soon"
    title: "NIST's new timeline"
    text: "NIST says it will “soon release a revised and more aggressive deprecation timeline”. Its current plan, published in October, puts RSA and elliptic curves on the same schedule. Watch whether the new one separates them."
  - when: "By about December 11"
    title: "Google Trust Services stops its ECC chains"
    text: "GTS aims to stop issuing from chains under GTS Root R4 and GlobalSign ECC Root R4 “by the end of next week”. Sites that renew automatically may switch to RSA without their owners noticing."
  - when: "Early February 2027"
    title: "Post-quantum certificates from Let's Encrypt"
    text: "Let's Encrypt is aiming for general availability of Merkle Tree Certificates (ML-DSA) in early February, and says the timing is not fixed."
  - date: 2027-03-15
    title: "Chrome's P-256 deadline"
    text: "Chrome intends to show a full-page warning on sites whose certificates chain to a P-256 CA. Not yet stated: which Chrome version enforces it, and whether users can click through."
  - when: "Open"
    title: "The disclosure itself"
    text: "Who disclosed what, and whether the attack is classical or quantum. If a lab publishes, the inferences in this brief become facts or fall away."
# One URL per source; a source without a url renders as "link pending".
sources:
  - { who: "NSA", what: "“Immediate Actions to Push Toward Post-Quantum”, cybersecurity advisory (PDF dated Dec 1, 2026). nsa.gov and media.defense.gov refused our requests (HTTP 403), so its wording here is as quoted verbatim by Valsorda and by Schneier.", url: "https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF" }
  - { who: "NSA", what: "Press release, Dec 2, 2026: “Frontier SI companies have engaged with the U.S. government to responsibly disclose recent discoveries…” (quoted via Valsorda and Schneier; the page refused our requests).", url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" }
  - { who: "CISA", what: "Joint ONCD/NSA/CISA statement, Dec 2, 2026: recent SI advances “do not present an immediate and widespread threat”.", url: "https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities" }
  - { who: "Chrome Security Team", what: "“Keeping HTTPS Connections Safe in Chrome”, Dec 3, 2026 (edited Dec 4): P-256 CA keys distrusted from March 15, 2027.", url: "https://blog.google/security/keeping-https-connections-safe-in-chrome/" }
  - { who: "Google Trust Services", what: "Status notice from Dec 3, 2026, 15:50 PST: “strongly recommending that clients migrate over to certificates using the RSA algorithm (GTS R1)”.", url: "https://status.pki.goog/incidents/VSQyEJ7pzBoGYGBAkbUG" }
  - { who: "Let's Encrypt", what: "“Cryptographic Algorithm Plans and Recommendations”, Josh Aas, Dec 3, 2026: 384-bit ECDSA roots and intermediates; recommend 384-bit ECDSA or 3072-bit RSA; MTCs aimed for early February 2027.", url: "https://letsencrypt.org/2026/12/03/crypto-algorithms" }
  - { who: "NIST", what: "Statement on Implications of Recent Research on Cryptographic Security, Dec 3, 2026: confident in its PQC standards; a revised, more aggressive deprecation timeline is coming.", url: "https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security" }
  - { who: "NIST", what: "IR 8547 (final), the transition plan: quantum-vulnerable public-key cryptography deprecated after 2030 and disallowed after 2035, RSA and elliptic curves alike.", url: "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf" }
  - { who: "Filippo Valsorda", what: "“What to Make of the NSA Advisory”, Dec 2, 2026 — quotes the advisory verbatim; reads it as “256-bit elliptic curves … are likely broken or significantly weaker than we thought”. Reaffirmed Dec 4.", url: "https://words.filippo.io/nsa-advisory/" }
  - { who: "Bruce Schneier", what: "“NSA Urging Rapid Transition to Post-Quantum Cryptography”, Dec 3, 2026, with later additions; Adam Back's comment of 1:49 PM the same day.", url: "https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html" }
  - { who: "Soatok", what: "“Rumors Will Metastasize”, Dec 2, 2026, updated Dec 4: “As of this week, NSA places P-256 below 2048-bit RSA.”", url: "https://soatok.blog/2026/12/02/rumors-will-metastasize/" }
  - { who: "The Next Web", what: "Dec 2026 — the advisory “does not say that anyone has broken an algorithm”; Matthew Prince's posts; Bitcoin's fall (citing Reuters).", url: "https://thenextweb.com/news/nsa-encryption-guidance-elliptic-curves-rsa-bitcoin" }
  - { who: "Hacked.com", what: "Nov 2026 — Musk's “I've heard this from a few people”, replying to Franz Bruckhoff's RSA-2048 post.", url: "https://hacked.com/news/musk-ai-rsa-2048-encryption-rumor/" }
  - { who: "Tom's Hardware", what: "Dec 3, 2026 — Bruckhoff's Nov 28 post (“one of the frontier AI labs cracked 2048-bit RSA”); Anthropic's paper leaves RSA intact.", url: "https://www.tomshardware.com/tech-industry/cyber-security/anthropic-paper-leaves-rsa-encryption-intact-as-global-cybersecurity-panic-intensifies-november-30-study-addresses-theoretical-attacks-on-post-quantum-algorithms" }
  - { who: "Stephen Weis", what: "“RSA-896”, factored with Claude on Sep 19, 2026: about 30 GPU-years; “does not impact the security of deployed RSA-2048 keys”.", url: "https://saweis.net/posts/rsa-896" }
  - { who: "Anthropic", what: "Four lattice papers with a Lean 4 formalization, Nov 30, 2026: “not practical for the parameter sets of ML-KEM and ML-DSA”.", url: "https://github.com/anthropics/formal-math/tree/main/lattices" }
  - { who: "Cryptography Incident Review Group", what: "Initial assessment of Anthropic's lattice findings, Nov 30, 2026: the attack “falls far short of compromising the current NIST standards”.", url: "https://cirg.org/statements/1/" }
  - { who: "IETF", what: "RFC 8446 (TLS 1.3), §9.1: implementations MUST support key exchange with secp256r1 (P-256) and SHOULD support X25519.", url: "https://www.rfc-editor.org/rfc/rfc8446.html#section-9.1" }
  - { who: "IETF", what: "RFC 9151 (2022), the NSA's CNSA profile for TLS and DTLS: P-384 is the only curve allowed.", url: "https://www.rfc-editor.org/rfc/rfc9151.html" }
  - { who: "Bitcoin BIPs", what: "BIP 340: Bitcoin signs with ECDSA, and now Schnorr, over secp256k1.", url: "https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki" }
---

## Bottom line up front

RSA or the curves? The public record points at the curves. The rumor that started the panic said RSA-2048 had been cracked, and nothing supports it. But every concrete step taken since the NSA's December 2 advisory singles out elliptic curves, and especially 256-bit ones. The NSA's inventory list names curves and not RSA. Chrome will stop trusting P-256 certificate authorities on March 15, 2027. Google's own certificate authority is moving customers to RSA. What no one has said publicly is that any curve is broken, or what the AI companies actually told the government. That part is still inference.

## Key findings

- **The RSA rumor is unsupported.** On November 28 a post on X claimed "one of the frontier AI labs cracked 2048-bit RSA". Elon Musk replied, "I've heard this from a few people," with no evidence. The largest AI-assisted factoring made public is RSA-896, run by Anthropic engineer Stephen Weis on up to 2,048 GPUs; he writes that it "does not impact the security of deployed RSA-2048 keys".
- **The NSA's list names curves, not RSA.** The advisory tells agencies to check for algorithms not approved in CNSA, its suite for national security systems, "e.g., DSA, elliptic curves other than P-384 or P-521 for ECDH or ECDSA, EdDSA, deprecated Diffie-Hellman groups, pairing-based cryptography". For certificate roots it points to "RSA 3K or P-384", with a footnote that 2K "may be required for legacy support". (Wording as quoted by Valsorda and Schneier; the NSA's servers refused our requests.)
- **Chrome acted within a day.** On December 3, Google said Chrome "intends to stop trusting Certification Authority (CA) keys using ECDSA P-256" from March 15, 2027. Its post gives no reason beyond "increased urgency", but its "CNSA 1.0 compliant" link goes to the NSA advisory.
- **The certificate authorities moved too.** Google Trust Services told clients to move to "certificates using the RSA algorithm (GTS R1)" and to stop issuing from its ECC chains by about December 11. Let's Encrypt said its ECDSA roots and intermediates already use 384-bit keys and recommended 384-bit ECDSA or 3072-bit RSA.
- **"Broken" is an inference, not a statement.** Cryptographer Filippo Valsorda reads the list as saying 256-bit curves "are likely broken or significantly weaker than we thought", and stood by it on December 4. Adam Back calls that a misreading of a 2015 rule. The NSA, the White House and CISA name no algorithm and say the disclosures are not "an immediate and widespread threat".
- **The one AI result that is public is about neither.** Anthropic's November 30 papers concern lattices, the maths under the new post-quantum standards. Their own README calls the algorithms "not practical" at standard sizes, and NIST says it "remains confident" in those standards.

## Background

Two different things got tangled together in the last week of November.

The first was a rumor. On November 28 a developer, Franz Bruckhoff, posted on X that he had heard "one of the frontier AI labs cracked 2048-bit RSA". Musk's reply the next day sent it everywhere. RSA-2048 protects a large share of the web's certificates, so a break would be enormous news. No lab has said so and no factored key has been shown. The record for AI-assisted factoring belongs to RSA-896, a 270-digit challenge number that Weis factored in September with Claude porting the CADO-NFS software to GPUs: about 30 GPU-years, and in his words not a threat to RSA-2048, though it shows RSA-1024 "vulnerable to many actors with data center-level fleets of GPUs".

The second was real research. On November 30 Anthropic published four papers, found by "an internal research Claude model", on quantum algorithms against lattice problems. Lattices are what the new post-quantum standards, ML-KEM and ML-DSA, are built on. A group of cryptographers that formed as the rumors spread, the Cryptography Incident Review Group, called the attack's scale "galactic" and said it "falls far short of compromising the current NIST standards". None of the papers mentions RSA or elliptic curves.

Then, on December 2, the government spoke. The NSA said "Frontier SI companies" had disclosed "recent discoveries that impact the security of some cryptographic systems currently in use". A joint statement from the White House cyber office, the NSA and CISA said the same and added that they do "not present an immediate and widespread threat". None of the three documents names a company, a discovery or an algorithm.

## What the NSA list says, and what it leaves out

The advisory is a checklist for moving to post-quantum cryptography. The line everyone is reading is the inventory step: record what each system uses, "particularly checking for algorithms not approved in CNSA 2.0 or CNSA 1.0 (e.g., DSA, elliptic curves other than P-384 or P-521 for ECDH or ECDSA, EdDSA, deprecated Diffie-Hellman groups, pairing-based cryptography)."

Read it as a list of what to look for, and it names:

- every elliptic curve except the two largest NIST curves, which covers **P-256**, the curve behind most HTTPS certificates, and **secp256k1**, Bitcoin's curve;
- **EdDSA**, which in practice means Ed25519, the default key type for SSH;
- pairing-based cryptography, which Valsorda notes is mostly done on curves of around 256 bits.

It does not name RSA. For the roots of certificate hierarchies it points to "RSA 3K or P-384", and its footnote allows 2,048-bit RSA "for legacy support in certain instances".

There is a fair objection, and it is Adam Back's. CNSA has never approved P-256: the NSA's own 2022 TLS profile, RFC 9151, allows only P-384. So "curves other than P-384 or P-521" restates an old rule, and Back says inferring a new break from it is "a misreading". The reply, made by the security writer Soatok in an update on December 4, is about RSA: RSA-2048 was never CNSA-approved either, yet it is left off the list and allowed for legacy roots. "Historically, NSA treated the security of P-256 as considerably higher than 2048-bit RSA. As of this week, NSA places P-256 below 2048-bit RSA."

That ordering, rather than any statement, is the strongest public evidence that something changed for 256-bit curves.

## What happened next

Within a day, the organisations that run the web's trust system moved, and all in the same direction.

**Chrome** (December 3) will stop trusting CA keys using ECDSA P-256 from March 15, 2027, and after that date will show "a full-page interstitial" on sites whose certificates chain to one. Site owners need a certificate from a CA without a P-256 key, "ideally one that is CNSA 1.0 compliant", and are "strongly" encouraged to move their own server keys off P-256 and adopt the hybrid key agreement X25519MLKEM768. The post does not say P-256 is broken, and it does not say it isn't.

**Google Trust Services** (December 3, 15:50 Pacific), Google's certificate authority, posted that "due to rapidly shifting changes in the WebPKI ecosystem" it is "strongly recommending that clients migrate over to certificates using the RSA algorithm" and switching its default issuance to its RSA root.

**Let's Encrypt** (December 3) said its ECDSA roots and intermediates already use 384-bit keys, recommended that clients ask for 384-bit ECDSA or 3072-bit RSA certificates, and said it is accelerating post-quantum certificates.

**NIST** (December 3) said it remains confident in its post-quantum standards and will "soon release a revised and more aggressive deprecation timeline". Its current plan, final since October, deprecates RSA and elliptic curves on the same schedule: after 2030, disallowed after 2035.

We checked three sites' certificate chains on December 4 with `openssl s_client`. **google.com** is served through WE2, a Google Trust Services intermediate with a P-256 key. **github.com** goes through Sectigo's DV E36, also P-256. **dev.ops.gdn** is RSA from end to end (Let's Encrypt YR2 and Root YR). On Chrome's stated test, the first two would need new certificates before March 15. A browser can build a different chain from the one a server sends, so treat this as a snapshot, not a verdict.

## Is it RSA or the curves?

:::: vs
::: established
#### Established

The RSA-2048 rumor has no public evidence behind it. The NSA's inventory list names elliptic curves other than P-384 and P-521, and EdDSA, and does not name RSA. It still allows RSA for certificate roots. Chrome has set a date to distrust P-256 certificate authorities. Google Trust Services is moving customers to RSA, and Let's Encrypt to 384-bit keys. AI companies told the government about discoveries affecting "some" cryptography in use.
:::
::: open
#### Not established

That any curve, P-256, X25519, Ed25519 or secp256k1, is actually broken or weakened. That the attack is classical rather than quantum; that is Valsorda's inference. Which company disclosed what, and whether it is related to Anthropic's lattice work. What Bruce Schneier's "reliable source" said about P-256 in detail; he writes, "I don't know the details (and they matter)."
:::
::::

So: the evidence points at the curves, not RSA. Every institution that has acted has treated 256-bit curves as the problem and RSA as an acceptable stopgap. But the institutions have acted without explaining, and the explanation is the thing that would turn "points at" into "is".

## What it means for you

- **If you browse the web:** nothing to do. The fixes are for browsers, certificate authorities and site owners. The government's own words are "not an immediate and widespread threat".
- **If you run a website:** check whether any certificate in your chain has an ECDSA P-256 CA key, as Chrome asks. If you renew automatically from Google Trust Services, expect to be moved to RSA. Turn on X25519MLKEM768 where your server software supports it; it is a hybrid, so it stays safe if either half holds.
- **If you run SSH:** Ed25519 keys are the default, and EdDSA is on the NSA's list. Nothing says they are broken. Watch for your SSH vendor's guidance rather than rotating to an untested scheme in a hurry.
- **If you hold Bitcoin:** secp256k1 is a 256-bit curve, so it falls under the NSA's category "curves other than P-384 or P-521". No source names it as weakened. Bitcoin still fell more than 9% on December 3, Reuters reported.
- **Harvest now, decrypt later.** The advisory warns that "adversaries are already collecting encrypted information to decrypt once the capabilities become available". Traffic recorded today under P-256 or X25519 alone is what a future break would expose. That is the argument for post-quantum key exchange now, whatever the curves turn out to be.

## Gaps

1. **The NSA has not explained its list.** A checklist that says what to look for but not why leaves the public reading the exclusions. That is how a rumor about RSA became a rumor about curves in two days.
2. **We could not read the advisory ourselves.** The NSA's servers refused our requests. Its wording here is as quoted by Valsorda and Schneier, who agree word for word on the inventory line. Only Valsorda quotes the roots footnote.
3. **Mozilla also posted on December 3.** Its blog refused our requests and we found no second copy, so we do not quote it.
4. **Chrome's change is not yet in its written root policy**, and the post does not say which Chrome version will enforce it, or whether users can click past the warning.

## What to watch

- **NIST's revised timeline.** Whether it separates elliptic curves from RSA, which its October plan treats identically.
- **Google Trust Services, around December 11**, when it aims to stop issuing from its ECC chains.
- **March 15, 2027.** Chrome's deadline for P-256 certificate authorities.
- **A publication.** If an AI lab or the NSA publishes the result, the inferences in this brief become facts or fall away. Until then, "the curves are broken" is a reading, not a finding.
