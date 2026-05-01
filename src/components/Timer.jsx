import { useEffect, useState } from "react";

function Timer({ duration, onTimeUp, currentQuestion }) {
  // Local timer state
  const [timeLeft, setTimeLeft] = useState(duration);

  // Reset timer whenever question changes
  useEffect(() => {
    setTimeLeft(duration);
  }, [currentQuestion, duration]);

  //  Countdown logic
  useEffect(() => {
    if (timeLeft === 0) {
      onTimeUp(); // notify parent (Quiz.jsx)
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, onTimeUp]);

  // Optional: dynamic color (green → yellow → red)
  const getColor = () => {
    if (timeLeft > 10) return "text-green-500";
    if (timeLeft > 5) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <div className="mb-3">
      {/*  Timer text */}
      <p className={`text-sm font-semibold ${getColor()}`}>
        Time left: {timeLeft}s
      </p>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 h-2 rounded mt-1">
        <div
          className="h-2 rounded bg-blue-500 transition-all duration-1000"
          style={{
            width: `${(timeLeft / duration) * 100}%`
          }}
        ></div>
      </div>
    </div>
  );
}

export default Timer;