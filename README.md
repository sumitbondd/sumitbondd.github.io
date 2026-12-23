# Sumit Yadav — Portfolio (`sumitbondd.github.io`)

Interactive single-screen portfolio for **Sumit Yadav** — Computer Vision, AI/ML & Full-Stack Systems Engineer.

## Highlights

- **13-panel interactive street-poster layout** with 3D flip spreads across desktop and mobile viewports plus URL hash deep-linking (`#work`, `#vision`, `#gallery`, `#hello`).
- **Projects & Experience**: Covers Nordic Vision (NOVM, Monolithic & Model Trainer), Nordic ERP/MES/E-QMS, BUSY-Nordic ONE, Nordic OS, AI Chatbot & Recommender Engine, plus full work history from 2017 to present.
- **Interactive Demos**:
  - **Nordic Vision**: Live HiDPI surface-defect & PatchCore heatmap inspector with interactive defect injection and live threshold tuning.
  - **PLC Trigger**: Live 8-step Web Audio PLC/camera inspection pulse sequencer.
  - **Defect Signal**: Live 52-channel parametric anomaly signal visualizer.
  - **Actuator Decay**: Interactive exponential damping motion study.
- **Live Integrations**: Cached public GitHub repositories (`sumityadav329`), direct `mailto:` composer with one-click email copy (`sumityadav329@gmail.com`), LinkedIn link, live Gurugram (IST) clock, 7-photo Lab Gallery lightbox (with keyboard & touch swipe support), and direct Resume PDF download.

## Local Preview

```bash
npm start
```

Serves `./public` on `http://localhost:3000` (with `/health` status endpoint).

## Deploying to `sumitbondd.github.io`

- Pushes to `main` automatically publish `./public` to `https://sumitbondd.github.io/` via `.github/workflows/pages.yml` (GitHub Pages source: **GitHub Actions**).
