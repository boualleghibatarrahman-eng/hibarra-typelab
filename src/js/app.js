/**
 * HIBARRA TYPELAB — Main Application Entry Point & Router
 */

import { HibarraDB } from './db.js';
import { renderDashboard } from './dashboard.js';
import { TypingEngine } from './engine.js';

class HibarraApp {
  async init() {
    console.log('Initializing Hibarra Typelab...');

    // Initialize Database and get profile
    try {
      await HibarraDB.open();
      const profile = await HibarraDB.getProfile();
      this.updateSidebarUser(profile);
    } catch (e) {
      console.error('Failed to initialize IndexedDB:', e);
    }

    this.setupNavigation();
    this.setupMobileToggle();
    this.handleRoute();

    window.addEventListener('hashchange', () => this.handleRoute());
  }

  updateSidebarUser(profile) {
    const levelEl = document.getElementById('user-level-name');
    const dayEl = document.getElementById('user-day-count');
    if (levelEl) levelEl.textContent = profile.currentLevel || 'The Beginner';
    if (dayEl) dayEl.textContent = profile.currentDay || 1;
  }

  setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

        // Close mobile sidebar if open
        const sidebar = document.getElementById('sidebar');
        if (sidebar) sidebar.classList.remove('open');
      });
    });
  }

  setupMobileToggle() {
    const toggle = document.getElementById('mobile-toggle');
    const sidebar = document.getElementById('sidebar');
    if (toggle && sidebar) {
      toggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
      });
    }
  }

  async handleRoute() {
    const hash = window.location.hash.substring(1) || 'dashboard';
    const container = document.getElementById('view-container');
    const titleEl = document.getElementById('view-title');

    // Update nav active state
    document.querySelectorAll('.nav-item').forEach(item => {
      if (item.getAttribute('href') === `#${hash}`) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    switch (hash) {
      case 'dashboard':
        if (titleEl) titleEl.textContent = 'Dashboard';
        await renderDashboard(container);
        break;

      case 'text-studio':
        if (titleEl) titleEl.textContent = 'Text Studio (Lab A)';
        this.renderTextStudioPlaceholder(container);
        break;

      case 'code-studio':
        if (titleEl) titleEl.textContent = 'Code Studio (Lab B)';
        this.renderCodeStudioPlaceholder(container);
        break;

      case 'documents':
        if (titleEl) titleEl.textContent = 'My Documents (Lab C)';
        this.renderDocumentsPlaceholder(container);
        break;

      case 'touch-academy':
        if (titleEl) titleEl.textContent = 'Touch Typing Academy';
        this.renderTouchAcademyPlaceholder(container);
        break;

      case 'speed-academy':
        if (titleEl) titleEl.textContent = 'Speed Typing Academy';
        this.renderSpeedAcademyPlaceholder(container);
        break;

      case 'analytics':
        if (titleEl) titleEl.textContent = 'Analytics & Performance Center';
        this.renderAnalyticsPlaceholder(container);
        break;

      case 'settings':
        if (titleEl) titleEl.textContent = 'Settings & Data Backup';
        this.renderSettingsPlaceholder(container);
        break;

      default:
        window.location.hash = '#dashboard';
        break;
    }
  }

  renderTextStudioPlaceholder(container) {
    container.innerHTML = `
      <div class="card">
        <h3>Text Studio (Lab A)</h3>
        <p style="color: var(--gray-text); margin-bottom: 20px;">Rich text typing practice environment supporting English, French, and Arabic with customizable duration, topics, and difficulty levels.</p>
        <div style="background-color: var(--light-lavender); padding: 24px; border-radius: var(--radius-sm); margin-bottom: 20px;">
          <p style="font-family: var(--font-mono); font-size: 16px; margin-bottom: 16px; color: var(--dark-text);">
            "The journey of a thousand miles begins with a single keystroke. Practice consistency over sheer speed to build enduring muscle memory."
          </p>
          <div style="display: flex; gap: 12px;">
            <button class="btn btn-primary" id="test-typing-engine-btn">Test Typing Engine Demo</button>
          </div>
        </div>
        <div id="engine-demo-area" style="display: none;"></div>
      </div>
    `;

    document.getElementById('test-typing-engine-btn')?.addEventListener('click', () => {
      const demoArea = document.getElementById('engine-demo-area');
      demoArea.style.display = 'block';
      const sampleText = "The journey of a thousand miles begins with a single keystroke.";
      const engine = new TypingEngine({ text: sampleText, duration: 30 });

      demoArea.innerHTML = `
        <div style="border: 1px solid var(--border-color); padding: 20px; border-radius: var(--radius-sm); background: var(--white);">
          <div style="font-size: 18px; font-family: var(--font-mono); margin-bottom: 16px; letter-spacing: 0.5px;">
            ${Array.from(sampleText).map((c, i) => `<span id="char-${i}" style="color: #6b7c93;">${c === ' ' ? '&nbsp;' : c}</span>`).join('')}
          </div>
          <input type="text" id="engine-input" placeholder="Start typing here..." style="width: 100%; padding: 12px; font-size: 16px; border: 1px solid var(--border-color); border-radius: var(--radius-sm); font-family: var(--font-mono);" autofocus />
          <div style="display: flex; gap: 20px; margin-top: 12px; font-size: 14px; font-weight: 600;">
            <span>WPM: <span id="demo-wpm">0</span></span>
            <span>Accuracy: <span id="demo-acc">100</span>%</span>
            <span>Time: <span id="demo-time">0</span>s</span>
          </div>
        </div>
      `;

      const input = document.getElementById('engine-input');
      const wpmEl = document.getElementById('demo-wpm');
      const accEl = document.getElementById('demo-acc');
      const timeEl = document.getElementById('demo-time');

      engine.onTick = (state) => {
        wpmEl.textContent = state.wpm;
        accEl.textContent = state.accuracy;
        timeEl.textContent = state.timeElapsed;
      };

      engine.onComplete = (results) => {
        alert(`Practice Complete!\nWPM: ${results.wpm}\nAccuracy: ${results.accuracy}%\nSaved to IndexedDB.`);
        HibarraDB.addSession({
          category: 'text-studio',
          language: 'en',
          wpm: results.wpm,
          accuracy: results.accuracy,
          duration: results.timeElapsed
        });
      };

      let typedLen = 0;
      input.addEventListener('keydown', (e) => {
        if (e.key.length === 1 || e.key === 'Backspace') {
          const state = engine.handleInput(e.key === 'Backspace' ? 'Backspace' : e.key);
          wpmEl.textContent = state.wpm;
          accEl.textContent = state.accuracy;

          // Visual feedback update
          const idx = engine.currentIndex;
          for (let i = 0; i < sampleText.length; i++) {
            const charSpan = document.getElementById(`char-${i}`);
            if (charSpan) {
              if (i < idx) {
                charSpan.style.color = engine.typedHistory[i]?.correct ? '#2ecc71' : '#e74c3c';
              } else {
                charSpan.style.color = '#6b7c93';
              }
            }
          }
        }
      });
    });
  }

  renderCodeStudioPlaceholder(container) {
    container.innerHTML = `
      <div class="card">
        <h3>Code Studio (Lab B)</h3>
        <p style="color: var(--gray-text); margin-bottom: 20px;">Dedicated C and Python programming typing exercises with Prism.js syntax highlighting, symbol tracking, and indentation analysis.</p>
        <div style="background-color: var(--light-lavender); padding: 20px; border-radius: var(--radius-sm);">
          <pre><code class="language-c">#include &lt;stdio.h&gt;

int main() {
    printf("Hello, Hibarra Typelab!\\n");
    return 0;
}</code></pre>
        </div>
      </div>
    `;
  }

  renderDocumentsPlaceholder(container) {
    container.innerHTML = `
      <div class="card">
        <h3>My Documents (Lab C)</h3>
        <p style="color: var(--gray-text); margin-bottom: 20px;">Upload TXT, PDF (via PDF.js), or DOCX (via Mammoth.js) documents and practice typing your own professional or personal content locally.</p>
        <div class="empty-state">
          <h3>No Documents Uploaded Yet</h3>
          <p>Select a local document to extract text and start practicing.</p>
          <button class="btn btn-primary">Upload Document</button>
        </div>
      </div>
    `;
  }

  renderTouchAcademyPlaceholder(container) {
    container.innerHTML = `
      <div class="card">
        <h3>Touch Typing Academy</h3>
        <p style="color: var(--gray-text); margin-bottom: 20px;">Structured ten-finger touch typing course with an interactive keyboard simulator guiding finger placement and muscle memory.</p>
      </div>
    `;
  }

  renderSpeedAcademyPlaceholder(container) {
    container.innerHTML = `
      <div class="card">
        <h3>Speed Typing Academy</h3>
        <p style="color: var(--gray-text); margin-bottom: 20px;">High-intensity speed and endurance challenges designed to accelerate your WPM while preserving uncompromising accuracy.</p>
      </div>
    `;
  }

  renderAnalyticsPlaceholder(container) {
    container.innerHTML = `
      <div class="card">
        <h3>Analytics & Performance Center</h3>
        <p style="color: var(--gray-text); margin-bottom: 20px;">Comprehensive personal performance metrics, weekly/monthly charts, keyboard heatmaps, and mistake analysis.</p>
      </div>
    `;
  }

  renderSettingsPlaceholder(container) {
    container.innerHTML = `
      <div class="card">
        <h3>Settings & Data Management</h3>
        <p style="color: var(--gray-text); margin-bottom: 20px;>Manage keyboard layouts, language preferences, theme settings, and full JSON data backups/restoration.</p>
        <div style="display: flex; gap: 12px;">
          <button class="btn btn-secondary" id="export-btn">Export JSON Backup</button>
          <button class="btn btn-secondary" id="import-btn">Import JSON Backup</button>
        </div>
      </div>
    `;

    document.getElementById('export-btn')?.addEventListener('click', async () => {
      const json = await HibarraDB.exportData();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `hibarra-typelab-backup-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }
}

// Start App on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  const app = new HibarraApp();
  app.init();
});
