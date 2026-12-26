/**
 * HIBARRA TYPELAB — IndexedDB Storage Layer & Preferences (Updated for Phase 3 - Documents)
 */

const DB_NAME = 'HibarraTypelabDB';
const DB_VERSION = 3;

export class HibarraDB {
  static open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);

      request.onupgradeneeded = (event) => {
        const db = event.target.result;

        // Sessions store
        if (!db.objectStoreNames.contains('sessions')) {
          const sessionStore = db.createObjectStore('sessions', { keyPath: 'id', autoIncrement: true });
          sessionStore.createIndex('date', 'date', { unique: false });
          sessionStore.createIndex('category', 'category', { unique: false });
          sessionStore.createIndex('language', 'language', { unique: false });
        }

        // User Profile store
        if (!db.objectStoreNames.contains('user_profile')) {
          db.createObjectStore('user_profile', { keyPath: 'key' });
        }

        // Mistakes / Heatmap store
        if (!db.objectStoreNames.contains('mistakes')) {
          const mistakeStore = db.createObjectStore('mistakes', { keyPath: 'char' });
          mistakeStore.createIndex('count', 'count', { unique: false });
        }

        // Custom Texts store
        if (!db.objectStoreNames.contains('custom_texts')) {
          const textStore = db.createObjectStore('custom_texts', { keyPath: 'id', autoIncrement: true });
          textStore.createIndex('title', 'title', { unique: false });
        }

        // Code Exercises store
        if (!db.objectStoreNames.contains('code_exercises')) {
          db.createObjectStore('code_exercises', { keyPath: 'id', autoIncrement: true });
        }

        // User Documents store (Lab C)
        if (!db.objectStoreNames.contains('user_documents')) {
          const docStore = db.createObjectStore('user_documents', { keyPath: 'id', autoIncrement: true });
          docStore.createIndex('name', 'name', { unique: false });
        }

        // Achievements store
        if (!db.objectStoreNames.contains('achievements')) {
          db.createObjectStore('achievements', { keyPath: 'id' });
        }
      };
    });
  }

  // --- Profile & Stats ---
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
            currentDay: 1,
            startDate: new Date().toISOString(),
            baselineCompleted: false,
            baselineMetrics: null,
            streak: 0,
            lastActiveDate: null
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

  // --- Sessions ---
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

  // --- Custom Texts ---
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

  // --- User Documents (Lab C) ---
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

  // --- LocalStorage Preferences ---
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

  // --- JSON Export / Import Helpers ---
  static async exportData() {
    const db = await this.open();
    const exportObj = {
      version: DB_VERSION,
      exportDate: new Date().toISOString(),
      preferences: this.getPreferences(),
      sessions: await this.getAllSessions(),
      profile: await this.getProfile(),
      customTexts: await this.getCustomTexts(),
      userDocuments: await this.getUserDocuments()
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

      if (data.userDocuments && data.userDocuments.length > 0) {
        await new Promise((resolve, reject) => {
          const tx = db.transaction('user_documents', 'readwrite');
          const store = tx.objectStore('user_documents');
          data.userDocuments.forEach(d => store.put(d));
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
