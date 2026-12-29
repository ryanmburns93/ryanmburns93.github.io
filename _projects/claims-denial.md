---
title: Custom transformer classifiers in production
group: language-models
order: 2
impact: "Designed transformer architectures for complex, multi-dimensional records and led them through to daily batch inference."
context: "Predicting which health insurance claims will be denied, and why."
tools: MLflow and AWS
---
Standard models often struggle with multi-dimensional relationships in this kind of data, so I designed custom architectures around them.

- **Two prediction tasks:** the models handle both a binary outcome and a multi-class reason for it.
- **Deployment:** I led the end-to-end release to production for daily batch inference.
- **Lifecycle:** MLflow tracks experiments and versions, and AWS provides the infrastructure.
