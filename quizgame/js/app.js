// Created: 2026-05-22 16:50:34
// ── 게임 모드 설정 ────────────────────────────────
const gameModes = {
  full:     { questions: 40, timeLimit: null, label: '전체 도전' },
  category: { questions: 10, timeLimit: null, label: '카테고리별' },
  speed:    { questions: 20, timeLimit: 15,   label: '스피드 퀴즈' },
};

// ── 점수 매니저 ───────────────────────────────────
const ScoreManager = {
  getConsecutiveBonus(streak) {
    if (streak >= 5) return 3;
    if (streak >= 3) return 2;
    if (streak >= 2) return 1;
    return 0;
  },
  calculate(isCorrect, timeSpent, streak, hintUsed) {
    if (!isCorrect) return 0;
    let s = 10;
    if (timeSpent < 10) s += 3;
    if (!hintUsed)      s += 2;
    s += this.getConsecutiveBonus(streak);
    return s;
  },
  getBreakdown(isCorrect, timeSpent, streak, hintUsed) {
    if (!isCorrect) return null;
    const parts = ['기본 +10'];
    let total = 10;
    if (timeSpent < 10) { parts.push('빠른 답변 +3'); total += 3; }
    if (!hintUsed)      { parts.push('노힌트 +2');    total += 2; }
    const cb = this.getConsecutiveBonus(streak);
    if (cb > 0)         { parts.push(`${streak}연속 +${cb}`); total += cb; }
    return `${parts.join('  /  ')}  =  ${total}점`;
  },
};

// ── 상태 ──────────────────────────────────────────
const state = {
  nickname:          '',
  gameMode:          'full',
  selectedCategory:  'all',
  selectedDifficulty:'all',

  questions:    [],
  currentIndex: 0,
  score:        0,
  answers:      [],   // { questionId, selectedIndex, isCorrect, timeSpent, hintUsed }
  gameStatus:   'idle', // idle | playing | paused | finished

  timerInterval:   null,
  timeRemaining:   15,
  questionStartMs: 0,
  pausedAt:        0,

  streak:        0,
  longestStreak: 0,

  hintsRemaining: 3,
  hintUsedOnThis: false,
  eliminatedIdxs: [],
};

// ── DOM 참조 ──────────────────────────────────────
const screens = {
  home:        document.getElementById('screen-home'),
  mode:        document.getElementById('screen-mode'),
  quiz:        document.getElementById('screen-quiz'),
  result:      document.getElementById('screen-result'),
  leaderboard: document.getElementById('screen-leaderboard'),
  dashboard:   document.getElementById('screen-dashboard'),
};

// ── 화면 전환 ─────────────────────────────────────
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
  window.scrollTo(0, 0);
}

// ── Fisher-Yates 셔플 ─────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ════════════════════════════════════════════════════
// 홈 화면
// ════════════════════════════════════════════════════
function initHome() {
  const saved = localStorage.getItem('quizgame_nickname') || '';
  document.getElementById('nickname-input').value = saved;

  const best = LocalDataManager.getBestScore();
  const bestEl = document.getElementById('personal-best');
  if (best > 0) {
    document.getElementById('personal-best-score').textContent = `${best}점`;
    bestEl.classList.remove('hidden');
  } else {
    bestEl.classList.add('hidden');
  }

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.getElementById('btn-dark-toggle').textContent = isDark ? '☀️ 라이트모드' : '🌙 다크모드';

  showScreen('home');
}

function toModeScreen() {
  const nick = document.getElementById('nickname-input').value.trim();
  if (!nick) {
    const el = document.getElementById('nickname-input');
    el.focus();
    el.classList.add('shake');
    setTimeout(() => el.classList.remove('shake'), 450);
    return;
  }
  state.nickname = nick;
  localStorage.setItem('quizgame_nickname', nick);
  showScreen('mode');
}

// ════════════════════════════════════════════════════
// 게임 초기화
// ════════════════════════════════════════════════════
function initGame() {
  const modeEl = document.querySelector('input[name="game-mode"]:checked');
  state.gameMode          = modeEl ? modeEl.value : 'full';
  state.selectedDifficulty = document.getElementById('difficulty-select').value;
  const mode              = gameModes[state.gameMode];
  const diff              = state.selectedDifficulty;

  const filterDiff = pool => diff === 'all' ? pool : pool.filter(q => q.difficulty === diff);

  let pool;
  if (state.gameMode === 'category') {
    const cat = document.getElementById('category-select').value;
    state.selectedCategory = cat;
    pool = filterDiff(questions.filter(q => q.category === cat));
  } else if (state.gameMode === 'speed') {
    state.selectedCategory = 'all';
    const cats = ['한국사', '과학', '지리', '일반상식'];
    pool = cats.flatMap(c =>
      shuffle(filterDiff(questions.filter(q => q.category === c))).slice(0, 5)
    );
  } else {
    state.selectedCategory = 'all';
    pool = filterDiff(questions);
  }

  state.questions      = shuffle(pool).slice(0, mode.questions);
  state.currentIndex   = 0;
  state.score          = 0;
  state.answers        = [];
  state.gameStatus     = 'playing';
  state.streak         = 0;
  state.longestStreak  = 0;
  state.hintsRemaining = 3;

  document.getElementById('timer-container').classList.toggle('hidden', !mode.timeLimit);

  showScreen('quiz');
  loadQuestion();
}

// ════════════════════════════════════════════════════
// 문제 로드
// ════════════════════════════════════════════════════
function loadQuestion() {
  const q     = state.questions[state.currentIndex];
  const total = state.questions.length;
  const num   = state.currentIndex + 1;

  state.hintUsedOnThis  = false;
  state.eliminatedIdxs  = [];
  state.questionStartMs = Date.now();

  document.getElementById('category-badge').textContent   = q.category;
  document.getElementById('difficulty-badge').textContent = `난이도: ${q.difficulty}`;
  document.getElementById('mode-badge').textContent       = gameModes[state.gameMode].label;
  document.getElementById('current-score').textContent    = `${state.score}점`;
  document.getElementById('progress-text').textContent    = `${num} / ${total}`;
  document.getElementById('progress-fill').style.width    = `${(num / total) * 100}%`;

  refreshCombo();
  document.getElementById('question-text').textContent = q.question;

  const container = document.getElementById('options-container');
  container.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className   = 'option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => handleAnswer(idx));
    container.appendChild(btn);
  });

  document.getElementById('hint-count').textContent = state.hintsRemaining;
  const hintBtn = document.getElementById('btn-hint');
  hintBtn.disabled = state.hintsRemaining <= 0;
  hintBtn.classList.remove('hidden');

  document.getElementById('feedback').className = 'feedback hidden';

  if (gameModes[state.gameMode].timeLimit) startTimer();
}

// ════════════════════════════════════════════════════
// 타이머
// ════════════════════════════════════════════════════
function startTimer() {
  const limit = gameModes[state.gameMode].timeLimit;
  state.timeRemaining = limit;
  renderTimer(limit, limit);
  clearInterval(state.timerInterval);
  state.timerInterval = setInterval(() => {
    state.timeRemaining--;
    renderTimer(state.timeRemaining, limit);
    if (state.timeRemaining <= 0) {
      clearInterval(state.timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(state.timerInterval);
  state.timerInterval = null;
}

function renderTimer(remaining, limit) {
  document.getElementById('timer-text').textContent = remaining;
  document.getElementById('timer-bar').style.width  = `${(remaining / limit) * 100}%`;
  document.getElementById('timer-bar').className    = 'timer-bar ' + (
    remaining > 10 ? 'timer-green' : remaining > 5 ? 'timer-yellow' : 'timer-red'
  );
}

function handleTimeout() {
  const q = state.questions[state.currentIndex];
  state.streak = 0;
  state.answers.push({
    questionId: q.id, selectedIndex: -1, isCorrect: false,
    timeSpent: gameModes[state.gameMode].timeLimit, hintUsed: state.hintUsedOnThis,
  });
  document.querySelectorAll('.option-btn').forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correctAnswer) btn.classList.add('correct');
  });
  document.getElementById('btn-hint').classList.add('hidden');
  showFeedback(false, '⏰ 시간 초과!', q.explanation, null);
}

// ════════════════════════════════════════════════════
// 답변 처리
// ════════════════════════════════════════════════════
function handleAnswer(selectedIndex) {
  stopTimer();
  const q         = state.questions[state.currentIndex];
  const isCorrect = selectedIndex === q.correctAnswer;
  const timeSpent = Math.round((Date.now() - state.questionStartMs) / 1000);

  if (isCorrect) {
    state.streak++;
    state.longestStreak = Math.max(state.longestStreak, state.streak);
  } else {
    state.streak = 0;
  }

  const earned = ScoreManager.calculate(isCorrect, timeSpent, state.streak, state.hintUsedOnThis);
  state.score += earned;

  state.answers.push({ questionId: q.id, selectedIndex, isCorrect, timeSpent, hintUsed: state.hintUsedOnThis });

  document.querySelectorAll('.option-btn').forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correctAnswer)     btn.classList.add('correct');
    else if (idx === selectedIndex)  btn.classList.add('wrong');
  });
  document.getElementById('btn-hint').classList.add('hidden');
  document.getElementById('current-score').textContent = `${state.score}점`;

  showFeedback(
    isCorrect,
    isCorrect ? '✅ 정답입니다!' : '❌ 오답입니다.',
    q.explanation,
    ScoreManager.getBreakdown(isCorrect, timeSpent, state.streak, state.hintUsedOnThis)
  );
  refreshCombo();
}

function showFeedback(isCorrect, resultText, explanation, breakdown) {
  document.getElementById('feedback-result').textContent     = resultText;
  document.getElementById('feedback-explanation').textContent = explanation;
  const detailEl = document.getElementById('feedback-score-detail');
  if (breakdown) { detailEl.textContent = breakdown; detailEl.classList.remove('hidden'); }
  else           { detailEl.classList.add('hidden'); }
  document.getElementById('feedback').className =
    `feedback ${isCorrect ? 'feedback-correct' : 'feedback-wrong'}`;
}

// ════════════════════════════════════════════════════
// 힌트
// ════════════════════════════════════════════════════
function useHint() {
  if (state.hintsRemaining <= 0 || state.hintUsedOnThis) return;
  const q = state.questions[state.currentIndex];
  const eligible = [0,1,2,3].filter(i => i !== q.correctAnswer && !state.eliminatedIdxs.includes(i));
  const remove = shuffle(eligible).slice(0, 2);
  state.eliminatedIdxs.push(...remove);
  state.hintUsedOnThis = true;
  state.hintsRemaining--;
  document.getElementById('hint-count').textContent = state.hintsRemaining;
  if (state.hintsRemaining <= 0) document.getElementById('btn-hint').disabled = true;
  document.querySelectorAll('.option-btn').forEach((btn, idx) => {
    if (remove.includes(idx)) { btn.disabled = true; btn.classList.add('eliminated'); }
  });
}

// ════════════════════════════════════════════════════
// 콤보 / 일시정지
// ════════════════════════════════════════════════════
function refreshCombo() {
  const el = document.getElementById('combo-display');
  if (state.streak >= 2) {
    el.textContent = `🔥 ${state.streak}연속 정답!`;
    el.classList.remove('hidden');
  } else {
    el.classList.add('hidden');
  }
}

function pauseGame() {
  if (state.gameStatus !== 'playing') return;
  state.gameStatus = 'paused';
  state.pausedAt   = Date.now();
  stopTimer();
  document.getElementById('pause-score-val').textContent = `${state.score}점`;
  document.getElementById('pause-overlay').classList.remove('hidden');
}

function resumeGame() {
  if (state.gameStatus !== 'paused') return;
  state.gameStatus = 'playing';
  state.questionStartMs += Date.now() - state.pausedAt;  // 일시정지 시간 보정
  document.getElementById('pause-overlay').classList.add('hidden');
  const feedbackHidden = document.getElementById('feedback').classList.contains('hidden');
  if (gameModes[state.gameMode].timeLimit && feedbackHidden) {
    const limit = gameModes[state.gameMode].timeLimit;
    clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      state.timeRemaining--;
      renderTimer(state.timeRemaining, limit);
      if (state.timeRemaining <= 0) { clearInterval(state.timerInterval); handleTimeout(); }
    }, 1000);
  }
}

// ════════════════════════════════════════════════════
// 게임 진행 / 종료
// ════════════════════════════════════════════════════
function nextQuestion() {
  state.currentIndex++;
  if (state.currentIndex >= state.questions.length) endGame();
  else loadQuestion();
}

function endGame() {
  stopTimer();
  state.gameStatus = 'finished';

  const total    = state.questions.length;
  const correct  = state.answers.filter(a => a.isCorrect).length;
  const rate     = Math.round((correct / total) * 100);
  const avgTime  = state.answers.length
    ? (state.answers.reduce((s, a) => s + a.timeSpent, 0) / state.answers.length).toFixed(1)
    : 0;

  const catStats = {};
  state.answers.forEach((a, i) => {
    const cat = state.questions[i].category;
    if (!catStats[cat]) catStats[cat] = { correct: 0, total: 0 };
    catStats[cat].total++;
    if (a.isCorrect) catStats[cat].correct++;
  });

  // localStorage 저장
  LocalDataManager.saveResult({
    nickname:            state.nickname || '익명',
    gameMode:            state.gameMode,
    category:            state.selectedCategory,
    difficulty:          state.selectedDifficulty,
    totalScore:          state.score,
    correctAnswers:      correct,
    totalQuestions:      total,
    accuracy:            rate,
    longestStreak:       state.longestStreak,
    averageResponseTime: Number(avgTime),
    categoryStats:       catStats,
  });

  // 결과 화면 업데이트
  document.getElementById('result-score').textContent    = `${state.score}점`;
  document.getElementById('result-correct').textContent  = `${correct} / ${total}`;
  document.getElementById('result-rate').textContent     = `${rate}%`;
  document.getElementById('result-avg-time').textContent = `${avgTime}초`;
  document.getElementById('result-streak').textContent   = `${state.longestStreak}연속`;

  const tbody = document.getElementById('category-stats-body');
  tbody.innerHTML = '';
  Object.entries(catStats).forEach(([cat, stat]) => {
    const catRate = Math.round((stat.correct / stat.total) * 100);
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${cat}</td><td>${stat.correct} / ${stat.total}</td><td>${catRate}%</td>`;
    tbody.appendChild(tr);
  });

  showScreen('result');
}

// ════════════════════════════════════════════════════
// 결과 공유 (클립보드)
// ════════════════════════════════════════════════════
async function shareResult() {
  const total   = state.questions.length;
  const correct = state.answers.filter(a => a.isCorrect).length;
  const rate    = Math.round((correct / total) * 100);
  const date    = new Date().toLocaleDateString('ko-KR');

  const text =
`[🧠 상식 퀴즈 결과]
닉네임: ${state.nickname || '익명'}
모드: ${gameModes[state.gameMode].label}
총점: ${state.score}점  |  정답: ${correct}/${total} (${rate}%)
최장 연속: ${state.longestStreak}연속
날짜: ${date}`;

  try {
    await navigator.clipboard.writeText(text);
    showToast('클립보드에 복사됐습니다!');
  } catch {
    showToast('복사 실패 — 브라우저 설정을 확인하세요.');
  }
}

// ════════════════════════════════════════════════════
// 순위표
// ════════════════════════════════════════════════════
function openLeaderboard() {
  showScreen('leaderboard');
  renderLeaderboard();
}

function renderLeaderboard() {
  const period   = document.querySelector('#leaderboard-tabs .tab.active')?.dataset.period || 'all';
  const category = document.getElementById('leaderboard-category').value;
  const records  = LocalDataManager.getLeaderboard(period, category);

  const tbody = document.getElementById('leaderboard-body');
  const empty = document.getElementById('leaderboard-empty');

  if (!records.length) {
    tbody.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');
  tbody.innerHTML = records.map((r, i) => {
    const mine = r.nickname === state.nickname ? ' class="my-rank"' : '';
    const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}`;
    const d = new Date(r.timestamp).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' });
    return `<tr${mine}>
      <td class="rank">${medal}</td>
      <td>${r.nickname}</td>
      <td><strong>${r.totalScore}점</strong><br><small style="color:var(--text-secondary)">${d}</small></td>
      <td>${r.accuracy}%</td>
    </tr>`;
  }).join('');
}

// ════════════════════════════════════════════════════
// 대시보드
// ════════════════════════════════════════════════════
function openDashboard() {
  showScreen('dashboard');
  renderDashboard();
}

function renderDashboard() {
  const stats = LocalDataManager.getStats();

  if (!stats) {
    ['stat-play-count','stat-best-score','stat-avg-score','stat-avg-accuracy'].forEach(id => {
      document.getElementById(id).textContent = '-';
    });
    document.getElementById('category-accuracy-bars').innerHTML = '';
    document.getElementById('score-chart-container').innerHTML =
      '<p class="chart-empty">플레이 기록이 없습니다.</p>';
    return;
  }

  document.getElementById('stat-play-count').textContent   = `${stats.playCount}회`;
  document.getElementById('stat-best-score').textContent   = `${stats.bestScore}점`;
  document.getElementById('stat-avg-score').textContent    = `${stats.avgScore}점`;
  document.getElementById('stat-avg-accuracy').textContent = `${stats.avgAccuracy}%`;

  // 카테고리별 정답률 바
  const cats = ['한국사', '과학', '지리', '일반상식'];
  document.getElementById('category-accuracy-bars').innerHTML = cats.map(cat => {
    const pct = stats.categoryAccuracy[cat] ?? 0;
    return `<div class="acc-bar-row">
      <span class="acc-label">${cat}</span>
      <div class="acc-bar-bg"><div class="acc-bar-fill" style="width:${pct}%"></div></div>
      <span class="acc-pct">${pct}%</span>
    </div>`;
  }).join('');

  // 점수 추이 SVG
  document.getElementById('score-chart-container').innerHTML =
    buildScoreChart(stats.recentScores);
}

function buildScoreChart(scores) {
  if (!scores.length) return '<p class="chart-empty">플레이 기록이 없습니다.</p>';
  if (scores.length < 2) return `<p class="chart-empty">최고 점수: <strong>${scores[0]}점</strong></p>`;

  const W = 300, H = 110, PAD = 20;
  const maxS = Math.max(...scores) || 1;
  const pts  = scores.map((s, i) => ({
    x: +(PAD + (i / (scores.length - 1)) * (W - PAD * 2)).toFixed(1),
    y: +(PAD + (1 - s / maxS) * (H - PAD * 2)).toFixed(1),
    s,
  }));
  const line   = pts.map(p => `${p.x},${p.y}`).join(' ');
  const dots   = pts.map(p => `<circle cx="${p.x}" cy="${p.y}" r="3.5" fill="var(--accent)"/>`).join('');
  const labels = pts.map(p => `<text x="${p.x}" y="${(p.y + 13).toFixed(1)}" text-anchor="middle" font-size="9" fill="var(--text-secondary)">${p.s}</text>`).join('');
  return `<svg viewBox="0 0 ${W} ${H + 16}" width="100%" class="score-svg">
    <polyline points="${line}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>
    ${dots}${labels}
  </svg>`;
}

// ════════════════════════════════════════════════════
// 다크모드
// ════════════════════════════════════════════════════
function toggleDarkMode() {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(LocalDataManager.THEME_KEY, next);
  document.getElementById('btn-dark-toggle').textContent = next === 'dark' ? '☀️ 라이트모드' : '🌙 다크모드';
}

function initTheme() {
  if (localStorage.getItem(LocalDataManager.THEME_KEY) === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
}

// ════════════════════════════════════════════════════
// 토스트
// ════════════════════════════════════════════════════
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('show'), 2600);
}

// ════════════════════════════════════════════════════
// 키보드 단축키
// ════════════════════════════════════════════════════
document.addEventListener('keydown', e => {
  const active = document.querySelector('.screen.active')?.id;

  if (active === 'screen-quiz') {
    if (e.key >= '1' && e.key <= '4') {
      const idx  = Number(e.key) - 1;
      const btns = [...document.querySelectorAll('.option-btn:not(:disabled):not(.eliminated)')];
      if (btns[idx]) btns[idx].click();
    }
    if (e.key === 'Enter') {
      const fb = document.getElementById('feedback');
      if (!fb.classList.contains('hidden')) document.getElementById('btn-next').click();
    }
    if (e.key.toLowerCase() === 'p') pauseGame();
    if (e.key.toLowerCase() === 'h') {
      const hb = document.getElementById('btn-hint');
      if (!hb.disabled && !hb.classList.contains('hidden')) hb.click();
    }
  }
  if (e.key === 'Escape' && !document.getElementById('pause-overlay').classList.contains('hidden')) {
    resumeGame();
  }
});

// ════════════════════════════════════════════════════
// 이벤트 바인딩
// ════════════════════════════════════════════════════

// 홈
document.getElementById('btn-to-mode').addEventListener('click', toModeScreen);
document.getElementById('btn-to-leaderboard').addEventListener('click', openLeaderboard);
document.getElementById('btn-to-dashboard').addEventListener('click', openDashboard);
document.getElementById('btn-dark-toggle').addEventListener('click', toggleDarkMode);
document.getElementById('nickname-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') toModeScreen();
});

// 모드 선택
document.getElementById('btn-mode-back').addEventListener('click', initHome);
document.getElementById('btn-start').addEventListener('click', initGame);
document.querySelectorAll('input[name="game-mode"]').forEach(radio => {
  radio.addEventListener('change', e => {
    document.getElementById('category-field').classList.toggle('hidden', e.target.value !== 'category');
  });
});

// 퀴즈
document.getElementById('btn-next').addEventListener('click', nextQuestion);
document.getElementById('btn-hint').addEventListener('click', useHint);
document.getElementById('btn-pause').addEventListener('click', pauseGame);
document.getElementById('btn-resume').addEventListener('click', resumeGame);

// 결과
document.getElementById('btn-share').addEventListener('click', shareResult);
document.getElementById('btn-restart').addEventListener('click', () => showScreen('mode'));
document.getElementById('btn-result-home').addEventListener('click', initHome);

// 순위표
document.getElementById('btn-leaderboard-back').addEventListener('click', initHome);
document.getElementById('leaderboard-tabs').addEventListener('click', e => {
  const tab = e.target.closest('.tab');
  if (!tab) return;
  document.querySelectorAll('#leaderboard-tabs .tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  renderLeaderboard();
});
document.getElementById('leaderboard-category').addEventListener('change', renderLeaderboard);

// 대시보드
document.getElementById('btn-dashboard-back').addEventListener('click', initHome);

// ════════════════════════════════════════════════════
// 초기화
// ════════════════════════════════════════════════════
initTheme();
initHome();
