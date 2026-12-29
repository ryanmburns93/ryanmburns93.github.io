---
title: Future lease projection application
group: air
order: 1
impact: "Replaced a single-property Excel process with a Python app, cutting calculation time from hours to seconds."
tools: Python, Tkinter, PyInstaller, and SQL
---
The existing Excel tool took nearly an hour per property and couldn't handle unit-level data for the full portfolio of about 100 properties. I was asked to build something that could run budget and forecast scenarios across all of them.

- I wrote a Python engine for the unit-level calculations that had overwhelmed the spreadsheet.
- I added a Tkinter interface and packaged it as an executable, so non-technical staff could run scenarios on demand.
- Results went straight into SQL tables for the Decision Support team.

The app extended the forecast horizon and let the organization analyze far more scenarios.
