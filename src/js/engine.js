/**
 * HIBARRA TYPELAB — Core Typing Engine
 * Unicode grapheme-safe comparison, timer accuracy, WPM & accuracy algorithms.
 */

export class TypingEngine {
  constructor(options = {}) {
    this.text = options.text || '';
    this.language = options.language || 'en';
    this.isRTL = this.language === 'arabic' || this.language === 'ar';
    this.duration = options.duration || 60; // seconds

    this.currentIndex = 0;
    this.startTime = null;
    this.endTime = null;
    this.timerInterval = null;
    this.timeElapsed = 0;
    this.isStarted = false;
    this.isPaused = false;
    this.isFinished = false;

    this.correctChars = 0;
    this.incorrectChars = 0;
    this.extraChars = 0;
    this.missedChars = 0;
    this.backspaces = 0;
    this.errorsMap = {};

    // Segmenter for Unicode graphemes if supported
    this.segmenter = typeof Intl !== 'undefined' && Intl.Segmenter
      ? new Intl.Segmenter(this.language === 'ar' ? 'ar' : 'en', { granularity: 'grapheme' })
      : null;

    this.graphemes = this.segmenter
      ? Array.from(this.segmenter.segment(this.text), s => s.segment)
      : Array.from(this.text);

    this.typedHistory = []; // stores user inputs / actions
  }

  start() {
    if (this.isStarted && !this.isPaused) return;

    if (!this.isStarted) {
      this.isStarted = true;
      this.startTime = Date.now();
    } else if (this.isPaused) {
      // Adjust start time for pause duration
      const pauseDuration = Date.now() - this.pauseStartTime;
      this.startTime += pauseDuration;
      this.isPaused = false;
    }

    if (this.timerInterval) clearInterval(this.timerInterval);

    this.timerInterval = setInterval(() => {
      if (!this.isPaused && this.isStarted && !this.isFinished) {
        this.timeElapsed = Math.floor((Date.now() - this.startTime) / 1000);
        if (this.duration > 0 && this.timeElapsed >= this.duration) {
          this.finish();
        }
        if (this.onTick) {
          this.onTick({
            timeElapsed: this.timeElapsed,
            timeRemaining: Math.max(0, this.duration - this.timeElapsed),
            wpm: this.calculateWPM(),
            accuracy: this.calculateAccuracy()
          });
        }
      }
    }, 200);
  }

  pause() {
    if (!this.isStarted || this.isFinished || this.isPaused) return;
    this.isPaused = true;
    this.pauseStartTime = Date.now();
    if (this.timerInterval) clearInterval(this.timerInterval);
  }

  resume() {
    if (!this.isPaused) return;
    this.start();
  }

  finish() {
    if (this.isFinished) return;
    this.isFinished = true;
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.endTime = Date.now();

    const results = this.getResults();
    if (this.onComplete) {
      this.onComplete(results);
    }
    return results;
  }

  handleInput(inputChar) {
    if (this.isFinished) return;
    if (!this.isStarted) {
      this.start();
    }

    const targetChar = this.graphemes[this.currentIndex];

    if (inputChar === 'Backspace') {
      this.backspaces++;
      if (this.currentIndex > 0) {
        this.currentIndex--;
        this.typedHistory.pop();
      }
      return this.getState();
    }

    if (!targetChar) {
      // Extra characters typed beyond text length
      this.extraChars++;
      this.typedHistory.push({ char: inputChar, correct: false, extra: true });
      this.currentIndex++;
      return this.getState();
    }

    const isCorrect = inputChar === targetChar;
    if (isCorrect) {
      this.correctChars++;
    } else {
      this.incorrectChars++;
      // Track error by character
      this.errorsMap[targetChar] = (this.errorsMap[targetChar] || 0) + 1;
    }

    this.typedHistory.push({ char: inputChar, target: targetChar, correct: isCorrect });
    this.currentIndex++;

    if (this.currentIndex >= this.graphemes.length) {
      this.finish();
    }

    return this.getState();
  }

  calculateWPM() {
    const minutes = Math.max((Date.now() - (this.startTime || Date.now())) / 60000, 0.001);
    // Standard WPM formula: (correct characters / 5) / minutes
    const grossWPM = (this.correctChars / 5) / minutes;
    return Math.max(0, Math.round(grossWPM));
  }

  calculateAccuracy() {
    const totalTyped = this.correctChars + this.incorrectChars;
    if (totalTyped === 0) return 100;
    const accuracy = (this.correctChars / totalTyped) * 100;
    return Math.max(0, Math.min(100, Math.round(accuracy * 10) / 10));
  }

  getResults() {
    const durationMinutes = Math.max((this.endTime ? this.endTime - (this.startTime || this.endTime) : Date.now() - (this.startTime || Date.now())) / 60000, 0.001);
    const wpm = this.calculateWPM();
    const accuracy = this.calculateAccuracy();

    return {
      wpm,
      accuracy,
      correctChars: this.correctChars,
      incorrectChars: this.incorrectChars,
      extraChars: this.extraChars,
      missedChars: Math.max(0, this.graphemes.length - this.currentIndex),
      backspaces: this.backspaces,
      timeElapsed: this.timeElapsed,
      errorsMap: this.errorsMap,
      completionRate: Math.round((this.currentIndex / this.graphemes.length) * 100)
    };
  }

  getState() {
    return {
      currentIndex: this.currentIndex,
      wpm: this.calculateWPM(),
      accuracy: this.calculateAccuracy(),
      timeElapsed: this.timeElapsed,
      isFinished: this.isFinished
    };
  }
}
