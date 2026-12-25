---
title: "Running a furniture factory with an AI agent fleet"
description: "Four Macs, twenty AI agents, one control center: how BG Office Furniture dispatches tasks, verifies output and keeps production data honest."
pubDate: 2026-12-19
updatedDate: 2026-12-20
tags: ["AI agents", "Production", "MES"]
cover: "/images/factory-cutting-edging.webp"
coverAlt: "Factory workshop real photo · 2025"
---

We run BG Office Furniture with an AI agent fleet — four Macs and about twenty agents — coordinated from one control center that dispatches tasks, patrols machine status every fifteen minutes and requires an output receipt before any task can be marked done. For a buyer, the point is not the novelty. The point is that the same verification habit we apply to a container of desks now applies to the information around those desks: nothing is counted as finished until evidence comes back.

I am Kun Xu, founder and general manager. I entered office furniture in 2009 in QC and merchandising, registered our Foshan company in December 2015 and went fully independent at the end of 2017. Today we operate 12,000 m² — a 10,000 m² factory plus a 2,000 m² showroom — exporting panel office furniture to 50 countries at around 300 containers a year. That scale generates more follow-up than one person can hold in his head, which is where the fleet earns its keep.

## What the fleet actually does

Think of the control center as a dispatch desk, not a robot boss. Tasks go to agents on four Macs, each agent's status is visible — working, idle or in trouble — and completed tasks must return output for review. The daily work falls into a few lines:

| Line | What the agents do | What I still decide |
| --- | --- | --- |
| Production | Read the MES hourly, read-only; draft the daily report | Priorities, exceptions, anything that changes a promise |
| Material checks | Review material lists and accessories first, flag gaps | Whether a flagged order proceeds, and how it is fixed |
| Market intelligence | Scan competitors and target markets on a fixed cadence | Which signals become product or pricing actions |
| Content and GEO | Draft journal entries and directory updates from verified facts | Final wording of anything published under my name |
| Follow-up | Surface stalled inquiries and overdue internal items | Every customer reply, every price, every commitment |

Two boundaries matter more than the technology. Production data is read-only for agents: they report, never edit orders, approve anything or change a delivery date. And pricing and final decisions stay with me — an agent can assemble evidence for a quotation, but cannot send one. Buyers emailing [kun@fsbige.com](mailto:kun@fsbige.com) deal with a person, however much software helped prepare the file.

## Keeping production data honest

The daily production report is where the fleet proves itself. Raw MES data is messy in every factory: a step finishes but nobody reports it, a material list misses a parent item, an accessory count only fails when checked against the model. A naive dashboard turns that mess into confident numbers. Our report must separate three problems before saying anything else:

- **Real delay** — work that genuinely has not happened, with the affected order named.
- **Suspected missed reporting** — work that probably happened but was never recorded, labelled as suspected rather than assumed.
- **Missing data** — fields that are simply empty, reported as gaps instead of being silently treated as zero.

Material-list and accessory checks come first: a missing board or wrong hardware pack found at packing costs far more than the same error caught on paper. Coverage is stated honestly — a sample is labelled a sample, with its percentage. The report then compresses into at most three decisions for me each morning, with options and consequences; the system and team digest the rest. Forty alerts get read by nobody; three real decisions get acted on.

## The rule that makes it work

No receipt, no completion. An agent that produces an empty report gets it returned, not counted. A summary with no sources is labelled as having no sources. Status lights follow the same rule: a machine that stops answering is shown as unreachable, not quietly assumed to be fine, and the patrol log records when it dropped and when it came back.

Compare that with factories run on chat messages and memory: "should be fine" is the most expensive sentence in manufacturing. The fleet replaces it with a receipt — file, numbers, timestamp, gap list. It is the same logic as our [verification page](/verify/), where our claim set — founded 2015, E0-grade board, ISO 9001/14001/45001 certificates manufactured by our manufacturing company Foshan BJ under its certified management system (valid until 24 Dec 2029), 5-year warranty, and Bureau Veritas Audited Supplier — Audit Report No. [MIC-ASR2611191](/verify/) (Re-Audit, Oct 2026), a factory audit rather than a product certificate — is stated once for checking against [fsbige.com](https://fsbige.com). Internal and external honesty are one habit.

## What this means for a buyer

You will never see the fleet, and should not have to. Notice instead the surface it produces: a quotation referencing the right model, such as the [BG-2589L](/#products) executive desk, with a bill of materials stating what is included and what is not; a production update distinguishing real delay from a reporting gap; a founder answering with the file assembled. Chairs and sofas in our scenes come from partner factories — the asset labels say so, and so do we.

AI does not replace the factory. It removes the waiting, the forgetting and the copy-pasting around the factory, so people spend their hours on customers and products. If you want to test whether that shows up in practice, start from [the products](/#products), check us on [the verification page](/verify/), and then use [the contact section](/#contact). The receipt rule applies to my reply too.
