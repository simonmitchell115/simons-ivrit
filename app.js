// Simon's Hebrew — App Logic
// Four quiz modes: Word Chooser, Translate It, Fill the Gap, Conversation

// ============ STATE ============
let selectedTopics = new Set();
let selectedLevel = 'both'; // 'intermediate', 'advanced', 'both'
let selectedMode = null;
let showTransliteration = true;
let quizWords = [];
let currentQ = 0;
let score = 0;
let streak = 0;
let maxStreak = 0;
let mistakes = [];
let timerInterval = null;
let timeLeft = 600;
let answered = false;
let conversationState = null;

// ============ LOCALSTORAGE ============
const STORAGE_KEY = 'simons-hebrew-v1';

function saveState() {
  const data = {
    topics: Array.from(selectedTopics),
    level: selectedLevel,
    showTranslit: showTransliteration,
    wrongWords: getWrongWords()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadState() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (data.topics) selectedTopics = new Set(data.topics);
    if (data.level) selectedLevel = data.level;
    if (data.showTranslit !== undefined) showTransliteration = data.showTranslit;
  } catch(e) {}
}

// Track wrong words for spaced repetition
const WRONG_KEY = 'simons-hebrew-wrong';
function getWrongWords() {
  try { return JSON.parse(localStorage.getItem(WRONG_KEY) || '{}'); } catch(e) { return {}; }
}
function recordWrong(hebrew) {
  const w = getWrongWords();
  w[hebrew] = (w[hebrew] || 0) + 1;
  localStorage.setItem(WRONG_KEY, JSON.stringify(w));
}
function recordCorrect(hebrew) {
  const w = getWrongWords();
  if (w[hebrew]) { w[hebrew] = Math.max(0, w[hebrew] - 1); if (w[hebrew] === 0) delete w[hebrew]; }
  localStorage.setItem(WRONG_KEY, JSON.stringify(w));
}

// ============ INIT ============
function init() {
  loadState();
  renderHome();
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

// ============ HOME SCREEN ============
function renderHome() {
  const grid = document.getElementById('topic-grid');
  grid.innerHTML = '';
  for (const [key, topic] of Object.entries(TOPICS)) {
    const count = topic.words.length;
    const card = document.createElement('div');
    card.className = 'topic-card' + (selectedTopics.has(key) ? ' selected' : '');
    card.dataset.topic = key;
    card.style.borderLeftColor = topic.color;
    card.onclick = () => toggleTopic(key);
    card.innerHTML = `
      <div class="topic-icon">${topic.icon}</div>
      <div class="topic-info">
        <div class="topic-name">${topic.name}</div>
        <div class="topic-name-he" dir="rtl">${topic.nameHe}</div>
        <div class="topic-meta">${count} words</div>
      </div>
      <input type="checkbox" class="topic-cb" ${selectedTopics.has(key) ? 'checked' : ''} tabindex="-1">
    `;
    grid.appendChild(card);
  }
  updateLevelBtns();
  updateTranslitBtn();
  updateStartBtn();
  updateSelectedCount();
  showScreen('home');
}

function toggleTopic(key) {
  if (selectedTopics.has(key)) selectedTopics.delete(key);
  else selectedTopics.add(key);
  saveState();
  renderHome();
}

function selectAllTopics() {
  if (selectedTopics.size === Object.keys(TOPICS).length) {
    selectedTopics.clear();
  } else {
    Object.keys(TOPICS).forEach(k => selectedTopics.add(k));
  }
  saveState();
  renderHome();
}

function setLevel(level) {
  selectedLevel = level;
  saveState();
  updateLevelBtns();
  updateSelectedCount();
}

function updateLevelBtns() {
  document.querySelectorAll('.level-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.level === selectedLevel);
  });
}

function toggleTransliteration() {
  showTransliteration = !showTransliteration;
  saveState();
  updateTranslitBtn();
}

function updateTranslitBtn() {
  const btn = document.getElementById('translit-toggle');
  btn.textContent = showTransliteration ? '🔤 Transliteration: ON' : '🔤 Transliteration: OFF';
  btn.classList.toggle('active', showTransliteration);
}

function selectMode(el) {
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
  selectedMode = el.dataset.mode;
  updateStartBtn();
}

function updateStartBtn() {
  const btn = document.getElementById('start-btn');
  btn.disabled = !(selectedTopics.size > 0 && selectedMode);
}

function updateSelectedCount() {
  let count = 0;
  for (const key of selectedTopics) {
    const words = TOPICS[key].words.filter(w => selectedLevel === 'both' || w.level === selectedLevel);
    count += words.length;
  }
  document.getElementById('selected-count').textContent = count > 0 ? `${count} words selected` : 'Select topics to begin';
}

// ============ QUIZ ENGINE ============
function startQuiz() {
  if (selectedMode === 'conversation') {
    startConversation();
    return;
  }

  quizWords = [];
  const wrongWords = getWrongWords();

  for (const key of selectedTopics) {
    const words = TOPICS[key].words.filter(w => selectedLevel === 'both' || w.level === selectedLevel);
    words.forEach(w => {
      quizWords.push({ ...w, topic: TOPICS[key].name, topicHe: TOPICS[key].nameHe, topicColor: TOPICS[key].color });
    });
  }

  // Spaced repetition: add extra copies of frequently-missed words
  const extras = [];
  quizWords.forEach(w => {
    const wrongCount = wrongWords[w.hebrew] || 0;
    if (wrongCount >= 3) { extras.push({ ...w }); extras.push({ ...w }); }
    else if (wrongCount >= 1) { extras.push({ ...w }); }
  });
  quizWords = quizWords.concat(extras);

  shuffle(quizWords);
  currentQ = 0; score = 0; streak = 0; maxStreak = 0; mistakes = []; timeLeft = 600; answered = false;

  showScreen('quiz');
  startTimer();
  renderQuestion();
}

function startTimer() {
  clearInterval(timerInterval);
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) { clearInterval(timerInterval); endQuiz(); }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(timeLeft / 60);
  const s = timeLeft % 60;
  const el = document.getElementById('q-timer');
  el.textContent = `${m}:${s.toString().padStart(2, '0')}`;
  el.className = timeLeft <= 60 ? 'timer warning' : 'timer';
}

function renderQuestion() {
  if (currentQ >= quizWords.length) { endQuiz(); return; }
  answered = false;
  const word = quizWords[currentQ];
  const total = quizWords.length;
  document.getElementById('q-progress').textContent = `${currentQ + 1} / ${total}`;
  document.getElementById('q-streak').textContent = streak > 1 ? `\u{1F525} ${streak}` : '';
  document.getElementById('q-bar').style.width = `${(currentQ / total) * 100}%`;

  let mode = selectedMode;
  if (mode === 'mixed') {
    const modes = ['chooser', 'translate', 'fillgap'];
    mode = modes[Math.floor(Math.random() * modes.length)];
  }

  const card = document.getElementById('q-card');
  if (mode === 'chooser') renderChooser(card, word);
  else if (mode === 'translate') renderTranslate(card, word);
  else if (mode === 'fillgap') renderFillGap(card, word);
}

// ============ MODE 1: WORD CHOOSER ============
function renderChooser(card, word) {
  // Build a sentence context using the example, with the target word as the answer
  const allWords = getAllWords();
  const distractors = allWords
    .filter(w => w.hebrew !== word.hebrew && w.english !== word.english)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  const options = [word, ...distractors].sort(() => Math.random() - 0.5);

  card.innerHTML = `
    <div class="quiz-label">Pick the right Hebrew word</div>
    <div class="quiz-context">${word.example_en}</div>
    <div class="quiz-topic-tag" style="background:${word.topicColor}15;color:${word.topicColor}">${word.topic}</div>
    <div class="quiz-hint">Which word means: <strong>${word.english}</strong>?</div>
    <div id="mc-options">
      ${options.map((o, i) => `
        <div class="mc-option" data-idx="${i}" data-hebrew="${escHtml(o.hebrew)}" onclick="selectChooser(this)">
          <span class="he-text" dir="rtl">${o.hebrew}</span>
          ${showTransliteration ? `<span class="translit">${o.transliteration}</span>` : ''}
        </div>
      `).join('')}
    </div>
    <div class="quiz-actions">
      <button class="submit-btn" id="submit-btn" onclick="checkChooser()" disabled>Check Answer</button>
    </div>
  `;
  card.dataset.correct = word.hebrew;
}

function selectChooser(el) {
  if (answered) return;
  document.querySelectorAll('.mc-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  document.getElementById('submit-btn').disabled = false;
}

function checkChooser() {
  if (answered) return;
  answered = true;
  const selected = document.querySelector('.mc-option.selected');
  if (!selected) return;
  const correct = document.getElementById('q-card').dataset.correct;
  const isCorrect = selected.dataset.hebrew === correct;
  const word = quizWords[currentQ];

  document.querySelectorAll('.mc-option').forEach(o => {
    if (o.dataset.hebrew === correct) o.classList.add('correct');
  });
  if (!isCorrect) selected.classList.add('wrong');

  const feedbackHtml = buildFeedback(word, isCorrect);
  recordAnswer(isCorrect, selected.dataset.hebrew, word, feedbackHtml);
}

// ============ MODE 2: TRANSLATE IT ============
function renderTranslate(card, word) {
  const showHebrew = Math.random() > 0.5;
  if (showHebrew) {
    card.innerHTML = `
      <div class="quiz-label">Translate to English</div>
      <div class="quiz-term he-text" dir="rtl">${word.hebrew}</div>
      ${showTransliteration ? `<div class="translit-large">${word.transliteration}</div>` : ''}
      <div class="quiz-topic-tag" style="background:${word.topicColor}15;color:${word.topicColor}">${word.topic}</div>
      <input type="text" class="text-input" id="translate-input" placeholder="Type the English translation..." autocomplete="off" autocapitalize="none">
      <div class="quiz-actions">
        <button class="submit-btn" onclick="checkTranslate(true)">Check Answer</button>
      </div>
    `;
  } else {
    card.innerHTML = `
      <div class="quiz-label">Translate to Hebrew</div>
      <div class="quiz-term">${word.english}</div>
      <div class="quiz-context-small">${word.example_en}</div>
      <div class="quiz-topic-tag" style="background:${word.topicColor}15;color:${word.topicColor}">${word.topic}</div>
      <input type="text" class="text-input he-input" id="translate-input" dir="rtl" placeholder="...הקלד בעברית" autocomplete="off">
      <div class="quiz-actions">
        <button class="submit-btn" onclick="checkTranslate(false)">Check Answer</button>
      </div>
    `;
  }
  card.dataset.direction = showHebrew ? 'he2en' : 'en2he';
  const input = document.getElementById('translate-input');
  input.addEventListener('keydown', e => { if (e.key === 'Enter') document.querySelector('.submit-btn').click(); });
  setTimeout(() => input.focus(), 100);
}

function checkTranslate(heToEn) {
  if (answered) return;
  answered = true;
  const word = quizWords[currentQ];
  const input = document.getElementById('translate-input').value.trim().toLowerCase();
  let isCorrect;

  if (heToEn) {
    const correctWords = word.english.toLowerCase().split(/[\s\/,]+/).filter(w => w.length > 2);
    const inputWords = input.split(/\s+/);
    const matches = correctWords.filter(cw => inputWords.some(iw => iw.includes(cw) || cw.includes(iw)));
    isCorrect = matches.length >= Math.ceil(correctWords.length * 0.5);
  } else {
    isCorrect = input === word.hebrew || input === word.transliteration.toLowerCase();
  }

  const feedbackHtml = buildFeedback(word, isCorrect);
  const actions = document.querySelector('.quiz-actions');
  actions.innerHTML = `
    ${feedbackHtml}
    <div style="display:flex;gap:8px;margin-top:12px;">
      <button class="submit-btn" style="background:var(--correct);flex:1" onclick="selfMark(true)">I got it \u2713</button>
      <button class="submit-btn" style="background:var(--wrong);flex:1" onclick="selfMark(false)">I missed it \u2717</button>
    </div>
  `;
}

// ============ MODE 3: FILL THE GAP ============
function renderFillGap(card, word) {
  // Use the Hebrew example sentence, blank out the target word
  let sentence = word.example_he;
  const target = word.hebrew;
  let blankedSentence;

  if (sentence.includes(target)) {
    blankedSentence = sentence.replace(target, '<span class="blank-slot">______</span>');
  } else {
    // If exact match not found, try first word of multi-word phrases
    const firstWord = target.split(' ')[0];
    if (sentence.includes(firstWord)) {
      blankedSentence = sentence.replace(firstWord, '<span class="blank-slot">______</span>');
    } else {
      blankedSentence = sentence + ' <span class="blank-slot">______</span>';
    }
  }

  card.innerHTML = `
    <div class="quiz-label">Fill in the missing word</div>
    <div class="quiz-context-small">${word.example_en}</div>
    <div class="quiz-topic-tag" style="background:${word.topicColor}15;color:${word.topicColor}">${word.topic}</div>
    <div class="blank-sentence he-text" dir="rtl">${blankedSentence}</div>
    ${showTransliteration ? `<div class="translit-hint">Hint: ${word.transliteration}</div>` : '<div class="translit-hint" style="opacity:0.4">Transliteration hidden</div>'}
    <input type="text" class="text-input he-input" id="gap-input" dir="rtl" placeholder="...הקלד את המילה החסרה" autocomplete="off">
    <div class="quiz-actions">
      <button class="submit-btn" onclick="checkGap()">Check Answer</button>
    </div>
  `;
  card.dataset.correct = target;
  const input = document.getElementById('gap-input');
  input.addEventListener('keydown', e => { if (e.key === 'Enter') document.querySelector('.submit-btn').click(); });
  setTimeout(() => input.focus(), 100);
}

function checkGap() {
  if (answered) return;
  answered = true;
  const word = quizWords[currentQ];
  const input = document.getElementById('gap-input').value.trim();
  const target = word.hebrew;
  const firstWord = target.split(' ')[0];
  const isCorrect = input === target || input === firstWord || input === word.transliteration;

  const feedbackHtml = buildFeedback(word, isCorrect);
  recordAnswer(isCorrect, input, word, feedbackHtml);
}

// ============ MODE 4: CONVERSATION ============
function startConversation() {
  // Pick a conversation that matches selected topics
  const availableConvos = Object.entries(CONVERSATIONS).filter(([k, c]) => selectedTopics.has(c.topic));
  if (availableConvos.length === 0) {
    alert('No conversations available for selected topics. Select more topics.');
    return;
  }
  const [key, convo] = availableConvos[Math.floor(Math.random() * availableConvos.length)];
  conversationState = { convo, exchangeIdx: 0, score: 0, total: convo.exchanges.length, mistakes: [] };

  currentQ = 0; score = 0; streak = 0; maxStreak = 0; mistakes = []; timeLeft = 600; answered = false;
  showScreen('quiz');
  startTimer();
  renderConversationExchange();
}

function renderConversationExchange() {
  const cs = conversationState;
  if (cs.exchangeIdx >= cs.convo.exchanges.length) {
    score = cs.score;
    mistakes = cs.mistakes;
    endQuiz();
    return;
  }

  answered = false;
  const exchange = cs.convo.exchanges[cs.exchangeIdx];
  const total = cs.convo.exchanges.length;
  document.getElementById('q-progress').textContent = `${cs.exchangeIdx + 1} / ${total}`;
  document.getElementById('q-streak').textContent = streak > 1 ? `\u{1F525} ${streak}` : '';
  document.getElementById('q-bar').style.width = `${(cs.exchangeIdx / total) * 100}%`;

  const card = document.getElementById('q-card');
  const shuffledOptions = [...exchange.options].sort(() => Math.random() - 0.5);

  card.innerHTML = `
    <div class="quiz-label">${cs.convo.title} <span class="he-text" dir="rtl">${cs.convo.titleHe}</span></div>
    <div class="convo-bubble other">
      <div class="he-text" dir="rtl">${exchange.line_he}</div>
      <div class="convo-translation">${exchange.line_en}</div>
    </div>
    <div class="convo-prompt">Your response:</div>
    <div id="mc-options">
      ${shuffledOptions.map((o, i) => `
        <div class="mc-option convo-option" data-correct="${o.correct}" onclick="selectConvoOption(this)">
          <span class="he-text" dir="rtl">${o.he}</span>
          <span class="convo-en">${o.en}</span>
        </div>
      `).join('')}
    </div>
    <div class="quiz-actions">
      <button class="submit-btn" id="submit-btn" onclick="checkConvo()" disabled>Respond</button>
    </div>
  `;
}

function selectConvoOption(el) {
  if (answered) return;
  document.querySelectorAll('.mc-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  document.getElementById('submit-btn').disabled = false;
}

function checkConvo() {
  if (answered) return;
  answered = true;
  const selected = document.querySelector('.mc-option.selected');
  if (!selected) return;
  const isCorrect = selected.dataset.correct === 'true';
  const cs = conversationState;

  document.querySelectorAll('.mc-option').forEach(o => {
    if (o.dataset.correct === 'true') o.classList.add('correct');
  });
  if (!isCorrect) selected.classList.add('wrong');

  if (isCorrect) { cs.score++; score++; streak++; if (streak > maxStreak) maxStreak = streak; }
  else {
    streak = 0;
    cs.mistakes.push({
      term: cs.convo.exchanges[cs.exchangeIdx].line_en,
      yourAnswer: selected.querySelector('.convo-en').textContent,
      correct: 'Any response marked as correct would work here'
    });
  }

  const actions = document.querySelector('.quiz-actions');
  actions.innerHTML = `
    <div class="feedback ${isCorrect ? 'correct' : 'wrong'}">
      ${isCorrect ? '\u2713 Great response!' : '\u2717 That response doesn\'t fit the conversation.'}
    </div>
    <button class="next-btn" onclick="nextConvoExchange()">Next \u2192</button>
  `;
  document.getElementById('q-streak').textContent = streak > 1 ? `\u{1F525} ${streak}` : '';
}

function nextConvoExchange() {
  conversationState.exchangeIdx++;
  renderConversationExchange();
}

// ============ SHARED HELPERS ============
function buildFeedback(word, isCorrect) {
  let html = `<div class="feedback ${isCorrect ? 'correct' : 'wrong'}">`;
  html += isCorrect ? '<strong>\u2713 Correct!</strong>' : '<strong>\u2717 Not quite.</strong>';
  html += `<div class="feedback-word"><span class="he-text" dir="rtl">${word.hebrew}</span> — ${word.english}</div>`;
  html += `<div class="feedback-translit">${word.transliteration}</div>`;
  html += `<div class="feedback-example"><span class="he-text" dir="rtl">${word.example_he}</span><br>${word.example_en}</div>`;

  if (word.usage_note) {
    html += `<div class="feedback-usage"><strong>Usage:</strong> ${word.usage_note}</div>`;
  }
  if (word.similar && word.similar.length > 0) {
    html += '<div class="feedback-similar"><strong>Similar words:</strong>';
    word.similar.forEach(s => {
      html += `<div class="similar-item"><span class="he-text" dir="rtl">${s.word}</span> — ${s.note}</div>`;
    });
    html += '</div>';
  }
  html += '</div>';
  return html;
}

function recordAnswer(isCorrect, given, word, feedbackHtml) {
  if (isCorrect) {
    score++; streak++; if (streak > maxStreak) maxStreak = streak;
    recordCorrect(word.hebrew);
  } else {
    streak = 0;
    recordWrong(word.hebrew);
    mistakes.push({ term: word.hebrew, english: word.english, transliteration: word.transliteration, yourAnswer: given, correct: word.hebrew, usage_note: word.usage_note, similar: word.similar, example_he: word.example_he, example_en: word.example_en });
  }

  const actions = document.querySelector('.quiz-actions');
  actions.innerHTML = `
    ${feedbackHtml}
    <button class="next-btn" onclick="nextQuestion()">Next \u2192</button>
  `;
  document.getElementById('q-streak').textContent = streak > 1 ? `\u{1F525} ${streak}` : '';
}

function selfMark(gotIt) {
  const word = quizWords[currentQ];
  if (gotIt) { score++; streak++; if (streak > maxStreak) maxStreak = streak; recordCorrect(word.hebrew); }
  else { streak = 0; recordWrong(word.hebrew); mistakes.push({ term: word.hebrew, english: word.english, transliteration: word.transliteration, yourAnswer: '(self-marked)', correct: word.hebrew, usage_note: word.usage_note, similar: word.similar, example_he: word.example_he, example_en: word.example_en }); }
  currentQ++;
  renderQuestion();
}

function nextQuestion() { currentQ++; renderQuestion(); }

function endQuiz() {
  clearInterval(timerInterval);
  const total = selectedMode === 'conversation' ? (conversationState ? conversationState.total : 0) : Math.min(currentQ + (answered ? 1 : 0), quizWords.length);
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;

  document.getElementById('r-score').textContent = `${pct}%`;
  document.getElementById('r-score').style.color = pct >= 70 ? 'var(--correct)' : pct >= 40 ? '#ff9500' : 'var(--wrong)';
  document.getElementById('r-summary').textContent = `${score} correct out of ${total} \u00b7 Best streak: ${maxStreak}`;

  const elapsed = 600 - timeLeft;
  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;
  document.getElementById('r-breakdown').innerHTML = `
    <div class="results-row"><span>Time used</span><span>${mins}m ${secs}s</span></div>
    <div class="results-row"><span>Questions answered</span><span>${total}</span></div>
    <div class="results-row"><span>Correct</span><span style="color:var(--correct)">${score}</span></div>
    <div class="results-row"><span>Incorrect</span><span style="color:var(--wrong)">${total - score}</span></div>
    <div class="results-row"><span>Best streak</span><span style="color:#ff9500">\u{1F525} ${maxStreak}</span></div>
  `;

  const mistakeDiv = document.getElementById('r-mistakes');
  if (mistakes.length === 0) {
    mistakeDiv.innerHTML = '<p style="color:var(--muted);font-size:14px;">No mistakes \u2014 perfect session! \u{1F389}</p>';
  } else {
    mistakeDiv.innerHTML = mistakes.map(m => `
      <div class="mistake-card">
        <div class="mistake-word"><span class="he-text" dir="rtl">${m.term}</span> \u2014 ${m.english || ''}</div>
        ${m.transliteration ? `<div class="mistake-translit">${m.transliteration}</div>` : ''}
        <div class="mistake-your" style="color:var(--wrong);">Your answer: ${m.yourAnswer || '(blank)'}</div>
        ${m.usage_note ? `<div class="mistake-usage"><strong>Usage:</strong> ${m.usage_note}</div>` : ''}
        ${m.similar && m.similar.length > 0 ? `
          <div class="mistake-similar"><strong>Similar words:</strong>
            ${m.similar.map(s => `<div class="similar-item"><span class="he-text" dir="rtl">${s.word}</span> \u2014 ${s.note}</div>`).join('')}
          </div>
        ` : ''}
        ${m.example_he ? `<div class="mistake-example"><span class="he-text" dir="rtl">${m.example_he}</span><br>${m.example_en}</div>` : ''}
      </div>
    `).join('');
  }

  showScreen('results');
}

function goHome() {
  clearInterval(timerInterval);
  renderHome();
}

// ============ UTILITIES ============
function getAllWords() {
  const all = [];
  for (const [key, topic] of Object.entries(TOPICS)) {
    topic.words.forEach(w => all.push({ ...w, topic: topic.name }));
  }
  return all;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function escHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Start
init();