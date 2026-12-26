/**
 * HIBARRA TYPELAB — Speed Typing Academy Module
 */

import { HibarraDB } from './db.js';
import { TypingEngine } from './engine.js';

const SPEED_TESTS = [
  { id: 'short', title: 'Short Sprint (30s)', duration: 30, text: 'Speed is the byproduct of accuracy, rhythm, and relaxed focus.' },
  { id: 'standard', title: 'Standard Test (1m)', duration: 60, text: 'The art of high-speed typing requires unyielding consistency across complex sentence structures and punctuation.' },
  { id: 'endurance', title: 'Endurance Test (3m)', duration: 180, text: 'Long-duration typing challenges evaluate stamina, mental clarity, and enduring muscle memory under sustained exertion.' },
  { id: 'punctuation', title: 'Mixed Punctuation Challenge', duration: 60, text: 'Wait! Did you check the semicolon; and brackets ({}); properly? Accuracy rules over raw speed.' }
];

export function renderSpeedAcademy(container) {
  container.innerHTML = `
    <div class="card" style="margin-bottom: 24px;">
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">Speed Typing Academy</h3>
      <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 20px;">
        Push your typing speed limits while maintaining uncompromising accuracy. Speed and accuracy are tracked separately — speed gained through severe inaccuracy is never rewarded.
      </p>

      <div class="grid-2">
        ${SPEED_TESTS.map(test => `
          <div style="background: var(--white); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 6px; color: var(--dark-text);">${escapeHtml(test.title)}</h4>
              <p style="color: var(--gray-text); font-size: 13px; margin-bottom: 16px;">Duration: ${test.duration}s • Focus: Speed & Accuracy</p>
            </div>
            <button class="btn btn-primary start-speed-btn" data-id="${test.id}">Start Test</button>
          </div>
        `).join('')}
      </div>
    </div>

    <div id="speed-workspace"></div>
  `;

  document.querySelectorAll('.start-speed-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      const test = SPEED_TESTS.find(t => t.id === id);
      if (test) {
        launchSpeedWorkspace(container, test);
      }
    });
  });
}

function launchSpeedWorkspace(container, test) {
  const workspace = document.getElementById('speed-workspace');
  workspace.style.display = 'block';

  // Repeat text if needed for endurance
  let fullText = test.text;
  if (test.duration > 60) {
    fullText = (test.text + ' ').repeat(4);
  }

  const engine = new TypingEngine({ text: fullText, language: 'en', duration: test.duration });

  workspace.innerHTML = `
    <div class="card" style="border: 2px solid var(--baby-blue);">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
        <h4 style="font-size: 16px; font-weight: 700; color: var(--dark-text);">${escapeHtml(test.title)}</h4>
        <div style="display: flex; gap: 20px; font-weight: 700; font-size: 14px;">
          <span>WPM: <span id="speed-wpm">0</span></span>
          <span>Accuracy: <span id="speed-acc">100</span>%</span>
          <span>Time: <span id="speed-timer">${test.duration}</span>s</span>
        </div>
      </div>

      <div style="font-family: var(--font-mono); font-size: 18px; line-height: 2; padding: 24px; background: var(--light-lavender); border-radius: var(--radius-sm); margin-bottom: 20px; max-height: 200px; overflow-y: auto; user-select: none;">
        ${engine.graphemes.map((char, i) => `<span id="sg-${i}" style="color: #6b7c93;">${char === ' ' ? '&nbsp;' : char}</span>`).join('')}
      </div>

      <input type="text" id="speed-hidden-input" autocomplete="off" autocapitalize="off" spellcheck="false" style="opacity: 0; position: absolute;" autofocus />
      <div style="text-align: center; color: var(--gray-text); font-size: 13px;">Type steadily. Accuracy below 90% reduces effective proficiency score.</div>
    </div>
  `;

  const input = document.getElementById('speed-hidden-input');
  const wpmEl = document.getElementById('speed-wpm');
  const accEl = document.getElementById('speed-acc');
  const timerEl = document.getElementById('speed-timer');

  input.focus();

  engine.onTick = (state) => {
    wpmEl.textContent = state.wpm;
    accEl.textContent = state.accuracy;
    timerEl.textContent = Math.max(0, test.duration - state.timeElapsed);
  };

  engine.onComplete = async (results) => {
    await HibarraDB.addSession({
      category: `speed-${test.id}`,
      language: 'en',
      wpm: results.wpm,
      accuracy: results.accuracy,
      duration: results.timeElapsed
    });

    workspace.innerHTML = `
      <div class="card" style="padding: 32px; text-align: center;">
        <h3 style="font-size: 22px; margin-bottom: 12px;">Speed Test Result ⚡</h3>
        <div class="grid-3" style="margin: 20px 0;">
          <div class="stat-card"><span class="stat-title">Gross WPM</span><span class="stat-value">${results.wpm}</span></div>
          <div class="stat-card"><span class="stat-title">Accuracy</span><span class="stat-value">${results.accuracy}%</span></div>
          <div class="stat-card"><span class="stat-title">Errors</span><span class="stat-value">${results.incorrectChars}</span></div>
        </div>
        <button class="btn btn-primary" onclick="window.location.reload()">Back to Speed Academy</button>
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
        const span = document.getElementById(`sg-${i}`);
        if (span) {
          if (i < idx) {
            span.style.color = engine.typedHistory[i]?.correct ? '#2ecc71' : '#e74c3c';
          } else if (i === idx) {
            span.style.background = 'var(--baby-blue)';
            span.style.color = 'var(--dark-text)';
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
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
