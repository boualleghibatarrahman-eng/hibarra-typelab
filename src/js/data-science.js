/**
 * HIBARRA TYPELAB — Data Science Corner & Statistical Analysis (Phase 3)
 */

import { HibarraDB } from './db.js';

export async function renderDataScienceCorner(container) {
  const sessions = await HibarraDB.getAllSessions();
  const benchmarks = await HibarraDB.getBenchmarks();
  const profile = await HibarraDB.getProfile();

  // Compute local statistics on sessions (WPM and Accuracy and Duration)
  const wpms = sessions.map(s => s.wpm || 0);
  const accuracies = sessions.map(s => s.accuracy || 100);
  const durations = sessions.map(s => s.duration || 60);

  const statsWPM = computeStats(wpms);
  const statsAccuracy = computeStats(accuracies);
  const correlationDurationWPM = computeCorrelation(durations, wpms);

  // Distribution buckets for WPM (<30, 30-50, 50-70, 70-90, 90+)
  const buckets = {
    '< 30 WPM': wpms.filter(w => w < 30).length,
    '30 - 49 WPM': wpms.filter(w => w >= 30 && w < 50).length,
    '50 - 69 WPM': wpms.filter(w => w >= 50 && w < 70).length,
    '70 - 89 WPM': wpms.filter(w => w >= 70 && w < 90).length,
    '90+ WPM': wpms.filter(w => w >= 90).length
  };

  container.innerHTML = `
    <!-- Banner -->
    <div class="card" style="background: linear-gradient(135deg, var(--white), var(--soft-blue)); border: 1px solid var(--baby-blue); margin-bottom: 24px;">
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">Data Science Corner & Local Statistics</h3>
      <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 16px;">
        Analyze your typing performance distribution, statistical variance, correlation metrics, and export clean CSV datasets entirely on-device without external telemetry leakage.
      </p>
      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <button class="btn btn-primary" id="export-csv-sessions-btn">Export Sessions CSV</button>
        <button class="btn btn-secondary" id="export-csv-telemetry-btn">Export Telemetry CSV</button>
        <button class="btn btn-secondary" id="export-csv-benchmarks-btn">Export Benchmarks CSV</button>
      </div>
    </div>

    <!-- Statistical Summary Grid -->
    <div class="grid-2" style="margin-bottom: 24px;">
      <div class="card">
        <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px;">WPM Statistical Distribution</h3>
        <div style="display: flex; flex-direction: column; gap: 12px; font-size: 14px;">
          <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: var(--light-lavender); border-radius: var(--radius-sm);">
            <span>Mean (Average):</span>
            <strong>${statsWPM.mean} WPM</strong>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: var(--light-lavender); border-radius: var(--radius-sm);">
            <span>Median (Midpoint):</span>
            <strong>${statsWPM.median} WPM</strong>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: var(--light-lavender); border-radius: var(--radius-sm);">
            <span>Standard Deviation (Dispersion):</span>
            <strong>±${statsWPM.stdDev} WPM</strong>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: var(--light-lavender); border-radius: var(--radius-sm);">
            <span>Sample Size (n):</span>
            <strong>${statsWPM.n} sessions</strong>
          </div>
        </div>
        <small style="display: block; margin-top: 12px; color: var(--gray-text); font-size: 12px;">
          <em>Statistical Meaning:</em> Standard deviation measures how spread out your speeds are from the mean. A lower stddev indicates high typing stability.
        </small>
      </div>

      <div class="card">
        <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px;">Accuracy & Duration Correlation</h3>
        <div style="display: flex; flex-direction: column; gap: 12px; font-size: 14px;">
          <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: var(--light-lavender); border-radius: var(--radius-sm);">
            <span>Mean Accuracy:</span>
            <strong>${statsAccuracy.mean}%</strong>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: var(--light-lavender); border-radius: var(--radius-sm);">
            <span>Accuracy StdDev:</span>
            <strong>±${statsAccuracy.stdDev}%</strong>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: var(--light-lavender); border-radius: var(--radius-sm);">
            <span>Duration vs WPM Correlation (r):</span>
            <strong>${correlationDurationWPM}</strong>
          </div>
        </div>
        <small style="display: block; margin-top: 12px; color: var(--gray-text); font-size: 12px;">
          <em>Pearson Correlation (r):</em> Ranges from -1 to +1. Measures linear dependency between training session duration and achieved WPM. (N/A if n < 2).
        </small>
      </div>
    </div>

    <!-- Distribution Buckets -->
    <div class="card" style="margin-bottom: 24px;">
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 16px;">Performance Frequency Buckets</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px;">
        ${Object.entries(buckets).map(([range, count]) => `
          <div style="background: var(--light-lavender); padding: 16px; text-align: center; border-radius: var(--radius-sm);">
            <span style="font-size: 12px; color: var(--gray-text); font-weight: 600; display: block; margin-bottom: 4px;">${range}</span>
            <span style="font-size: 24px; font-weight: 800; color: var(--dark-text);">${count}</span>
            <small style="display: block; color: var(--gray-text); font-size: 11px; margin-top: 2px;">sessions</small>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Bind CSV Export Events
  document.getElementById('export-csv-sessions-btn').addEventListener('click', () => {
    exportToCSV('hibarra-sessions', sessions, ['id', 'date', 'category', 'language', 'wpm', 'accuracy', 'duration', 'correctChars', 'incorrectChars']);
  });

  document.getElementById('export-csv-telemetry-btn').addEventListener('click', () => {
    const telemetryRecords = sessions.filter(s => s.telemetry).map(s => ({
      sessionId: s.id,
      date: s.date,
      category: s.category,
      pausesCount: s.telemetry.pausesCount || 0,
      avgFlightTime: s.telemetry.avgFlightTime || 0,
      keystrokeCount: s.telemetry.keystrokeCount || 0
    }));
    exportToCSV('hibarra-telemetry', telemetryRecords, ['sessionId', 'date', 'category', 'pausesCount', 'avgFlightTime', 'keystrokeCount']);
  });

  document.getElementById('export-csv-benchmarks-btn').addEventListener('click', () => {
    exportToCSV('hibarra-benchmarks', benchmarks, ['id', 'date', 'testType', 'wpm', 'accuracy', 'duration', 'language']);
  });
}

function computeStats(arr) {
  const n = arr.length;
  if (n === 0) return { mean: 0, median: 0, stdDev: 0, n: 0 };

  const sorted = [...arr].sort((a, b) => a - b);
  const sum = sorted.reduce((a, b) => a + b, 0);
  const mean = Math.round((sum / n) * 10) / 10;

  let median = 0;
  if (n % 2 === 0) {
    median = Math.round(((sorted[n / 2 - 1] + sorted[n / 2]) / 2) * 10) / 10;
  } else {
    median = sorted[Math.floor(n / 2)];
  }

  let stdDev = 0;
  if (n >= 2) {
    const variance = sorted.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / (n - 1);
    stdDev = Math.round(Math.sqrt(variance) * 10) / 10;
  }

  return { mean, median, stdDev, n };
}

function computeCorrelation(xArr, yArr) {
  const n = xArr.length;
  if (n < 2) return 'N/A (n < 2)';

  const sumX = xArr.reduce((a, b) => a + b, 0);
  const sumY = yArr.reduce((a, b) => a + b, 0);
  const sumXY = xArr.reduce((acc, x, i) => acc + x * yArr[i], 0);
  const sumXX = xArr.reduce((acc, x) => acc + x * x, 0);
  const sumYY = yArr.reduce((acc, y) => acc + y * y, 0);

  const numerator = n * sumXY - sumX * sumY;
  const denominator = Math.sqrt((n * sumXX - sumX * sumX) * (n * sumYY - sumY * sumY));

  if (denominator === 0) return '0.00';
  const r = numerator / denominator;
  return (Math.round(r * 100) / 100).toFixed(2);
}

function exportToCSV(filename, data, fields) {
  if (!data || data.length === 0) {
    alert('No data available to export.');
    return;
  }

  const csvRows = [];
  csvRows.push(fields.join(','));

  data.forEach(row => {
    const values = fields.map(field => {
      const val = row[field];
      const escaped = String(val !== undefined && val !== null ? val : '').replace(/"/g, '""');
      return `"${escaped}"`;
    });
    csvRows.push(values.join(','));
  });

  const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
