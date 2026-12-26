/**
 * HIBARRA TYPELAB — IndexedDB Storage Layer & Preferences (Version 5 - Phase 1 Advanced)
 */

const DB_NAME = 'HibarraTypelabDB';
const DB_VERSION = 7;

export class HibarraDB {
  static open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);

      request.onupgradeneeded = (event) => {
        const db = event.target.result;

        if (!db.objectStoreNames.contains('sessions')) {
          const sessionStore = db.createObjectStore('sessions', { keyPath: 'id', autoIncrement: true });
          sessionStore.createIndex('date', 'date', { unique: false });
          sessionStore.createIndex('category', 'category', { unique: false });
          sessionStore.createIndex('language', 'language', { unique: false });
        }

        if (!db.objectStoreNames.contains('user_profile')) {
          db.createObjectStore('user_profile', { keyPath: 'key' });
        }

        if (!db.objectStoreNames.contains('mistakes')) {
          db.createObjectStore('mistakes', { keyPath: 'char' });
        }

        if (!db.objectStoreNames.contains('custom_texts')) {
          db.createObjectStore('custom_texts', { keyPath: 'id', autoIncrement: true });
        }

        if (!db.objectStoreNames.contains('code_exercises')) {
          db.createObjectStore('code_exercises', { keyPath: 'id', autoIncrement: true });
        }

        if (!db.objectStoreNames.contains('user_documents')) {
          db.createObjectStore('user_documents', { keyPath: 'id', autoIncrement: true });
        }

        if (!db.objectStoreNames.contains('assessments')) {
          db.createObjectStore('assessments', { keyPath: 'id', autoIncrement: true });
        }

        if (!db.objectStoreNames.contains('achievements')) {
          db.createObjectStore('achievements', { keyPath: 'id' });
        }

        // Phase 1: Spaced Repetition & Drill Items
        if (!db.objectStoreNames.contains('spaced_repetition')) {
          const srStore = db.createObjectStore('spaced_repetition', { keyPath: 'id', autoIncrement: true });
          srStore.createIndex('nextReview', 'nextReview', { unique: false });
        }

        // Phase 2: Benchmark System
        if (!db.objectStoreNames.contains('benchmarks')) {
          const benchStore = db.createObjectStore('benchmarks', { keyPath: 'id', autoIncrement: true });
          benchStore.createIndex('date', 'date', { unique: false });
          benchStore.createIndex('testType', 'testType', { unique: false });
        }

        // Phase 4: Personal Workspace & Learning Intelligence
        if (!db.objectStoreNames.contains('goals')) {
          db.createObjectStore('goals', { keyPath: 'id', autoIncrement: true });
        }
        if (!db.objectStoreNames.contains('journal_entries')) {
          db.createObjectStore('journal_entries', { keyPath: 'id', autoIncrement: true });
        }
        if (!db.objectStoreNames.contains('curriculum_plans')) {
          db.createObjectStore('curriculum_plans', { keyPath: 'id', autoIncrement: true });
        }
        if (!db.objectStoreNames.contains('milestones')) {
          db.createObjectStore('milestones', { keyPath: 'id', autoIncrement: true });
        }
      };
    });
  }

  static async getProfile() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('user_profile', 'readonly');
      const store = transaction.objectStore('user_profile');
      const request = store.get('profile');

      request.onsuccess = () => {
        if (!request.result) {
          const defaultProfile = {
            key: 'profile',
            name: 'Typist',
            currentLevel: 'The Beginner',
            currentWPM: 0,
            currentDay: 1,
            startDate: new Date().toISOString(),
            baselineCompleted: false,
            baselineMetrics: null,
            streak: 0,
            layout: 'qwerty'
          };
          this.saveProfile(defaultProfile).then(() => resolve(defaultProfile));
        } else {
          resolve(request.result);
        }
      };
      request.onerror = () => reject(request.error);
    });
  }

  static async saveProfile(profile) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('user_profile', 'readwrite');
      const store = transaction.objectStore('user_profile');
      const request = store.put(profile);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async addSession(sessionData) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('sessions', 'readwrite');
      const store = transaction.objectStore('sessions');
      const record = {
        ...sessionData,
        date: sessionData.date || new Date().toISOString()
      };
      const request = store.add(record);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async getAllSessions() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('sessions', 'readonly');
      const store = transaction.objectStore('sessions');
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async getCustomTexts() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('custom_texts', 'readonly');
      const store = transaction.objectStore('custom_texts');
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async addCustomText(textObj) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('custom_texts', 'readwrite');
      const store = transaction.objectStore('custom_texts');
      const request = store.add(textObj);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async deleteCustomText(id) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('custom_texts', 'readwrite');
      const store = transaction.objectStore('custom_texts');
      const request = store.delete(id);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async getUserDocuments() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('user_documents', 'readonly');
      const store = transaction.objectStore('user_documents');
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async addUserDocument(docObj) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('user_documents', 'readwrite');
      const store = transaction.objectStore('user_documents');
      const request = store.add(docObj);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async deleteUserDocument(id) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('user_documents', 'readwrite');
      const store = transaction.objectStore('user_documents');
      const request = store.delete(id);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async saveAssessment(assessment) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('assessments', 'readwrite');
      const store = transaction.objectStore('assessments');
      const request = store.add({ ...assessment, date: new Date().toISOString() });
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async getAssessments() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('assessments', 'readonly');
      const store = transaction.objectStore('assessments');
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Spaced Repetition items
  static async getSpacedItems() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('spaced_repetition', 'readonly');
      const store = transaction.objectStore('spaced_repetition');
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async saveSpacedItem(item) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('spaced_repetition', 'readwrite');
      const store = transaction.objectStore('spaced_repetition');
      const request = store.put(item);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Phase 2: Benchmark System
  static async addBenchmark(benchmark) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('benchmarks', 'readwrite');
      const store = transaction.objectStore('benchmarks');
      const request = store.add({ ...benchmark, date: new Date().toISOString() });
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async getBenchmarks() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('benchmarks', 'readonly');
      const store = transaction.objectStore('benchmarks');
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Phase 4: Goals, Journal, Curriculum, Milestones
  static async getGoals() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('goals', 'readonly');
      const store = transaction.objectStore('goals');
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async saveGoal(goal) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('goals', 'readwrite');
      const store = transaction.objectStore('goals');
      const request = store.put(goal);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async deleteGoal(id) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('goals', 'readwrite');
      const store = transaction.objectStore('goals');
      const request = store.delete(id);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async getJournalEntries() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('journal_entries', 'readonly');
      const store = transaction.objectStore('journal_entries');
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async saveJournalEntry(entry) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('journal_entries', 'readwrite');
      const store = transaction.objectStore('journal_entries');
      const request = store.put({ ...entry, date: entry.date || new Date().toISOString() });
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async deleteJournalEntry(id) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('journal_entries', 'readwrite');
      const store = transaction.objectStore('journal_entries');
      const request = store.delete(id);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async getCurriculumPlans() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('curriculum_plans', 'readonly');
      const store = transaction.objectStore('curriculum_plans');
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async saveCurriculumPlan(plan) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('curriculum_plans', 'readwrite');
      const store = transaction.objectStore('curriculum_plans');
      const request = store.put(plan);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async getMilestones() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('milestones', 'readonly');
      const store = transaction.objectStore('milestones');
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static async saveMilestone(milestone) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('milestones', 'readwrite');
      const store = transaction.objectStore('milestones');
      const request = store.put({ ...milestone, date: milestone.date || new Date().toISOString() });
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static getPreferences() {
    const defaultPrefs = {
      layout: 'qwerty',
      language: 'en',
      theme: 'light',
      soundEnabled: true,
      defaultDuration: 60
    };
    try {
      const stored = localStorage.getItem('hibarra_prefs');
      return stored ? { ...defaultPrefs, ...JSON.parse(stored) } : defaultPrefs;
    } catch (e) {
      return defaultPrefs;
    }
  }

  static savePreferences(prefs) {
    try {
      const current = this.getPreferences();
      const updated = { ...current, ...prefs };
      localStorage.setItem('hibarra_prefs', JSON.stringify(updated));
      return true;
    } catch (e) {
      return false;
    }
  }

  static async exportData() {
    const db = await this.open();
    const exportObj = {
      version: DB_VERSION,
      exportDate: new Date().toISOString(),
      preferences: this.getPreferences(),
      sessions: await this.getAllSessions(),
      profile: await this.getProfile(),
      customTexts: await this.getCustomTexts(),
      userDocuments: await this.getUserDocuments(),
      assessments: await this.getAssessments(),
      spacedRepetition: await this.getSpacedItems()
    };
    return JSON.stringify(exportObj, null, 2);
  }

  static async importData(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (!data.sessions || !data.profile) {
        throw new Error('Invalid backup format.');
      }
      const db = await this.open();

      await new Promise((resolve, reject) => {
        const tx = db.transaction('user_profile', 'readwrite');
        tx.objectStore('user_profile').put(data.profile);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });

      if (data.sessions.length > 0) {
        await new Promise((resolve, reject) => {
          const tx = db.transaction('sessions', 'readwrite');
          const store = tx.objectStore('sessions');
          data.sessions.forEach(s => store.put(s));
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
        });
      }

      if (data.assessments && data.assessments.length > 0) {
        await new Promise((resolve, reject) => {
          const tx = db.transaction('assessments', 'readwrite');
          const store = tx.objectStore('assessments');
          data.assessments.forEach(a => store.put(a));
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
        });
      }

      if (data.preferences) {
        localStorage.setItem('hibarra_prefs', JSON.stringify(data.preferences));
      }

      return true;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  }
}
