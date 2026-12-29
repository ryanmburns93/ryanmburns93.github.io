---
title: Generative models for event sequences
group: language-models
order: 1
impact: "Trained distributed large language models, with a custom tokenizer, on sequences of events instead of text."
context: "Modeling how diseases progress from patient health histories."
---
The models learn the patterns in an event sequence the way a language model learns from text. That meant customizing both the tokenizer and the generative models, and distributing the training.

One approach then supported several downstream tasks:

- Sequence classification, to find likely high-cost cases
- Rank ordering of providers
- Risk analysis across a population
