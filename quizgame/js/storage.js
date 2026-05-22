// Created: 2026-05-22 16:38:52
'use strict';

const LocalDataManager = {
  HISTORY_KEY: 'quizgame_history',
  THEME_KEY:   'quizgame_theme',

  // ── 기본 CRUD ──────────────────────────────────
  getHistory() {
    try {
      return JSON.parse(localStorage.getItem(this.HISTORY_KEY)) || [];
    } catch {
      return [];
    }
  },

  saveResult(result) {
    const history = this.getHistory();
    history.push({
      ...result,
      playId:    Date.now().toString(36) + Math.random().toString(36).slice(2),
      timestamp: new Date().toISOString(),
    });
    // 최대 500건 유지
    if (history.length > 500) history.splice(0, history.length - 500);
    localStorage.setItem(this.HISTORY_KEY, JSON.stringify(history));
  },

  getBestScore() {
    const h = this.getHistory();
    return h.length ? Math.max(...h.map(r => r.totalScore)) : 0;
  },

  // ── 리더보드 ────────────────────────────────────
  // period: 'all' | 'daily' | 'weekly'
  // category: 'all' | '한국사' | '과학' | '지리' | '일반상식'
  getLeaderboard(period = 'all', category = 'all') {
    let records = this.getHistory();

    if (period === 'daily') {
      const today = new Date().toDateString();
      records = records.filter(r => new Date(r.timestamp).toDateString() === today);
    } else if (period === 'weekly') {
      const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
      records = records.filter(r => new Date(r.timestamp).getTime() > cutoff);
    }

    if (category !== 'all') {
      records = records.filter(r => r.category === category);
    }

    return records
      .sort((a, b) => b.totalScore - a.totalScore
                   || new Date(a.timestamp) - new Date(b.timestamp))
      .slice(0, 10);
  },

  // ── 통계 (대시보드용) ──────────────────────────
  getStats() {
    const history = this.getHistory();
    if (!history.length) return null;

    const playCount   = history.length;
    const bestScore   = Math.max(...history.map(r => r.totalScore));
    const avgScore    = Math.round(history.reduce((s, r) => s + r.totalScore, 0) / playCount);
    const avgAccuracy = Math.round(history.reduce((s, r) => s + r.accuracy,   0) / playCount);

    // 카테고리별 누적 정답률
    const catAcc = {};
    history.forEach(r => {
      if (!r.categoryStats) return;
      Object.entries(r.categoryStats).forEach(([cat, stat]) => {
        catAcc[cat] = catAcc[cat] || { correct: 0, total: 0 };
        catAcc[cat].correct += stat.correct;
        catAcc[cat].total   += stat.total;
      });
    });
    const categoryAccuracy = {};
    Object.entries(catAcc).forEach(([cat, stat]) => {
      categoryAccuracy[cat] = stat.total
        ? Math.round((stat.correct / stat.total) * 100)
        : 0;
    });

    // 최근 10게임 점수 (시간순)
    const recentScores = history.slice(-10).map(r => r.totalScore);

    return { playCount, bestScore, avgScore, avgAccuracy, categoryAccuracy, recentScores };
  },
};
