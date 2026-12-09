# Quizzy

Quizzy is a polished, responsive quiz application for testing general knowledge. It presents ten timed questions, provides immediate answer feedback, tracks the score, and shows a final results summary.

## Features

- 10 multiple-choice general knowledge questions
- 15-second countdown for every question
- Visual timer that turns red in the final five seconds
- Correct and incorrect answer feedback
- Automatic submission when the timer reaches zero
- Progress indicator and question count
- Final score, correct answer count, and incorrect answer count
- Performance-based result messages
- Responsive layout for desktop and mobile screens
- Restartable quiz without external dependencies

## Getting Started

No build step or package installation is required.

### Run locally

From the repository directory:

```bash
python -m http.server 4174
```

Then open `http://127.0.0.1:4174/` in a browser.

The app can also be opened directly through [index.html](index.html), although using a local web server is recommended.

## Project Structure

```text
Quiz-App/
|-- index.html    # Application markup and quiz screens
|-- styles.css    # Layout, design system, and responsive styles
|-- script.js     # Quiz data, timer, scoring, and interactions
`-- README.md     # Project documentation
```

## How It Works

1. The welcome screen introduces the quiz and its settings.
2. Starting the quiz begins a 15-second timer.
3. Selecting an answer locks the choices and highlights the correct response.
4. If time expires, the app reveals the correct answer without awarding a point.
5. The next question is loaded after the player advances.
6. The final screen calculates the score and adapts the result message to performance.

## Customization

Questions and answers are stored in the `questions` array in [script.js](script.js). Each question includes:

- `text`: the question shown to the player
- `answers`: an array of four possible responses
- `correct`: the zero-based index of the correct answer

The timer duration can be changed by updating the `15` value in `script.js` and the displayed quiz duration in `index.html`.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts

## Repository

GitHub: <https://github.com/riyariarora-bit/quiz-app>
