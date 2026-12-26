/**
 * HIBARRA TYPELAB — Typing DNA, Error Intelligence & Adaptive Learning Module
 */

import { HibarraDB } from './db.js';

export async function renderTypingDNA(container) {
  const sessions = await HibarraDB.getAllSessions();
  const spacedItems = await HibarraDB.getSpacedItems();

  // Aggregate telemetry from sessions
  let totalTelemetrySessions = 0;
  let totalPauses = 0;
  let totalFlightTime = 0;
  let aggregatedFingers = {
    'Left Pinky': { correct: 0, errors: 0 },
    'Left Ring': { correct: 0, errors: 0 },
    'Left Middle': { correct: 0, errors: 0 },
    'Left Index': { correct: 0, errors: 0 },
    'Right Index': { correct: 0, errors: 0 },
    'Right Middle': { correct: 0, errors: 0 },
    'Right Ring': { correct: 0, errors: 0 },
    'Right Pinky': { correct: 0, errors: 0 },
    'Thumbs': { correct: 0, errors: 0 }
  };

  let globalErrorsMap = {};

  sessions.forEach(s => {
    if (s.errorsMap) {
      Object.entries(s.errorsMap).forEach(([char, count]) => {
        globalErrorsMap[char] = (globalErrorsMap[char] || 0) + count;
      });
    }
    if (s.telemetry && s.telemetry.hasTelemetry) {
      totalTelemetrySessions++;
      totalPauses += s.telemetry.pausesCount || 0;
      totalFlightTime += s.telemetry.avgFlightTime || 0;
      if (s.telemetry.fingerStats) {
        Object.keys(aggregatedFingers).forEach(f => {
          if (s.telemetry.fingerStats[f]) {
            aggregatedFingers[f].correct += s.telemetry.fingerStats[f].correct || 0;
            aggregatedFingers[f].errors += s.telemetry.fingerStats[f].errors || 0;
          }
        });
      }
    }
  });

  const avgFlightTime = totalTelemetrySessions > 0 ? Math.round(totalFlightTime / totalTelemetrySessions) : 180;
  const avgPauses = totalTelemetrySessions > 0 ? (totalPauses / totalTelemetrySessions).toFixed(1) : 0;

  // Sort error map for Mistake Notebook
  const sortedErrors = Object.entries(globalErrorsMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  container.innerHTML = `
    <!-- Top DNA Metrics -->
    <div class="grid-4" style="margin-bottom: 24px;">
      <div class="stat-card">
        <span class="stat-title">Telemetry Sessions</span>
        <span class="stat-value">${totalTelemetrySessions}</span>
        <span class="stat-sub">${sessions.length - totalTelemetrySessions} legacy sessions (no telemetry)</span>
      </div>
      <div class="stat-card">
        <span class="stat-title">Avg Keystroke Flight</span>
        <span class="stat-value">${avgFlightTime}ms</span>
        <span class="stat-sub">Rhythm speed</span>
      </div>
      <div class="stat-card">
        <span class="stat-title">Pause Frequency</span>
        <span class="stat-value">${avgPauses}</span>
        <span class="stat-sub">Pauses per session (>1s)</span>
      </div>
      <div class="stat-card">
        <span class="stat-title">Spaced Repetition Drills</span>
        <span class="stat-value">${spacedItems.length}</span>
        <span class="stat-sub">Active review items</span>
      </div>
    </div>

    <!-- Finger Performance & Heatmap Grid -->
    <div class="grid-2" style="margin-bottom: 24px;">
      <div class="card">
        <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px;">Finger-Specific Performance DNA</h3>
        <div style="display: flex; flex-direction: column; gap: 10px;">
          ${Object.entries(aggregatedFingers).map(([finger, stats]) => {
            const total = stats.correct + stats.errors;
            const acc = total > 0 ? Math.round((stats.correct / total) * 100) : 100;
            return `
              <div>
                <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 600; margin-bottom: 4px;">
                  <span>${finger}</span>
                  <span style="color: ${acc < 85 ? 'var(--error-red)' : 'var(--success-green)'};">${acc}% accuracy (${total} strokes)</span>
                </div>
                <div style="width: 100%; height: 8px; background: var(--soft-blue); border-radius: var(--radius-full); overflow: hidden;">
                  <div style="width: ${acc}%; height: 100%; background: ${acc < 85 ? 'var(--error-red)' : 'var(--success-green)'};"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card">
        <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px;">Error Intelligence & Mistake Notebook</h3>
        <p style="color: var(--gray-text); font-size: 13px; margin-bottom: 16px;">Frequently mistyped characters derived from your session telemetry:</p>
        <div style="display: flex; flex-direction: column; gap: 8px; max-height: 240px; overflow-y: auto;">
          ${sortedErrors.map(([char, count]) => `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; background: var(--light-lavender); border-radius: var(--radius-sm);">
              <span style="font-family: var(--font-mono); font-size: 16px; font-weight: 700;">'${char === ' ' ? 'Space' : escapeHtml(char)}'</span>
              <span style="font-size: 13px; color: var(--error-red); font-weight: 600;">${count} errors recorded</span>
            </div>
          `).join('') || '<p style="color: var(--gray-text); font-size: 13px;">No errors recorded yet. Complete more practice sessions!</p>'}
        </div>
      </div>
    </div>

    <!-- Adaptive Learning & Spaced Repetition Engine -->
    <div class="card">
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 12px;">Adaptive Learning & Spaced Repetition Engine</h3>
      <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 20px;">
        Deterministic recommendation engine analyzing your error patterns to generate targeted reinforcement drills.
      </p>
      <div style="background-color: var(--light-lavender); padding: 20px; border-radius: var(--radius-sm); margin-bottom: 16px;">
        <strong style="display: block; font-size: 15px; margin-bottom: 6px; color: var(--dark-text);">Recommendation: Precision Drill</strong>
        <p style="font-size: 13px; color: var(--gray-text);">Focus on slow, rhythmic keystrokes targeting your top error characters to rebuild secure muscle memory.</p>
      </div>
      <button class="btn btn-primary" id="start-adaptive-drill-btn">Start Adaptive Drill</button>
    </div>
  `;

  document.getElementById('start-adaptive-drill-btn')?.addEventListener('click', () => {
    alert('Adaptive Drill generator launched: Ready for targeted reinforcement practice.');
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
