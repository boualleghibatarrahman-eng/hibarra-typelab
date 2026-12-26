/**
 * HIBARRA TYPELAB — Skill Tree Module (Phase 2)
 * Interactive learning map with independent skill progression based on recorded data.
 */

import { HibarraDB } from './db.js';

const SKILL_DEFINITIONS = [
  {
    id: 'finger_control',
    name: 'Finger Control',
    categoryPrefix: 'touch-lesson',
    description: 'Master ten-finger touch typing and proper home row placement.',
    icon: '🖐️',
    targetRoute: '#touch-academy'
  },
  {
    id: 'keyboard_recognition',
    name: 'Keyboard Recognition',
    categoryPrefix: 'assessment',
    description: 'Build spatial awareness of all keys without looking down.',
    icon: '⌨️',
    targetRoute: '#typing-dna'
  },
  {
    id: 'accuracy',
    name: 'Accuracy',
    categoryPrefix: 'text-studio',
    description: 'Maintain 98%+ precision across diverse prose passages.',
    icon: '🎯',
    targetRoute: '#text-studio'
  },
  {
    id: 'speed',
    name: 'Speed',
    categoryPrefix: 'speed-academy',
    description: 'Push typing velocity past 80+ WPM with fluid bursts.',
    icon: '⚡',
    targetRoute: '#speed-academy'
  },
  {
    id: 'endurance',
    name: 'Endurance',
    categoryPrefix: 'stamina',
    description: 'Sustain high-speed concentration over long marathon sessions.',
    icon: '🏃',
    targetRoute: '#advanced-labs'
  },
  {
    id: 'programming_symbols',
    name: 'Programming Symbols',
    categoryPrefix: 'code-studio',
    description: 'Fluency with braces, brackets, quotes, and code syntax.',
    icon: '💻',
    targetRoute: '#code-studio'
  },
  {
    id: 'language_switching',
    name: 'Language Switching',
    categoryPrefix: 'language',
    description: 'Seamless transition between English, French, and Arabic.',
    icon: '🌐',
    targetRoute: '#advanced-labs'
  },
  {
    id: 'advanced_typing',
    name: 'Advanced Typing',
    categoryPrefix: 'advanced',
    description: 'Mastery of blind typing, workflow simulation, and error recovery.',
    icon: '🔮',
    targetRoute: '#advanced-labs'
  }
];

export async function renderSkillTree(container) {
  const sessions = await HibarraDB.getAllSessions();
  const profile = await HibarraDB.getProfile();

  // Calculate progress for each skill based on sessions
  const skillProgress = SKILL_DEFINITIONS.map(def => {
    let matchedSessions = sessions.filter(s => s.category && s.category.includes(def.categoryPrefix));

    // Additional heuristics based on skill id
    if (def.id === 'accuracy') {
      matchedSessions = sessions.filter(s => (s.accuracy || 0) >= 95);
    } else if (def.id === 'speed') {
      matchedSessions = sessions.filter(s => (s.wpm || 0) >= 50);
    } else if (def.id === 'endurance') {
      matchedSessions = sessions.filter(s => (s.duration || 0) >= 120 || (s.category && s.category.includes('stamina')));
    } else if (def.id === 'language_switching') {
      matchedSessions = sessions.filter(s => s.language && s.language !== 'en');
    } else if (def.id === 'advanced_typing') {
      matchedSessions = sessions.filter(s => s.category && (s.category.includes('advanced') || s.category.includes('blind') || s.category.includes('workflow')));
    }

    const count = matchedSessions.length;
    // Calculate level (1 to 5) and percentage (0 to 100)
    const level = Math.min(5, Math.floor(count / 3) + 1);
    const percent = Math.min(100, Math.round((count % 3) / 3 * 100) + (level > 1 ? 100 : 0));
    // Normalize percent per level
    const levelPercent = Math.min(100, Math.round((count / (level * 3)) * 100));

    return {
      ...def,
      count,
      level,
      percent: level === 5 ? 100 : levelPercent,
      mastered: level >= 5
    };
  });

  container.innerHTML = `
    <div class="card" style="margin-bottom: 24px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <h3 style="font-size: 18px; font-weight: 700;">Interactive Skill Tree & Progression Map</h3>
        <span class="badge" style="background: var(--baby-blue); color: var(--dark-text); padding: 4px 12px; border-radius: 12px; font-weight: 600; font-size: 12px;">Phase 2 Active</span>
      </div>
      <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 20px;">
        Independent skill progression powered by real session telemetry. Level up each branch by completing targeted labs, drills, and academies.
      </p>

      <div class="grid-2" style="gap: 16px;">
        ${skillProgress.map(skill => `
          <div class="card" style="border: 1px solid var(--border-color); background: var(--white); position: relative; overflow: hidden;">
            ${skill.mastered ? `<div style="position: absolute; top: 12px; right: 12px; background: #2ecc71; color: white; font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 8px;">MASTERED</div>` : ''}
            <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 12px;">
              <div style="font-size: 28px; background: var(--light-lavender); width: 48px; height: 48px; display: flex; align-items: center; justify-content: center; border-radius: 12px;">${skill.icon}</div>
              <div>
                <h4 style="font-size: 16px; font-weight: 700; color: var(--dark-text); margin-bottom: 2px;">${skill.name}</h4>
                <span style="font-size: 12px; color: var(--gray-text); font-weight: 600;">Level ${skill.level} / 5 (${skill.count} recorded sessions)</span>
              </div>
            </div>
            <p style="font-size: 13px; color: var(--gray-text); margin-bottom: 16px; line-height: 1.4;">${skill.description}</p>

            <div style="margin-bottom: 14px;">
              <div style="display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; color: var(--gray-text); margin-bottom: 6px;">
                <span>Progression</span>
                <span>${skill.percent}%</span>
              </div>
              <div style="background: var(--light-lavender); height: 8px; border-radius: 4px; overflow: hidden;">
                <div style="background: var(--accent-blue); width: ${skill.percent}%; height: 100%; border-radius: 4px; transition: width 0.3s ease;"></div>
              </div>
            </div>

            <a href="${skill.targetRoute}" class="btn btn-sm btn-secondary" style="width: 100%; text-align: center; text-decoration: none; display: block;">Train Skill Branch</a>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
