---
number: 4
date: 2026-12-07
title: "Two weeks of breaches"
subject: "What was compromised between November 23 and December 7, 2026: who confirmed it, how they say the attackers got in, and what the public records show about counts and disclosure"
prepared_for: "Anyone with an account somewhere, and anyone who runs the systems those accounts live on"
topic: "Security / breaches"
venue: "Nov 23 – Dec 7"
stamp: "On the record"
# Shown in the folder footer. Says what is NOT claimed, so a list of incidents can't be read as a list of proven thefts.
disclaimer: "An organisation that confirms unauthorised access has not always confirmed that data was taken. Leak-site posts are claims, not confirmed breaches. Counts are the organisations' own unless we say otherwise."
last_checked: 2026-12-07
# Newest first. Each entry: { date, kind: correction|update, text }. An empty list renders as
# "No corrections", which is a claim — only leave it empty if nothing has needed fixing.
updates: []
headline: "Blamed on AI."
headline_em: "Let in by old keys."
dek: >-
  Dozens of organisations reported a breach or an attack in two weeks. The new word in their statements is
  **AI**. The ways in they actually name are older: **stolen credentials, vendors and settings left open**. And
  the record of who was hit, and how badly, is thin.
bluf:
  - >-
    Five organisations said AI tools were used against them, DoorDash and the UK's pensions agency among them.
    None has said what the AI did that a person could not.
  - >-
    The ways in that they name are ordinary: stolen credentials, an employee's GitHub account, social engineering,
    vendors, and a firewall setting left off.
  - >-
    The paper trail lags. DoorDash gives no count; 274 million email addresses reached Have I Been Pwned. No
    company filed a material-incident 8-K.
bluf_copy: >-
  Between Nov 23 and Dec 7, 2026, dozens of organisations confirmed breaches or attacks. Five said AI tools were used;
  none said what the AI did. The entry points they name are stolen credentials, compromised developer accounts,
  vendors, social engineering and misconfiguration. DoorDash has not given a count (HIBP holds 274M addresses), no
  company filed an 8-K under Item 1.05, and the median breach on California's new notices began 101 days before it
  was reported.
numbers:
  - { big: "274", accent: "M", label: "Email addresses", text: "in the DoorDash data Have I Been Pwned loaded on December 7 — almost five for every one of the 56 million monthly users DoorDash reported for December 2025. DoorDash itself has given no count." }
  - { big: "0", label: "8-Ks under Item 1.05", text: "— the SEC item for material cybersecurity incidents — filed by any company from November 20 to December 7, by our search of EDGAR. NRG Energy disclosed its breach under \"Other Events\" and called it not material." }
  - { big: "101", label: "Days, the median", text: "from the start of a breach to its notice on California's public list, across the 25 dated notices it published from November 23 to December 4. Some were from April." }
  - { big: "686", label: "Leak-site claims", text: "by 72 extortion groups from November 23 to December 6, as tracked by ransomware.live. 253 name US victims, 76 healthcare. Only 17 had a news story attached." }
  - { big: "33", label: "of 44", text: "vulnerabilities CISA added to its exploited list in November carry a three-day federal patch deadline. In 2025 the standard was 21 days." }
  - { big: "5", label: "Organisations", text: "that said AI tools were used against them, four on their own pages. None has described a step that only an AI could take." }
quotes:
  - { text: "…unauthorized actors used AI tools to gain access to information about our users.", who: "DoorDash", note: "Its help-centre notice. The same page gives no count of people affected" }
  - { text: "We have not established how the attacker originally obtained this credential.", who: "Todoist", note: "On the source-control credential used against it, Nov 22–23" }
  - { text: "The number of impacted members and customers is being assessed.", who: "Woolworths", note: "ASX announcement, Dec 4, on a database of about 14 million records" }
  - { text: "…no evidence customer data or passwords were accessed.", who: "UK Department for Work and Pensions", note: "On an attack it says was \"enabled by AI tools\"" }
  - { text: "For the first time, the NCSC has confirmed cases in which AI agents have been used…", who: "Swiss National Cyber Security Centre", note: "Advisory, Nov 24. Such agents exploit, \"for example, standard or easily guessed passwords\" and known vulnerabilities" }
  - { text: "Some users … may see outbound investigation connections, including reverse-shell connections.", who: "GL.iNet", note: "Dec 4, explaining that the remote shells customers found on their routers were its own responders'" }
weeding:
  - title: "The AI did it."
    text: "\"AI tools\" now appears in breach statements from a delivery app to a foreign ministry. It explains nothing about how to stop the next one. The doors these organisations actually describe — a stolen credential, a phone call, a vendor — were open before anyone had an agent."
  - title: "Count later."
    text: "DoorDash says it notified affected users \"as required\" and has not said how many there are. Woolworths says the number \"is being assessed\". The biggest number of the fortnight, DoorDash's, came from a breach-notification service, not from the company."
  - title: "Not material."
    text: "DoorDash and NRG Energy both kept their breaches out of the SEC's material-incident item; NRG reported its under \"Other Events\", and DoorDash has filed nothing about it. That may be a fair judgment. It also means DoorDash's investors learned the size of its breach from Have I Been Pwned."
watch_intro: "Dates that turn claims into counts, or counts into consequences."
watch:
  - date: 2026-12-08
    title: "Rackspace Spot shuts down"
    text: "Rackspace is winding down the Spot cloud service after attackers used leaked credentials against it on November 17. Customers were told to treat their API tokens, kubeconfigs and Kubernetes Secrets as potentially compromised."
  - date: 2026-12-14
    title: "Turnitin's count"
    text: "Turnitin, used by about 16,000 educational institutions, will send each affected institution a formal notice of specific findings by this date, BleepingComputer reports."
  - date: 2026-12-19
    title: "Foxconn's deadline"
    text: "WhiteArmor, the group that claimed Foxconn, says it will publish what it took if a $15 million demand is not met. Foxconn confirmed a breach; the size of the data is the group's claim."
  - when: "Open"
    title: "DoorDash's number"
    text: "Whether DoorDash confirms or disputes the 274 million figure, and whether it files anything with the SEC. Its October 28 deal to buy Instacart is still pending."
  - when: "Open"
    title: "An Exchange fix"
    text: "Microsoft's December 6 advisory for an exploited Exchange Server flaw offers a mitigation, not a security update. Microsoft says Exchange 2016 and 2019 are out of support and \"should be considered permanently vulnerable\"."
# One URL per source; a source without a url renders as "link pending".
sources:
  - { who: "DoorDash", what: "\"What to know about a recent DoorDash security incident\" (consumer help centre), read Dec 7, 2026.", url: "https://help.doordash.com/en-us/consumers/article/november-2026-security-incident" }
  - { who: "Have I Been Pwned", what: "Public breach API, read Dec 7, 2026: DoorDash2026 (273,905,108 addresses, added Dec 7), LifeStance (1,683,676), BreachForums2026, ARTE, Decathlon, Bromcom.", url: "https://haveibeenpwned.com/api/v3/breaches" }
  - { who: "DoorDash (SEC)", what: "Form 10-K for 2025: \"over 56 million monthly active users\" in December 2025; and the company's filing list, read Dec 7, 2026.", url: "https://www.sec.gov/Archives/edgar/data/1792789/000179278926000013/dash-20251231.htm" }
  - { who: "DoorDash (SEC)", what: "Form 8-K, Oct 29, 2026: merger agreement with Maplebear (Instacart), Oct 28.", url: "https://www.sec.gov/Archives/edgar/data/1792789/000114036126041111/ef20084547_8k.htm" }
  - { who: "BleepingComputer", what: "\"DoorDash hack allegedly exposed 274 million email addresses\", Dec 2026: probing Oct 22 and Nov 25; The Cabal's claim; 56% of addresses already known to HIBP.", url: "https://www.bleepingcomputer.com/news/security/doordash-hack-allegedly-exposed-274-million-email-addresses/" }
  - { who: "TechCrunch", what: "Zack Whittaker, Dec 7, 2026: DoorDash did not say how many people it notified or whether it disputes HIBP's figure.", url: "https://techcrunch.com/2026/12/07/doordash-data-breach-leaks-over-273m-users-addresses" }
  - { who: "SEC EDGAR", what: "Full-text search for \"Item 1.05\" in 8-Ks filed Nov 20 – Dec 7, 2026: two documents, neither filed under Item 1.05.", url: "https://efts.sec.gov/LATEST/search-index?q=%22Item%201.05%22&dateRange=custom&startdt=2026-11-20&enddt=2026-12-07&forms=8-K" }
  - { who: "NRG Energy (SEC)", what: "Form 8-K, Item 8.01, filed Dec 4, 2026: customer data obtained; \"does not believe the Incident has had or is reasonably likely to have a material impact\".", url: "https://www.sec.gov/Archives/edgar/data/1013871/000110465926134787/tm2631255d1_8k.htm" }
  - { who: "LifeStance Health (SEC)", what: "Prospectus supplement (424B7) dated Nov 30, filed Dec 1, 2026: 50,543,956 shares offered by selling stockholders; vendor breaches described as a risk.", url: "https://www.sec.gov/Archives/edgar/data/1845257/000119312526483780/d175429d424b7.htm" }
  - { who: "LifeStance Health", what: "Patient update, last updated Dec 3, 2026: \"one of our external vendors experienced a cybersecurity incident\".", url: "https://lifestance.com/patient-update/" }
  - { who: "California Attorney General", what: "Data security breach reports list, read Dec 7, 2026: 28 notices reported Nov 23 – Dec 4.", url: "https://oag.ca.gov/privacy/databreach/list" }
  - { who: "ransomware.live", what: "Public API of leak-site posts, November and December 2026, read Dec 7, 2026.", url: "https://api.ransomware.live/v2/victims/2026/11" }
  - { who: "CISA", what: "Known Exploited Vulnerabilities catalog (JSON feed), version 2026.12.04.", url: "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json" }
  - { who: "CISA", what: "Binding Operational Directive 26-04, June 10, 2026: attackers' \"use of AI may further narrow the time defenders have to react\".", url: "https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk" }
  - { who: "CISA", what: "BOD 26-04 implementation guidance (June 10, updated Aug 25, 2026): when a flaw is exposed, total and automatable, \"the KEV's due date will reflect a 3-day patching deadline\".", url: "https://www.cisa.gov/news-events/directives/bod-26-04-implementation-guidance-prioritizing-security-updates-based-risk" }
  - { who: "Todoist", what: "Security incident in November 2026 (updated Nov 30): a stolen version-control credential; about 6% of users.", url: "https://www.todoist.com/help/todoist/get-started/security-incident-in-november-2026-cG0EIACNU" }
  - { who: "1Password", what: "Update on the November 2026 security incident: an employee's corporate GitHub account; vault data not affected.", url: "https://1password.com/blog/update-on-nov-2026-security-incident" }
  - { who: "Help Net Security", what: "Nov 30, 2026: SAP's statement on suspicious activity in its GitHub environment; Der Spiegel's report of stolen tokens.", url: "https://www.helpnetsecurity.com/2026/11/30/sap-breach-github/" }
  - { who: "BleepingComputer", what: "Nov 21, 2026: Rackspace's notification, \"an unauthorized party used leaked credentials to access parts of Rackspace Spot\"; attackers could read Kubernetes Secrets.", url: "https://www.bleepingcomputer.com/news/security/rackspace-spot-breach-let-hackers-access-customer-kubernetes-secrets" }
  - { who: "BleepingComputer", what: "Rackspace winds down Spot; tokens, kubeconfigs and Secrets to be treated as potentially compromised; shutdown Dec 8.", url: "https://www.bleepingcomputer.com/news/security/rackspace-shuts-down-spot-cloud-platform-after-security-breach" }
  - { who: "easyDNS", what: "Data breach notice, Nov 27, 2026 (updated Nov 30): customer data, unsalted SHA-256 easyMail hashes, stored AWS keys.", url: "https://easydns.com/blog/2026/11/27/easydns-data-breach/" }
  - { who: "Microsoft", what: "\"Unpacking the SoftwareOK attack chain\", Dec 2, 2026: tampered Q-Dir and DesktopOK installers on the vendor's official channel.", url: "https://www.microsoft.com/en-us/security/blog/2026/12/02/unpacking-the-softwareok-attack-chain-a-python-rat-and-native-backdoor/" }
  - { who: "GreyNoise", what: "Check Point Security Management servers intrusion campaign, Nov 23, 2026: activity Oct 17 – Nov 2, \"at least 22 distinct organizations\".", url: "https://www.greynoise.io/blog/check-point-security-management-servers-intrusion-campaign" }
  - { who: "BleepingComputer", what: "Check Point: \"We are aware of the activity outlined by the GreyNoise article\".", url: "https://www.bleepingcomputer.com/news/security/hackers-compromise-check-point-servers-in-22-organizations" }
  - { who: "watchTowr", what: "TeamCity CVE-2026-136858: CVE published Dec 2, exploitation attempts observed Dec 3, 2026.", url: "https://watchtowr.com/intelligence/jetbrains-teamcity-authentication-bypass-cve-2026-136858/" }
  - { who: "GL.iNet", what: "GoodCloud security incident timeline and update, Dec 4, 2026.", url: "https://www.gl-inet.com/en-ca/blogs/blog/goodcloud-security-incident-timeline-and-update-2026-12-04" }
  - { who: "VulnCheck", what: "\"OpenEMR under siege\", Dec 4, 2026: attacks on its own canary instances.", url: "https://www.vulncheck.com/blog/openemr-under-siege" }
  - { who: "CloudSEK", what: "React2Keys, Nov 30, 2026: \"Over 50,000 credentials from 19,000+ victims\".", url: "https://www.cloudsek.com/blog/react2keys-react2shell-ai-powered-credential-theft" }
  - { who: "Microsoft (MSRC)", what: "CVE-2026-145693, Exchange Server spoofing, Dec 6, 2026: exploited; mitigation only.", url: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145693" }
  - { who: "UK government", what: "\"Temporary disruption to some DWP online services\" (updated Dec 4, 2026).", url: "https://www.gov.uk/government/news/temporary-disruption-to-some-dwp-online-services" }
  - { who: "Global Affairs Canada", what: "Statement by the Minister of Foreign Affairs on a cyber security breach (NEXCOL), Nov 30, 2026.", url: "https://www.canada.ca/en/global-affairs/news/2026/11/statement-by-minister-of-foreign-affairs-on-cyber-security-breach.html" }
  - { who: "Swiss NCSC (BACS)", what: "Advisory on AI agents used in attacks, Nov 24, 2026.", url: "https://www.bacs.admin.ch/en/26-ki-agenten-1-en" }
  - { who: "Port of Rotterdam Authority", what: "Investigates cyber incident, Nov 30, 2026: employee contact data.", url: "https://www.portofrotterdam.com/en/news-and-press-releases/port-rotterdam-authority-investigates-cyber-incident" }
  - { who: "JERA", what: "First notice, Nov 29, 2026 (Japanese): 428 items leaked; no effect on power supply.", url: "https://www.jera.co.jp/news/notice/20261129_2615" }
  - { who: "JERA", what: "Second notice, Nov 30, 2026 (Japanese): may include some email addresses and business-partner information.", url: "https://www.jera.co.jp/news/notice/20261130_2616" }
  - { who: "Woolworths Group", what: "ASX announcement, Dec 4, 2026: a database of about 14 million records; the number affected \"is being assessed\".", url: "https://announcements.asx.com.au/asxpdf/20261204/pdf/077gx3xp5414tp.pdf" }
  - { who: "Osaic Wealth", what: "Notification filed with the California AG: access Nov 1–9, 2026. Count of 3,336,120 from the Oregon DOJ list.", url: "https://oag.ca.gov/system/files/Osaic%20-%20California%20Notification.pdf" }
  - { who: "College Board", what: "Security update (through Dec 5, 2026): \"sophisticated AI tools\".", url: "https://newsroom.collegeboard.org/securityupdate" }
  - { who: "Rakuten Securities", what: "Third report, Dec 4, 2026 (Japanese): staging environment lacked a block on traffic bypassing the WAF.", url: "https://www.rakuten-sec.co.jp/web/info/info20261204-02.html" }
  - { who: "New Balance Japan", what: "Notice, Nov 26, 2026 (Japanese): up to about 3.74 million records via PLAID's KARTE.", url: "https://company.newbalance.jp/press/2026/p-74134" }
  - { who: "Boston Scientific", what: "Notification filed with the California AG: vishing; data downloaded May 7–12, 2026; reported Nov 25.", url: "https://oag.ca.gov/system/files/BSCI%20-%20California%20Notification.pdf" }
  - { who: "Jagex", what: "RuneScape news, Nov 28, 2026: \"we detected unauthorised access to some of our systems\".", url: "https://rs.runescape.com/news/19735-november-28-downtime" }
  - { who: "iTnews", what: "Monash IVF: social engineering and a website vulnerability; patient data copied, Dec 4, 2026.", url: "https://www.itnews.com.au/news/monash-ivf-says-social-engineering-helped-hackers-copy-patient-data-630868" }
  - { who: "BleepingComputer", what: "Foxconn confirms a breach after WhiteArmor's $15 million demand, Dec 2, 2026.", url: "https://www.bleepingcomputer.com/news/security/foxconn-confirms-security-breach-after-hackers-demand-15-million" }
  - { who: "BleepingComputer", what: "Canada says an AI-driven attack breached its export-permit system, Dec 1, 2026; theft not confirmed.", url: "https://www.bleepingcomputer.com/news/security/canada-says-ai-driven-attack-breached-its-export-permit-system" }
  - { who: "BleepingComputer", what: "European Commission confirms data theft in EU Academy breach, Nov 24, 2026: \"an AI assisted tool\".", url: "https://www.bleepingcomputer.com/news/security/european-commission-confirms-data-theft-in-eu-academy-breach" }
  - { who: "SecurityWeek", what: "100,000 potentially impacted by Colorado data breach (myColorado), Nov 27, 2026.", url: "https://www.securityweek.com/100000-potentially-impacted-by-colorado-data-breach/" }
  - { who: "Stars and Stripes", what: "Air Force cloud computing hack, Nov 27, 2026, citing Reuters; the Air Force does not comment.", url: "https://www.stripes.com/branches/air_force/2026-11-27/air-force-cloud-computing-hack-23594344.html" }
  - { who: "Microsoft Exchange Team", what: "Addressing the Exchange Server December 2026 vulnerability: a security update will come \"in the future\"; Exchange Online not affected.", url: "https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588" }
  - { who: "BleepingComputer", what: "easyDNS breach: \"Initial access was through an internal monitoring system\" (CEO Mark Jeftovic).", url: "https://www.bleepingcomputer.com/news/security/easydns-data-breach-exposes-customer-personal-info-aws-keys" }
  - { who: "SoftwareOK", what: "Q-Dir version history: 12.84 and 12.85 described as updates for \"false-positive\" virus alerts.", url: "https://www.softwareok.com/?seite=Freeware/Q-Dir/History" }
  - { who: "BleepingComputer", what: "G.SKILL website hacked to distribute malware in software downloads, Dec 4, 2026.", url: "https://www.bleepingcomputer.com/news/security/gskill-website-hacked-to-distribute-malware-in-software-downloads/" }
  - { who: "BleepingComputer", what: "Turnitin: names and emails, access from Oct 1; formal notices to institutions by Dec 14.", url: "https://www.bleepingcomputer.com/news/security/turnitin-confirms-student-data-exposed-in-education-platform-breach" }
  - { who: "BleepingComputer", what: "pCloud confirms hackers accessed \"a fully encrypted copy\" of pCloud Pass data, Dec 2, 2026.", url: "https://www.bleepingcomputer.com/news/security/pcloud-confirms-hackers-accessed-encrypted-password-vaults" }
  - { who: "dm-drogerie markt", what: "Press release (German), Nov 29, 2026: access to a service provider's data Oct 15–22.", url: "http://newsroom.dm.de/pressreleases/cyberangriff-auf-grossen-internationalen-dienstleister-dm-informiert-kundinnen-und-kunden-3484428" }
  - { who: "NHK News", what: "Nov 29, 2026 (Japanese): NHK Culture, about 1.21 million people's data believed leaked.", url: "https://news.web.nhk/newsweb/na/nd-20261129de83350" }
  - { who: "Oregon Department of Justice", what: "Data breach list: Osaic Wealth (3,336,120) and Omni Insurance (1,491,437), read Dec 7, 2026.", url: "https://justice.oregon.gov/consumer/DataBreach/Home/" }
  - { who: "BreachNews", what: "Principal Financial Group, Dec 7, 2026: suspicious activity found late Dec 2; homepage notice of \"a system disruption\" quoted Dec 4; statement to BleepingComputer Dec 6.", url: "https://breachnews.com/cyber-attacks/principal-financial-group-security-incident-systems-offline/" }
  - { who: "LaLiga", what: "Statement (Spanish), Nov 23, 2026: an attack Nov 14–16 on a fan-services platform; \"se extrajeron datos personales de usuarios\".", url: "https://www.laliga.com/noticias/laliga-ha-sido-victima-de-un-ciberataque-que-ha-afectado-a-datos-personales-de-aficionados" }
  - { who: "DoorDash insiders (SEC)", what: "Form 4 filings, Nov 20 – Dec 4, 2026: non-plan sales footnoted \"Shares sold to cover tax obligations in connection with the vesting of Restricted Stock Units\"; others under 10b5-1 plans adopted Sep 2025 – Jun 2026.", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1792789&type=4&dateb=&owner=include&count=40" }
  - { who: "NBC News", what: "Nov 30, 2026: the UK prime minister says hackers used AI against the pensions agency.", url: "https://www.nbcnews.com/tech/security/uk-prime-minister-says-hackers-used-ai-breach-pension-agency-rcna611986" }
  - { who: "FBI (IC3)", what: "PSA I-120526-PSA, Dec 5, 2026: actors using \"SI frameworks\" to automate intrusions.", url: "https://www.ic3.gov/PSA/2026/PSA261205" }
---

## Bottom line up front

Between November 23 and December 7, so many organisations reported a breach or an attack that we checked about sixty for this brief. Read the statements themselves and three things stand out. The new explanation is AI: five organisations said AI tools were used against them, and none said what the AI did that a person could not. The ways in that organisations actually name are old ones: stolen credentials, developer accounts, vendors, phone calls and settings left open. And the paper trail is thin. The biggest breach of the fortnight has no official count, no company filed a material-incident report with the SEC, and the notices that do reach public lists describe breaches that are months old.

## Key findings

- **AI is the new word, not the new way in.** DoorDash, the College Board, the UK's Department for Work and Pensions and Canada's foreign ministry said on their own pages that AI tools were used, and the European Commission's spokesperson said the same. Switzerland's cyber agency confirmed its first intrusions by AI agents, and says such agents exploit, "for example, standard or easily guessed passwords" and known vulnerabilities.
- **The doors that are named are old.** Todoist: a stolen version-control credential. 1Password: an employee's GitHub account. Rackspace Spot: leaked credentials. Boston Scientific: a phone-based (vishing) attack. Monash IVF: social engineering and a website flaw. New Balance Japan, dm and LifeStance: a vendor. Rakuten Securities: a staging environment with production data and a firewall rule left off.
- **Developer tooling was the target more than once.** Source control, a build server flaw, a Kubernetes service, stored cloud keys and two software vendors' official download channels were all used or exposed in this fortnight.
- **The largest breach has no official count.** Have I Been Pwned loaded 273,905,108 email addresses from the DoorDash breach on December 7, about five for every monthly user DoorDash reported. DoorDash says it notified affected users "as required" and has not said how many.
- **No material-incident 8-Ks.** Our search of EDGAR finds no company filing under Item 1.05 from November 20 to December 7. NRG Energy disclosed its breach under "Other Events" and said it was not material. DoorDash filed an 8-K on November 23 about credit for its Instacart deal, with no mention of the breach.
- **What you hear about now happened months ago.** Of 25 dated notices California published in these two weeks, the median breach had begun 101 days before it was reported.

## Background

A breach becomes public in one of four ways: the organisation says so, a regulator or state portal lists it, a researcher or breach service finds the data, or the attackers post it. This brief separates them. An organisation "confirmed" something only if its own page, filing or named spokesperson said so. Where a figure comes from someone else, we say who.

Some incidents here began before November 23 but were disclosed, updated or had consequences inside the window; their dates are given. Incidents only claimed on leak sites are counted, not listed by name, except where the victim responded.

## Our numbers

**DoorDash, against its own filings.** HIBP's record lists 273,905,108 unique email addresses, a breach date of October 22 and the data classes names, phone numbers and physical addresses. DoorDash's 2025 annual report says its marketplaces served "over 56 million monthly active users" in December 2025. Email addresses are not people, and a database collects dormant accounts, so the gap is not evidence of wrongdoing; it is a measure of how much more DoorDash holds than its headline user count suggests, and of how little its notice tells anyone. BleepingComputer reports that 56% of the addresses were already in HIBP from earlier breaches. None of the three 8-Ks DoorDash has filed since October 22 (its earnings, the Instacart merger and a November 23 credit facility), nor the merger communications we read, mentions the incident. We also checked the insider share sales in November, which a reader might wonder about. They were either sales to cover tax when stock vested or made under trading plans adopted months earlier, and we found nothing irregular.

**The SEC's material-incident item, unused.** Since 2023, a listed company must file an 8-K under Item 1.05 within four business days of deciding a cyber incident is material. EDGAR's full-text search finds two 8-Ks from November 20 to December 7 that mention Item 1.05 at all, and neither is filed under it. NRG Energy reported customer data "obtained" by an unauthorized party under Item 8.01. LifeStance Health's selling stockholders offered 50.5 million shares under a prospectus supplement dated November 30 (filed December 1) that mentions vendor breaches only as a risk. HIBP dates the breach itself to December 1 and loaded 1.68 million addresses on December 2, and the company's patient notice of a vendor incident was last updated on December 3. LifeStance has not said when it learned of the incident, and we are not suggesting it knew.

**California's list, and the lag.** California publishes every breach notice that covers more than 500 residents. From November 23 to December 4 it published 28. Of the 25 with a breach date, the median breach had started 101 days before the report; the shortest gap was 27 days, the longest 384. 7-Eleven and FAT Brands reported breaches from April; Barclays Bank Delaware one that began in November 2025.

**Extortion sites.** ransomware.live, which records leak-site posts, logged 686 claimed victims from 72 groups from November 23 to December 6: 253 in the US and 76 in healthcare. Only 17 had a press link in the tracker. A post is a claim, sometimes false or recycled, so we use the count only to show scale.

**CISA's clock.** Of 44 vulnerabilities CISA added to its Known Exploited list in November, 33 carry a three-day deadline for federal agencies, against 21 days for nearly every entry in 2025. The change comes from Binding Operational Directive 26-04 of June 10, which says attackers' "use of AI may further narrow the time defenders have to react". Twenty-four were added from November 23 to December 4.

## What was confirmed

Each row is confirmed by the organisation in its own statement or filing, unless marked. "How they got in" is the organisation's own account; "Not stated" means it has not said.

### Developer tools and software supply

::: text-table

| Who | What | How they got in, as stated | Disclosed |
|---|---|---|---|
| 1Password | Names, emails, account metadata and some link tokens for "a subset of our users"; vaults not affected | An employee's corporate GitHub account | Nov 25 |
| Todoist | Emails, salted SHA-1 password hashes for about 6% of users | A stolen version-control credential; "We have not established how" it was obtained | Nov 24 |
| SAP | Says no evidence of access to "customer business data"; Der Spiegel reports stolen tokens used on GitHub | Not stated by SAP | Nov 26 (Der Spiegel) |
| Rackspace Spot | Attackers could read Kubernetes Secrets, per BleepingComputer; service closing Dec 8 | "Leaked credentials", per its notification | Nov 21 (reported); Nov 24 (wind-down) |
| easyDNS | Customer data, unsalted email-password hashes, stored AWS keys | An internal monitoring system, per its CEO | Nov 27 |
| SoftwareOK (Q-Dir, DesktopOK) | Tampered installers on the official channel, per Microsoft; the vendor called the alerts false positives | Not established | Dec 2 |
| GL.iNet | Commands sent to customers' routers through its cloud | "A permission configuration error" | Dec 4 |

:::

Also in this fortnight: **G.SKILL's** download links were changed to point at malware (outlets only; the company had not responded). GreyNoise reported on November 23 that **Check Point** management servers had been compromised at "at least 22 distinct organizations" from October 17 to November 2; Check Point said it was "aware of the activity". watchTowr saw exploitation attempts against a new **TeamCity** flaw the day after its CVE was published, and VulnCheck recorded attacks on its own **OpenEMR** medical-records canaries; no victim of either has confirmed. CloudSEK says the **React2Keys** campaign took "over 50,000 credentials", including AI-provider and cloud keys.

### Governments and infrastructure

::: text-table

| Who | What | How they got in, as stated | Disclosed |
|---|---|---|---|
| UK DWP | Online services down for days; "no evidence customer data or passwords were accessed" | An attack "enabled by AI tools" | Nov 27 |
| Canada (NEXCOL) | Export-permit system breached; whether data was taken not stated | "AI-enabled tools" | Nov 30 |
| European Commission | EU Academy users' names and emails | "An AI assisted tool", per its spokesperson | Nov 23 |
| myColorado | Uploaded IDs and documents; about 100,000 people "might have been affected" | Not stated | Nov 27 (reported) |
| Port of Rotterdam | Employees' work contact details | Not stated | Nov 30 |
| JERA (Japan) | 428 items; may include some email addresses; power supply unaffected | Unauthorized access to a system it uses | Nov 29–30 |
| NRG Energy | Names, addresses, dates of birth of customers and prospects | Not stated | Dec 4 |

:::

Microsoft also disclosed an **Exchange Server** flaw exploited in the wild (December 6), with a mitigation but no security update yet. Reuters reported that the US Air Force's Cloud One was breached; the Air Force does not comment.

### Customers, money and health

::: text-table

| Who | What | How they got in, as stated | Disclosed |
|---|---|---|---|
| DoorDash | Names, emails, phones, delivery addresses; HIBP holds 274M addresses | "Automated AI tools" and an unnamed vulnerability | Dec 3 |
| Woolworths | A database of about 14 million records; number affected "being assessed" | "Unauthorised access by cyber criminals" | Dec 4 |
| Osaic Wealth | Names, Social Security and account numbers; 3,336,120 people (Oregon DOJ) | Not stated | Nov 25 letters |
| Rakuten Securities | Customer account data; first disclosed Nov 17 | A vendor API in staging, holding production data; a WAF-bypass block left off | Update Dec 4 |
| New Balance Japan | Up to about 3.74M customer records | Its marketing vendor PLAID (KARTE) | Nov 26 |
| LifeStance | Patient names and contact details; HIBP holds 1.68M addresses | An external vendor | Dec 2–3 |
| College Board | Basic account information; attackers could start password resets in some cases | "Sophisticated AI tools", its preliminary assessment | Nov 27 |
| Monash IVF | Patient health and treatment information copied | Social engineering and a website flaw | Dec 4 |
| Principal Financial | Sites and call centres down for days; no impact on customer data found so far | Not stated | Dec 4 (outage); Dec 6 (security incident) |
| Foxconn | Group systems breached; WhiteArmor claims 55 GB | Patched "the relevant security vulnerabilities", per its statement to BleepingComputer | Dec 2 |

:::

Others confirmed in the window: **Turnitin** (names and emails, access since October 1), **pCloud Pass** (emails and encrypted vault copies), **dm** via its vendor Bazaarvoice, **Jagex** (RuneScape), **LaLiga**, **NHK Culture** (about 1.21 million people, per NHK News), **Boston Scientific** (a May vishing attack, reported to California on November 25) and **Omni Insurance** (1,491,437 people, Oregon DOJ).

## Did AI do it?

:::: vs
::: established
#### Established

Five organisations said AI tools were used against them, four on their own pages and one through its spokesperson. Switzerland's cyber agency confirmed intrusions by AI agents. The FBI warned on December 5 that actors are using what it calls "SI" (super intelligence) frameworks to automate intrusions "from reconnaissance through data exfiltration". CISA shortened federal patch deadlines in June partly because of attackers' use of AI.
:::
::: open
#### Not established

What the AI did in any specific case. No organisation that blamed AI has described a step a human attacker could not have taken. Where a way in is named, it is the familiar list. Even Switzerland's advisory describes AI agents exploiting "standard or easily guessed passwords" and known vulnerabilities: old doors, opened faster.
:::
::::

So: AI looks real as an accelerant and is now the standard explanation. On the public record it is not yet a new kind of door.

## What it means for you

- **If you had an account at DoorDash, Woolworths, Todoist or the others above:** expect phishing that uses your real name, address and order history. By the companies' accounts, no card numbers or plain passwords were taken in the big consumer breaches. Osaic's included Social Security numbers, and Monash IVF's health records. Check haveibeenpwned.com for your address.
- **If you run development infrastructure:** the most repeated way in this fortnight was a credential for a developer system: source control, a GitHub account, a cloud console. Short-lived tokens, hardware keys for staff accounts and alerts on new workflow changes would each have mattered in at least one case here.
- **If you rely on a vendor:** New Balance Japan, LifeStance and dm were breached through one, and Rakuten through a vendor's API. Your notice may come from a company you have never heard of, months late.
- **If you run Exchange, TeamCity, Check Point management, OpenEMR or GL.iNet devices:** each had exploitation or a compromise reported in these two weeks. Patch or apply the vendor's mitigation now.

## Gaps

1. **Counts are mostly missing.** Only a handful of organisations gave numbers; the largest here, DoorDash's, comes from HIBP, and Osaic's and Omni's from state portals. We report figures as given and say who gave them.
2. **We could not read some primaries.** The Maine attorney general's portal, Turnitin's notice and JetBrains' advisory refused our requests, and Microsoft's update guide only renders in a browser. Where we rely on an outlet's quotation, the source line says so.
3. **The EDGAR finding depends on the index.** Full-text search may lag by a day, and a filing that never names its item in the text would be missed.
4. **Leak-site counts are claims.** We did not test any of them.
5. **This is not every breach.** It is what was confirmed and findable in public records in fourteen days.

## What to watch

- **December 8:** Rackspace Spot shuts down.
- **December 14:** Turnitin's promised update on who was affected.
- **December 19:** WhiteArmor's deadline for Foxconn.
- **DoorDash's count**, and whether any of this fortnight's companies files under Item 1.05 after all.
- **Exchange:** a real security update, and whether CISA adds the flaw to its exploited list with a three-day clock.
