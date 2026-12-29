# ryanmburns93.github.io

Ryan Burns's portfolio, built with Jekyll and published by GitHub Pages from `master`.

## Add or edit a project

Each project is one Markdown file in `_projects/`:

```markdown
---
title: Project name
group: language-models   # an id from _data/groups.yml
order: 1                 # position within its group
impact: "One line shown before the project is opened."
tools: Python and SQL    # optional
context: One line on the use case.               # optional
repo: https://github.com/ryanmburns93/example   # optional
---
Details in Markdown.
```

The file name becomes the link: `_projects/mini-bert.md` opens at `/#mini-bert`.

## Everything else

- Capabilities and their skills: `_data/groups.yml`
- Resume page: `resume.html`. The PDF path is `resume_pdf` in `_config.yml`.
- Home page illustration: `_includes/pathway.html` and `assets/js/pathway.js`
- Colors, type, and layout: `assets/css/site.css`

## Preview locally

With Ruby installed: `gem install jekyll jekyll-seo-tag`, then `jekyll serve`.

Originally based on [quick-portfolio](https://github.com/evanca/quick-portfolio). Typeface: Archivo (SIL Open Font License).
