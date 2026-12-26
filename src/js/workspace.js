/**
 * HIBARRA TYPELAB — Personal Workspace & Customization (Phase 4)
 */

const DEFAULT_WORKSPACE_PREFS = {
  defaultView: 'dashboard',
  density: 'comfortable',
  showQuickStats: true,
  showCharts: true,
  showSkillTreeWidget: true,
  showDailyTarget: true
};

export class WorkspaceManager {
  static getWorkspacePrefs() {
    try {
      const stored = localStorage.getItem('hibarra_workspace_prefs');
      return stored ? { ...DEFAULT_WORKSPACE_PREFS, ...JSON.parse(stored) } : DEFAULT_WORKSPACE_PREFS;
    } catch (e) {
      return DEFAULT_WORKSPACE_PREFS;
    }
  }

  static saveWorkspacePrefs(prefs) {
    try {
      const current = this.getWorkspacePrefs();
      const updated = { ...current, ...prefs };
      localStorage.setItem('hibarra_workspace_prefs', JSON.stringify(updated));
      return true;
    } catch (e) {
      return false;
    }
  }

  static resetWorkspacePrefs() {
    localStorage.setItem('hibarra_workspace_prefs', JSON.stringify(DEFAULT_WORKSPACE_PREFS));
    return DEFAULT_WORKSPACE_PREFS;
  }
}

export function renderWorkspaceSettings(container) {
  const prefs = WorkspaceManager.getWorkspacePrefs();

  container.innerHTML = `
    <div class="card" style="margin-bottom: 24px;">
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">Personal Workspace & Dashboard Customization</h3>
      <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 20px;">
        Customize your dashboard widget visibility, UI density, and default application landing view. All preferences are persisted locally offline.
      </p>

      <form id="workspace-form" style="display: flex; flex-direction: column; gap: 20px; max-width: 600px;">
        <div style="display: flex; flex-direction: column; gap: 6px;">
          <label style="font-weight: 600; font-size: 14px;">Default Landing View</label>
          <select id="default-view-select" style="padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); font-family: inherit; font-size: 14px;">
            <option value="dashboard" ${prefs.defaultView === 'dashboard' ? 'selected' : ''}>Dashboard</option>
            <option value="typing-dna" ${prefs.defaultView === 'typing-dna' ? 'selected' : ''}>Typing DNA & Intelligence</option>
            <option value="skill-tree" ${prefs.defaultView === 'skill-tree' ? 'selected' : ''}>Interactive Skill Tree</option>
            <option value="advanced-analytics" ${prefs.defaultView === 'advanced-analytics' ? 'selected' : ''}>Advanced Analytics & Forecast</option>
            <option value="learning-intelligence" ${prefs.defaultView === 'learning-intelligence' ? 'selected' : ''}>Learning Intelligence Hub</option>
          </select>
        </div>

        <div style="display: flex; flex-direction: column; gap: 6px;">
          <label style="font-weight: 600; font-size: 14px;">Interface Density</label>
          <select id="density-select" style="padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); font-family: inherit; font-size: 14px;">
            <option value="comfortable" ${prefs.density === 'comfortable' ? 'selected' : ''}>Comfortable (Standard)</option>
            <option value="compact" ${prefs.density === 'compact' ? 'selected' : ''}>Compact (High Information Density)</option>
          </select>
        </div>

        <div style="border-top: 1px solid var(--border-color); paddingTop: 16px;">
          <h4 style="font-size: 15px; font-weight: 700; margin-bottom: 12px;">Dashboard Widget Toggles</h4>
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <label style="display: flex; align-items: center; gap: 10px; font-size: 14px; cursor: pointer;">
              <input type="checkbox" id="toggle-quick-stats" ${prefs.showQuickStats ? 'checked' : ''} />
              Show Quick Statistics Cards
            </label>
            <label style="display: flex; align-items: center; gap: 10px; font-size: 14px; cursor: pointer;">
              <input type="checkbox" id="toggle-charts" ${prefs.showCharts ? 'checked' : ''} />
              Show Performance Trend Charts
            </label>
            <label style="display: flex; align-items: center; gap: 10px; font-size: 14px; cursor: pointer;">
              <input type="checkbox" id="toggle-skill-tree" ${prefs.showSkillTreeWidget ? 'checked' : ''} />
              Show Skill Tree Summary Widget
            </label>
            <label style="display: flex; align-items: center; gap: 10px; font-size: 14px; cursor: pointer;">
              <input type="checkbox" id="toggle-daily-target" ${prefs.showDailyTarget ? 'checked' : ''} />
              Show Daily Evolution Target
            </label>
          </div>
        </div>

        <div style="display: flex; gap: 12px; margin-top: 10px;">
          <button type="submit" class="btn btn-primary">Save Workspace Preferences</button>
          <button type="button" class="btn btn-secondary" id="reset-workspace-btn" style="border-color: var(--error-red); color: var(--error-red);">Reset to Defaults</button>
        </div>
      </form>
    </div>
  `;

  document.getElementById('workspace-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const updated = {
      defaultView: document.getElementById('default-view-select').value,
      density: document.getElementById('density-select').value,
      showQuickStats: document.getElementById('toggle-quick-stats').checked,
      showCharts: document.getElementById('toggle-charts').checked,
      showSkillTreeWidget: document.getElementById('toggle-skill-tree').checked,
      showDailyTarget: document.getElementById('toggle-daily-target').checked
    };
    WorkspaceManager.saveWorkspacePrefs(updated);
    alert('Workspace preferences saved successfully!');
  });

  document.getElementById('reset-workspace-btn').addEventListener('click', () => {
    if (confirm('Reset workspace preferences to factory defaults?')) {
      WorkspaceManager.resetWorkspacePrefs();
      renderWorkspaceSettings(container);
      alert('Workspace preferences reset.');
    }
  });
}
