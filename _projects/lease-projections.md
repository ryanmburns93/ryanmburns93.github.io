---
title: Forecasting engine and desktop app
group: apps
order: 1
impact: "Replaced an overloaded spreadsheet with a Python app, cutting calculation time from hours to seconds."
context: "Budget and lease projections across about 100 apartment properties."
tools: Python, Tkinter, PyInstaller, and SQL
---
The spreadsheet took nearly an hour per property and couldn't handle detailed data for the full portfolio.

- I wrote a Python engine for the unit-level calculations.
- I added a graphical interface and packaged it as an executable, so non-technical staff could run scenarios on demand.
- Results went straight into SQL tables for analysts to use.

The app extended the forecast horizon and made it practical to compare far more scenarios.
