# Prompt Quizzer – A Quiz Game

**Web Dev I – Lab Assignment 4**

A simple JavaScript quiz game that runs in the browser console using `prompt()` for user input and `alert()` for feedback and final score display.

## Features
- Stores questions and answers in an array of objects (`quizQuestions`).
- Uses a `for` loop inside the `runQuiz()` function to ask each question one by one.
- Normalizes user input with `.toLowerCase()` and `.trim()` so capitalization and extra spaces do not cause false mismatches.
- Tracks the user's score and gives immediate feedback after every question.
- Displays the final score out of the total number of questions at the end.

## How to Run
1. Open any web browser (Chrome, Edge, Firefox, etc.).
2. Open the Developer Tools Console (`F12` or `Ctrl + Shift + J` on Windows / `Cmd + Option + J` on Mac).
3. Copy the entire contents of `quiz.js`, paste it into the console, and press `Enter`.
4. Answer each prompt and view your final score at the end.

## Files
- `quiz.js` – Contains the `quizQuestions` array and `runQuiz()` function.
- `README.md` – Project overview and instructions.
