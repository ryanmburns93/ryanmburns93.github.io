---
title: Health insurance claims denial neural network
group: certilytics
order: 2
impact: "Put custom transformers into production that predict which claims will be denied, and why."
tools: MLflow and AWS
---
Unpredictable claim denials strain provider finances, and standard models often struggle with the multi-dimensional relationships in medical billing data. I designed custom transformer architectures to flag likely denials, and the reasons behind them, before they reach the bottom line.

I led the end-to-end deployment for daily batch inference:

- **Two predictions:** the models handle both denial versus approval and the specific denial reason.
- **Managed lifecycle:** MLflow tracks experiments and versions, and AWS provides the infrastructure.
- **Less manual review:** automated flags let teams step in early.
