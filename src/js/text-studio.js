/**
 * HIBARRA TYPELAB — Lab A: Text Studio Module
 */

import { HibarraDB } from './db.js';
import { TypingEngine } from './engine.js';
import { PASSAGES } from './passages.js';

export async function renderTextStudio(container) {
  const customTexts = await HibarraDB.getCustomTexts();

  container.innerHTML = `
    <div class="card" style="margin-bottom: 24px;">
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 16px;">Text Studio Configuration</h3>
      <div class="grid-3" style="margin-bottom: 20px;">
        <div>
          <label style="display:block; font-size: 13px; font-weight: 600; margin-bottom: 6px; color: var(--gray-text);">Language</label>
          <select id="ts-language" style="width: 100%; padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); background: var(--white); font-weight: 600;">
            <option value="en">English</option>
            <option value="french">French (Français)</option>
            <option value="arabic">Arabic (العربية)</option>
          </select>
        </div>
        <div>
          <label style="display:block; font-size: 13px; font-weight: 600; margin-bottom: 6px; color: var(--gray-text);">Topic</label>
          <select id="ts-topic" style="width: 100%; padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); background: var(--white); font-weight: 600;">
            <option value="literature">Literature</option>
            <option value="philosophy">Philosophy</option>
            <option value="psychology">Psychology</option>
            <option value="computer science">Computer Science</option>
            <option value="technology">Technology</option>
            <option value="history">History</option>
            <option value="science">Science</option>
            <option value="academic writing">Academic Writing</option>
            <option value="personal development">Personal Development</option>
            <option value="random">Random Texts</option>
            ${customTexts.length > 0 ? '<option value="custom">-- My Personal Library --</option>' : ''}
          </select>
        </div>
        <div>
          <label style="display:block; font-size: 13px; font-weight: 600; margin-bottom: 6px; color: var(--gray-text);">Duration</label>
          <select id="ts-duration" style="width: 100%; padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); background: var(--white); font-weight: 600;">
            <option value="30">30 Seconds</option>
            <option value="60" selected>1 Minute</option>
            <option value="180">3 Minutes</option>
            <option value="300">5 Minutes</option>
            <option value="600">10 Minutes</option>
          </select>
        </div>
      </div>
      <div style="display: flex; gap: 12px; align-items: center; justify-content: space-between;">
        <button class="btn btn-primary" id="start-practice-btn">Start Typing Session</button>
        <button class="btn btn-secondary" id="open-library-btn">Manage Personal Library (${customTexts.length})</button>
      </div>
    </div>

    <div id="practice-workspace" style="display: none;"></div>
  `;

  // Start Practice Event
  document.getElementById('start-practice-btn').addEventListener('click', () => {
    const lang = document.getElementById('ts-language').value;
    const topic = document.getElementById('ts-topic').value;
    const duration = parseInt(document.getElementById('ts-duration').value, 10);

    let textToType = '';
    if (topic === 'custom' && customTexts.length > 0) {
      textToType = customTexts[0].text;
    } else {
      const topicBank = PASSAGES[lang]?.[topic] || PASSAGES.en.literature;
      const passage = topicBank[Math.floor(Math.random() * topicBank.length)];
      textToType = passage.text;
    }

    launchTypingWorkspace(container, { text: textToType, language: lang, duration, category: `text-${topic}` });
  });

  // Library modal or view toggle
  document.getElementById('open-library-btn').addEventListener('click', () => {
    renderLibraryModal(container);
  });
}

function launchTypingWorkspace(container, config) {
  const workspace = document.getElementById('practice-workspace');
  workspace.style.display = 'block';

  const isRTL = config.language === 'arabic';
  const engine = new TypingEngine({
    text: config.text,
    language: config.language,
    duration: config.duration
  });

  workspace.innerHTML = `
    <div class="card" style="border: 2px solid var(--baby-blue);">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <div style="display: flex; gap: 24px; font-weight: 700; font-size: 15px;">
          <span>WPM: <span id="live-wpm" style="color: var(--dark-text);">0</span></span>
          <span>Accuracy: <span id="live-acc" style="color: var(--success-green);">100</span>%</span>
          <span>Time Remaining: <span id="live-timer">${config.duration}</span>s</span>
        </div>
        <div style="display: flex; gap: 10px;">
          <button class="btn btn-secondary btn-sm" id="pause-btn">Pause</button>
          <button class="btn btn-secondary btn-sm" id="restart-btn">Restart</button>
        </div>
      </div>

      <!-- Reference Text Box -->
      <div id="text-display-box" style="font-family: var(--font-mono); font-size: 20px; line-height: 2; padding: 24px; background: var(--light-lavender); border-radius: var(--radius-sm); margin-bottom: 20px; min-height: 140px; max-height: 220px; overflow-y: auto; text-align: ${isRTL ? 'right' : 'left'}; direction: ${isRTL ? 'rtl' : 'ltr'}; user-select: none;">
        ${engine.graphemes.map((char, i) => `<span id="g-${i}" style="color: #6b7c93; background: transparent;">${char === ' ' ? '&nbsp;' : char}</span>`).join('')}
      </div>

      <!-- Hidden or Active Typing Input -->
      <input type="text" id="typing-hidden-input" autocomplete="off" autocapitalize="off" spellcheck="false" style="opacity: 0; position: absolute; pointer-events: none;" autofocus />

      <div style="text-align: center; color: var(--gray-text); font-size: 13px;">
        Click inside the text area or start typing to begin. Press Escape to pause/restart.
      </div>
    </div>
  `;

  const input = document.getElementById('typing-hidden-input');
  const displayBox = document.getElementById('text-display-box');
  const wpmEl = document.getElementById('live-wpm');
  const accEl = document.getElementById('live-acc');
  const timerEl = document.getElementById('live-timer');

  displayBox.addEventListener('click', () => input.focus());
  input.focus();

  engine.onTick = (state) => {
    wpmEl.textContent = state.wpm;
    accEl.textContent = state.accuracy;
    timerEl.textContent = Math.max(0, config.duration - state.timeElapsed);
  };

  engine.onComplete = async (results) => {
    await HibarraDB.addSession({
      category: config.category,
      language: config.language,
      wpm: results.wpm,
      accuracy: results.accuracy,
      duration: results.timeElapsed,
      correctChars: results.correctChars,
      incorrectChars: results.incorrectChars
    });

    workspace.innerHTML = `
      <div class="card" style="text-align: center; padding: 40px;">
        <h3 style="font-size: 24px; margin-bottom: 12px; color: var(--dark-text);">Practice Session Completed! 🎉</h3>
        <div class="grid-3" style="margin: 24px 0;">
          <div class="stat-card"><span class="stat-title">WPM</span><span class="stat-value">${results.wpm}</span></div>
          <div class="stat-card"><span class="stat-title">Accuracy</span><span class="stat-value">${results.accuracy}%</span></div>
          <div class="stat-card"><span class="stat-title">Time</span><span class="stat-value">${results.timeElapsed}s</span></div>
        </div>
        <button class="btn btn-primary" onclick="window.location.reload()">Start Another Session</button>
      </div>
    `;
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (engine.isPaused) engine.resume();
      else engine.pause();
      return;
    }

    if (e.key.length === 1 || e.key === 'Backspace') {
      const state = engine.handleInput(e.key === 'Backspace' ? 'Backspace' : e.key);
      wpmEl.textContent = state.wpm;
      accEl.textContent = state.accuracy;

      // Update character highlighting
      const idx = engine.currentIndex;
      for (let i = 0; i < engine.graphemes.length; i++) {
        const span = document.getElementById(`g-${i}`);
        if (span) {
          if (i < idx) {
            span.style.color = engine.typedHistory[i]?.correct ? '#2ecc71' : '#e74c3c';
            span.style.background = engine.typedHistory[i]?.correct ? 'transparent' : 'rgba(231, 76, 60, 0.15)';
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

async function renderLibraryModal(container) {
  const customTexts = await HibarraDB.getCustomTexts();

  container.innerHTML = `
    <div class="card">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h3>Personal Text Library</h3>
        <button class="btn btn-secondary btn-sm" id="back-to-studio">Back to Studio</button>
      </div>

      <div style="background-color: var(--light-lavender); padding: 20px; border-radius: var(--radius-sm); margin-bottom: 24px;">
        <h4 style="font-size: 15px; margin-bottom: 12px;">Add New Custom Text</h4>
        <input type="text" id="new-title" placeholder="Text Title" style="width: 100%; padding: 10px; margin-bottom: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);" />
        <textarea id="new-text-content" placeholder="Paste or type your custom practice passage here..." style="width: 100%; height: 100px; padding: 10px; margin-bottom: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); font-family: inherit;"></textarea>
        <button class="btn btn-primary" id="save-custom-text-btn">Save to Library</button>
      </div>

      <div>
        <h4 style="font-size: 15px; margin-bottom: 12px;">Saved Personal Texts (${customTexts.length})</h4>
        ${customTexts.map(t => `
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: var(--white); border: 1px solid var(--border-color); border-radius: var(--radius-sm); margin-bottom: 8px;">
            <div>
              <strong>${escapeHtml(t.title)}</strong>
              <p style="font-size: 12px; color: var(--gray-text); max-width: 500px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${escapeHtml(t.text)}</p>
            </div>
            <button class="btn btn-sm btn-secondary delete-text-btn" data-id="${t.id}">Delete</button>
          </div>
        `).join('') || '<p style="color: var(--gray-text); font-size: 13px;">No custom texts saved yet.</p>'}
      </div>
    </div>
  `;

  document.getElementById('back-to-studio').addEventListener('click', () => {
    renderTextStudio(container);
  });

  document.getElementById('save-custom-text-btn').addEventListener('click', async () => {
    const title = document.getElementById('new-title').value.trim();
    const text = document.getElementById('new-text-content').value.trim();
    if (!title || !text) {
      alert('Please provide both a title and text content.');
      return;
    }
    await HibarraDB.addCustomText({ title, text, date: new Date().toISOString() });
    renderLibraryModal(container);
  });

  document.querySelectorAll('.delete-text-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const id = parseInt(e.target.getAttribute('data-id'), 10);
      await HibarraDB.deleteCustomText(id);
      renderLibraryModal(container);
    });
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
