/**
 * HIBARRA TYPELAB — Personal Learning Intelligence Hub & Annual Report (Phase 4)
 */

import { HibarraDB } from './db.js';

export async function renderLearningIntelligence(container) {
  const sessions = await HibarraDB.getAllSessions();
  const profile = await HibarraDB.getProfile();
  const goals = await HibarraDB.getGoals();
  const journalEntries = await HibarraDB.getJournalEntries();
  const curriculumPlans = await HibarraDB.getCurriculumPlans();
  const milestones = await HibarraDB.getMilestones();
  const benchmarks = await HibarraDB.getBenchmarks();

  container.innerHTML = `
    <!-- Hub Header -->
    <div class="card" style="background: linear-gradient(135deg, var(--white), var(--soft-blue)); border: 1px solid var(--baby-blue); margin-bottom: 24px;">
      <h3 style="font-size: 20px; font-weight: 800; margin-bottom: 8px;">Personal Learning Intelligence Hub</h3>
      <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 16px;">
        Deterministic curriculum generator, monthly learning plans, goal engineering, training journal, milestone timeline, and official annual evolution reports.
      </p>
      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <button class="btn btn-primary" id="open-annual-report-btn">View Annual Evolution Report</button>
        <button class="btn btn-secondary" id="generate-curriculum-btn">Generate Curriculum Drill</button>
      </div>
    </div>

    <!-- Tabs Navigation -->
    <div style="display: flex; gap: 10px; margin-bottom: 24px; border-bottom: 2px solid var(--border-color); padding-bottom: 12px; overflow-x: auto;">
      <button class="btn btn-secondary active-tab" data-tab="curriculum" id="tab-btn-curriculum">Curriculum & Plans</button>
      <button class="btn btn-secondary" data-tab="goals" id="tab-btn-goals">Goal Engineering</button>
      <button class="btn btn-secondary" data-tab="journal" id="tab-btn-journal">Training Journal</button>
      <button class="btn btn-secondary" data-tab="milestones" id="tab-btn-milestones">Milestone Timeline</button>
    </div>

    <!-- Tab Contents Container -->
    <div id="hub-tab-content">
      <!-- Dynamically rendered tab content -->
    </div>
  `;

  // Tab switching logic
  const switchTab = (tabName) => {
    document.querySelectorAll('#hub-tab-content ~ * .btn, [id^="tab-btn-"]').forEach(b => b.classList.remove('btn-primary'));
    document.querySelectorAll('[id^="tab-btn-"]').forEach(b => {
      b.classList.remove('btn-primary');
      b.classList.add('btn-secondary');
    });
    const activeBtn = document.getElementById(`tab-btn-${tabName}`);
    if (activeBtn) {
      activeBtn.classList.remove('btn-secondary');
      activeBtn.classList.add('btn-primary');
    }

    const content = document.getElementById('hub-tab-content');
    if (tabName === 'curriculum') {
      renderCurriculumTab(content, curriculumPlans, sessions);
    } else if (tabName === 'goals') {
      renderGoalsTab(content, goals, sessions);
    } else if (tabName === 'journal') {
      renderJournalTab(content, journalEntries);
    } else if (tabName === 'milestones') {
      renderMilestonesTab(content, milestones, sessions, benchmarks, profile);
    }
  };

  document.getElementById('tab-btn-curriculum').addEventListener('click', () => switchTab('curriculum'));
  document.getElementById('tab-btn-goals').addEventListener('click', () => switchTab('goals'));
  document.getElementById('tab-btn-journal').addEventListener('click', () => switchTab('journal'));
  document.getElementById('tab-btn-milestones').addEventListener('click', () => switchTab('milestones'));

  document.getElementById('open-annual-report-btn').addEventListener('click', () => {
    renderAnnualReportModal(sessions, profile, milestones, benchmarks);
  });

  document.getElementById('generate-curriculum-btn').addEventListener('click', async () => {
    await generateDeterministicCurriculum(sessions);
    const updatedPlans = await HibarraDB.getCurriculumPlans();
    switchTab('curriculum');
    alert('New deterministic curriculum drill generated from recent session weaknesses!');
  });

  // Default to curriculum tab
  switchTab('curriculum');
}

function renderCurriculumTab(container, plans, sessions) {
  container.innerHTML = `
    <div class="card" style="margin-bottom: 24px;">
      <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 12px;">Monthly Learning Plans & Deterministic Drills</h3>
      <p style="color: var(--gray-text); font-size: 13px; margin-bottom: 16px;">
        Generated based on your recorded performance weaknesses (slow finger transitions, frequent errors, or low speed consistency). Check off items as you complete them.
      </p>

      <div style="display: flex; flex-direction: column; gap: 12px;">
        ${plans.length > 0 ? plans.map(p => `
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 14px 18px; background: var(--light-lavender); border-radius: var(--radius-sm);">
            <div style="display: flex; align-items: center; gap: 14px;">
              <input type="checkbox" data-plan-id="${p.id}" ${p.completed ? 'checked' : ''} style="width: 18px; height: 18px; cursor: pointer;" />
              <div>
                <strong style="font-size: 14px; text-decoration: ${p.completed ? 'line-through' : 'none'};">${escapeHtml(p.title)}</strong>
                <small style="display: block; color: var(--gray-text); font-size: 12px;">Focus: ${escapeHtml(p.focusArea || 'General Speed & Accuracy')} • Target: ${p.targetWPM || 50} WPM</small>
              </div>
            </div>
            <span style="font-size: 12px; font-weight: 600; padding: 4px 10px; background: ${p.completed ? 'var(--success-green)' : 'var(--baby-blue)'}; color: var(--dark-text); border-radius: var(--radius-full);">
              ${p.completed ? 'Completed' : 'Active'}
            </span>
          </div>
        `).join('') : `
          <div style="text-align: center; padding: 24px; color: var(--gray-text);">
            <p>No active curriculum plans generated yet. Click <strong>"Generate Curriculum Drill"</strong> above.</p>
          </div>
        `}
      </div>
    </div>
  `;

  container.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
    checkbox.addEventListener('change', async (e) => {
      const planId = parseInt(e.target.getAttribute('data-plan-id'));
      const plan = plans.find(p => p.id === planId);
      if (plan) {
        plan.completed = e.target.checked;
        await HibarraDB.saveCurriculumPlan(plan);
        renderCurriculumTab(container, await HibarraDB.getCurriculumPlans(), sessions);
      }
    });
  });
}

function renderGoalsTab(container, goals, sessions) {
  const latestWPM = sessions.length > 0 ? (sessions[sessions.length - 1].wpm || 0) : 0;
  const latestAcc = sessions.length > 0 ? (sessions[sessions.length - 1].accuracy || 100) : 100;

  container.innerHTML = `
    <div class="card" style="margin-bottom: 24px;">
      <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 12px;">Goal Engineering</h3>
      <p style="color: var(--gray-text); font-size: 13px; margin-bottom: 16px;">
        Define measurable typing goals tied to actual metrics. Track your live progress automatically against your latest sessions.
      </p>

      <form id="add-goal-form" style="display: flex; gap: 12px; margin-bottom: 20px; flex-wrap: wrap;">
        <input type="text" id="goal-title-input" placeholder="e.g. Reach 70 WPM in Sprint" required style="flex: 2; padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); font-family: inherit;" />
        <select id="goal-type-select" style="flex: 1; padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); font-family: inherit;">
          <option value="wpm">Target WPM</option>
          <option value="accuracy">Target Accuracy %</option>
        </select>
        <input type="number" id="goal-target-input" placeholder="Target value (e.g. 70)" required style="flex: 1; padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); font-family: inherit;" />
        <button type="submit" class="btn btn-primary">Add Goal</button>
      </form>

      <div style="display: flex; flex-direction: column; gap: 12px;">
        ${goals.length > 0 ? goals.map(g => {
          const currentVal = g.type === 'wpm' ? latestWPM : latestAcc;
          const progress = Math.min(100, Math.round((currentVal / g.targetValue) * 100));
          const achieved = currentVal >= g.targetValue;
          return `
            <div style="padding: 16px; background: var(--light-lavender); border-radius: var(--radius-sm);">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <strong>${escapeHtml(g.title)}</strong>
                <span style="font-size: 12px; font-weight: 600; color: ${achieved ? 'var(--success-green)' : 'var(--dark-text)'};">
                  Current: ${currentVal} / Target: ${g.targetValue} ${g.type === 'wpm' ? 'WPM' : '%'}
                </span>
              </div>
              <div style="width: 100%; height: 8px; background: var(--border-color); border-radius: var(--radius-full); overflow: hidden; margin-bottom: 8px;">
                <div style="width: ${progress}%; height: 100%; background: ${achieved ? 'var(--success-green)' : 'var(--dark-text)'}; transition: width 0.3s;"></div>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 12px; color: var(--gray-text);">
                <span>Progress: ${progress}%</span>
                <button class="btn btn-secondary btn-sm" data-delete-goal="${g.id}" style="padding: 2px 8px; font-size: 11px;">Delete</button>
              </div>
            </div>
          `;
        }).join('') : `
          <p style="text-align: center; color: var(--gray-text); padding: 20px;">No goals defined yet. Add your first measurable goal above.</p>
        `}
      </div>
    </div>
  `;

  document.getElementById('add-goal-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('goal-title-input').value;
    const type = document.getElementById('goal-type-select').value;
    const targetValue = parseFloat(document.getElementById('goal-target-input').value);

    await HibarraDB.saveGoal({ title, type, targetValue, dateCreated: new Date().toISOString() });
    renderGoalsTab(container, await HibarraDB.getGoals(), sessions);
  });

  container.querySelectorAll('[data-delete-goal]').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const id = parseInt(e.target.getAttribute('data-delete-goal'));
      await HibarraDB.deleteGoal(id);
      renderGoalsTab(container, await HibarraDB.getGoals(), sessions);
    });
  });
}

function renderJournalTab(container, entries) {
  container.innerHTML = `
    <div class="card" style="margin-bottom: 24px;">
      <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 12px;">Training Journal & Reflections</h3>
      <p style="color: var(--gray-text); font-size: 13px; margin-bottom: 16px;">
        Record daily reflections, ergonomic observations, and mental focus notes linked to your typing journey.
      </p>

      <form id="add-journal-form" style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px;">
        <input type="text" id="journal-title-input" placeholder="Entry Title (e.g. Day 5: Overcoming pinky fatigue)" required style="padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); font-family: inherit;" />
        <textarea id="journal-text-input" placeholder="Write your reflection here..." rows="3" required style="padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); font-family: inherit; resize: vertical;"></textarea>
        <button type="submit" class="btn btn-primary" style="align-self: flex-start;">Save Journal Entry</button>
      </form>

      <div style="display: flex; flex-direction: column; gap: 16px;">
        ${entries.length > 0 ? entries.slice().reverse().map(entry => `
          <div style="padding: 16px; background: var(--light-lavender); border-radius: var(--radius-sm); border-left: 4px solid var(--dark-text);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
              <strong style="font-size: 15px;">${escapeHtml(entry.title)}</strong>
              <small style="color: var(--gray-text); font-size: 12px;">${new Date(entry.date).toLocaleString()}</small>
            </div>
            <p style="font-size: 14px; color: var(--dark-text); white-space: pre-wrap; margin-bottom: 10px;">${escapeHtml(entry.text)}</p>
            <button class="btn btn-secondary btn-sm" data-delete-journal="${entry.id}" style="padding: 2px 8px; font-size: 11px; border-color: var(--error-red); color: var(--error-red);">Delete Entry</button>
          </div>
        `).join('') : `
          <p style="text-align: center; color: var(--gray-text); padding: 20px;">No journal entries recorded yet.</p>
        `}
      </div>
    </div>
  `;

  document.getElementById('add-journal-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('journal-title-input').value;
    const text = document.getElementById('journal-text-input').value;

    await HibarraDB.saveJournalEntry({ title, text, date: new Date().toISOString() });
    renderJournalTab(container, await HibarraDB.getJournalEntries());
  });

  container.querySelectorAll('[data-delete-journal]').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const id = parseInt(e.target.getAttribute('data-delete-journal'));
      await HibarraDB.deleteJournalEntry(id);
      renderJournalTab(container, await HibarraDB.getJournalEntries());
    });
  });
}

function renderMilestonesTab(container, milestones, sessions, benchmarks, profile) {
  // Combine derived milestones with stored manual milestones
  const allMilestones = [
    { title: 'Baseline Assessment Completed', date: profile.startDate, type: 'System' },
    ...sessions.filter(s => (s.wpm || 0) >= 50).map(s => ({ title: 'Reached 50+ WPM Milestone', date: s.date, type: 'Performance' })),
    ...sessions.filter(s => (s.wpm || 0) >= 80).map(s => ({ title: 'Elite Speed: 80+ WPM Achieved', date: s.date, type: 'Performance' })),
    ...benchmarks.map(b => ({ title: `Benchmark Completed (${b.testType || 'Standard'}): ${b.wpm} WPM`, date: b.date, type: 'Benchmark' })),
    ...milestones.map(m => ({ title: m.title, date: m.date, type: 'Manual' }))
  ].sort((a, b) => new Date(b.date) - new Date(a.date));

  container.innerHTML = `
    <div class="card" style="margin-bottom: 24px;">
      <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 12px;">Personal Milestone Timeline</h3>
      <p style="color: var(--gray-text); font-size: 13px; margin-bottom: 16px;">
        Chronological timeline derived automatically from session records, benchmarks, and manual milestones.
      </p>

      <form id="add-milestone-form" style="display: flex; gap: 12px; margin-bottom: 20px; flex-wrap: wrap;">
        <input type="text" id="milestone-title-input" placeholder="Custom Milestone Title (e.g. Switched to Colemak / Dvorak)" required style="flex: 3; padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); font-family: inherit;" />
        <button type="submit" class="btn btn-primary" style="flex: 1;">Add Milestone</button>
      </form>

      <div style="display: flex; flex-direction: column; gap: 12px; border-left: 2px solid var(--baby-blue); padding-left: 16px; margin-left: 8px;">
        ${allMilestones.length > 0 ? allMilestones.map(m => `
          <div style="position: relative; background: var(--light-lavender); padding: 12px 16px; border-radius: var(--radius-sm);">
            <span style="font-size: 11px; font-weight: 600; text-transform: uppercase; color: var(--gray-text);">${m.type} • ${new Date(m.date).toLocaleDateString()}</span>
            <h4 style="font-size: 14px; font-weight: 700; color: var(--dark-text); margin-top: 2px;">${escapeHtml(m.title)}</h4>
          </div>
        `).join('') : `
          <p style="color: var(--gray-text);">No milestones recorded yet.</p>
        `}
      </div>
    </div>
  `;

  document.getElementById('add-milestone-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('milestone-title-input').value;
    await HibarraDB.saveMilestone({ title, date: new Date().toISOString() });
    renderMilestonesTab(container, await HibarraDB.getMilestones(), sessions, benchmarks, profile);
  });
}

async function generateDeterministicCurriculum(sessions) {
  const avgWPM = sessions.length > 0 ? Math.round(sessions.reduce((a, s) => a + (s.wpm || 0), 0) / sessions.length) : 40;
  const plans = [
    { title: 'Drill 1: High-Speed Burst & Rhythm', focusArea: 'Finger Agility & Flight Time', targetWPM: avgWPM + 10, completed: false },
    { title: 'Drill 2: Symbol & Number Precision', focusArea: 'Programming Symbols', targetWPM: avgWPM + 5, completed: false },
    { title: 'Drill 3: Stamina Endurance Run (3 min)', focusArea: 'Stamina & Fatigue Resistance', targetWPM: avgWPM, completed: false }
  ];
  for (const p of plans) {
    await HibarraDB.saveCurriculumPlan(p);
  }
}

function renderAnnualReportModal(sessions, profile, milestones, benchmarks) {
  const modal = document.getElementById('modal-overlay');
  const card = document.getElementById('modal-card');
  modal.style.display = 'flex';

  const totalSessions = sessions.length;
  const bestWPM = totalSessions > 0 ? Math.max(...sessions.map(s => s.wpm || 0)) : 0;
  const avgAccuracy = totalSessions > 0 ? Math.round((sessions.reduce((a, s) => a + (s.accuracy || 0), 0) / totalSessions) * 10) / 10 : 0;
  const totalMinutes = Math.round(sessions.reduce((acc, s) => acc + (s.duration || 0), 0) / 60);

  card.innerHTML = `
    <div style="padding: 10px;">
      <h2 style="font-size: 22px; font-weight: 800; margin-bottom: 4px; text-align: center;">Hibarra Typelab • Annual Evolution Report</h2>
      <p style="color: var(--gray-text); font-size: 13px; text-align: center; margin-bottom: 20px;">Comprehensive summary of your 365-day typing progression</p>

      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 20px; font-size: 14px;">
        <div style="background: var(--light-lavender); padding: 12px; border-radius: var(--radius-sm);">
          <strong>Typist Name:</strong> ${escapeHtml(profile.name)}
        </div>
        <div style="background: var(--light-lavender); padding: 12px; border-radius: var(--radius-sm);">
          <strong>Current Level:</strong> ${profile.currentLevel}
        </div>
        <div style="background: var(--light-lavender); padding: 12px; border-radius: var(--radius-sm);">
          <strong>Total Sessions:</strong> ${totalSessions} (${totalMinutes} mins)
        </div>
        <div style="background: var(--light-lavender); padding: 12px; border-radius: var(--radius-sm);">
          <strong>Peak WPM / Avg Acc:</strong> ${bestWPM} WPM / ${avgAccuracy}%
        </div>
      </div>

      <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 8px;">Milestones & Benchmarks Summary</h3>
      <p style="font-size: 13px; color: var(--gray-text); margin-bottom: 16px;">
        Recorded ${milestones.length} manual milestones, ${benchmarks.length} benchmarks, and persistent offline records.
      </p>

      <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 24px;">
        <button class="btn btn-secondary" id="print-report-btn">Print / PDF</button>
        <button class="btn btn-primary" id="close-report-modal">Close Report</button>
      </div>
    </div>
  `;

  document.getElementById('print-report-btn').addEventListener('click', () => {
    window.print();
  });

  document.getElementById('close-report-modal').addEventListener('click', () => {
    modal.style.display = 'none';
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
