# HIBARRA TYPELAB — Application Guide & Documentation

**Your 365-Day Typing Evolution**  
*Complete User & Developer Guide (Updated for Advanced Evolution Phase 3)*

---

## 1. Overview & Purpose
**HIBARRA TYPELAB** is a sophisticated, offline-first personal typing education and performance-tracking platform. Designed as a 365-day journey, it helps users develop touch typing and speed typing skills simultaneously, now enhanced with advanced Typing DNA telemetry, Adaptive Learning, Interactive Skill Tree, Advanced Training Labs, and Standardized Benchmarks.

---

## 2. Tech Stack & Project Structure
### Tech Stack
- **HTML5 & CSS3**: Responsive layout, CSS custom properties, exact color palette.
- **Vanilla JavaScript (ES6+)**: Modular application architecture.
- **IndexedDB**: Versioned persistent local storage (Version 6).
- **LocalStorage**: Lightweight preferences (`hibarra_prefs`).
- **Chart.js**: Interactive progress and trend visualization.
- **PDF.js & Mammoth.js**: Browser-side document text extraction.
- **Prism.js**: C and Python syntax highlighting.
- **Vite & PWA**: Production bundler and offline-first service worker.

### Project Structure & File Index
```text
hibarra-typelab/
├── dist/                     # Production build output
├── node_modules/             # Installed npm dependencies
├── src/
│   ├── css/
│   │   └── style.css         # Core design system & responsive layout
│   └── js/
│       ├── app.js            # Main application router & controller
│       ├── db.js             # IndexedDB wrapper (v6) & JSON backup helpers
│       ├── engine.js         # Core Typing Engine with Telemetry
│       ├── passages.js       # Curated practice passages & code exercises
│       ├── dashboard.js      # Main Dashboard view & charts
│       ├── text-studio.js    # Lab A: Text Studio & Personal Library
│       ├── code-studio.js    # Lab B: Code Studio (C & Python)
│       ├── documents.js      # Lab C: My Documents (TXT, PDF, DOCX)
│       ├── touch-academy.js  # Touch Typing Academy & Simulator
│       ├── speed-academy.js  # Speed Typing Academy & Endurance
│       ├── assessment.js     # Baseline Assessment wizard & calibration
│       ├── analytics.js      # Analytics, Reports & Monthly Certificates
│       ├── typing-dna.js     # Typing DNA, Error Intelligence & Spaced Repetition
│       ├── skill-tree.js     # Phase 2: Interactive Skill Tree & Progression Map
│       ├── advanced-labs.js  # Phase 2: 7 Advanced Training Labs
│       ├── benchmark.js      # Phase 2: Standardized Benchmark System
│       ├── advanced-analytics.js # Phase 3: Advanced Performance Analytics & Forecast
│       └── data-science.js   # Phase 3: Data Science Corner & Local Statistics
├── index.html                # Main entry HTML file
├── manifest.json             # PWA web manifest
├── sw.js                     # Service Worker for offline caching
├── package.json              # Dependencies and build scripts
└── APP_GUIDE.md              # This comprehensive guide
```

---

## 3. How to Run It
1. **Install Dependencies**: `npm install`
2. **Start Development Server**: `npm run dev`
3. **Build for Production**: `npm run build`
4. **Preview Production Build**: `npm run preview`

---

## 4. Key Sections & Advanced Features

### A. Typing DNA & Intelligence
- **What it does**: Analyzes your personal typing profile based on keystroke telemetry, finger-specific performance, flight times, pause frequency, and error intelligence.

### B. Interactive Skill Tree (Phase 2)
- **What it does**: Interactive learning map with independent skill progression across Finger Control, Keyboard Recognition, Accuracy, Speed, Endurance, Programming Symbols, Language Switching, and Advanced Typing based on recorded session data.

### C. Advanced Training Labs (Phase 2)
- **What it does**: Includes Dual Mode, Developer Workflow Simulator, Language Switching Lab, Stamina Lab, Distraction-Free Mode, Blind Typing Challenge, and Error Recovery Training.

### D. Benchmark System (Phase 2)
- **What it does**: Standardized repeatable tests with controlled conditions, passage comparability, and historical comparison tracking.

### E. Advanced Analytics & Progress Forecast (Phase 3)
- **What it does**: Separates Gross and Net WPM, tracks keystroke flight times, pause distributions, accuracy trends, and performance stability. Includes a deterministic local progress forecasting model with uncertainty bounds and informative empty states.

### F. Data Science Corner (Phase 3)
- **What it does**: Provides CSV export for sessions, telemetry, and benchmarks with clean schemas. Computes local statistics (mean, median, standard deviation, distribution buckets, and duration-performance correlation) with safe handling for small datasets.

---

## 5. Data & Persistence (IndexedDB v6)
- **IndexedDB Version 6**: Manages object stores for `sessions`, `user_profile`, `mistakes`, `custom_texts`, `user_documents`, `assessments`, `achievements`, `spaced_repetition`, and `benchmarks`. Safe migration preserves all prior data and preferences.
- **LocalStorage**: Stores user preferences (`hibarra_prefs`).
- **JSON Export/Import**: Full backup and restore capabilities.
- **PWA**: Offline-first service worker caching.

---

## 6. Known Limitations
1. **Scanned PDFs**: Browser-side PDF extraction cannot parse image-based scanned PDFs without OCR.
2. **Deterministic Intelligence**: All recommendations and DNA analytics operate via deterministic local algorithms without external AI/LLM API calls.

---
*HIBARRA TYPELAB — Every keystroke is progress. Every day is a new milestone.*
