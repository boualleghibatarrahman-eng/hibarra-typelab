# HIBARRA TYPELAB — Application Guide & Documentation

**Your 365-Day Typing Evolution**  
*Complete User & Developer Guide (Updated for Advanced Evolution Phase 1)*

---

## 1. Overview & Purpose
**HIBARRA TYPELAB** is a sophisticated, offline-first personal typing education and performance-tracking platform. Designed as a 365-day journey, it helps users develop touch typing and speed typing skills simultaneously, now enhanced with advanced Typing DNA telemetry and adaptive learning intelligence.

---

## 2. Tech Stack & Project Structure
### Tech Stack
- **HTML5 & CSS3**: Responsive layout, CSS custom properties, exact color palette.
- **Vanilla JavaScript (ES6+)**: Modular application architecture.
- **IndexedDB**: Versioned persistent local storage (Version 5).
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
│       ├── db.js             # IndexedDB wrapper (v5) & JSON backup helpers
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
│       └── typing-dna.js     # Typing DNA, Error Intelligence & Spaced Repetition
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
- **Backward Compatibility**: Safely aggregates telemetry from new sessions while gracefully handling legacy sessions without telemetry without crashing.
- **Data Storage**: Stored in IndexedDB (`sessions`, `spaced_repetition`).

### B. Error Intelligence & Mistake Notebook
- **What it does**: Tracks frequently mistyped characters and builds a recurring error profile to target weak keys.
- **Data Storage**: IndexedDB (`mistakes`).

### C. Adaptive Learning & Spaced Repetition Engine
- **What it does**: Deterministic recommendation engine that identifies weaknesses and schedules spaced repetition drill items.
- **Data Storage**: IndexedDB (`spaced_repetition`).

*(Other sections include Dashboard, Text Studio, Code Studio, My Documents, Touch Academy, Speed Academy, Analytics, Settings & Backup).*

---

## 5. Data & Persistence (IndexedDB v5)
- **IndexedDB Version 5**: Manages object stores for `sessions`, `user_profile`, `mistakes`, `custom_texts`, `user_documents`, `assessments`, `achievements`, and `spaced_repetition`. Safe migration preserves all prior data and preferences.
- **LocalStorage**: Stores user preferences (`hibarra_prefs`).
- **JSON Export/Import**: Full backup and restore capabilities.
- **PWA**: Offline-first service worker caching.

---

## 6. Known Limitations
1. **Scanned PDFs**: Browser-side PDF extraction cannot parse image-based scanned PDFs without OCR.
2. **Deterministic Intelligence**: All recommendations and DNA analytics operate via deterministic local algorithms without external AI/LLM API calls.

---
*HIBARRA TYPELAB — Every keystroke is progress. Every day is a new milestone.*
