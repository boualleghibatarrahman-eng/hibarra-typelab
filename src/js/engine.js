/**
 * HIBARRA TYPELAB — Core Typing Engine (Upgraded with Telemetry for Phase 1)
 */

// Finger mapping for QWERTY layout
const FINGER_MAP_QWERTY = {
  '1': 'Left Pinky', 'q': 'Left Pinky', 'a': 'Left Pinky', 'z': 'Left Pinky',
  '2': 'Left Ring', 'w': 'Left Ring', 's': 'Left Ring', 'x': 'Left Ring',
  '3': 'Left Middle', 'e': 'Left Middle', 'd': 'Left Middle', 'c': 'Left Middle',
  '4': 'Left Index', 'r': 'Left Index', 'f': 'Left Index', 'v': 'Left Index',
  '5': 'Left Index', 't': 'Left Index', 'g': 'Left Index', 'b': 'Left Index',
  '6': 'Right Index', 'y': 'Right Index', 'h': 'Right Index', 'n': 'Right Index',
  '7': 'Right Index', 'u': 'Right Index', 'j': 'Right Index', 'm': 'Right Index',
  '8': 'Right Middle', 'i': 'Right Middle', 'k': 'Right Middle', ',': 'Right Middle',
  '9': 'Right Ring', 'o': 'Right Ring', 'l': 'Right Ring', '.': 'Right Ring',
  '0': 'Right Pinky', 'p': 'Right Pinky', ';': 'Right Pinky', '/': 'Right Pinky',
  ' ': 'Thumbs'
};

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

    // Telemetry for Typing DNA
    this.keystrokeTelemetry = [];
    this.lastKeystrokeTime = null;
    this.pausesCount = 0;
    this.flightTimes = [];
    this.fingerStats = {
      'Left Pinky': { correct: 0, errors: 0 },
      'Left Ring': { correct: 0, errors: 0 },
      'Left Middle': { correct: 0, errors: 0 },
      'Left Index': { correct: 0, errors: 0 },
      'Right Index': { correct: 0, errors: 0 },
      'Right Middle': { correct: 0, errors: 0 },
      'Right Ring': { correct: 0, errors: 0 },
      'Right Pinky': { correct: 0, errors: 0 },
      'Thumbs': { correct: 0, errors: 0 },
      'Unknown': { correct: 0, errors: 0 }
    };

    this.segmenter = typeof Intl !== 'undefined' && Intl.Segmenter
      ? new Intl.Segmenter(this.language === 'ar' ? 'ar' : 'en', { granularity: 'grapheme' })
      : null;

    this.graphemes = this.segmenter
      ? Array.from(this.segmenter.segment(this.text), s => s.segment)
      : Array.from(this.text);

    this.typedHistory = [];
  }

  start() {
    if (this.isStarted && !this.isPaused) return;

    const now = Date.now();
    if (!this.isStarted) {
      this.isStarted = true;
      this.startTime = now;
      this.lastKeystrokeTime = now;
    } else if (this.isPaused) {
      const pauseDuration = now - this.pauseStartTime;
      this.startTime += pauseDuration;
      this.lastKeystrokeTime = now;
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

    const now = Date.now();
    const flightTime = this.lastKeystrokeTime ? now - this.lastKeystrokeTime : 0;
    if (flightTime > 1000) {
      this.pausesCount++;
    }
    if (flightTime > 0 && flightTime < 2000) {
      this.flightTimes.push(flightTime);
    }
    this.lastKeystrokeTime = now;

    const targetChar = this.graphemes[this.currentIndex];
    const finger = FINGER_MAP_QWERTY[inputChar.toLowerCase()] || 'Unknown';

    if (inputChar === 'Backspace') {
      this.backspaces++;
      if (this.currentIndex > 0) {
        this.currentIndex--;
        this.typedHistory.pop();
      }
      return this.getState();
    }

    if (!targetChar) {
      this.extraChars++;
      this.typedHistory.push({ char: inputChar, correct: false, extra: true });
      this.currentIndex++;
      return this.getState();
    }

    const isCorrect = inputChar === targetChar;
    if (isCorrect) {
      this.correctChars++;
      this.fingerStats[finger].correct++;
    } else {
      this.incorrectChars++;
      this.errorsMap[targetChar] = (this.errorsMap[targetChar] || 0) + 1;
      this.fingerStats[finger].errors++;
    }

    this.keystrokeTelemetry.push({
      char: inputChar,
      target: targetChar,
      correct: isCorrect,
      flightTime,
      finger
    });

    this.typedHistory.push({ char: inputChar, target: targetChar, correct: isCorrect });
    this.currentIndex++;

    if (this.currentIndex >= this.graphemes.length) {
      this.finish();
    }

    return this.getState();
  }

  calculateWPM() {
    const minutes = Math.max((Date.now() - (this.startTime || Date.now())) / 60000, 0.001);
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
    const avgFlightTime = this.flightTimes.length > 0
      ? Math.round(this.flightTimes.reduce((a, b) => a + b, 0) / this.flightTimes.length)
      : 0;

    return {
      wpm: this.calculateWPM(),
      accuracy: this.calculateAccuracy(),
      correctChars: this.correctChars,
      incorrectChars: this.incorrectChars,
      extraChars: this.extraChars,
      missedChars: Math.max(0, this.graphemes.length - this.currentIndex),
      backspaces: this.backspaces,
      timeElapsed: this.timeElapsed,
      errorsMap: this.errorsMap,
      completionRate: Math.round((this.currentIndex / this.graphemes.length) * 100),
      telemetry: {
        hasTelemetry: true,
        pausesCount: this.pausesCount,
        avgFlightTime,
        fingerStats: this.fingerStats,
        keystrokeCount: this.keystrokeTelemetry.length
      }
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
