/**
 * HIBARRA TYPELAB — Advanced Analytics, Reports & Certificates Module
 */

import { HibarraDB } from './db.js';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

export async function renderAnalytics(container) {
  const sessions = await HibarraDB.getAllSessions();
  const assessments = await HibarraDB.getAssessments();
  const profile = await HibarraDB.getProfile();

  const totalSessions = sessions.length;
  const totalSeconds = sessions.reduce((acc, s) => acc + (s.duration || 0), 0);
  const totalMinutes = Math.round(totalSeconds / 60);
  const avgWPM = totalSessions > 0 ? Math.round(sessions.reduce((acc, s) => acc + (s.wpm || 0), 0) / totalSessions) : 0;
  const bestWPM = totalSessions > 0 ? Math.max(...sessions.map(s => s.wpm || 0)) : 0;
  const avgAccuracy = totalSessions > 0 ? Math.round((sessions.reduce((acc, s) => acc + (s.accuracy || 0), 0) / totalSessions) * 10) / 10 : 0;

  container.innerHTML = `
    <!-- Top Metrics Grid -->
    <div class="grid-4" style="margin-bottom: 24px;">
      <div class="stat-card">
        <span class="stat-title">Total Sessions</span>
        <span class="stat-value">${totalSessions}</span>
        <span class="stat-sub">Practiced across labs</span>
      </div>
      <div class="stat-card">
        <span class="stat-title">Best WPM Record</span>
        <span class="stat-value">${bestWPM}</span>
        <span class="stat-sub">Standard 5-char words</span>
      </div>
      <div class="stat-card">
        <span class="stat-title">Average Accuracy</span>
        <span class="stat-value">${avgAccuracy}%</span>
        <span class="stat-sub">Precision maintained</span>
      </div>
      <div class="stat-card">
        <span class="stat-title">Total Practice Time</span>
        <span class="stat-value">${totalMinutes}m</span>
        <span class="stat-sub">Offline session storage</span>
      </div>
    </div>

    <!-- Charts Section -->
    <div class="grid-2" style="margin-bottom: 24px;">
      <div class="card">
        <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px;">Daily WPM Progress Trend</h3>
        <div style="position: relative; height: 260px;">
          <canvas id="dailyWpmChart"></canvas>
        </div>
      </div>
      <div class="card">
        <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px;">Accuracy Stability Trend</h3>
        <div style="position: relative; height: 260px;">
          <canvas id="accuracyTrendChart"></canvas>
        </div>
      </div>
    </div>

    <!-- Reports & Certificate Section -->
    <div class="card" style="margin-bottom: 24px;">
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 16px;">Periodic Reports & Monthly Certificate</h3>
      <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 20px;">Generate formal performance reports and official monthly completion certificates based on your local IndexedDB records.</p>
      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <button class="btn btn-primary" id="generate-certificate-btn">View Monthly Certificate</button>
        <button class="btn btn-secondary" id="export-json-analytics-btn">Download Full JSON Backup</button>
      </div>
    </div>

    <!-- Session History Archive -->
    <div class="card">
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 16px;">Personal Session Archive (${sessions.length})</h3>
      <div style="max-height: 350px; overflow-y: auto;">
        ${sessions.slice().reverse().map(s => `
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; border-bottom: 1px solid var(--soft-blue);">
            <div>
              <strong style="font-size: 13px; text-transform: uppercase; color: var(--dark-text);">${escapeHtml(s.category || 'Practice')}</strong>
              <small style="display: block; color: var(--gray-text); font-size: 11px;">${new Date(s.date).toLocaleString()} • Language: ${s.language || 'en'}</small>
            </div>
            <div style="text-align: right;">
              <span style="font-weight: 700; font-size: 14px; color: var(--dark-text);">${s.wpm} WPM</span>
              <span style="display: block; font-size: 11px; color: var(--success-green);">${s.accuracy}% accuracy</span>
            </div>
          </div>
        `).join('') || '<p style="color: var(--gray-text); font-size: 13px;">No completed sessions recorded in archive yet.</p>'}
      </div>
    </div>
  `;

  // Initialize Charts via Chart.js
  setTimeout(() => {
    const dailyCtx = document.getElementById('dailyWpmChart');
    if (dailyCtx) {
      const dates = sessions.map(s => new Date(s.date).toLocaleDateString());
      const wpms = sessions.map(s => s.wpm || 0);

      new Chart(dailyCtx, {
        type: 'line',
        data: {
          labels: dates.length > 0 ? dates : ['Start'],
          datasets: [{
            label: 'WPM',
            data: wpms.length > 0 ? wpms : [0],
            borderColor: '#34445A',
            backgroundColor: 'rgba(184, 221, 245, 0.3)',
            borderWidth: 2,
            fill: true,
            tension: 0.2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true, grid: { color: '#d1e2f3' } }, x: { grid: { display: false } } }
        }
      });
    }

    const accCtx = document.getElementById('accuracyTrendChart');
    if (accCtx) {
      const dates = sessions.map(s => new Date(s.date).toLocaleDateString());
      const accs = sessions.map(s => s.accuracy || 100);

      new Chart(accCtx, {
        type: 'line',
        data: {
          labels: dates.length > 0 ? dates : ['Start'],
          datasets: [{
            label: 'Accuracy %',
            data: accs.length > 0 ? accs : [100],
            borderColor: '#2ecc71',
            backgroundColor: 'rgba(46, 204, 113, 0.2)',
            borderWidth: 2,
            fill: true,
            tension: 0.2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { y: { min: 50, max: 100, grid: { color: '#d1e2f3' } }, x: { grid: { display: false } } }
        }
      });
    }
  }, 50);

  document.getElementById('generate-certificate-btn').addEventListener('click', () => {
    const modal = document.getElementById('modal-overlay');
    const card = document.getElementById('modal-card');
    modal.style.display = 'flex';
    card.innerHTML = `
      <div style="text-align: center; padding: 20px; border: 4px double var(--dark-text);">
        <h2 style="font-size: 26px; font-weight: 800; margin-bottom: 8px;">Certificate of Typing Mastery</h2>
        <p style="color: var(--gray-text); font-size: 13px; margin-bottom: 20px;">Issued by Hibarra Typelab • Your 365-Day Evolution</p>

        <p style="font-size: 15px; margin-bottom: 16px;">This certifies that</p>
        <h3 style="font-size: 22px; font-weight: 700; color: var(--dark-text); margin-bottom: 16px; border-bottom: 2px solid var(--border-color); display: inline-block; padding: 0 20px;">${escapeHtml(profile.name)}</h3>
        <p style="font-size: 14px; margin-bottom: 24px;">has demonstrated exceptional dedication and achieved a peak performance level of <strong>${bestWPM} WPM</strong> with <strong>${avgAccuracy}% accuracy</strong> across ${totalSessions} practice sessions.</p>

        <div style="display: flex; justify-content: space-around; margin-top: 30px; font-size: 13px; color: var(--gray-text);">
          <div>Level: <strong>${profile.currentLevel}</strong></div>
          <div>Date: <strong>${new Date().toLocaleDateString()}</strong></div>
        </div>

        <button class="btn btn-primary" id="close-modal-btn" style="margin-top: 24px;">Close Certificate</button>
      </div>
    `;

    document.getElementById('close-modal-btn').addEventListener('click', () => {
      modal.style.display = 'none';
    });
  });

  document.getElementById('export-json-analytics-btn').addEventListener('click', async () => {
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

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
