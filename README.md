# CYBERCORE — Futuristic Cyborg Landing Page

A futuristic, cyberpunk-themed responsive landing page created for **CYBERCORE**, showcasing autonomous neural networks, bio-mimetic robotics, and quantum-encrypted cognitive interfaces.

## Project Overview

CYBERCORE is a standalone static web application designed with a dark obsidian aesthetic (`#04060c`), neon cyan, hyper-cobalt, violet, and crimson tactical accents, glassmorphic HUD panels, and live interactive diagnostics. All dependencies and raster assets are self-contained inside the repository.

## Features

- **Responsive HUD Navigation**: Fixed glassmorphic navbar with active scroll-spy highlights, live system status pill, and a mobile navigation drawer.
- **Interactive Cyborg Focal Hero**: High-resolution cyborg focal unit (`assets/hero-cyborg.jpg`) with mouse-tracked 3D perspective tilt, rotating SVG reticle, animated scanbeam, and clickable diagnostic hotspots (`OPTIC ARRAY V3`, `SYNAPSE CONDUIT`).
- **Singularity Bridge Architecture Tabs**: Switchable technical tabs (`Synaptic Fabric`, `Quantum Enclave`, `Bio-Alloy Frame`) updating telemetry bars in real time.
- **Four-Pillar Capabilities Grid**: Highlighting Autonomous Neural Nets, Bio-Mimetic Robotics, Direct Neural Interface, and Cognitive Firewall.
- **Hardware Showcase & X-Ray Mode**: Interactive hardware module selector (`NEURAL CORE M-IV`, `VALKYRIE EXO MK-VII`, `OPTIC HUD VISOR V3`) with an **X-Ray Schematic** overlay toggle.
- **Live Telemetry & Oscilloscope**: Scroll-triggered counter animations and a real-time `<canvas>` waveform monitor with `ALPHA`, `GAMMA`, and `SYNAPSE` channels.
- **System Diagnostic Modal & Access Terminal**: Interactive 4-stage hardware integrity scan modal and validated deployment request form.

## Technologies Used

- **HTML5**: Semantic sections, ARIA attributes, dialog modal, and inline SVG iconography.
- **CSS3**: Custom design tokens, glassmorphism, CSS Grid/Flexbox responsive layouts, keyframe animations, and `prefers-reduced-motion` support.
- **Vanilla JavaScript (ES6+)**: Dual HTML5 `<canvas>` rendering loops (neural mesh + waveform oscilloscope), `IntersectionObserver` scroll-reveal/counters, and interactive DOM state management.

## Installation Instructions

No build tools or package installation (`npm install`) are required.

```bash
git clone https://github.com/antrachopra/techfest-cyborg-landing-page.git
cd techfest-cyborg-landing-page
```

## Steps to Run Locally

1. **Using Python's built-in HTTP server (recommended)**:
   ```bash
   python -m http.server 8101
   ```
   Then open `http://127.0.0.1:8101` in your browser.
2. **Direct File Open**: Open `index.html` directly in any modern browser.

## Screenshots

![CYBERCORE Landing Page Desktop Preview](screenshots/preview.png)
