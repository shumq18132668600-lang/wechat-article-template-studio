# Project Overview

Build a template-based WeChat article editor for one fixed newsletter-style layout.

## Goal
Allow an operator to:
1. replace text
2. replace images
3. preview the article
4. export WeChat-friendly HTML
5. save and reload draft JSON

## Source of Truth
- docs/product-scope.md
- docs/module-map.md
- docs/field-registry.json
- docs/style-tokens.json
- samples/issue-016/fullpage.png

## Non-Goals
- generic drag-and-drop CMS
- backend auth
- database
- auto-publishing to WeChat API in v1
- redesign unrelated to the sample

## Technical Rules
- Use React + TypeScript + Vite
- Keep dependencies light
- Export HTML with inline styles only
- Use localStorage and JSON import/export for v1
- Keep components small and obvious

## Workflow Rules
Before coding:
- summarize the plan
- list files to change

After coding:
- run build
- run tests if present
- report changed files
- note assumptions and remaining gaps