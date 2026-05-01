function Result({ score, totalQuestions, onRestart }) {
  // Performance message logic
  const getMessage = () => {
    const percent = (score / totalQuestions) * 100;

    if (percent === 100) return "Perfect score! 🔥";
    if (percent >= 70) return "Great job 👍";
    if (percent >= 50) return "Good effort 🙂";
    return "Keep practicing 💪";
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">

      {/*  Result Card */}
      <div className="bg-white p-8 rounded-xl shadow-md text-center w-full max-w-md">

        {/* Title */}
        <h2 className="text-2xl font-bold mb-4">
          Quiz Completed 🎉
        </h2>

        {/*  Score */}
        <p className="text-gray-600 mb-2">
          Your Score
        </p>

        <p className="text-4xl font-bold text-blue-600 mb-4">
          {score} / {totalQuestions}
        </p>

        {/* Message */}
        <p className="text-gray-500 mb-6">
          {getMessage()}
        </p>

        {/* Restart Button */}
        <button
          onClick={onRestart}
          className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition"
        >
          Restart Quiz
        </button>

      </div>
    </div>
  );
}

export default Result;