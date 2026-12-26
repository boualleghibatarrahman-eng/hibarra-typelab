/**
 * HIBARRA TYPELAB — Benchmark System Module (Phase 2)
 * Standardized repeatable tests with controlled conditions, passage comparability, and historical comparison.
 */

import { HibarraDB } from './db.js';
import { TypingEngine } from './engine.js';

const BENCHMARK_TESTS = [
  {
    id: 'std_en_1min',
    name: 'Standard English Benchmark (1 Min)',
    difficulty: 'Intermediate',
    language: 'English',
    layout: 'QWERTY',
    duration: 60,
    text: 'The development of typing proficiency requires consistent daily practice, proper finger positioning on the home row, and a focus on accuracy over raw speed.'
  },
  {
    id: 'code_bench_1min',
    name: 'Technical & Code Benchmark (1 Min)',
    difficulty: 'Advanced',
    language: 'Programming (C/JS)',
    layout: 'QWERTY',
    duration: 60,
    text: 'function calculateMetrics(data) { const sum = data.reduce((a, b) => a + b, 0); return sum / data.length; }'
  },
  {
    id: 'speed_marathon_2min',
    name: 'High-Speed Endurance Benchmark (2 Min)',
    difficulty: 'Expert',
    language: 'English',
    layout: 'QWERTY',
    duration: 120,
    text: 'Endurance testing evaluates sustained cognitive focus, finger stamina, and error recovery under standardized timing conditions. Maintaining steady pacing without burning out early is the hallmark of professional touch typing.'
  }
];

export async function renderBenchmark(container) {
  const benchmarks = await HibarraDB.getBenchmarks();

  container.innerHTML = `
    <div class="card" style="margin-bottom: 24px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <h3 style="font-size: 18px; font-weight: 700;">Standardized Benchmark System</h3>
        <span class="badge" style="background: var(--baby-blue); color: var(--dark-text); padding: 4px 12px; border-radius: 12px; font-weight: 600; font-size: 12px;">Phase 2 Certified</span>
      </div>
      <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 20px;">
        Perform standardized repeatable tests under identical conditions (same passages, difficulty, language, and layout) to track true skill evolution over time.
      </p>

      <div class="grid-3" style="gap: 16px; margin-bottom: 24px;">
        ${BENCHMARK_TESTS.map(test => `
          <div class="card" style="border: 1px solid var(--border-color); background: var(--white); display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <span class="badge" style="background: var(--light-lavender); font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 6px;">${test.difficulty}</span>
                <span style="font-size: 12px; color: var(--gray-text);">${test.duration}s</span>
              </div>
              <h4 style="font-size: 15px; font-weight: 700; color: var(--dark-text); margin-bottom: 8px;">${escapeHtml(test.name)}</h4>
              <p style="font-size: 12px; color: var(--gray-text); margin-bottom: 14px;">Lang: ${test.language} | Layout: ${test.layout}</p>
            </div>
            <button class="btn btn-primary btn-sm start-benchmark-btn" data-id="${test.id}" style="width: 100%;">Start Benchmark Test</button>
          </div>
        `).join('')}
      </div>

      <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 12px;">Benchmark History & Comparison</h4>
      ${benchmarks.length === 0 ? `
        <p style="color: var(--gray-text); font-size: 14px;">No benchmark tests recorded yet. Complete a test above to establish your baseline history.</p>
      ` : `
        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
            <thead>
              <tr style="border-bottom: 2px solid var(--border-color); text-align: left; color: var(--gray-text);">
                <th style="padding: 10px;">Date</th>
                <th style="padding: 10px;">Test Name</th>
                <th style="padding: 10px;">WPM</th>
                <th style="padding: 10px;">Accuracy</th>
                <th style="padding: 10px;">Conditions</th>
              </tr>
            </thead>
            <tbody>
              ${benchmarks.map(b => `
                <tr style="border-bottom: 1px solid var(--border-color);">
                  <td style="padding: 10px;">${new Date(b.date).toLocaleDateString()}</td>
                  <td style="padding: 10px; font-weight: 600;">${escapeHtml(b.testName)}</td>
                  <td style="padding: 10px; color: var(--accent-blue); font-weight: 700;">${b.wpm} WPM</td>
                  <td style="padding: 10px; font-weight: 600;">${b.accuracy}%</td>
                  <td style="padding: 10px; color: var(--gray-text);">Lang: ${b.language} | Layout: ${b.layout}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `}
    </div>

    <div id="benchmark-workspace"></div>
  `;

  container.querySelectorAll('.start-benchmark-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const testId = e.target.getAttribute('data-id');
      const test = BENCHMARK_TESTS.find(t => t.id === testId);
      if (test) {
        launchBenchmarkWorkspace(container, test);
      }
    });
  });
}

function launchBenchmarkWorkspace(container, test) {
  const workspace = document.getElementById('benchmark-workspace');
  workspace.style.display = 'block';
  workspace.scrollIntoView({ behavior: 'smooth' });

  const engine = new TypingEngine({ text: test.text, language: 'en', duration: test.duration });

  workspace.innerHTML = `
    <div class="card" style="border: 2px solid #2ecc71;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
        <h4 style="font-size: 16px; font-weight: 700; color: var(--dark-text);">${escapeHtml(test.name)} (Controlled Conditions)</h4>
        <div style="display: flex; gap: 20px; font-weight: 700; font-size: 14px;">
          <span>WPM: <span id="bench-wpm">0</span></span>
          <span>Accuracy: <span id="bench-acc">100</span>%</span>
          <span>Time: <span id="bench-time">${test.duration}</span>s</span>
        </div>
      </div>

      <div style="font-family: var(--font-mono); font-size: 20px; line-height: 2; padding: 24px; background: var(--light-lavender); border-radius: var(--radius-sm); margin-bottom: 20px; user-select: none;">
        ${engine.graphemes.map((char, i) => `<span id="bt-${i}" style="color: #6b7c93;">${char === ' ' ? '&nbsp;' : char}</span>`).join('')}
      </div>

      <input type="text" id="bench-hidden-input" autocomplete="off" autocapitalize="off" spellcheck="false" style="opacity: 0; position: absolute;" autofocus />
      <div style="text-align: center; color: var(--gray-text); font-size: 13px;">Standardized testing conditions active. Type passage accurately.</div>
    </div>
  `;

  const input = document.getElementById('bench-hidden-input');
  const wpmEl = document.getElementById('bench-wpm');
  const accEl = document.getElementById('bench-acc');
  const timeEl = document.getElementById('bench-time');

  input.focus();

  engine.onTick = (state) => {
    wpmEl.textContent = state.wpm;
    accEl.textContent = state.accuracy;
    timeEl.textContent = Math.max(0, test.duration - state.timeElapsed);
  };

  engine.onComplete = async (results) => {
    await HibarraDB.addBenchmark({
      testId: test.id,
      testName: test.name,
      wpm: results.wpm,
      accuracy: results.accuracy,
      language: test.language,
      layout: test.layout,
      duration: results.timeElapsed
    });

    await HibarraDB.addSession({
      category: `benchmark-${test.id}`,
      language: 'en',
      wpm: results.wpm,
      accuracy: results.accuracy,
      duration: results.timeElapsed
    });

    workspace.innerHTML = `
      <div class="card" style="padding: 32px; text-align: center;">
        <h3 style="font-size: 22px; margin-bottom: 12px;">Benchmark Completed & Saved! 📈</h3>
        <div class="grid-3" style="margin: 20px 0;">
          <div class="stat-card"><span class="stat-title">WPM</span><span class="stat-value">${results.wpm}</span></div>
          <div class="stat-card"><span class="stat-title">Accuracy</span><span class="stat-value">${results.accuracy}%</span></div>
          <div class="stat-card"><span class="stat-title">Test Duration</span><span class="stat-value">${results.timeElapsed}s</span></div>
        </div>
        <button class="btn btn-primary" onclick="window.location.hash='#benchmark'; window.location.reload();">View Benchmark History</button>
      </div>
    `;
  };

  document.addEventListener('keydown', (e) => {
    if (e.key.length === 1 || e.key === 'Backspace') {
      const state = engine.handleInput(e.key === 'Backspace' ? 'Backspace' : e.key);
      wpmEl.textContent = state.wpm;
      accEl.textContent = state.accuracy;

      const idx = engine.currentIndex;
      for (let i = 0; i < engine.graphemes.length; i++) {
        const span = document.getElementById(`bt-${i}`);
        if (span) {
          if (i < idx) {
            span.style.color = engine.typedHistory[i]?.correct ? '#2ecc71' : '#e74c3c';
          } else if (i === idx) {
            span.style.color = 'var(--accent-blue)';
            span.style.background = 'rgba(74, 119, 255, 0.15)';
          } else {
            span.style.color = '#6b7c93';
            span.style.background = 'transparent';
          }
        }
      }
    }
  });
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}
