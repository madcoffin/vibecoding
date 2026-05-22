# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

빌드 도구 없이 브라우저에서 바로 실행되는 Vanilla JS 상식 퀴즈 게임입니다.

## 실행 방법

빌드 단계 없음. `index.html`을 브라우저에서 직접 열거나 로컬 서버로 서빙합니다.

```bash
python3 -m http.server 8080   # 권장
npx serve .
```

## 파일 구조

```
quizgame/
├── index.html          # 6개 화면 + 일시정지 오버레이 + 토스트
├── css/style.css       # CSS 변수 기반 라이트/다크모드, 애니메이션, 반응형
└── js/
    ├── data.js         # 80문제 배열 (전역 변수 questions[])
    ├── storage.js      # LocalDataManager (localStorage CRUD)
    └── app.js          # 게임 상태·로직·DOM 조작 전체
```

스크립트 로드 순서: `data.js` → `storage.js` → `app.js`

## 아키텍처

### 화면 전환
`screen` 클래스를 가진 `<div>` 6개를 `active` 클래스로 전환합니다. `showScreen(name)` 함수가 담당하며 `window.scrollTo(0,0)`을 함께 호출합니다.

| screen name | 역할 |
|-------------|------|
| `home` | 닉네임 입력, 개인 최고기록, 순위표/통계 진입 |
| `mode` | 게임 모드·카테고리·난이도 선택 |
| `quiz` | 문제 풀이 (타이머·힌트·일시정지) |
| `result` | 결과 + 카테고리별 성적 + 클립보드 공유 |
| `leaderboard` | 기간(전체/오늘/주간) × 카테고리 TOP 10 |
| `dashboard` | 누적 통계 + 카테고리 정답률 바 + SVG 점수 차트 |

### 상태 (`app.js` 최상단 `state` 객체)
```js
{ nickname, gameMode, selectedCategory, selectedDifficulty,
  questions, currentIndex, score, answers, gameStatus,
  timerInterval, timeRemaining, questionStartMs, pausedAt,  // 타이머
  streak, longestStreak,                                     // 콤보
  hintsRemaining, hintUsedOnThis, eliminatedIdxs }           // 힌트
```

### 게임 흐름
`initHome()` → `toModeScreen()` → `initGame()` → `loadQuestion()` →
`handleAnswer()` / `handleTimeout()` → `showFeedback()` → `nextQuestion()` (반복) → `endGame()`

일시정지: `pauseGame()` / `resumeGame()` — `questionStartMs += Date.now() - pausedAt` 로 timeSpent 오차 방지.

### 점수 계산 (`ScoreManager`)

| 조건 | 점수 |
|------|------|
| 정답 기본 | +10 |
| 응답 < 10초 | +3 |
| 힌트 미사용 | +2 |
| 연속 2회 | +1 |
| 연속 3–4회 | +2 |
| 연속 5회+ | +3 |

### 게임 모드

| 모드 | 문제 수 | 시간 제한 | 문제 출처 |
|------|---------|-----------|-----------|
| `full` | 40 | 없음 | 전체 셔플 |
| `category` | 10 | 없음 | 선택 카테고리 |
| `speed` | 20 | 15초/문제 | 4카테고리 × 5문제 |

난이도 필터(`all`/`하`/`중`/`상`) 적용 시 pool이 줄어들며, mode.questions보다 적으면 가용 문제 전부 사용.

### 문제 데이터 (`js/data.js`)
전역 배열 `questions`에 80개 객체를 담습니다.

```js
{
  id: 'KH-001',           // KH/SC/GE/GK + 3자리 번호 (001~020)
  category: '한국사',      // '한국사' | '과학' | '지리' | '일반상식'
  difficulty: '하',        // '하' | '중' | '상'
  question: '...',
  options: ['A','B','C','D'],   // 항상 4개
  correctAnswer: 0,             // options 배열의 인덱스 (0–3)
  explanation: '...',
}
```

난이도 분포: 카테고리별 하 6 / 중 10 / 상 4 (총 80문제)

### 로컬 스토리지 (`js/storage.js`)
`LocalDataManager` 객체가 `quizgame_history` 키에 JSON 배열을 저장합니다. 최대 500건 유지.

| 메서드 | 설명 |
|--------|------|
| `saveResult(result)` | playId·timestamp 자동 추가 후 저장 |
| `getBestScore()` | 전체 최고점 |
| `getLeaderboard(period, category)` | 기간/카테고리 필터 후 점수순 TOP 10 |
| `getStats()` | playCount·bestScore·avgScore·categoryAccuracy·recentScores |

### 다크모드
`<html data-theme="dark|light">` 속성 + CSS 변수(`:root` / `[data-theme="dark"]`)로 구현. 선택값을 `quizgame_theme` 키에 저장.

### 키보드 단축키 (퀴즈 화면)
`1`–`4`: 선택지 선택 · `Enter`: 다음 문제 · `P`: 일시정지 · `H`: 힌트 · `Esc`: 일시정지 해제
