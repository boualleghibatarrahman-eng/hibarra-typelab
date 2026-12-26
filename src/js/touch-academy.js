/**
 * HIBARRA TYPELAB — Touch Typing Academy Module
 * Interactive keyboard simulator, finger placement, structured progressive lessons.
 */

import { HibarraDB } from './db.js';
import { TypingEngine } from './engine.js';

const LESSONS = [
  { id: 1, title: 'Keyboard Anatomy & Home Row (ASDF JKL;)', text: 'asdf jkl; asdf jkl; asdf jkl; sad flask lad flask' },
  { id: 2, title: 'Home Row Words & Rhythm', text: 'dad falls salad flask all falls as dad sad flask' },
  { id: 3, title: 'Upper Row Keys (R, U, E, I)', text: 'asdfruji kl;asdf ru ji ruie asdf r u i e' },
  { id: 4, title: 'Bottom Row Keys (V, M, C, ,)', text: 'asdf v m c , asdfv mc, rain card magic' },
  { id: 5, title: 'Left & Right Hand Coordination', text: 'the quick brown fox jumps over the lazy dog perfectly' },
  { id: 6, title: 'Number Row & Special Symbols', text: '12345 67890 !@#$% ^&*() test 100% success rate' },
  { id: 7, title: 'Capitalization & Punctuation', text: 'Hello, World! Welcome to Hibarra Typelab. Consistency is key.' }
];

export function renderTouchAcademy(container) {
  container.innerHTML = `
    <div class="card" style="margin-bottom: 24px;">
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">Touch Typing Academy</h3>
      <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 20px;">
        Develop proper ten-finger touch typing without looking at the keyboard. Each key is color-coded by the responsible finger. This is maintained as a dedicated parallel learning path.
      </p>

      <!-- Interactive Keyboard Simulator -->
      <div style="background: var(--light-lavender); padding: 20px; border-radius: var(--radius-md); margin-bottom: 24px; text-align: center;">
        <h4 style="font-size: 15px; margin-bottom: 12px; color: var(--dark-text);">Interactive Finger Placement Keyboard Simulator</h4>
        <div id="keyboard-visualizer" style="display: flex; flex-direction: column; gap: 6px; align-items: center; max-width: 700px; margin: 0 auto; font-family: var(--font-mono); font-size: 12px;">
          <div style="display: flex; gap: 4px;">
            ${['~', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='].map(k => `<div class="key-cap" style="padding: 8px 10px; background: white; border: 1px solid var(--border-color); border-radius: 4px; font-weight: 600;">${k}</div>`).join('')}
          </div>
          <div style="display: flex; gap: 4px;">
            ${['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']'].map(k => `<div class="key-cap" style="padding: 8px 12px; background: white; border: 1px solid var(--border-color); border-radius: 4px; font-weight: 600;">${k}</div>`).join('')}
          </div>
          <div style="display: flex; gap: 4px;">
            ${['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'"].map(k => `<div class="key-cap" style="padding: 8px 14px; background: ${['A','S','D','F','J','K','L',';'].includes(k) ? 'var(--baby-blue)' : 'white'}; border: 1px solid var(--border-color); border-radius: 4px; font-weight: 600;">${k}</div>`).join('')}
          </div>
          <div style="display: flex; gap: 4px;">
            ${['Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/'].map(k => `<div class="key-cap" style="padding: 8px 14px; background: white; border: 1px solid var(--border-color); border-radius: 4px; font-weight: 600;">${k}</div>`).join('')}
          </div>
        </div>
        <div style="margin-top: 12px; font-size: 12px; color: var(--gray-text);">
          Highlighted home row keys: <strong style="color: var(--dark-text);">A S D F</strong> (Left hand) & <strong style="color: var(--dark-text);">J K L ;</strong> (Right hand)
        </div>
      </div>

      <!-- Lessons List -->
      <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 16px;">Progressive Touch Typing Lessons</h4>
      <div id="touch-lessons-list">
        ${LESSONS.map(lesson => `
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 14px 16px; background: var(--white); border: 1px solid var(--border-color); border-radius: var(--radius-sm); margin-bottom: 10px;">
            <div>
              <strong style="font-size: 14px; display: block; color: var(--dark-text);">Lesson ${lesson.id}: ${escapeHtml(lesson.title)}</strong>
              <small style="color: var(--gray-text); font-size: 12px;">Practice passage: "${escapeHtml(lesson.text.substring(0, 45))}..."</small>
            </div>
            <button class="btn btn-sm btn-primary start-lesson-btn" data-id="${lesson.id}">Start Lesson</button>
          </div>
        `).join('')}
      </div>
    </div>

    <div id="touch-workspace"></div>
  `;

  document.querySelectorAll('.start-lesson-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.getAttribute('data-id'), 10);
      const lesson = LESSONS.find(l => l.id === id);
      if (lesson) {
        launchTouchLessonWorkspace(container, lesson);
      }
    });
  });
}

function launchTouchLessonWorkspace(container, lesson) {
  const workspace = document.getElementById('touch-workspace');
  workspace.style.display = 'block';

  const engine = new TypingEngine({ text: lesson.text, language: 'en', duration: 60 });

  workspace.innerHTML = `
    <div class="card" style="border: 2px solid var(--baby-blue);">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
        <h4 style="font-size: 16px; font-weight: 700; color: var(--dark-text);">Lesson ${lesson.id}: ${escapeHtml(lesson.title)}</h4>
        <div style="display: flex; gap: 20px; font-weight: 700; font-size: 14px;">
          <span>WPM: <span id="touch-wpm">0</span></span>
          <span>Accuracy: <span id="touch-acc">100</span>%</span>
          <span>Time: <span id="touch-time">60</span>s</span>
        </div>
      </div>

      <div style="font-family: var(--font-mono); font-size: 20px; line-height: 2; padding: 24px; background: var(--light-lavender); border-radius: var(--radius-sm); margin-bottom: 20px; user-select: none;">
        ${engine.graphemes.map((char, i) => `<span id="tg-${i}" style="color: #6b7c93;">${char === ' ' ? '&nbsp;' : char}</span>`).join('')}
      </div>

      <input type="text" id="touch-hidden-input" autocomplete="off" autocapitalize="off" spellcheck="false" style="opacity: 0; position: absolute;" autofocus />
      <div style="text-align: center; color: var(--gray-text); font-size: 13px;">Keep your eyes on the screen and fingers resting on the home row.</div>
    </div>
  `;

  const input = document.getElementById('touch-hidden-input');
  const wpmEl = document.getElementById('touch-wpm');
  const accEl = document.getElementById('touch-acc');
  const timeEl = document.getElementById('touch-time');

  input.focus();

  engine.onTick = (state) => {
    wpmEl.textContent = state.wpm;
    accEl.textContent = state.accuracy;
    timeEl.textContent = Math.max(0, 60 - state.timeElapsed);
  };

  engine.onComplete = async (results) => {
    await HibarraDB.addSession({
      category: `touch-lesson-${lesson.id}`,
      language: 'en',
      wpm: results.wpm,
      accuracy: results.accuracy,
      duration: results.timeElapsed
    });

    workspace.innerHTML = `
      <div class="card" style="padding: 32px; text-align: center;">
        <h3 style="font-size: 22px; margin-bottom: 12px;">Lesson Completed Successfully! 🌟</h3>
        <div class="grid-3" style="margin: 20px 0;">
          <div class="stat-card"><span class="stat-title">WPM</span><span class="stat-value">${results.wpm}</span></div>
          <div class="stat-card"><span class="stat-title">Accuracy</span><span class="stat-value">${results.accuracy}%</span></div>
          <div class="stat-card"><span class="stat-title">Backspaces</span><span class="stat-value">${results.backspaces}</span></div>
        </div>
        <button class="btn btn-primary" onclick="window.location.reload()">Back to Touch Academy</button>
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
        const span = document.getElementById(`tg-${i}`);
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
