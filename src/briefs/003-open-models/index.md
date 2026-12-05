---
number: 3
date: 2026-12-05
title: "Free to download, not free to host"
subject: "Who is actually restricting open-weight AI models: what governments have done on the record, and what the licences of fourteen leading \"open\" models say"
prepared_for: "Developers, companies and anyone deciding whether an \"open\" model is really theirs to use"
topic: "AI / open models"
venue: "Licences and rules"
stamp: "On the record"
# Shown in the folder footer. Says what is NOT claimed, so the headline can't be read as "open models are being banned" or as legal advice.
disclaimer: "No government has banned open-weight models. This brief describes licence texts as published on December 5, 2026; it is not legal advice, and licences can change."
last_checked: 2026-12-05
# Newest first. Each entry: { date, kind: correction|update, text }. An empty list renders as
# "No corrections", which is a claim — only leave it empty if nothing has needed fixing.
updates: []
headline: "Free to download."
headline_em: "Not free to host."
dek: >-
  This week's open-model launches were framed as a race against a **Washington crackdown**. On the record,
  Washington has mostly loosened. The conditions are in the **licences**: we read fourteen, and six require a
  separate deal before a company that sells model hosting can use the model commercially.
bluf:
  - >-
    The only US rule in force that touches model weights *removed* controls on them (November 19). The one
    restriction in force is narrow: DeepSeek products out of federal civilian IT. Forcing companies to disclose
    use of Chinese models has only been "considered", according to three people who spoke to Reuters.
  - >-
    China's draft would restrict exporting the weights of its biggest models, but exempts anything already
    published as open source. Publishing a new model in the restricted class counts as an export, with
    "automatic licensing".
  - >-
    Six of the fourteen licences we read require a separate deal with the publisher before a hosting business
    can use the model commercially. Five are standard MIT or Apache licences.
bluf_copy: >-
  Washington has mostly loosened controls on open-weight AI: a Nov 19 rule removed the model-weights controls,
  and a disclosure rule for Chinese models has only been "considered" (Reuters). China's draft export controls
  exempt models already open-sourced. The conditions are in the licences: of fourteen leading open-weight models
  we read on Dec 5, six require a separate deal before a model-hosting business can use them commercially.
numbers:
  - { big: "6", label: "of 14 licences", text: "require a separate agreement — or, for Z.ai's GLM, a \"security review\" — before a company that sells model hosting can use the model commercially. Mistral's applies at any size." }
  - { big: "5", label: "of 14", text: "are standard open-source licences (MIT or Apache 2.0): DeepSeek, OpenAI's gpt-oss, Google's Gemma 4, Alibaba's smaller Qwen4 and Salesforce's SOV-Omni." }
  - { big: "$20", accent: "M", label: "A year, the whole group", text: "— where Amazon, Meta (Muse) and Moonshot (Kimi) draw the hosting line. It counts the revenue of the company and all its affiliates, not revenue from hosting." }
  - { big: "270", accent: "+", label: "Signers", text: "of the July 24 open letter against \"premature restrictions\" on open models — Nvidia, Microsoft, Meta, OpenAI, Google and Amazon among them." }
  - { big: "10²⁶", label: "FLOP", text: "— China's draft threshold for restricting the export of a model's weights, alongside 2 trillion parameters or a top-10 global ranking. Already-open models are exempt." }
quotes:
  - { text: "We're also excited to be releasing Ergo as a fully open-weights model.", who: "Amazon", note: "Launch post, Dec 1. Its licence, §3: hosting businesses over $20M group revenue need \"a separate written agreement with Amazon\"" }
  - { text: "This license is a modified version of the MIT license.", who: "Mistral Ecosystem Open-Weight License", note: "Its condition 2: any hosting business needs \"a separate commercial license with Mistral\"" }
  - { text: "The AI Diffusion Rule has never been enforced.", who: "Bureau of Industry and Security", note: "In the Nov 19 rule that revoked it, model-weight controls included" }
  - { text: "Nothing in this Act may be construed to authorize the Secretary to ban, restrict, or otherwise make unavailable an open artificial intelligence model.", who: "H.R. 10152, §4", note: "The Open-Source AI Leadership Act, reported out of committee Sep 16" }
  - { text: "The right response to this risk is not to prohibit open weights.", who: "Open letter, July 24", note: "Signed by 270+ companies, on Microsoft's site" }
  - { text: "Disclosure is an important step in managing the potential risks posed by the diffusion of Chinese open-weight models in the United States.", who: "Rep. John Moolenaar", note: "To Reuters, Nov 18, on the disclosure idea" }
weeding:
  - title: "Fully open, terms apply."
    text: "Amazon calls Ergo \"fully open-weights\". It is free to download, run and modify. Selling it as a hosted service is free too, until your whole group, affiliates included, passes $20 million in revenue in any twelve months; then Amazon's terms apply, and they are not published."
  - title: "\"Modified MIT.\""
    text: "MIT is the shortest permission in software. Mistral's modification is one sentence long, and it carves out the business Mistral is in."
  - title: "The crackdown that loosened."
    text: "The week's launches were sold as beating a crackdown. The rule actually in force removed controls on model weights, and the bill in committee forbids banning open models."
watch_intro: "Dates that decide whether \"open\" stays a licence question or becomes a legal one."
watch:
  - when: "Open"
    title: "The disclosure idea"
    text: "Whether Treasury and the White House science office turn the idea of making companies disclose Chinese-model use into a rule. Reuters said it was not clear the idea was gaining traction."
  - when: "Pending"
    title: "China's final catalogue"
    text: "Comments on MOFCOM's draft closed November 15; no final version has been published that we could find. Watch the thresholds and the open-source exemption."
  - date: 2027-01-19
    title: "Comments due on the US rule"
    text: "The November 19 rule that removed the model-weights controls is an interim final rule; comments close January 19."
  - when: "Early 2027"
    title: "Nemotron 4 Super, and its licence"
    text: "Nvidia announced Nemotron 4 on December 1 for early 2027. Its current models use OpenMDW, one of the least restrictive licences here. Watch whether that holds."
# One URL per source; a source without a url renders as "link pending".
sources:
  - { who: "Reuters (via Yahoo Finance)", what: "Nov 18, 2026, Alexandra Alper — the administration considers requiring US companies to disclose use of Chinese AI models; Treasury and OSTP discussed it, per three people.", url: "https://finance.yahoo.com/news/exclusive-trump-administration-weighs-forcing-110405816.html" }
  - { who: "Federal Register / BIS", what: "91 FR 74970, interim final rule effective Nov 19, 2026 — revokes the AI Diffusion Rule's model-weight controls, removes ECCN 4E091 and the §734.9(l) foreign direct product rule.", url: "https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23529.htm" }
  - { who: "Congress (GovInfo)", what: "H.R. 10152, the Open-Source AI Leadership Act, as introduced (Rep. Gabe Evans).", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr10152ih/html/BILLS-119hr10152ih.htm" }
  - { who: "Federal Register / DHS", what: "Oct 20, 2026 — order excluding and removing DeepSeek products from federal civilian information systems.", url: "https://www.govinfo.gov/content/pkg/FR-2026-10-20/html/2026-21447.htm" }
  - { who: "MOFCOM / MOST", what: "Notice 2026 No. 48 — draft revision of China's catalogue of technologies restricted from export, 23 AI items incl. large-model weights; comments Oct 16–Nov 15; already-open technology exempt (Chinese).", url: "https://www.mofcom.gov.cn/zwgk/zcfb/art/2026/art_0a31a3c9ac404f7a9b0e917ce3412997.html" }
  - { who: "Microsoft", what: "“Open Weights and American AI Leadership” open letter, July 24, 2026, and its signatory list (270+ as of Aug 3).", url: "https://www.microsoft.com/en-us/corporate-responsibility/topics/open-weight/" }
  - { who: "CNBC", what: "Dec 1, 2026 — \"Amazon releases open-weight AI model as potential China crackdown looms\".", url: "https://www.cnbc.com/2026/12/01/aws-ergo-open-weight-ai-model.html" }
  - { who: "Amazon", what: "Dec 1, 2026 — launch of Ergo, \"a fully open-weights model\"; benchmark claims are Amazon's own.", url: "https://www.aboutamazon.com/amazon-ergo" }
  - { who: "NVIDIA", what: "Dec 1, 2026 — Nemotron 4 announced; Nemotron 4 Super \"coming in early 2027\".", url: "https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries" }
  - { who: "Amazon (Hugging Face)", what: "Amazon Ergo Open-Weights License.", url: "https://huggingface.co/Amazon-FMR/Ergo/raw/main/LICENSE.md" }
  - { who: "Meta (Hugging Face)", what: "Muse Model License for Muse Spark Open, as shown on the model page (the licence file is gated).", url: "https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B" }
  - { who: "Meta (GitHub)", what: "Llama 4 Community License Agreement.", url: "https://raw.githubusercontent.com/meta-llama/llama-models/main/models/llama4/LICENSE" }
  - { who: "Moonshot AI (Hugging Face)", what: "Kimi K3.1-Pro licence (modified MIT).", url: "https://huggingface.co/moonshotai/Kimi-K3.1-Pro/raw/main/LICENSE" }
  - { who: "Alibaba Qwen (Hugging Face)", what: "Qwen3.8-Max (2.4T-A95B) licence.", url: "https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B/raw/main/LICENSE" }
  - { who: "Alibaba Qwen (Hugging Face)", what: "Qwen4-35B-A3B licence (Apache 2.0).", url: "https://huggingface.co/Qwen/Qwen4-35B-A3B/raw/main/LICENSE" }
  - { who: "Mistral AI (Hugging Face)", what: "Mistral Ecosystem Open-Weight License, Mistral Large 4.", url: "https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B/raw/main/LICENSE" }
  - { who: "Z.ai (Hugging Face)", what: "GLM-5.3 licence.", url: "https://huggingface.co/zai-org/GLM-5.3/raw/main/LICENSE" }
  - { who: "MiniMax (Hugging Face)", what: "MiniMax Community License, MiniMax-M3.", url: "https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/main/LICENSE" }
  - { who: "DeepSeek (Hugging Face)", what: "DeepSeek-V4-Pro-0813 licence (MIT).", url: "https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813/raw/main/LICENSE" }
  - { who: "OpenAI (Hugging Face)", what: "gpt-oss-120b licence (Apache 2.0).", url: "https://huggingface.co/openai/gpt-oss-120b/raw/main/LICENSE" }
  - { who: "Google (Hugging Face)", what: "Gemma 4 31B, licence tag apache-2.0.", url: "https://huggingface.co/google/gemma-4-31B-it" }
  - { who: "Salesforce (Hugging Face)", what: "SOV-Omni-1-Mini, licence tag apache-2.0 (no licence file in the repository).", url: "https://huggingface.co/salesforce-sovereign-intelligence/SOV-Omni-1-Mini" }
  - { who: "OpenMDW (GitHub)", what: "OpenMDW-1.1, the licence of Nvidia's Nemotron 3 Ultra.", url: "https://raw.githubusercontent.com/OpenMDW/OpenMDW/refs/heads/main/1.1/LICENSE.OpenMDW-1.1" }
---

## Bottom line up front

On the record, governments have not closed open-weight AI. The US rule in force since November 19 removed the controls on model weights; a bill in committee forbids banning open models; and requiring companies to disclose their use of Chinese models is an idea officials have "discussed", not a rule. China's draft export controls would cover only its largest models and exempt anything already open-sourced. The conditions on "open" models are being set by the companies that publish them. We read the licences of fourteen leading open-weight models on December 5: six require a separate deal with the publisher before a company that sells model hosting can use the model commercially, and only five are standard open-source licences.

## Key findings

- **Six of fourteen licences hold back the hosting business.** Amazon (Ergo), Meta (Muse Spark Open), Moonshot (Kimi), Alibaba (the flagship Qwen) and Mistral require a separate agreement before a "Model as a Service" business can use the model commercially; Z.ai's GLM requires a "security review". The thresholds run from $20 million in yearly revenue (Amazon, Meta, Moonshot) to $10 billion (Z.ai); Mistral's has none.
- **The revenue that counts is the whole group's.** Amazon's §3 applies when "the aggregate gross revenue of Licensee and its affiliates exceeds US$20,000,000" in any twelve months, whatever share of that comes from hosting.
- **Five are standard open-source licences.** DeepSeek (MIT), OpenAI's gpt-oss, Google's Gemma 4, Alibaba's smaller Qwen4 and Salesforce's SOV-Omni (Apache 2.0). Nvidia's current models use OpenMDW, which sets no conditions on use or outputs but is not on the Open Source Initiative's list.
- **Washington loosened.** The Commerce Department's November 19 rule "revokes the controls on model weights published in the AI Diffusion Rule", a rule that, in its own words, "has never been enforced". The restriction in force is narrow: a Homeland Security order removing DeepSeek products from federal civilian IT.
- **The disclosure idea is only an idea.** Reuters reported on November 18 that Treasury and the White House science office had discussed requiring companies to disclose their use of Chinese models, citing three people. Reuters added it was "not immediately clear if the idea was gaining traction".
- **China's draft exempts what is already open, and makes a new open release an export.** Its restricted list covers the weights of models trained with at least 10²⁶ FLOP, with at least 2 trillion parameters, or ranked in the global top 10. Technology already in the public domain through open source or published papers is excluded (our translation); open-sourcing a model in that class is a technology export under "automatic licensing".

## Background

Two launches on December 1 set the week's story. Amazon released Ergo, its first open-weight model, 1.1 trillion parameters with 55 billion active, and Nvidia announced Nemotron 4, whose first model is due in early 2027. Coverage framed both against a possible US crackdown on Chinese open models: CNBC's headline: "Amazon releases open-weight AI model as potential China crackdown looms". Amazon's own launch post does not mention China or policy.

The industry letter most often cited in that framing is older than the news cycle. "Open Weights and American AI Leadership", hosted by Microsoft, was published on July 24, 2026, and had more than 270 signatures by August 3, including Nvidia, Microsoft, Meta, OpenAI, Google, Amazon, IBM and Hugging Face. It argues for "avoiding premature restrictions on open models" and says that, on misuse risk, "the right response to this risk is not to prohibit open weights". It speaks to "policymakers" in general, not to a named official or proposal.

"Open-weight" means the trained parameters can be downloaded and run. It does not by itself say what you may do with them. That is the licence's job, and the licences differ a great deal.

## What governments have done

::: text-table

| Who | What | Status | Effect on open weights |
|---|---|---|---|
| Commerce (BIS) | Rule revoking the AI Diffusion Rule (91 FR 74970) | In force Nov 19; comments to Jan 19 | Removes the model-weights controls (ECCN 4E091 and the related foreign direct product rule) |
| DHS | Order on DeepSeek products | In force since Oct 20 | Federal civilian IT only |
| Treasury and OSTP | Disclosure of Chinese-model use | Discussed, per Reuters | Disclosure, not a ban |
| Congress | H.R. 10152 | Reported by committee Sep 16 | Supports US open models; studies "foreign adversary models"; bars bans |
| China (MOFCOM, MOST) | Draft export catalogue, 23 AI items | Draft; comments closed Nov 15 | Restricts exporting weights of the largest models; exempts already-open ones |

:::

We found no new state or EU action on open weights in November or December.

## What the licences say

We read the licence of each publisher's newest flagship open-weight model, from the files in the model repositories, on December 5. "Hosting" below is the licences' "Model as a Service": giving other people access to the model through an API or hosted endpoint. Using a model inside your own product, or internally, is generally outside these clauses.

::: text-table

| Model | Licence | Can a hosting business use it commercially? |
|---|---|---|
| Amazon Ergo | Amazon Ergo Open-Weights License | Yes, until group revenue tops $20M a year; then a separate agreement with Amazon |
| Meta Muse Spark Open | Muse Model License | Yes, until group revenue tops $20M; then notify Meta and sign an agreement. Products show "Built with Muse Spark Open" |
| Meta Llama 4 | Llama 4 Community License | Yes, unless over 700 million monthly users; "Built with Llama" required |
| Moonshot Kimi K3.1-Pro | Modified MIT | Yes, until group revenue tops $20M; then a separate agreement |
| Alibaba Qwen3.8-Max | Qwen3.8-Max License | Yes, until group revenue tops $50M; then a separate licence. The same applies to AI coding and office assistants |
| Mistral Large 4 | Mistral Ecosystem Open-Weight ("modified MIT") | Only with a separate commercial licence, at any size |
| Z.ai GLM-5.3 | GLM-5.3 License | Yes, until group revenue tops $10B; then Z.ai's "security review" |
| MiniMax-M3 | MiniMax Community License | The base grant is "for non-commercial purposes"; commercial use comes with conditions |
| DeepSeek V4-Pro | MIT | Yes |
| Alibaba Qwen4-35B | Apache 2.0 | Yes |
| OpenAI gpt-oss-120b | Apache 2.0 | Yes |
| Google Gemma 4 | Apache 2.0 | Yes |
| Salesforce SOV-Omni-1-Mini | Apache 2.0 (stated; no licence file) | Yes |
| Nvidia Nemotron 3 Ultra | OpenMDW-1.1 | Yes |

:::

Three clauses stand out.

**Amazon's line is the whole company's revenue.** Ergo's §3 applies "if Licensee or any of its affiliates operates a Model as a Service business … and the aggregate gross revenue of Licensee and its affiliates exceeds US$20,000,000". A large company with a small hosting line needs Amazon's agreement; the terms of that agreement are not published. Amazon's launch post calls Ergo "a fully open-weights model".

**Mistral's has no threshold.** Its licence calls itself "a modified version of the MIT license" and adds one condition: "If the Licensee or any of its affiliates operates a Model as a Service business, the Licensee must enter into a separate commercial license with Mistral before using the Model or its derivative works for any commercial purpose."

**Meta's reaches models trained on its outputs.** The Muse Model License defines "Derivatives" as "any AI model created, trained, modified (including fine-tuned), distilled, or otherwise improved using the Software or any outputs or results thereof", and every product using one must display "Built with Muse Spark Open".

## Is it open?

:::: vs
::: established
#### Established

The licence texts above, as published on December 5. The US rule in force removed controls on model weights. The DeepSeek order covers federal civilian IT. China's draft exempts already-open technology. The disclosure idea was discussed by Treasury and OSTP, per Reuters.
:::
::: open
#### Not established

Who proposed the disclosure idea, or whether it will become a rule. Whether China has finalised its catalogue. What the separate agreements with Amazon, Meta, Moonshot, Alibaba and Mistral cost or require; none is published. Whether any publisher has enforced a hosting clause.
:::
::::

So who is closing open AI? On the record, not Washington. Each publisher keeps a different door: most reserve the right to license hosting. Downloading, running, fine-tuning and building products remain broadly free across all fourteen.

## What it means for you

- **If you run a model yourself, or inside your own product:** the hosting clauses generally do not apply. Check the naming rules ("Built with …") and any acceptable-use policy that comes with the licence.
- **If you sell access to models (an API, a hosted endpoint, a fine-tuning service):** read §2 or §3 of each licence. Check the revenue test, and remember it counts your affiliates.
- **If you need a licence that will not change under you:** MIT and Apache 2.0 are fixed texts. Several custom licences incorporate usage policies their publishers maintain.
- **If you are a US company using Chinese models:** nothing requires disclosure today. Watch the Reuters story, not the headlines that call it a crackdown.

## Gaps

1. **We read licence texts, not contracts.** The separate agreements are not public, so we cannot say what they cost.
2. **Meta's Muse licence file is gated.** We quote the text Hugging Face shows on the model page before you request access.
3. **"Newest flagship" is our choice,** made from each publisher's own model listings on December 5. Older models from the same publishers may carry different terms.
4. **Licences change.** These are the texts on December 5; the source links point at the current files.

## What to watch

- **The disclosure idea.** Whether it becomes a rule, and who is named as proposing it.
- **China's final catalogue.** The thresholds, and whether the open-source exemption survives.
- **January 19, 2027.** Comments close on the US rule that removed the model-weights controls.
- **Nemotron 4 Super, early 2027.** Whether Nvidia keeps an unconditional licence for its next frontier model.
