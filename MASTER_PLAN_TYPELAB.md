New project to my claude omniroute: PROJECT: HIBARRA TYPELAB



Your 365-Day Typing Evolution



Act as a senior full-stack JavaScript developer, UI/UX designer, educational technology architect, and typing-training specialist.



Your task is to design and build a complete, functional, polished, offline-first web application called HIBARRA TYPELAB.



This is not a simple typing speed test. It is a comprehensive, personalized, year-long typing education and performance-tracking platform.



The application's purpose is to help the user develop two complementary skills:



1\. Touch Typing: learning to type correctly using all ten fingers without looking at the keyboard.

2\. Speed Typing: increasing typing speed while maintaining excellent accuracy, even if the user initially uses an unconventional typing technique.



The platform must support both learning paths simultaneously.



\---



1\. TECHNICAL REQUIREMENTS



Use:



\- HTML5

\- CSS3

\- Vanilla JavaScript (ES6+)

\- IndexedDB for persistent local storage.

\- LocalStorage only for lightweight preferences.

\- PDF.js for extracting text from PDF files.

\- Mammoth.js for extracting text from DOCX files.

\- Prism.js for programming syntax highlighting.

\- Chart.js for statistics and progress visualization.



Important technical requirements:



\- No mandatory backend.

\- No mandatory API keys.

\- No paid external services.

\- Offline-first architecture.

\- Responsive design.

\- All core features must work locally.

\- Data must persist after closing and reopening the browser.

\- Provide JSON backup and restore functionality.

\- Organize the code into clean, maintainable modules.

\- Handle errors gracefully.

\- Never use fake buttons or non-functional interface elements.



Do not depend on an AI API for the application's core functionality.



The application must be fully usable without an internet connection after its initial assets have been loaded. Implement a service worker and a manifest if the project structure permits it.



\---



2\. DESIGN IDENTITY



Create a sophisticated, elegant, minimalist visual identity.



Color palette:



\- Baby Blue: #B8DDF5

\- Soft Blue: #DCEEFF

\- Pastel Pink: #F5DDE8

\- White: #FFFFFF

\- Light Lavender: #EAE5F7

\- Dark Text: #34445A



Design direction:



\- Minimalist and premium.

\- Soft rounded cards.

\- Subtle shadows.

\- Generous whitespace.

\- Elegant typography.

\- Smooth transitions.

\- Gentle animations.

\- Beautiful charts.

\- Clear visual hierarchy.

\- No excessive gradients.

\- No visual clutter.



The application should feel like a premium personal learning environment, not a generic educational website.



Use a responsive sidebar on desktop and a suitable mobile navigation system.



Application name: HIBARRA TYPELAB



Tagline: YOUR 365-DAY TYPING EVOLUTION



Use English as the primary interface language, but prepare the architecture for Arabic and French localization.



Support RTL correctly when Arabic is selected.



\---



3\. MAIN DASHBOARD



Create an impressive dashboard containing:



\- Personalized welcome message.

\- Current learning level.

\- Current day of the 365-day journey.

\- Total practice sessions.

\- Total practice time.

\- Current average WPM.

\- Best WPM record.

\- Overall accuracy.

\- Weekly activity chart.

\- Annual progress visualization.

\- Daily training recommendation.

\- Continue Learning button.

\- Recent sessions.

\- Achievements.

\- Daily challenge.



Display real data from IndexedDB. Never hardcode fake statistics as actual user progress.



For a new user, show a welcoming empty state and encourage them to take the initial assessment.



\---



4\. THREE MAIN TRAINING LABS



LAB A: TEXT STUDIO



Create a rich text typing practice environment.



Allow users to choose:



Languages:



\- English

\- French

\- Arabic



Topics:



\- Literature and Arabic prose.

\- Philosophy.

\- Psychology.

\- Computer Science.

\- Technology.

\- History.

\- Science.

\- Academic writing.

\- Personal development.

\- Random texts.



Difficulty:



\- Beginner.

\- Intermediate.

\- Advanced.

\- Expert.



Session duration:



\- 30 seconds.

\- 1 minute.

\- 3 minutes.

\- 5 minutes.

\- 10 minutes.

\- Custom duration.



Requirements:



\- Display the reference text.

\- Provide a clean typing area.

\- Highlight correct characters in green.

\- Highlight incorrect characters in red.

\- Highlight missed characters appropriately.

\- Support backspace correction.

\- Provide a countdown timer.

\- Allow pause and restart.

\- Automatically calculate results.

\- Save every completed session.



Include a personal text library where users can save, categorize, edit, and repeat their favorite texts.



Provide a built-in collection of diverse, high-quality practice passages.



Do not use meaningless random character sequences as the primary learning material.



LAB B: CODE STUDIO



Create two dedicated programming environments.



C Programming



Provide progressive typing exercises covering:



\- Variables and data types.

\- Input and output.

\- Conditional statements.

\- Loops.

\- Arrays.

\- Strings.

\- Functions.

\- Pointers.

\- Structures.

\- File handling.

\- Algorithms.

\- Complete code snippets.



Python Programming



Provide exercises covering:



\- Variables.

\- Data types.

\- Operators.

\- Conditional statements.

\- Loops.

\- Lists and tuples.

\- Dictionaries.

\- Functions.

\- Classes.

\- File handling.

\- Algorithms.

\- Complete programs.



Requirements:



\- Syntax highlighting.

\- Accurate character comparison.

\- Special symbol tracking.

\- Parentheses and brackets tracking.

\- Indentation analysis.

\- Semicolon tracking for C.

\- Whitespace analysis.

\- Code-specific typing statistics.

\- Difficulty progression.

\- Custom code exercises.

\- Repeat previous exercises.



Distinguish between typing accuracy and actual program correctness. Do not claim code is executable or logically correct merely because it was copied accurately.



Include a programming symbol accuracy report.



LAB C: MY DOCUMENTS



Allow users to upload their own documents.



Supported formats:



\- TXT

\- PDF

\- DOCX



Workflow:



1\. Upload the document.

2\. Extract its text locally.

3\. Display a document preview.

4\. Allow the user to select the entire document or a specific section.

5\. Choose a time limit or an untimed practice session.

6\. Start typing.

7\. Compare the typed text against the original.

8\. Highlight mistakes.

9\. Generate a detailed report.

10\. Save the session.



Include:



\- Document name.

\- Original word count.

\- Completed word count.

\- Completion percentage.

\- Time spent.

\- WPM.

\- Accuracy.

\- Errors.

\- Missed words.



Handle scanned PDFs gracefully by explaining that OCR is not supported in the initial version.



Do not upload private documents to external servers.



\---



5\. TWO PARALLEL LEARNING PATHS



TOUCH TYPING ACADEMY



Build a structured course teaching proper ten-finger typing.



Include:



\- Keyboard anatomy.

\- Home row.

\- Upper row.

\- Bottom row.

\- Left-hand training.

\- Right-hand training.

\- Finger assignments.

\- Number row.

\- Special characters.

\- Capitalization.

\- Punctuation.

\- Complete words.

\- Sentences.

\- Paragraphs.



Create an interactive keyboard simulator.



Every key must visually indicate the finger responsible for pressing it.



Provide:



\- Finger placement diagrams.

\- Guided exercises.

\- Progressive lessons.

\- Blind typing challenges.

\- Finger-specific accuracy.

\- Key-specific error statistics.



Support AZERTY and QWERTY layouts.



Do not force the user to abandon their current typing technique immediately. Allow a separate learning path for developing proper touch typing.



SPEED TYPING ACADEMY



Focus on improving existing typing speed.



Include:



\- Short speed tests.

\- Long typing tests.

\- Accuracy challenges.

\- Timed exercises.

\- Endurance training.

\- Mixed punctuation exercises.

\- Random text challenges.



Track speed separately from accuracy.



Never reward speed increases achieved through severely reduced accuracy.



\---



6\. 365-DAY LEARNING JOURNEY



This is one of the most important features.



Create a complete annual learning system.



The learning roadmap consists of four phases:



Q1 — FOUNDATION (Months 1–3)



\- Finger placement.

\- Keyboard familiarity.

\- Touch typing fundamentals.

\- Basic speed development.



Q2 — ACCELERATION (Months 4–6)



\- Increasing WPM.

\- Improving accuracy.

\- Longer passages.

\- Language switching.



Q3 — PROGRAMMING (Months 7–9)



\- C programming typing.

\- Python programming typing.

\- Symbols and indentation.

\- Complex code snippets.



Q4 — MASTERY (Months 10–12)



\- Advanced typing challenges.

\- Long-duration tests.

\- Mixed-content exercises.

\- Final assessment.



Important:



The phases are suggested learning periods, not rigid deadlines.



Level advancement must depend on demonstrated performance rather than the calendar alone.



Allow the user to progress at their own pace.



Create eight progressive levels:



1\. The Beginner: 0–15 WPM.

2\. The Explorer: 15–25 WPM.

3\. The Learner: 25–35 WPM.

4\. The Builder: 35–45 WPM.

5\. The Developer: 45–55 WPM.

6\. The Advanced: 55–65 WPM.

7\. The Expert: 65–80 WPM.

8\. The Master: 80+ WPM.



These are indicative speed milestones, not universal proficiency standards.



Accuracy and consistency must also influence progression.



\---



7\. BASELINE ASSESSMENT



On the first visit, guide the user through an initial assessment.



Measure separately:



\- English typing speed.

\- French typing speed.

\- Arabic typing speed.

\- C code typing accuracy.

\- Python code typing accuracy.

\- Current keyboard layout.

\- Touch typing ability.

\- Finger placement familiarity.



Create a baseline report.



Save it permanently as the starting point of the 365-day journey.



Repeat comparable assessments periodically.



At the end of day 365, generate a comprehensive comparison between the initial assessment and final results.



\---



8\. ADVANCED ANALYTICS



Create a detailed personal performance center.



Track:



\- Gross WPM.

\- Net WPM.

\- Accuracy percentage.

\- Correct characters.

\- Incorrect characters.

\- Corrected errors.

\- Uncorrected errors.

\- Session duration.

\- Completion percentage.

\- Consistency.

\- Performance by language.

\- Performance by programming language.

\- Performance by keyboard layout.



Use standard and clearly documented WPM calculations.



For ordinary text, define WPM using five characters per word.



Keep raw and adjusted speed separate.



For Arabic, provide a clearly defined characters-per-minute metric alongside any comparable WPM metric.



For programming, maintain separate code typing metrics because symbols and whitespace make ordinary word-based WPM less representative.



Create:



\- Daily progress charts.

\- Weekly comparisons.

\- Monthly reports.

\- Annual progress charts.

\- Best performance records.

\- Performance trends.

\- Accuracy trends.

\- Training consistency.



Never combine unrelated typing categories into a misleading overall WPM score.



\---



9\. SMART TRAINING ENGINE



Build an adaptive training recommendation system using actual local performance data.



Examples:



\- If accuracy drops, recommend accuracy exercises.

\- If specific keys cause repeated errors, generate exercises targeting those keys.

\- If speed improves consistently, gradually increase difficulty.

\- If the user struggles with symbols, recommend programming symbol exercises.

\- If the user has been inactive, offer a short recovery session.



Create a Mistake Notebook that records recurring typing errors.



Include a Keyboard Heatmap showing frequently mistyped keys.



Include Finger Intelligence that identifies weak fingers based on the keyboard layout and recorded errors.



The recommendation engine must work locally using deterministic rules. Do not pretend to use artificial intelligence if no AI integration exists.



\---



10\. CHALLENGES AND ACHIEVEMENTS



Create a motivational but non-intrusive achievement system.



Examples:



\- First 1000 Characters.

\- First 10 WPM.

\- First 30 WPM.

\- First 50 WPM.

\- 95% Accuracy.

\- Seven-Day Streak.

\- Thirty-Day Milestone.

\- First C Challenge.

\- First Python Challenge.

\- First Document Completed.

\- First Blind Typing Test.

\- One-Hour Total Practice.

\- Ten Hours Total Practice.



Include daily and weekly challenges.



Never erase progress after inactivity.



Create a Comeback Mode that evaluates the user's current level and suggests an appropriate return exercise.



\---



11\. PERSONAL ARCHIVE



Create a dedicated progress archive.



Every session should save:



\- Date and time.

\- Exercise category.

\- Language.

\- Text or exercise identifier.

\- Duration.

\- WPM.

\- Accuracy.

\- Errors.

\- Completion rate.

\- Keyboard layout.



Provide filters by:



\- Date.

\- Language.

\- Category.

\- Performance.

\- Exercise type.



Create a Typing Memory Lane showing important milestones throughout the year.



Allow users to compare their first and latest attempts.



\---



12\. REPORTS AND CERTIFICATES



Generate:



\- Weekly reports.

\- Monthly performance reports.

\- Quarterly reports.

\- Annual report.



Include a monthly certificate containing:



\- Month.

\- Total practice sessions.

\- Total practice time.

\- Average WPM by category.

\- Best WPM.

\- Average accuracy.

\- Improvements.

\- Achievements.



Provide printable reports and downloadable data backups.



The annual report should compare baseline and final assessments.



\---



13\. SETTINGS AND DATA MANAGEMENT



Provide:



\- Keyboard layout selection.

\- Language preferences.

\- Theme preferences.

\- Sound on/off.

\- Session duration preferences.

\- Training reminders as optional settings.

\- Data export.

\- Data import.

\- Clear data functionality with confirmation.

\- Privacy controls.



All personal training records should remain on the user's device unless the user explicitly exports them.



Use IndexedDB with versioned schemas and migration support.



\---



14\. USER EXPERIENCE REQUIREMENTS



The application must have:



\- Functional navigation.

\- Smooth page transitions.

\- Useful empty states.

\- Clear loading states.

\- Error messages.

\- Confirmation dialogs.

\- Keyboard shortcuts.

\- Accessible contrast.

\- Responsive layouts.

\- Consistent components.

\- Clear progress indicators.



The typing engine must correctly handle:



\- Backspace.

\- Repeated characters.

\- Spaces.

\- Punctuation.

\- Capitalization.

\- Arabic text.

\- Unicode characters.

\- RTL text direction.

\- Different keyboard layouts.



Avoid common Unicode comparison bugs. Compare text by appropriate Unicode grapheme segmentation when necessary, not simply by assuming every visible character is one JavaScript string index.



Do not let the timer continue incorrectly when the user pauses.



Do not count incomplete sessions as completed achievements.



\---



15\. DEVELOPMENT AND DELIVERY STRATEGY



Build the application in a structured and reliable manner.



Prioritize:



1\. Functional typing engine.

2\. Persistent database.

3\. Three training labs.

4\. Touch typing lessons.

5\. Speed training.

6\. Annual progress tracking.

7\. Analytics.

8\. Adaptive recommendations.

9\. Achievements.

10\. Reports and certificates.

11\. Final visual polish.



Do not sacrifice functionality for appearance.



Do not generate a static mockup and call it a completed application.



All buttons, navigation elements, controls, timers, charts, and forms must work.



If a feature is too complex for the initial implementation, create a clearly labeled working placeholder and explain its current limitation rather than pretending it is functional.



Before completing the project:



\- Test all three training labs.

\- Test text comparison.

\- Test timer behavior.

\- Test IndexedDB persistence.

\- Test data export and import.

\- Test Arabic RTL behavior.

\- Test AZERTY and QWERTY.

\- Test responsive layouts.

\- Test page refresh and browser restart.



\---



FINAL INSTRUCTION



I want a complete, usable application, not just a concept or a design proposal.



Start by establishing the project structure and implementing the core application.



If you have access to a multi-file development environment, create the actual files.



If you are constrained to a single HTML artifact, implement the most complete working version possible within that constraint.



Do not stop after creating the dashboard.



Do not ask me to approve every section individually.



Make sensible technical decisions independently.



Prioritize correctness, functionality, data persistence, and a beautiful user experience.



The final result should feel like a personal typing academy that accompanies its owner throughout an entire year and preserves every meaningful step of her development.



HIBARRA TYPELAB — Every keystroke is progress. Every day is a new milestone.

