# Prompt Builder

Turn rough ideas into clear, senior-engineer-level prompts for vibecoding websites and games — **100% local in your browser, with zero AI and zero APIs**.

## Features

- **Auto-Detected Task Type:** Describe what you want in plain words; Prompt Builder automatically detects whether it's a **New Feature**, **Bug Fix**, or **Design Change** — and detects game mechanics (like wall running, dashing, or jumping) so it skips irrelevant UI questions unless you ask for UI.
- **Multiple-Choice + Custom Wizard:** Short, one-at-a-time questions with curated multiple-choice options and custom input.
- **Technical Rewriting:** Upgrades casual notes into structured engineering specs with an execution plan, architecture & edge-case guards, and a clear deliverable contract.
- **Target Engine & Tool Presets:** Tailor prompts for **Web (HTML/CSS/JS)**, **HTML5 Canvas Game**, **Unity (C#)**, **Godot (GDScript)**, or **Roblox (Lua)**.
- **Local Game File Uploader:** Attach a script, scene, or asset (stays 100% on your device) to include file metadata and small code snippets directly in your prompt.
- **Live Prompt Preview & 5-Pillar Strength Score (0–100):** Watch your prompt build live with a transparent score across Goal, Scope, Specs, Context, and Tests.
- **Prompt History & Favorites:** Automatically saves recent prompts in `localStorage` with star/favorites support.
- **Bilingual & Mobile-First:** Full **English (LTR)** and **Arabic (RTL)** support, pure-white **Light Mode**, **Dark Mode**, 5 **Accent Color** themes, interactive stepper, and optional built-in Web Audio sound effects.

## Run Locally

No installs or build step needed — just open `index.html` in your browser, or run:

```bash
python3 -m http.server 8000
```

## Project Structure

- `index.html` — Page layout, views, and adaptive SVG logo
- `styles.css` — Mobile-first styles, Light/Dark themes, accent palettes, and RTL layout
- `data.js` — Bilingual copy, wizard questions, engine presets, and technical rewrite rules
- `app.js` — State, auto-classifier, prompt synthesizer, 5-pillar scorer, history, and Web Audio
