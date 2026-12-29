---
title: Embedding retraining and evaluation
group: modeling
order: 1
impact: "Lifted AUC and R² by 5% on average across a model suite by tuning the embeddings underneath it."
context: "Representing medical codes for healthcare prediction models."
---
I led the retraining of a shared embedding layer on newly acquired data. The hard part was proving that a better embedding made every model built on it better.

- **Search:** I ran a grid search across 22 model configurations.
- **Downstream testing:** for every candidate, I trained four end-to-end models across four pipelines.
- **Expert validation:** I designed a clustering challenge with clinical experts to check that the embeddings matched domain logic.

The final configuration became the central embedding layer for most production pipelines.
