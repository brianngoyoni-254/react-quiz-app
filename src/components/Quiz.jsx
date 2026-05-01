import { useState, useEffect } from "react";
import Result from "./Result";

// Utility to shuffle arrays
const shuffleArray = (array) => {
  return [...array].sort(() => Math.random() - 0.5);
};

function Quiz() {
  //  Original questions (static source)
  const originalQuestions = [
    { question: "What is React?", options: ["A database", "A JavaScript library", "A server", "A language"], answer: "A JavaScript library" },
    { question: "Who developed React?", options: ["Google", "Facebook", "Microsoft", "Twitter"], answer: "Facebook" },
    { question: "What hook is used for state?", options: ["useFetch", "useState", "useData", "useEffect"], answer: "useState" },
    { question: "What is JSX?", options: ["A CSS file", "A JS extension", "A database", "A server"], answer: "A JS extension" },
    { question: "Which method renders React to DOM?", options: ["render()", "ReactDOM.render()", "mount()", "start()"], answer: "ReactDOM.render()" },
    { question: "What is a component?", options: ["Reusable UI piece", "Database", "API", "Hook"], answer: "Reusable UI piece" },
    { question: "Props are?", options: ["Functions", "Inputs to components", "States", "Hooks"], answer: "Inputs to components" },
    { question: "State is?", options: ["Static data", "Dynamic data", "CSS", "HTML"], answer: "Dynamic data" },
    { question: "Which hook handles side effects?", options: ["useState", "useEffect", "useRef", "useMemo"], answer: "useEffect" },
    { question: "React is?", options: ["Backend framework", "Frontend library", "Database", "Language"], answer: "Frontend library" },
    { question: "Keys in React help?", options: ["Styling", "Identify list items", "Routing", "State"], answer: "Identify list items" },
    { question: "What is useRef used for?", options: ["State", "DOM reference", "Routing", "API"], answer: "DOM reference" },
    { question: "React apps are?", options: ["Multi-page", "Single-page", "Server-only", "Static"], answer: "Single-page" },
    { question: "Which hook optimizes performance?", options: ["useEffect", "useMemo", "useState", "useRef"], answer: "useMemo" },
    { question: "Event handling uses?", options: ["camelCase", "lowercase", "UPPERCASE", "snake_case"], answer: "camelCase" }
  ];

  // State
  const [questions, setQuestions] = useState([]); // 🔀 dynamic shuffled questions
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  //  Game state
  const [quizStarted, setQuizStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  //  Timer
  const [timeLeft, setTimeLeft] = useState(15);

  // START QUIZ (shuffle everything)
  const startQuiz = () => {
    const shuffled = shuffleArray(originalQuestions).map((q) => ({
      ...q,
      options: shuffleArray(q.options),
    }));

    setQuestions(shuffled);
    setQuizStarted(true);
    setTimeLeft(15);
  };

  // TIMER (only runs when active)
  useEffect(() => {
    if (!quizStarted || finished || selected) return;

    if (timeLeft === 0) {
      handleNext();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, quizStarted, finished, selected]);

  //  ANSWER CLICK
  const handleAnswerClick = (option) => {
    if (selected) return;

    setSelected(option);

    const isCorrect = option === questions[currentQuestion].answer;

    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    // auto-next after feedback
    setTimeout(() => {
      handleNext();
    }, 800);
  };

  // NEXT QUESTION
  const handleNext = () => {
    setSelected(null);
    setTimeLeft(15);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  //  RESTART (reshuffle again)
  const handleRestart = () => {
    setQuestions([]);
    setCurrentQuestion(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setQuizStarted(false);
    setTimeLeft(15);
  };

  //  RESULT SCREEN
  if (finished) {
    return (
      <Result
        score={score}
        totalQuestions={questions.length}
        onRestart={handleRestart}
      />
    );
  }

  // START SCREEN
  if (!quizStarted) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="bg-white p-8 rounded-xl shadow-md text-center">
          <h2 className="text-2xl font-bold mb-4">
            React Quiz Challenge 
          </h2>

          <p className="text-gray-500 mb-6">
            Click start to begin. 15 seconds per question.
          </p>

          <button
            onClick={startQuiz}
            className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  //  QUIZ UI
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">

        {/* Question */}
        <h2 className="text-xl font-semibold mb-2">
          {questions[currentQuestion].question}
        </h2>

        {/* Timer */}
        <p className="text-sm text-red-500 mb-2">
          Time left: {timeLeft}s
        </p>

        {/* Progress */}
        <p className="text-sm text-gray-500 mb-4">
          Question {currentQuestion + 1} / {questions.length}
        </p>

        {/* Options */}
        <div className="space-y-3">
          {questions[currentQuestion].options.map((option, index) => {
            let base =
              "w-full text-left px-4 py-2 rounded-lg border transition";

            let color = "bg-gray-200 hover:bg-gray-300";

            if (selected) {
              if (option === questions[currentQuestion].answer) {
                color = "bg-green-500 text-white";
              } else if (option === selected) {
                color = "bg-red-500 text-white";
              }
            }

            return (
              <button
                key={index}
                disabled={selected !== null}
                onClick={() => handleAnswerClick(option)}
                className={`${base} ${color}`}
              >
                {option}
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}

export default Quiz;