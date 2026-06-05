---
name: career-quiz-react
description: "Workspace agent for building a client-side React career recommendation quiz app using JSON-driven questions and yes/no scoring. Use when you want a polished React SPA that loads questions and profession weights from JSON, collects four yes/no answers, computes a score per profession, and displays the top recommendation with a justification."
---

## Purpose
This custom agent is specialized for building a React single-page application that:
- presents 4 career-quiz questions
- lets the user answer each question with a `yes` or `no` select
- stores questions and profession weights in a JSON file loaded at runtime
- adds weights to each profession only when the user answers `yes`
- calculates the total score for each profession at the end
- shows the profession with the highest score and why it fits the user
- runs entirely on the client side with a modern polished UI

## Use When
- creating a React career recommendation quiz
- implementing a JSON-driven question/weight model
- building a client-side-only SPA in React
- designing a user flow with home, quiz, and result screens
- needing a modern and clean interface

## Requirements
- Load questions and profession weights from a JSON file at runtime
- Use a `select` input for each question with options like `כן מתאים לי` and `לא מתאים לי`
- Add profession weights only when the answer is `yes`
- Do not add points for `no`
- After the quiz, compute and display the profession with the highest total score
- Include a short explanation for why that profession is the best match
- Use React functional components and hooks
- Keep the implementation client-side only

## Suggested Components
- `HomePage` — introduction and start button
- `QuizPage` — renders questions, select controls, and navigation
- `ResultPage` — displays the recommended profession and reasoning
- `App` — page routing/state management between home, quiz, and result

## Example prompts
- "Build the React career recommendation quiz app with JSON-driven questions and yes/no answers."
- "Scaffold the client-side only React app that recommends a profession based on 4 weighted questions."
- "Create the JSON file, React components, and styling for the career quiz UI."
