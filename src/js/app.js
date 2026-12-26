/**
 * HIBARRA TYPELAB — Main Application Entry Point & Router (Phase 2)
 */

import { HibarraDB } from './db.js';
import { renderDashboard } from './dashboard.js';
import { renderTextStudio } from './text-studio.js';
import { renderCodeStudio } from './code-studio.js';

class HibarraApp {
  async init() {
    console.log('Initializing Hibarra Typelab Phase 2...');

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

  renderDocumentsPlaceholder(container) {
    container.innerHTML = `
      <div class="card">
        <h3>My Documents (Lab C)</h3>
        <p style="color: var(--gray-text); margin-bottom: 20px;">Upload TXT, PDF, or DOCX documents to practice typing your own local files.</p>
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
        <p style="color: var(--gray-text); margin-bottom: 20px;">Structured ten-finger touch typing course with an interactive keyboard simulator.</p>
      </div>
    `;
  }

  renderSpeedAcademyPlaceholder(container) {
    container.innerHTML = `
      <div class="card">
        <h3>Speed Typing Academy</h3>
        <p style="color: var(--gray-text); margin-bottom: 20px;">High-intensity speed and endurance challenges.</p>
      </div>
    `;
  }

  renderAnalyticsPlaceholder(container) {
    container.innerHTML = `
      <div class="card">
        <h3>Analytics & Performance Center</h3>
        <p style="color: var(--gray-text); margin-bottom: 20px;">Comprehensive personal performance metrics, weekly/monthly charts, and mistake analysis.</p>
      </div>
    `;
  }

  renderSettingsPlaceholder(container) {
    container.innerHTML = `
      <div class="card">
        <h3>Settings & Data Management</h3>
        <p style="color: var(--gray-text); margin-bottom: 20px;">Manage keyboard layouts, language preferences, theme settings, and JSON backups.</p>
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

document.addEventListener('DOMContentLoaded', () => {
  const app = new HibarraApp();
  app.init();
});
