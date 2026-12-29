---
title: Word embedding hyperparameter tuning
group: certilytics
order: 3
impact: "Improved AUC and R² by 5% on average across the model suite by retraining its core medical embeddings."
---
After Certilytics acquired new patient-level medical utilization data, I led the retraining of the word embeddings underneath its models. The goal was to find the settings that best represent complex medical sequences.

- **Search:** I ran a grid search across 22 model configurations.
- **Downstream testing:** for every candidate, I trained four end-to-end models across four pipelines to confirm that better embeddings meant better predictions.
- **Clinical validation:** I worked with internal clinical experts on a custom clustering challenge to check that the embeddings reflected medical logic.

The final configuration became the central embedding layer for most production pipelines.
