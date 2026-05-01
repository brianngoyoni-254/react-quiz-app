#  React Quiz App

A simple interactive quiz application built with **React + Tailwind CSS**.
The app tests users on basic React knowledge with timed questions, score tracking, and a final results screen.

---

## Features

* 15 multiple-choice React questions
* 15-second timer per question
* Instant feedback (correct/incorrect answers highlighted)
* Auto move to next question after answering
* Shuffled questions and options on each restart
* Score tracking system
* Final result screen with score summary
* Restart quiz functionality
* Local state management using React hooks

---

## Tech Stack

* React (Vite)
* JavaScript (ES6+)
* Tailwind CSS
* React Hooks (`useState`, `useEffect`)

---

## Project Structure

```
src/
│
├── components/
│   ├── Quiz.jsx        # Main quiz logic
│   ├── Question.jsx    # Question + options UI
│   ├── Result.jsx      # Final score screen
│
├── App.jsx             # Main app layout
├── main.jsx            # Entry point
```

---

## How It Works

### 1. Start Quiz

* User clicks **Start Quiz**
* Questions are shuffled
* Timer starts (15 seconds per question)

### 2. Answer Question

* User selects an option
* Correct answer turns **green**
* Wrong answer turns **red**
* Score updates automatically

### 3. Auto Navigation

* After selection, next question loads automatically
* If time runs out, next question loads automatically

### 4. Finish Quiz

* After last question:

  * Final score is displayed
  * User can restart quiz

---

## Scoring System

* +1 point for each correct answer
* No penalty for wrong answers
* Final score displayed as:

```
Your Score: 12 / 15
```

---

## Restart Behavior

When restarting:

* Questions are reshuffled
* Options are reshuffled
* Score resets to 0
* Timer resets to 15 seconds

---

##  Concepts Practiced

* React component structure
* State management (`useState`)
* Side effects (`useEffect`)
* Event handling
* Conditional rendering
* Component reuse
* UI feedback logic

---

## UI Flow

1. Start Screen
2. Question Screen (with timer)
3. Result Screen
4. Restart Quiz

---

## Future Improvements

* Add difficulty levels (Easy / Medium / Hard)
* Add progress bar
* Add sound effects for correct/wrong answers
* Store high scores in localStorage
* Add animations between questions
* Add categories (React, JS, CSS quizzes)

---

## Getting Started

```bash
# install dependencies
npm install

# run development server
npm run dev
```

---

##  Author

Built as a learning project to understand React fundamentals and hooks through a real-world mini application.


