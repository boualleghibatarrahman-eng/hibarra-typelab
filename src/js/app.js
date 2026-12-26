/**
 * HIBARRA TYPELAB — Main Application Entry Point & Router (Advanced Phase 1)
 */

import { HibarraDB } from './db.js';
import { renderDashboard } from './dashboard.js';
import { renderTextStudio } from './text-studio.js';
import { renderCodeStudio } from './code-studio.js';
import { renderDocuments } from './documents.js';
import { renderTouchAcademy } from './touch-academy.js';
import { renderSpeedAcademy } from './speed-academy.js';
import { renderAnalytics } from './analytics.js';
import { renderTypingDNA } from './typing-dna.js';
import { renderBaselineAssessment } from './assessment.js';
import { renderSkillTree } from './skill-tree.js';
import { renderAdvancedLabs } from './advanced-labs.js';
import { renderBenchmark } from './benchmark.js';
import { renderAdvancedAnalytics } from './advanced-analytics.js';
import { renderDataScienceCorner } from './data-science.js';
import { renderLearningIntelligence } from './learning-intelligence.js';
import { renderWorkspaceSettings } from './workspace.js';

class HibarraApp {
  async init() {
    console.log('Initializing Hibarra Typelab Advanced Phase 1...');

    try {
      await HibarraDB.open();
      const profile = await HibarraDB.getProfile();
      this.updateSidebarUser(profile);

      if (!profile.baselineCompleted) {
        const container = document.getElementById('view-container');
        document.getElementById('view-title').textContent = 'Baseline Assessment';
        renderBaselineAssessment(container, () => {
          window.location.hash = '#dashboard';
          this.handleRoute();
        });
        return;
      }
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
      item.addEventListener('click', () => {
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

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

      case 'typing-dna':
        if (titleEl) titleEl.textContent = 'Typing DNA & Intelligence';
        await renderTypingDNA(container);
        break;

      case 'skill-tree':
        if (titleEl) titleEl.textContent = 'Interactive Skill Tree';
        await renderSkillTree(container);
        break;

      case 'advanced-labs':
        if (titleEl) titleEl.textContent = 'Advanced Training Labs';
        renderAdvancedLabs(container);
        break;

      case 'benchmark':
        if (titleEl) titleEl.textContent = 'Standardized Benchmark System';
        await renderBenchmark(container);
        break;

      case 'text-studio':
        if (titleEl) titleEl.textContent = 'Text Studio (Lab A)';
        await renderTextStudio(container);
        break;

      case 'code-studio':
        if (titleEl) titleEl.textContent = 'Code Studio (Lab B)';
        renderCodeStudio(container);
        break;

      case 'documents':
        if (titleEl) titleEl.textContent = 'My Documents (Lab C)';
        await renderDocuments(container);
        break;

      case 'touch-academy':
        if (titleEl) titleEl.textContent = 'Touch Typing Academy';
        renderTouchAcademy(container);
        break;

      case 'speed-academy':
        if (titleEl) titleEl.textContent = 'Speed Typing Academy';
        renderSpeedAcademy(container);
        break;

      case 'analytics':
        if (titleEl) titleEl.textContent = 'Analytics & Performance Center';
        await renderAnalytics(container);
        break;

      case 'advanced-analytics':
        if (titleEl) titleEl.textContent = 'Advanced Analytics & Forecast';
        await renderAdvancedAnalytics(container);
        break;

      case 'data-science':
        if (titleEl) titleEl.textContent = 'Data Science Corner';
        await renderDataScienceCorner(container);
        break;

      case 'learning-intelligence':
        if (titleEl) titleEl.textContent = 'Learning Intelligence Hub';
        await renderLearningIntelligence(container);
        break;

      case 'workspace':
        if (titleEl) titleEl.textContent = 'Personal Workspace Customization';
        renderWorkspaceSettings(container);
        break;

      case 'settings':
        if (titleEl) titleEl.textContent = 'Settings & Data Backup';
        this.renderSettingsView(container);
        break;

      default:
        window.location.hash = '#dashboard';
        break;
    }
  }

  renderSettingsView(container) {
    container.innerHTML = `
      <div class="card" style="margin-bottom: 24px;">
        <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 16px;">Settings & Data Management</h3>
        <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 20px;">Manage your local preferences, export/import JSON backups, or clear local data safely.</p>
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <button class="btn btn-primary" id="export-json-btn">Export JSON Backup</button>
          <button class="btn btn-secondary" id="import-json-btn">Import JSON Backup</button>
          <button class="btn btn-secondary" id="retake-assessment-btn" style="border-color: var(--error-red); color: var(--error-red);">Retake Baseline Assessment</button>
        </div>
        <input type="file" id="import-file-input" accept=".json" style="display: none;" />
      </div>
    `;

    document.getElementById('export-json-btn').addEventListener('click', async () => {
      const json = await HibarraDB.exportData();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `hibarra-typelab-backup-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    const fileInput = document.getElementById('import-file-input');
    document.getElementById('import-json-btn').addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const text = await file.text();
      const success = await HibarraDB.importData(text);
      if (success) {
        alert('Data imported successfully! Reloading...');
        window.location.reload();
      } else {
        alert('Failed to import backup. Please check file format.');
      }
    });

    document.getElementById('retake-assessment-btn').addEventListener('click', () => {
      if (confirm('Are you sure you want to retake the baseline assessment?')) {
        document.getElementById('view-title').textContent = 'Baseline Assessment';
        renderBaselineAssessment(container, () => {
          window.location.hash = '#dashboard';
          this.handleRoute();
        });
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new HibarraApp();
  app.init();
});
