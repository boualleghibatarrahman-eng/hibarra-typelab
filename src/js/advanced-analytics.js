/**
 * HIBARRA TYPELAB — Advanced Performance Analytics & Progress Forecast (Phase 3)
 */

import { HibarraDB } from './db.js';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

export async function renderAdvancedAnalytics(container) {
  const sessions = await HibarraDB.getAllSessions();
  const profile = await HibarraDB.getProfile();

  const totalSessions = sessions.length;

  // Calculate Gross & Net WPM for sessions
  const sessionMetrics = sessions.map(s => {
    const durationMin = (s.duration || 60) / 60;
    const correct = s.correctChars || Math.round((s.wpm || 0) * 5 * durationMin);
    const incorrect = s.incorrectChars || 0;
    const totalTyped = correct + incorrect;
    const grossWPM = durationMin > 0 ? Math.round((totalTyped / 5) / durationMin) : (s.wpm || 0);
    const netWPM = durationMin > 0 ? Math.max(0, Math.round(((correct / 5) - incorrect) / durationMin)) : Math.max(0, (s.wpm || 0) - incorrect);

    return {
      date: s.date,
      wpm: s.wpm || 0,
      grossWPM,
      netWPM,
      accuracy: s.accuracy || 100,
      flightTime: s.telemetry?.avgFlightTime || null,
      pausesCount: s.telemetry?.pausesCount || 0,
      hasTelemetry: !!s.telemetry?.hasTelemetry
    };
  });

  const avgGross = sessionMetrics.length > 0 ? Math.round(sessionMetrics.reduce((a, b) => a + b.grossWPM, 0) / sessionMetrics.length) : 0;
  const avgNet = sessionMetrics.length > 0 ? Math.round(sessionMetrics.reduce((a, b) => a + b.netWPM, 0) / sessionMetrics.length) : 0;

  const telemetrySessions = sessionMetrics.filter(s => s.hasTelemetry && s.flightTime > 0);
  const avgFlightTime = telemetrySessions.length > 0
    ? Math.round(telemetrySessions.reduce((a, b) => a + b.flightTime, 0) / telemetrySessions.length)
    : 'Unavailable (Prior sessions)';

  const totalPauses = sessionMetrics.reduce((a, b) => a + b.pausesCount, 0);

  // Performance Stability (Standard deviation of Net WPM)
  let stabilityScore = 'N/A';
  if (sessionMetrics.length >= 2) {
    const meanNet = avgNet;
    const variance = sessionMetrics.reduce((acc, s) => acc + Math.pow(s.netWPM - meanNet, 2), 0) / sessionMetrics.length;
    const stdDev = Math.sqrt(variance);
    // Consistency coefficient (lower stdDev relative to mean = higher stability)
    const cv = meanNet > 0 ? (stdDev / meanNet) : 0;
    stabilityScore = `${Math.max(0, Math.round((1 - cv) * 100))}% (StdDev: ±${Math.round(stdDev * 10) / 10} WPM)`;
  }

  container.innerHTML = `
    <!-- Explanatory Banner -->
    <div class="card" style="background: linear-gradient(135deg, var(--white), var(--soft-blue)); border: 1px solid var(--baby-blue); margin-bottom: 24px;">
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">Advanced Performance Telemetry & Diagnostics</h3>
      <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 12px;">
        This view provides granular keystroke-level diagnostics, separating <strong>Gross WPM</strong> (total typing throughput) from <strong>Net WPM</strong> (error-adjusted speed), flight/dwell telemetry, pause analysis, and deterministic local progression forecasting.
      </p>
      <div style="display: flex; gap: 16px; flex-wrap: wrap; font-size: 12px; color: var(--dark-text);">
        <span>📊 <strong>Measured Values:</strong> Keystroke flight times, character counts, backspaces.</span>
        <span>📐 <strong>Estimates:</strong> Net WPM adjustment, stability index, linear trend forecasts.</span>
      </div>
    </div>

    <!-- Top Analytical Metrics -->
    <div class="grid-4" style="margin-bottom: 24px;">
      <div class="stat-card" title="Gross WPM: Total keystrokes per minute. Net WPM: Error-adjusted typing speed. (Measured & Calculated)">
        <span class="stat-title">Gross / Net WPM</span>
        <span class="stat-value">${avgGross} / <span style="color: var(--success-green);">${avgNet}</span></span>
        <span class="stat-sub">Average across ${totalSessions} sessions</span>
      </div>
      <div class="stat-card" title="Average duration between consecutive keypresses in milliseconds. (Measured via Telemetry)">
        <span class="stat-title">Keystroke Flight Time</span>
        <span class="stat-value">${typeof avgFlightTime === 'number' ? avgFlightTime + ' ms' : avgFlightTime}</span>
        <span class="stat-sub">${telemetrySessions.length} telemetry sessions</span>
      </div>
      <div class="stat-card" title="Total hesitations or pauses >1,000ms recorded during typing. (Measured)">
        <span class="stat-title">Pause Analysis</span>
        <span class="stat-value">${totalPauses} pauses</span>
        <span class="stat-sub">Across all recorded sessions</span>
      </div>
      <div class="stat-card" title="Performance consistency based on standard deviation of Net WPM. (Estimated statistical metric)">
        <span class="stat-title">Performance Stability</span>
        <span class="stat-value" style="font-size: 20px;">${stabilityScore}</span>
        <span class="stat-sub">Consistency index</span>
      </div>
    </div>

    <!-- Charts Section -->
    <div class="grid-2" style="margin-bottom: 24px;">
      <div class="card">
        <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px;">Gross vs. Net WPM Progression Trend</h3>
        <div style="position: relative; height: 260px;">
          <canvas id="grossNetWpmChart"></canvas>
        </div>
        <small style="display: block; margin-top: 10px; color: var(--gray-text); font-size: 11px;">Examines speed throughput versus error-penalized net speed over time.</small>
      </div>

      <div class="card">
        <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px;">Keystroke Flight Time Trend (ms)</h3>
        <div style="position: relative; height: 260px;">
          <canvas id="flightTimeChart"></canvas>
        </div>
        <small style="display: block; margin-top: 10px; color: var(--gray-text); font-size: 11px;">Lower flight times indicate faster finger transitions between keys (Measured).</small>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom: 24px;">
      <div class="card">
        <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px;">Accuracy & Error Recovery Trend</h3>
        <div style="position: relative; height: 260px;">
          <canvas id="accuracyStabilityChart"></canvas>
        </div>
        <small style="display: block; margin-top: 10px; color: var(--gray-text); font-size: 11px;">Tracks accuracy consistency and precision across practice history.</small>
      </div>

      <div class="card">
        <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px;">Pause Frequency Distribution</h3>
        <div style="position: relative; height: 260px;">
          <canvas id="pauseDistributionChart"></canvas>
        </div>
        <small style="display: block; margin-top: 10px; color: var(--gray-text); font-size: 11px;">Distribution of hesitations (>1000ms) per session.</small>
      </div>
    </div>

    <!-- Progress Forecast Section -->
    <div class="card" style="margin-bottom: 24px;">
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 12px;">Deterministic Progress Forecast</h3>
      <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 20px;">
        Local mathematical projection based on linear regression of recent session history. Explicitly modeled as an estimate with uncertainty bounds; not guaranteed.
      </p>
      <div id="forecast-content">
        <!-- Injected dynamically based on session count -->
      </div>
    </div>
  `;

  // Render Charts
  setTimeout(() => {
    const dates = sessionMetrics.map(s => new Date(s.date).toLocaleDateString());

    // 1. Gross vs Net WPM Chart
    const grossNetCtx = document.getElementById('grossNetWpmChart');
    if (grossNetCtx) {
      new Chart(grossNetCtx, {
        type: 'line',
        data: {
          labels: dates.length > 0 ? dates : ['Start'],
          datasets: [
            {
              label: 'Gross WPM',
              data: sessionMetrics.length > 0 ? sessionMetrics.map(s => s.grossWPM) : [0],
              borderColor: '#34445A',
              backgroundColor: 'rgba(52, 68, 90, 0.1)',
              borderWidth: 2,
              tension: 0.2,
              fill: false
            },
            {
              label: 'Net WPM',
              data: sessionMetrics.length > 0 ? sessionMetrics.map(s => s.netWPM) : [0],
              borderColor: '#2ecc71',
              backgroundColor: 'rgba(46, 204, 113, 0.2)',
              borderWidth: 2,
              tension: 0.2,
              fill: true
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: true, position: 'bottom' } },
          scales: { y: { beginAtZero: true, grid: { color: '#d1e2f3' } }, x: { grid: { display: false } } }
        }
      });
    }

    // 2. Flight Time Chart
    const flightCtx = document.getElementById('flightTimeChart');
    if (flightCtx) {
      const flightData = sessionMetrics.map(s => s.flightTime || null);
      new Chart(flightCtx, {
        type: 'line',
        data: {
          labels: dates.length > 0 ? dates : ['Start'],
          datasets: [{
            label: 'Avg Flight Time (ms)',
            data: flightData.length > 0 ? flightData : [0],
            borderColor: '#e74c3c',
            backgroundColor: 'rgba(231, 76, 60, 0.1)',
            borderWidth: 2,
            tension: 0.2,
            fill: true,
            spanGaps: true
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

    // 3. Accuracy Stability Chart
    const accCtx = document.getElementById('accuracyStabilityChart');
    if (accCtx) {
      const accData = sessionMetrics.map(s => s.accuracy);
      new Chart(accCtx, {
        type: 'line',
        data: {
          labels: dates.length > 0 ? dates : ['Start'],
          datasets: [{
            label: 'Accuracy %',
            data: accData.length > 0 ? accData : [100],
            borderColor: '#3498db',
            backgroundColor: 'rgba(52, 152, 219, 0.2)',
            borderWidth: 2,
            tension: 0.2,
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { y: { min: 60, max: 100, grid: { color: '#d1e2f3' } }, x: { grid: { display: false } } }
        }
      });
    }

    // 4. Pause Distribution Chart
    const pauseCtx = document.getElementById('pauseDistributionChart');
    if (pauseCtx) {
      const pauseData = sessionMetrics.map(s => s.pausesCount);
      new Chart(pauseCtx, {
        type: 'bar',
        data: {
          labels: dates.length > 0 ? dates : ['Start'],
          datasets: [{
            label: 'Pause Count (>1s)',
            data: pauseData.length > 0 ? pauseData : [0],
            backgroundColor: 'rgba(241, 196, 15, 0.6)',
            borderColor: '#f1c40f',
            borderWidth: 1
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
  }, 50);

  // Render Progress Forecast
  renderForecastWidget(sessionMetrics);
}

function renderForecastWidget(sessionMetrics) {
  const container = document.getElementById('forecast-content');
  if (!container) return;

  if (sessionMetrics.length < 3) {
    container.innerHTML = `
      <div style="text-align: center; padding: 24px; background: var(--light-lavender); border-radius: var(--radius-sm);">
        <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 8px;">Insufficient Session History for Forecasting</h4>
        <p style="color: var(--gray-text); font-size: 13px; max-width: 500px; margin: 0 auto;">
          Complete at least <strong>3 practice sessions</strong> to unlock local deterministic progress projections and trend confidence bounds.
        </p>
      </div>
    `;
    return;
  }

  // Simple linear regression on Net WPM over recent sessions
  const n = sessionMetrics.length;
  const recent = sessionMetrics.slice(-10); // last 10 sessions
  const xValues = recent.map((_, i) => i);
  const yValues = recent.map(s => s.netWPM);

  const sumX = xValues.reduce((a, b) => a + b, 0);
  const sumY = yValues.reduce((a, b) => a + b, 0);
  const sumXY = xValues.reduce((acc, x, i) => acc + x * yValues[i], 0);
  const sumXX = xValues.reduce((acc, x) => acc + x * x, 0);

  const denom = (recent.length * sumXX - sumX * sumX);
  const slope = denom !== 0 ? (recent.length * sumXY - sumX * sumY) / denom : 0;
  const intercept = (sumY - slope * sumX) / recent.length;

  const currentWPM = yValues[yValues.length - 1];
  const projected7Days = Math.round(intercept + slope * (xValues.length + 3)); // projected 3 sessions ahead
  const projected30Days = Math.round(intercept + slope * (xValues.length + 12)); // projected 12 sessions ahead

  container.innerHTML = `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin-bottom: 16px;">
      <div style="background: var(--light-lavender); padding: 16px; border-radius: var(--radius-sm);">
        <span style="font-size: 12px; color: var(--gray-text); font-weight: 600; text-transform: uppercase;">Current Baseline Net WPM</span>
        <div style="font-size: 24px; font-weight: 800; color: var(--dark-text); margin-top: 4px;">${currentWPM} WPM</div>
        <small style="color: var(--success-green); font-size: 11px;">Latest recorded performance</small>
      </div>
      <div style="background: var(--light-lavender); padding: 16px; border-radius: var(--radius-sm);">
        <span style="font-size: 12px; color: var(--gray-text); font-weight: 600; text-transform: uppercase;">Short-Term Projection (+3 sessions)</span>
        <div style="font-size: 24px; font-weight: 800; color: var(--dark-text); margin-top: 4px;">${projected7Days} WPM</div>
        <small style="color: var(--gray-text); font-size: 11px;">Estimated range: ±${Math.round(Math.abs(slope) * 2 + 3)} WPM</small>
      </div>
      <div style="background: var(--light-lavender); padding: 16px; border-radius: var(--radius-sm);">
        <span style="font-size: 12px; color: var(--gray-text); font-weight: 600; text-transform: uppercase;">Mid-Term Projection (+12 sessions)</span>
        <div style="font-size: 24px; font-weight: 800; color: var(--dark-text); margin-top: 4px;">${projected30Days} WPM</div>
        <small style="color: var(--gray-text); font-size: 11px;">Based on rolling trend slope (${Math.round(slope * 100) / 100} WPM/session)</small>
      </div>
    </div>
    <div style="font-size: 12px; color: var(--gray-text); background: var(--soft-blue); padding: 12px 16px; border-radius: var(--radius-sm);">
      ⚠️ <strong>Assumptions & Uncertainty:</strong> This projection assumes consistent practice habits and steady engagement. It is an algorithmic estimation based on your local session history, not a guaranteed outcome.
    </div>
  `;
}
