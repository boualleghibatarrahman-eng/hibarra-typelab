/**
 * HIBARRA TYPELAB — Baseline Assessment Wizard
 */

import { HibarraDB } from './db.js';
import { TypingEngine } from './engine.js';

export function renderBaselineAssessment(container, onCompleteCallback) {
  let step = 1;
  let assessmentData = {
    layout: 'qwerty',
    touchTypingSkill: 'beginner',
    englishWPM: 0,
    englishAcc: 0,
    frenchWPM: 0,
    frenchAcc: 0,
    arabicWPM: 0,
    arabicAcc: 0,
    cAccuracy: 0,
    pythonAccuracy: 0
  };

  function renderStep() {
    if (step === 1) {
      container.innerHTML = `
        <div class="card" style="max-width: 700px; margin: 0 auto; padding: 40px;">
          <h2 style="font-size: 24px; font-weight: 800; margin-bottom: 12px; color: var(--dark-text);">Baseline Assessment (Step 1 of 6)</h2>
          <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 24px;">Welcome to your 365-day typing evolution. Let's calibrate your starting skills across languages, layouts, and code.</p>

          <div style="margin-bottom: 20px;">
            <label style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Preferred Keyboard Layout</label>
            <select id="ba-layout" style="width: 100%; padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); font-weight: 600;">
              <option value="qwerty">QWERTY (Standard US/International)</option>
              <option value="azerty">AZERTY (French)</option>
            </select>
          </div>

          <div style="margin-bottom: 24px;">
            <label style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Current Touch Typing Familiarity</label>
            <select id="ba-touch" style="width: 100%; padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); font-weight: 600;">
              <option value="beginner">Hunt and Peck / Unconventional Technique</option>
              <option value="intermediate">Partial Touch Typing (Some fingers correct)</option>
              <option value="advanced">Full Ten-Finger Touch Typing</option>
            </select>
          </div>

          <button class="btn btn-primary btn-lg" id="ba-next-1" style="width: 100%;">Next: English Speed Test</button>
        </div>
      `;

      document.getElementById('ba-next-1').addEventListener('click', () => {
        assessmentData.layout = document.getElementById('ba-layout').value;
        assessmentData.touchTypingSkill = document.getElementById('ba-touch').value;
        step = 2;
        renderStep();
      });

    } else if (step === 2) {
      // English Speed Test
      renderMiniTest(container, {
        title: 'English Typing Calibration (30s)',
        text: 'The quick brown fox jumps over the lazy dog to test baseline speed and accuracy across standard English vocabulary.',
        language: 'en',
        onFinish: (res) => {
          assessmentData.englishWPM = res.wpm;
          assessmentData.englishAcc = res.accuracy;
          step = 3;
          renderStep();
        }
      });

    } else if (step === 3) {
      // French Speed Test
      renderMiniTest(container, {
        title: 'French Typing Calibration (30s)',
        text: 'Le petit prince dessinait des moutons avec une application remarquable et une attention soutenue aux détails.',
        language: 'french',
        onFinish: (res) => {
          assessmentData.frenchWPM = res.wpm;
          assessmentData.frenchAcc = res.accuracy;
          step = 4;
          renderStep();
        }
      });

    } else if (step === 4) {
      // Arabic Speed Test
      renderMiniTest(container, {
        title: 'Arabic Typing Calibration (30s)',
        text: 'العلم في الصغر كالنقش على الحجر والوقت كالسيف إن لم تقطعه قطعك بمهارة عالية.',
        language: 'arabic',
        onFinish: (res) => {
          assessmentData.arabicWPM = res.wpm;
          assessmentData.arabicAcc = res.accuracy;
          step = 5;
          renderStep();
        }
      });

    } else if (step === 5) {
      // Code Accuracy Test (C & Python)
      renderMiniTest(container, {
        title: 'C Code Accuracy Calibration',
        text: 'int main() { printf("Hibarra Typelab C\\n"); return 0; }',
        language: 'en',
        onFinish: (res) => {
          assessmentData.cAccuracy = res.accuracy;
          step = 6;
          renderStep();
        }
      });

    } else if (step === 6) {
      // Final Baseline Report
      container.innerHTML = `
        <div class="card" style="max-width: 700px; margin: 0 auto; padding: 40px; text-align: center;">
          <h2 style="font-size: 24px; font-weight: 800; margin-bottom: 12px; color: var(--dark-text);">Baseline Assessment Complete! 🎉</h2>
          <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 24px;">Your starting metrics have been permanently saved as the baseline for your 365-day journey.</p>

          <div class="grid-3" style="margin-bottom: 24px; text-align: left;">
            <div class="stat-card"><span class="stat-title">English WPM</span><span class="stat-value">${assessmentData.englishWPM}</span></div>
            <div class="stat-card"><span class="stat-title">French WPM</span><span class="stat-value">${assessmentData.frenchWPM}</span></div>
            <div class="stat-card"><span class="stat-title">Arabic WPM</span><span class="stat-value">${assessmentData.arabicWPM}</span></div>
          </div>

          <button class="btn btn-primary btn-lg" id="save-baseline-btn" style="width: 100%;">Enter Hibarra Typelab Dashboard</button>
        </div>
      `;

      document.getElementById('save-baseline-btn').addEventListener('click', async () => {
        await HibarraDB.saveAssessment(assessmentData);
        const profile = await HibarraDB.getProfile();
        profile.baselineCompleted = true;
        profile.baselineMetrics = assessmentData;

        // Determine level based on English WPM
        if (assessmentData.englishWPM >= 80) profile.currentLevel = 'The Master';
        else if (assessmentData.englishWPM >= 65) profile.currentLevel = 'The Expert';
        else if (assessmentData.englishWPM >= 55) profile.currentLevel = 'The Advanced';
        else if (assessmentData.englishWPM >= 45) profile.currentLevel = 'The Developer';
        else if (assessmentData.englishWPM >= 35) profile.currentLevel = 'The Builder';
        else if (assessmentData.englishWPM >= 25) profile.currentLevel = 'The Learner';
        else if (assessmentData.englishWPM >= 15) profile.currentLevel = 'The Explorer';
        else profile.currentLevel = 'The Beginner';

        await HibarraDB.saveProfile(profile);
        if (onCompleteCallback) onCompleteCallback();
      });
    }
  }

  renderStep();
}

function renderMiniTest(container, config) {
  const engine = new TypingEngine({ text: config.text, language: config.language, duration: 30 });
  const isRTL = config.language === 'arabic';

  container.innerHTML = `
    <div class="card" style="max-width: 700px; margin: 0 auto; padding: 40px;">
      <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 8px;">${escapeHtml(config.title)}</h3>
      <p style="color: var(--gray-text); font-size: 13px; margin-bottom: 20px;">Type the text below accurately. Timer: 30 seconds.</p>

      <div id="mini-display" style="font-family: var(--font-mono); font-size: 18px; line-height: 2; padding: 20px; background: var(--light-lavender); border-radius: var(--radius-sm); margin-bottom: 20px; direction: ${isRTL ? 'rtl' : 'ltr'}; text-align: ${isRTL ? 'right' : 'left'};">
        ${engine.graphemes.map((char, i) => `<span id="mg-${i}" style="color: #6b7c93;">${char === ' ' ? '&nbsp;' : char}</span>`).join('')}
      </div>

      <input type="text" id="mini-input" autocomplete="off" autocapitalize="off" spellcheck="false" style="opacity: 0; position: absolute;" autofocus />
      <div style="font-weight: 700; font-size: 14px;">Time Remaining: <span id="mini-timer">30</span>s</div>
    </div>
  `;

  const input = document.getElementById('mini-input');
  const timerEl = document.getElementById('mini-timer');
  input.focus();

  document.getElementById('mini-display').addEventListener('click', () => input.focus());

  engine.onTick = (state) => {
    timerEl.textContent = Math.max(0, 30 - state.timeElapsed);
  };

  engine.onComplete = (results) => {
    config.onFinish(results);
  };

  document.addEventListener('keydown', (e) => {
    if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Enter') {
      const charTyped = e.key === 'Enter' ? '\n' : (e.key === 'Backspace' ? 'Backspace' : e.key);
      const state = engine.handleInput(charTyped);

      const idx = engine.currentIndex;
      for (let i = 0; i < engine.graphemes.length; i++) {
        const span = document.getElementById(`mg-${i}`);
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
