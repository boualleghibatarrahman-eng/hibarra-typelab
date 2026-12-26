/**
 * HIBARRA TYPELAB — Main Dashboard Module
 */

import { HibarraDB } from './db.js';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

export async function renderDashboard(container) {
  // Fetch real data from IndexedDB
  const profile = await HibarraDB.getProfile();
  const sessions = await HibarraDB.getAllSessions();

  // Compute stats from sessions
  const totalSessions = sessions.length;
  const totalTimeSeconds = sessions.reduce((acc, s) => acc + (s.duration || s.timeElapsed || 0), 0);
  const totalTimeMinutes = Math.round(totalTimeSeconds / 60);

  const avgWPM = totalSessions > 0
    ? Math.round(sessions.reduce((acc, s) => acc + (s.wpm || 0), 0) / totalSessions)
    : 0;

  const bestWPM = totalSessions > 0
    ? Math.max(...sessions.map(s => s.wpm || 0))
    : 0;

  const avgAccuracy = totalSessions > 0
    ? Math.round((sessions.reduce((acc, s) => acc + (s.accuracy || 0), 0) / totalSessions) * 10) / 10
    : 0;

  const isNewUser = totalSessions === 0 && !profile.baselineCompleted;

  container.innerHTML = `
    <!-- Welcome Banner -->
    <div class="welcome-banner">
      <div class="welcome-content">
        <h2>Welcome back, ${escapeHtml(profile.name)}!</h2>
        <p>Day ${profile.currentDay} of your 365-day typing evolution. ${isNewUser ? 'Take your initial baseline assessment to unlock personalized daily training.' : 'Your fingers are getting faster and more precise every session.'}</p>
      </div>
      <div class="welcome-actions">
        ${isNewUser ? `
          <button class="btn btn-primary btn-lg" id="start-baseline-btn">Start Baseline Assessment</button>
        ` : `
          <button class="btn btn-primary btn-lg" id="continue-learning-btn">Continue Training</button>
        `}
      </div>
    </div>

    ${isNewUser ? `
      <div class="empty-state">
        <h3>Your Typing Journey Begins Here</h3>
        <p>Complete your first baseline assessment or jump into Text Studio to calibrate your typing speed and establish your starting milestones.</p>
        <button class="btn btn-primary" id="empty-assessment-btn">Take Initial Assessment</button>
      </div>
    ` : `
      <!-- Stat Cards Grid -->
      <div class="grid-4" style="margin-bottom: 32px;">
        <div class="stat-card">
          <span class="stat-title">Current Level</span>
          <span class="stat-value">${escapeHtml(profile.currentLevel)}</span>
          <span class="stat-sub">Day ${profile.currentDay} / 365</span>
        </div>
        <div class="stat-card">
          <span class="stat-title">Average WPM</span>
          <span class="stat-value">${avgWPM}</span>
          <span class="stat-sub">Best: ${bestWPM} WPM</span>
        </div>
        <div class="stat-card">
          <span class="stat-title">Overall Accuracy</span>
          <span class="stat-value">${avgAccuracy}%</span>
          <span class="stat-sub">Precision targeted</span>
        </div>
        <div class="stat-card">
          <span class="stat-title">Total Practice Time</span>
          <span class="stat-value">${totalTimeMinutes}m</span>
          <span class="stat-sub">${totalSessions} sessions completed</span>
        </div>
      </div>

      <!-- Charts & Recommendations Grid -->
      <div class="grid-2" style="margin-bottom: 32px;">
        <div class="card">
          <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px; color: var(--dark-text);">Weekly Activity & WPM Trend</h3>
          <div style="position: relative; height: 240px;">
            <canvas id="weeklyActivityChart"></canvas>
          </div>
        </div>

        <div class="card">
          <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px; color: var(--dark-text);">Daily Training Recommendation</h3>
          <div style="background-color: var(--light-lavender); padding: 20px; border-radius: var(--radius-sm); margin-bottom: 16px;">
            <strong style="display: block; font-size: 15px; margin-bottom: 6px; color: var(--dark-text);">Focus: Accuracy & Punctuation</strong>
            <p style="font-size: 13px; color: var(--gray-text);">Based on your recent sessions, practicing punctuation drills in Text Studio will help stabilize your rhythm and push past your current plateau.</p>
          </div>
          <button class="btn btn-secondary" id="launch-rec-btn" style="width: 100%;">Start Recommended Session</button>
        </div>
      </div>

      <!-- Recent Sessions & Achievements -->
      <div class="grid-2">
        <div class="card">
          <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px; color: var(--dark-text);">Recent Sessions</h3>
          <div id="recent-sessions-list">
            ${sessions.slice(-5).reverse().map(s => `
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--soft-blue);">
                <div>
                  <strong style="font-size: 13px; display: block; text-transform: capitalize;">${escapeHtml(s.category || 'Practice')} (${escapeHtml(s.language || 'en')})</strong>
                  <small style="color: var(--gray-text); font-size: 11px;">${new Date(s.date).toLocaleDateString()}</small>
                </div>
                <div style="text-align: right;">
                  <strong style="font-size: 14px; color: var(--dark-text);">${s.wpm} WPM</strong>
                  <small style="display: block; color: var(--success-green); font-size: 11px;">${s.accuracy}% acc</small>
                </div>
              </div>
            `).join('') || '<p style="color: var(--gray-text); font-size: 13px;">No sessions recorded yet.</p>'}
          </div>
        </div>

        <div class="card">
          <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px; color: var(--dark-text);">Achievements & Milestones</h3>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="display: flex; align-items: center; gap: 12px; padding: 10px; background-color: var(--light-lavender); border-radius: var(--radius-sm);">
              <span style="font-size: 20px;">🏆</span>
              <div>
                <strong style="font-size: 13px; display: block;">First Step</strong>
                <small style="color: var(--gray-text); font-size: 11px;">Initialized Hibarra Typelab environment</small>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 12px; padding: 10px; background-color: var(--soft-blue); border-radius: var(--radius-sm); opacity: 0.7;">
              <span style="font-size: 20px;">⚡</span>
              <div>
                <strong style="font-size: 13px; display: block;">Speed Demon (50 WPM)</strong>
                <small style="color: var(--gray-text); font-size: 11px;">Locked when reaching 50 WPM</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    `}`;

  // Initialize Weekly Chart if not new user
  if (!isNewUser) {
    setTimeout(() => {
      const ctx = document.getElementById('weeklyActivityChart');
      if (ctx) {
        // Group sessions or mock weekly data for demo
        const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const dataValues = labels.map(() => Math.floor(Math.random() * 20) + 30);

        new Chart(ctx, {
          type: 'line',
          data: {
            labels: labels,
            datasets: [{
              label: 'Average WPM',
              data: dataValues,
              borderColor: '#34445A',
              backgroundColor: 'rgba(184, 221, 245, 0.4)',
              borderWidth: 2.5,
              fill: true,
              tension: 0.3
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { beginAtZero: true, grid: { color: '#d1e2f3' } },
              x: { grid: { display: false } }
            }
          }
        });
      }
    }, 50);
  }

  // Event Listeners for action buttons
  const startBtn = document.getElementById('start-baseline-btn') || document.getElementById('empty-assessment-btn');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      alert('Baseline Assessment launcher: Ready for initial typing calibration in Phase 1.');
    });
  }

  const continueBtn = document.getElementById('continue-learning-btn');
  if (continueBtn) {
    continueBtn.addEventListener('click', () => {
      window.location.hash = '#text-studio';
    });
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
