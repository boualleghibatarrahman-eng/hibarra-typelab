/**
 * HIBARRA TYPELAB — Lab C: My Documents Module
 * Local text extraction for TXT, PDF (PDF.js), and DOCX (Mammoth.js).
 */

import { HibarraDB } from './db.js';
import { TypingEngine } from './engine.js';
import * as pdfjsLib from 'pdfjs-dist/build/pdf';
import mammoth from 'mammoth';

// Configure PDF.js worker via cdn
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

export async function renderDocuments(container) {
  const savedDocs = await HibarraDB.getUserDocuments();

  container.innerHTML = `
    <div class="card" style="margin-bottom: 24px;">
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 12px;">Lab C: My Documents</h3>
      <p style="color: var(--gray-text); font-size: 14px; margin-bottom: 20px;">
        Upload your own TXT, PDF, or DOCX documents. Text extraction happens entirely locally in your browser — no files or private data are ever uploaded to external servers.
      </p>

      <div style="border: 2px dashed var(--border-color); padding: 32px; border-radius: var(--radius-md); text-align: center; background: var(--light-lavender); margin-bottom: 24px;">
        <svg style="width: 48px; height: 48px; color: var(--gray-text); margin-bottom: 12px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 8px;">Upload Document (.txt, .pdf, .docx)</h4>
        <p style="color: var(--gray-text); font-size: 13px; margin-bottom: 16px;">Select a local document to extract text and begin practicing.</p>
        <input type="file" id="doc-file-input" accept=".txt,.pdf,.docx" style="display: none;" />
        <button class="btn btn-primary" id="browse-doc-btn">Browse Local Files</button>
      </div>

      <div id="extraction-status" style="display: none; padding: 12px; background: var(--soft-blue); border-radius: var(--radius-sm); font-size: 14px; margin-bottom: 20px;">
        Extracting text locally... Please wait.
      </div>
    </div>

    <!-- Saved Documents Library -->
    <div class="card" style="margin-bottom: 24px;">
      <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px;">Your Uploaded Document Library (${savedDocs.length})</h3>
      <div id="saved-docs-list">
        ${savedDocs.map(doc => `
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 14px; background: var(--white); border: 1px solid var(--border-color); border-radius: var(--radius-sm); margin-bottom: 10px;">
            <div>
              <strong style="font-size: 14px; display: block; color: var(--dark-text);">${escapeHtml(doc.name)}</strong>
              <small style="color: var(--gray-text); font-size: 12px;">${doc.wordCount} words • Uploaded ${new Date(doc.date).toLocaleDateString()}</small>
            </div>
            <div style="display: flex; gap: 10px;">
              <button class="btn btn-sm btn-primary practice-doc-btn" data-id="${doc.id}">Practice Typing</button>
              <button class="btn btn-sm btn-secondary delete-doc-btn" data-id="${doc.id}">Delete</button>
            </div>
          </div>
        `).join('') || '<p style="color: var(--gray-text); font-size: 13px;">No documents uploaded yet.</p>'}
      </div>
    </div>

    <div id="doc-workspace"></div>
  `;

  const fileInput = document.getElementById('doc-file-input');
  document.getElementById('browse-doc-btn').addEventListener('click', () => fileInput.click());

  fileInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const statusEl = document.getElementById('extraction-status');
    statusEl.style.display = 'block';
    statusEl.textContent = `Extracting text from ${file.name}...`;

    try {
      let extractedText = '';
      const ext = file.name.split('.').pop().toLowerCase();

      if (ext === 'txt') {
        extractedText = await file.text();
      } else if (ext === 'docx') {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        extractedText = result.value;
      } else if (ext === 'pdf') {
        const arrayBuffer = await file.arrayBuffer();
        const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
        const pdfDoc = await loadingTask.promise;
        let fullText = '';
        for (let i = 1; i <= pdfDoc.numPages; i++) {
          const page = await pdfDoc.getPage(i);
          const textContent = await page.getTextContent();
          const pageText = textContent.items.map(item => item.str).join(' ');
          fullText += pageText + '\n';
        }
        extractedText = fullText;
      }

      extractedText = extractedText.trim();

      // Check for scanned PDF / empty extraction
      if (!extractedText || extractedText.length < 15) {
        statusEl.style.display = 'block';
        statusEl.style.background = 'rgba(231, 76, 60, 0.15)';
        statusEl.style.color = 'var(--error-red)';
        statusEl.textContent = `Notice: The extracted text from "${file.name}" is empty or too short. If this is a scanned PDF, OCR is not supported in this version. Please use a text-based PDF or TXT/DOCX file.`;
        return;
      }

      const wordCount = extractedText.split(/\s+/).length;
      const docRecord = {
        name: file.name,
        text: extractedText,
        wordCount,
        date: new Date().toISOString()
      };

      await HibarraDB.addUserDocument(docRecord);
      statusEl.style.display = 'none';
      renderDocuments(container);

    } catch (err) {
      console.error('Document extraction error:', err);
      statusEl.style.display = 'block';
      statusEl.style.background = 'rgba(231, 76, 60, 0.15)';
      statusEl.style.color = 'var(--error-red)';
      statusEl.textContent = `Error extracting document: ${err.message}`;
    }
  });

  // Practice button handlers
  document.querySelectorAll('.practice-doc-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const id = parseInt(e.target.getAttribute('data-id'), 10);
      const docs = await HibarraDB.getUserDocuments();
      const doc = docs.find(d => d.id === id);
      if (doc) {
        launchDocumentPreviewAndPractice(container, doc);
      }
    });
  });

  // Delete button handlers
  document.querySelectorAll('.delete-doc-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const id = parseInt(e.target.getAttribute('data-id'), 10);
      await HibarraDB.deleteUserDocument(id);
      renderDocuments(container);
    });
  });
}

function launchDocumentPreviewAndPractice(container, doc) {
  const workspace = document.getElementById('doc-workspace');
  workspace.style.display = 'block';

  workspace.innerHTML = `
    <div class="card" style="border: 2px solid var(--baby-blue);">
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 12px;">Document Preview: ${escapeHtml(doc.name)}</h3>
      <p style="color: var(--gray-text); font-size: 13px; margin-bottom: 16px;">Original Word Count: ${doc.wordCount} words</p>

      <!-- Preview Box -->
      <div style="background: var(--light-lavender); padding: 16px; border-radius: var(--radius-sm); font-family: var(--font-mono); font-size: 14px; max-height: 150px; overflow-y: auto; margin-bottom: 20px; white-space: pre-wrap;">
        ${escapeHtml(doc.text.substring(0, 800))}...
      </div>

      <div class="grid-2" style="margin-bottom: 20px;">
        <div>
          <label style="display:block; font-size: 13px; font-weight: 600; margin-bottom: 6px; color: var(--gray-text);">Session Duration</label>
          <select id="doc-duration" style="width: 100%; padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); background: var(--white); font-weight: 600;">
            <option value="60">1 Minute</option>
            <option value="180">3 Minutes</option>
            <option value="300">5 Minutes</option>
            <option value="600">10 Minutes</option>
            <option value="0">Untimed (Full Text)</option>
          </select>
        </div>
        <div>
          <label style="display:block; font-size: 13px; font-weight: 600; margin-bottom: 6px; color: var(--gray-text);">Text Selection</label>
          <select id="doc-range" style="width: 100%; padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); background: var(--white); font-weight: 600;">
            <option value="full">Entire Document</option>
            <option value="snippet">First 500 Characters (Quick Session)</option>
          </select>
        </div>
      </div>

      <div style="display: flex; gap: 12px;">
        <button class="btn btn-primary" id="start-doc-practice">Start Typing Practice</button>
        <button class="btn btn-secondary" id="cancel-doc-practice">Cancel</button>
      </div>
    </div>
  `;

  document.getElementById('cancel-doc-practice').addEventListener('click', () => {
    workspace.innerHTML = '';
  });

  document.getElementById('start-doc-practice').addEventListener('click', () => {
    const duration = parseInt(document.getElementById('doc-duration').value, 10);
    const range = document.getElementById('doc-range').value;
    let textToType = doc.text;
    if (range === 'snippet' && textToType.length > 500) {
      textToType = textToType.substring(0, 500);
    }

    startDocumentTypingSession(container, doc.name, textToType, duration);
  });
}

function startDocumentTypingSession(container, docName, text, duration) {
  const workspace = document.getElementById('doc-workspace');
  const engine = new TypingEngine({ text, duration: duration > 0 ? duration : 99999 });

  workspace.innerHTML = `
    <div class="card" style="border: 2px solid var(--baby-blue);">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h4 style="font-size: 16px; font-weight: 700; color: var(--dark-text);">Practicing: ${escapeHtml(docName)}</h4>
        <div style="display: flex; gap: 24px; font-weight: 700; font-size: 15px;">
          <span>WPM: <span id="doc-wpm">0</span></span>
          <span>Accuracy: <span id="doc-acc" style="color: var(--success-green);">100</span>%</span>
          <span>Time: <span id="doc-timer">${duration > 0 ? duration : '∞'}</span>s</span>
        </div>
      </div>

      <div id="doc-display-box" style="font-family: var(--font-mono); font-size: 18px; line-height: 2; padding: 24px; background: var(--light-lavender); border-radius: var(--radius-sm); margin-bottom: 20px; min-height: 140px; max-height: 220px; overflow-y: auto; user-select: none;">
        ${engine.graphemes.map((char, i) => `<span id="dg-${i}" style="color: #6b7c93;">${char === ' ' ? '&nbsp;' : char}</span>`).join('')}
      </div>

      <input type="text" id="doc-hidden-input" autocomplete="off" autocapitalize="off" spellcheck="false" style="opacity: 0; position: absolute; pointer-events: none;" autofocus />

      <div style="text-align: center; color: var(--gray-text); font-size: 13px;">
        Type the document text above. Mistakes are highlighted in red.
      </div>
    </div>
  `;

  const input = document.getElementById('doc-hidden-input');
  const wpmEl = document.getElementById('doc-wpm');
  const accEl = document.getElementById('doc-acc');
  const timerEl = document.getElementById('doc-timer');

  input.focus();

  engine.onTick = (state) => {
    wpmEl.textContent = state.wpm;
    accEl.textContent = state.accuracy;
    if (duration > 0) {
      timerEl.textContent = Math.max(0, duration - state.timeElapsed);
    } else {
      timerEl.textContent = state.timeElapsed;
    }
  };

  engine.onComplete = async (results) => {
    const completedWordCount = Math.round(results.correctChars / 5);
    const completionPercentage = Math.round((engine.currentIndex / engine.graphemes.length) * 100);

    await HibarraDB.addSession({
      category: 'my-documents',
      documentName: docName,
      language: 'en',
      wpm: results.wpm,
      accuracy: results.accuracy,
      duration: results.timeElapsed,
      correctChars: results.correctChars,
      incorrectChars: results.incorrectChars
    });

    workspace.innerHTML = `
      <div class="card" style="padding: 32px;">
        <h3 style="font-size: 22px; margin-bottom: 16px; color: var(--dark-text);">Document Practice Report</h3>
        <div class="grid-3" style="margin-bottom: 24px;">
          <div class="stat-card"><span class="stat-title">WPM</span><span class="stat-value">${results.wpm}</span></div>
          <div class="stat-card"><span class="stat-title">Accuracy</span><span class="stat-value">${results.accuracy}%</span></div>
          <div class="stat-card"><span class="stat-title">Completion</span><span class="stat-value">${completionPercentage}%</span></div>
        </div>

        <div style="background: var(--light-lavender); padding: 20px; border-radius: var(--radius-sm); margin-bottom: 20px;">
          <p style="font-size: 14px; margin-bottom: 8px;"><strong>Document Name:</strong> ${escapeHtml(docName)}</p>
          <p style="font-size: 14px; margin-bottom: 8px;"><strong>Time Spent:</strong> ${results.timeElapsed} seconds</p>
          <p style="font-size: 14px; margin-bottom: 8px;"><strong>Completed Words:</strong> ${completedWordCount} words</p>
          <p style="font-size: 14px; margin-bottom: 8px;"><strong>Errors / Incorrect Chars:</strong> ${results.incorrectChars}</p>
          <p style="font-size: 14px;"><strong>Missed Chars:</strong> ${results.missedChars}</p>
        </div>

        <button class="btn btn-primary" onclick="window.location.reload()">Back to My Documents</button>
      </div>
    `;
  };

  document.addEventListener('keydown', (e) => {
    if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Enter') {
      const charTyped = e.key === 'Enter' ? '\n' : (e.key === 'Backspace' ? 'Backspace' : e.key);
      const state = engine.handleInput(charTyped);
      wpmEl.textContent = state.wpm;
      accEl.textContent = state.accuracy;

      const idx = engine.currentIndex;
      for (let i = 0; i < engine.graphemes.length; i++) {
        const span = document.getElementById(`dg-${i}`);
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
