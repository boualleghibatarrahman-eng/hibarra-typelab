/**
 * HIBARRA TYPELAB — Lab B: Code Studio Module
 */

import { HibarraDB } from './db.js';
import { TypingEngine } from './engine.js';
import { CODE_EXERCISES } from './passages.js';
import Prism from 'prismjs';
// Import standard prism languages
import 'prismjs/components/prism-c.js';
import 'prismjs/components/prism-python.js';

export function renderCodeStudio(container) {
  container.innerHTML = `
    <div class="card" style="margin-bottom: 24px;">
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 16px;">Code Studio (Lab B)</h3>
      <div class="grid-2" style="margin-bottom: 20px;">
        <div>
          <label style="display:block; font-size: 13px; font-weight: 600; margin-bottom: 6px; color: var(--gray-text);">Programming Language</label>
          <select id="cs-lang" style="width: 100%; padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); background: var(--white); font-weight: 600;">
            <option value="c">C Programming</option>
            <option value="python">Python Programming</option>
          </select>
        </div>
        <div>
          <label style="display:block; font-size: 13px; font-weight: 600; margin-bottom: 6px; color: var(--gray-text);">Topic / Exercise</label>
          <select id="cs-exercise" style="width: 100%; padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); background: var(--white); font-weight: 600;">
            <!-- Populated dynamically -->
          </select>
        </div>
      </div>
      <div style="display: flex; gap: 12px; align-items: center;">
        <button class="btn btn-primary" id="start-code-btn">Start Code Typing Session</button>
      </div>
    </div>

    <div id="code-workspace" style="display: none;"></div>
  `;

  const langSelect = document.getElementById('cs-lang');
  const exSelect = document.getElementById('cs-exercise');

  function updateExercises() {
    const lang = langSelect.value;
    const exercises = CODE_EXERCISES[lang] || [];
    exSelect.innerHTML = exercises.map((ex, i) => `<option value="${i}">[${ex.level}] ${ex.topic}</option>`).join('');
  }

  langSelect.addEventListener('change', updateExercises);
  updateExercises();

  document.getElementById('start-code-btn').addEventListener('click', () => {
    const lang = langSelect.value;
    const exIdx = parseInt(exSelect.value, 10);
    const exercise = CODE_EXERCISES[lang][exIdx];

    launchCodeWorkspace(container, { language: lang, title: exercise.topic, code: exercise.code });
  });
}

function launchCodeWorkspace(container, config) {
  const workspace = document.getElementById('code-workspace');
  workspace.style.display = 'block';

  const engine = new TypingEngine({ text: config.code, language: config.language, duration: 300 });

  // Highlight code with Prism
  const highlightedHTML = Prism.highlight(
    config.code,
    Prism.languages[config.language === 'c' ? 'c' : 'python'],
    config.language === 'c' ? 'c' : 'python'
  );

  workspace.innerHTML = `
    <div class="card" style="border: 2px solid var(--baby-blue);">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
        <h4 style="font-size: 16px; font-weight: 700; color: var(--dark-text);">${escapeHtml(config.title)} (${config.language.toUpperCase()})</h4>
        <div style="display: flex; gap: 20px; font-weight: 700; font-size: 14px;">
          <span>WPM: <span id="code-wpm">0</span></span>
          <span>Accuracy: <span id="code-acc">100</span>%</span>
          <span>Time: <span id="code-time">0</span>s</span>
        </div>
      </div>

      <!-- Code Display Box with Syntax Highlighting -->
      <div style="background: #1e1e1e; border-radius: var(--radius-sm); padding: 20px; margin-bottom: 20px; overflow-x: auto; max-height: 250px;">
        <pre style="margin: 0; font-family: var(--font-mono); font-size: 14px; line-height: 1.5; color: #d4d4d4;"><code id="code-display-lines">${Array.from(config.code).map((char, i) => `<span id="cg-${i}" style="color: #858585;">${char === '\n' ? '↵\n' : (char === ' ' ? '&nbsp;' : char)}</span>`).join('')}</code></pre>
      </div>

      <input type="text" id="code-hidden-input" autocomplete="off" autocapitalize="off" spellcheck="false" style="opacity: 0; position: absolute; pointer-events: none;" autofocus />

      <div style="background-color: var(--light-lavender); padding: 12px 16px; border-radius: var(--radius-sm); font-size: 12px; color: var(--gray-text);">
        ℹ️ Note: Code Studio tracks keystroke accuracy, indentation, special symbols ( {}, [], (), ;, * ), and whitespace. Program correctness depends on logic, not typing alone.
      </div>
    </div>
  `;

  const input = document.getElementById('code-hidden-input');
  const wpmEl = document.getElementById('code-wpm');
  const accEl = document.getElementById('code-acc');
  const timeEl = document.getElementById('code-time');

  input.focus();

  engine.onTick = (state) => {
    wpmEl.textContent = state.wpm;
    accEl.textContent = state.accuracy;
    timeEl.textContent = state.timeElapsed;
  };

  engine.onComplete = async (results) => {
    await HibarraDB.addSession({
      category: `code-${config.language}`,
      language: config.language,
      wpm: results.wpm,
      accuracy: results.accuracy,
      duration: results.timeElapsed
    });

    // Compile symbol accuracy report
    const symbolErrors = Object.entries(results.errorsMap)
      .filter(([char]) => /[{}()\[\];,.*+\-=<>/\\]/.test(char))
      .map(([char, count]) => `<li>Character '<strong>${escapeHtml(char)}</strong>': ${count} errors</li>`)
      .join('') || '<li>No symbol errors recorded. Excellent precision!</li>';

    workspace.innerHTML = `
      <div class="card" style="padding: 32px;">
        <h3 style="font-size: 22px; margin-bottom: 16px; color: var(--dark-text);">Code Typing Report</h3>
        <div class="grid-3" style="margin-bottom: 24px;">
          <div class="stat-card"><span class="stat-title">Code WPM</span><span class="stat-value">${results.wpm}</span></div>
          <div class="stat-card"><span class="stat-title">Typing Accuracy</span><span class="stat-value">${results.accuracy}%</span></div>
          <div class="stat-card"><span class="stat-title">Backspaces</span><span class="stat-value">${results.backspaces}</span></div>
        </div>

        <div style="background: var(--light-lavender); padding: 20px; border-radius: var(--radius-sm); margin-bottom: 20px;">
          <h4 style="font-size: 15px; margin-bottom: 10px;">Programming Symbol Accuracy Analysis</h4>
          <ul style="padding-left: 20px; font-size: 13px; color: var(--dark-text);">${symbolErrors}</ul>
        </div>

        <button class="btn btn-primary" onclick="window.location.reload()">Back to Code Studio</button>
      </div>
    `;
  };

  document.addEventListener('keydown', (e) => {
    if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Enter') {
      const charTyped = e.key === 'Enter' ? '\n' : (e.key === 'Backspace' ? 'Backspace' : e.key);
      const state = engine.handleInput(charTyped);
      wpmEl.textContent = state.wpm;
      accEl.textContent = state.accuracy;

      const idx = engine.currentIndex;
      for (let i = 0; i < engine.graphemes.length; i++) {
        const span = document.getElementById(`cg-${i}`);
        if (span) {
          if (i < idx) {
            span.style.color = engine.typedHistory[i]?.correct ? '#2ecc71' : '#e74c3c';
          } else if (i === idx) {
            span.style.color = '#ffffff';
            span.style.background = '#007acc';
          } else {
            span.style.color = '#858585';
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
