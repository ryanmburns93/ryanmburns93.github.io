---
title: GenAI patient healthcare pathway modeling
group: certilytics
order: 1
impact: "Trained distributed large language models on sequences of health events to learn how diseases progress."
---
I trained the models on health condition event sequences, so they learn underlying disease progression pathways the way a language model learns from text. That meant customizing both the tokenizer and the generative models.

The models support several downstream tasks:

- Classifying high-cost claimants
- Rank-ordering providers
- Analyzing at-risk populations
