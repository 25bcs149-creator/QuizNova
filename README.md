# QuizNova – Interactive Quiz Platform

QuizNova is a responsive, browser-based quiz platform built as a personal development project. Visitors can explore ten topics, answer multiple-choice and true-or-false questions, track a countdown, and review explanations after submitting. Quiz play does not require an account.

## Features

- Landing page with topic shortcuts and a daily challenge.
- Dashboard with ten quiz topics, search, category filters, and difficulty filters.
- Ten questions in each quiz, including multiple-choice and true-or-false questions.
- Question navigation, progress indicator, and a ten-minute countdown.
- Automatic scoring with correct, incorrect, and unanswered totals.
- Answer review with the correct answer and a short explanation.
- Guest quiz history saved in the browser with LocalStorage.
- Three hints and one 50:50 lifeline per quiz. The 50:50 lifeline is unavailable on true-or-false questions because removing two wrong choices would reveal the answer.
- XP for correct answers, a speed bonus for a correct first answer submitted within ten seconds, and Beginner, Intermediate, Advanced, and Expert levels.
- Local achievements for a first quiz, a perfect score, ten completed quizzes, and a daily challenge.
- Consecutive day streak tracking, question bookmarks, and a saved dark or light theme.
- Optional local profile name; it does not create a server account.
- Daily, weekly, and all-time leaderboard tabs using clearly labelled sample data.
- Responsive layout for desktop and mobile screens.

## Technologies used

- HTML5
- CSS3
- Vanilla JavaScript
- Browser LocalStorage

## Folder structure

```text
QuizNova/
├── html/
│   ├── index.html
│   ├── dashboard.html
│   ├── quiz.html
│   ├── result.html
│   ├── leaderboard.html
│   └── login.html
├── css/
│   └── style.css
├── javascript/
│   └── script.js
└── README.md
```

## Run locally

1. Download or clone this project.
2. Open `html/index.html` in a modern browser. For the best experience, use a simple local static server (for example, VS Code Live Server) and open that page.
3. Select **Play now**, choose a quiz, answer questions, and submit. Results and completed quiz history are saved in LocalStorage for that browser.

No package installation or build step is required. The optional font import uses Google Fonts; the site falls back to system fonts if it is unavailable.

## Future improvements

- Add a backend and secure user accounts for cross-device profiles.
- Let quiz authors create and share question sets.
- Store leaderboard scores in a database and add anti-cheat validation.
- Add more question packs, accessibility preferences, and language options.
- Add automated checks for navigation, scoring, and responsive layouts.
