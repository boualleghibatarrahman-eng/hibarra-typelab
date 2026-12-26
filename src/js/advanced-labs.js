/**
 * HIBARRA TYPELAB — Advanced Training Labs Module (Phase 2)
 * Includes: Dual Mode, Developer Workflow Simulator, Language Switching Lab,
 * Stamina Lab, Distraction-Free Mode, Blind Typing Challenge, Error Recovery Training.
 */

import { HibarraDB } from './db.js';
import { TypingEngine } from './engine.js';

const LABS = [
  {
    id: 'dual_mode',
    title: 'Dual Mode (Split-Hand Rhythm)',
    description: 'Alternating hand patterns designed to equalize left and right hand speed and rhythm.',
    category: 'advanced-dual',
    defaultText: 'the quick brown fox jumps over the lazy dog asdf jkl; qaz wsx edc rfv tgb yhn ujm ikol p;'
  },
  {
    id: 'dev_workflow',
    title: 'Developer Workflow Simulator',
    description: 'Practice real-world terminal commands, git version control workflows, and configuration files.',
    category: 'advanced-workflow',
    defaultText: 'git clone https://github.com/hibarra/typelab.git && cd typelab && npm install && npm run build && git status'
  },
  {
    id: 'language_switching',
    title: 'Language Switching Lab',
    description: 'Dynamic multilingual typing exercise shifting across English, French, and Arabic structures.',
    category: 'advanced-language',
    defaultText: 'Welcome to Hibarra Typelab. Bienvenue dans le laboratoire de frappe. مرحبًا بك في مختبر الكتابة السريعة.'
  },
  {
    id: 'stamina_lab',
    title: 'Stamina Lab (3-Min Marathon)',
    description: 'Extended 3-minute continuous typing test to evaluate fatigue resistance and consistency under duration.',
    category: 'stamina',
    duration: 180,
    defaultText: 'Sustained typing endurance requires mental focus, relaxed shoulder posture, and consistent rhythm over extended durations without sacrificing accuracy for raw speed. Every keystroke builds long-term muscle memory.'
  },
  {
    id: 'distraction_free',
    title: 'Distraction-Free Mode (Zen)',
    description: 'Immersive minimalist typing environment with zero interface clutter, clean typography, and focus timer.',
    category: 'advanced-zen',
    defaultText: 'Simplicity is the ultimate sophistication. Focus entirely on the flow of characters appearing beneath your fingers.'
  },
  {
    id: 'blind_typing',
    title: 'Blind Typing Challenge',
    description: 'Masked text where typed characters vanish instantly, forcing pure tactile memory and zero visual crutches.',
    category: 'advanced-blind',
    defaultText: 'True touch typing relies on spatial finger memory rather than looking at visual feedback on the screen.'
  },
  {
    id: 'error_recovery',
    title: 'Error Recovery Training',
    description: 'Targeted drills focusing on backspace efficiency, error recognition, and rapid rhythm recovery.',
    category: 'advanced-recovery',
    defaultText: 'error recovery training helps correct mistakes instantly without breaking your natural typing cadence.'
  }
];

export function renderAdvancedLabs(container) {
  container.innerHTML = `
    <div class="card" style="margin-bottom: 24px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <h3 style="font-size: 18px; font-weight: 700;">Advanced Training Labs</h3>
        <span class="badge" style="background: var(--baby-blue); color: var(--dark-text); padding: 4px 12px; border-radius: 12px; font-weight: 600; font-size: 12px;">Phase 2 Suite</span>
      </div>
      <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 20px;">
        Specialized training labs engineered for elite skill development, workflow simulation, endurance, and tactile mastery.
      </p>

      <div class="grid-2" style="gap: 16px;">
        ${LABS.map(lab => `
          <div class="card" style="border: 1px solid var(--border-color); background: var(--white); display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <h4 style="font-size: 16px; font-weight: 700; color: var(--dark-text); margin-bottom: 8px;">${escapeHtml(lab.title)}</h4>
              <p style="font-size: 13px; color: var(--gray-text); margin-bottom: 16px; line-height: 1.4;">${escapeHtml(lab.description)}</p>
            </div>
            <button class="btn btn-primary btn-sm launch-lab-btn" data-id="${lab.id}" style="width: 100%;">Launch Lab</button>
          </div>
        `).join('')}
      </div>
    </div>

    <div id="lab-workspace"></div>
  `;

  container.querySelectorAll('.launch-lab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const labId = e.target.getAttribute('data-id');
      const lab = LABS.find(l => l.id === labId);
      if (lab) {
        launchLabWorkspace(container, lab);
      }
    });
  });
}

function launchLabWorkspace(container, lab) {
  const workspace = document.getElementById('lab-workspace');
  workspace.style.display = 'block';
  workspace.scrollIntoView({ behavior: 'smooth' });

  const duration = lab.duration || 60;
  const engine = new TypingEngine({ text: lab.defaultText, language: 'en', duration });

  workspace.innerHTML = `
    <div class="card" style="border: 2px solid var(--accent-blue); ${lab.id === 'distraction_free' ? 'background: #1a202c; color: #fff;' : ''}">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
        <h4 style="font-size: 16px; font-weight: 700; color: ${lab.id === 'distraction_free' ? '#fff' : 'var(--dark-text)'};">${escapeHtml(lab.title)}</h4>
        <div style="display: flex; gap: 20px; font-weight: 700; font-size: 14px; color: ${lab.id === 'distraction_free' ? '#cbd5e0' : 'inherit'};">
          <span>WPM: <span id="lab-wpm">0</span></span>
          <span>Accuracy: <span id="lab-acc">100</span>%</span>
          <span>Time: <span id="lab-time">${duration}</span>s</span>
        </div>
      </div>

      <div id="lab-text-display" style="font-family: var(--font-mono); font-size: 20px; line-height: 2; padding: 24px; background: ${lab.id === 'distraction_free' ? '#2d3748' : 'var(--light-lavender)'}; border-radius: var(--radius-sm); margin-bottom: 20px; user-select: none;">
        ${engine.graphemes.map((char, i) => `<span id="lt-${i}" style="color: ${lab.id === 'distraction_free' ? '#a0aec0' : '#6b7c93'};">${char === ' ' ? '&nbsp;' : char}</span>`).join('')}
      </div>

      <input type="text" id="lab-hidden-input" autocomplete="off" autocapitalize="off" spellcheck="false" style="opacity: 0; position: absolute;" autofocus />
      <div style="text-align: center; color: ${lab.id === 'distraction_free' ? '#a0aec0' : 'var(--gray-text)'}; font-size: 13px;">
        ${lab.id === 'blind_typing' ? '🔒 Blind Mode Active: Typed characters are masked.' : 'Type the passage above to begin telemetry recording.'}
      </div>
    </div>
  `;

  const input = document.getElementById('lab-hidden-input');
  const wpmEl = document.getElementById('lab-wpm');
  const accEl = document.getElementById('lab-acc');
  const timeEl = document.getElementById('lab-time');

  input.focus();

  engine.onTick = (state) => {
    wpmEl.textContent = state.wpm;
    accEl.textContent = state.accuracy;
    timeEl.textContent = Math.max(0, duration - state.timeElapsed);
  };

  engine.onComplete = async (results) => {
    await HibarraDB.addSession({
      category: lab.category,
      language: 'en',
      wpm: results.wpm,
      accuracy: results.accuracy,
      duration: results.timeElapsed
    });

    workspace.innerHTML = `
      <div class="card" style="padding: 32px; text-align: center;">
        <h3 style="font-size: 22px; margin-bottom: 12px;">Lab Session Completed! 🏆</h3>
        <div class="grid-3" style="margin: 20px 0;">
          <div class="stat-card"><span class="stat-title">WPM</span><span class="stat-value">${results.wpm}</span></div>
          <div class="stat-card"><span class="stat-title">Accuracy</span><span class="stat-value">${results.accuracy}%</span></div>
          <div class="stat-card"><span class="stat-title">Duration</span><span class="stat-value">${results.timeElapsed}s</span></div>
        </div>
        <button class="btn btn-primary" onclick="window.location.hash='#advanced-labs'; window.location.reload();">Back to Advanced Labs</button>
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
        const span = document.getElementById(`lt-${i}`);
        if (span) {
          if (lab.id === 'blind_typing') {
            span.style.color = i < idx ? '#4a5568' : '#a0aec0';
          } else {
            if (i < idx) {
              span.style.color = engine.typedHistory[i]?.correct ? '#2ecc71' : '#e74c3c';
            } else if (i === idx) {
              span.style.color = 'var(--accent-blue)';
              span.style.background = 'rgba(74, 119, 255, 0.15)';
            } else {
              span.style.color = lab.id === 'distraction_free' ? '#a0aec0' : '#6b7c93';
              span.style.background = 'transparent';
            }
          }
        }
      }
    }
  });
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}
