---
title: "Designing Local-First AI Workflows With Clear Safeguards"
date: "2026-11-18"
category: "AI & Privacy"
tags: ["Local AI", "InboxOS", "AI Governance", "Privacy"]
summary: "Notes on keeping user control, privacy, and explicit approval boundaries central when building AI-assisted productivity tools like InboxOS."
---

When experimenting with AI-assisted productivity tools, it is tempting to automate as much as possible as quickly as possible. In practice, especially with sensitive personal data like email, unconstrained automation creates more risk than relief.

## Why local-first matters

Email inboxes contain years of personal, academic, and organisational context. Keeping processing closer to the user — and being intentional about what leaves a device — reduces unnecessary data exposure and makes privacy a structural property rather than a marketing promise.

## Practical safeguards worth designing early

Working on **InboxOS** highlighted a few simple principles that make automation easier to trust:

- **Explicit action boundaries**: Separating read-only triage (summarising, labelling, prioritising) from state-changing actions (sending, archiving, deleting).
- **Human-in-the-loop confirmation**: Requiring clear user review before any external message is sent or high-impact action runs.
- **Inspectable state**: Making it obvious *why* an item was categorised a certain way so errors are easy to spot and correct.

Good tooling should lower cognitive load without taking agency away from the person using it.
