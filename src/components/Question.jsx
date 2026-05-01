function Question({ data, handleAnswerClick, selected }) {
  return (
    <div>
      {/* Question text */}
      <h2 className="text-xl font-semibold mb-4">
        {data.question}
      </h2>

      {/* Answer options */}
      <div className="space-y-3">
        {data.options.map((option, index) => {
          //  Base Tailwind styles
          let baseStyle =
            "w-full text-left px-4 py-2 rounded-lg border transition";

          let bgColor = "bg-gray-200 hover:bg-gray-300";

          // Change color after user selects an answer
          if (selected) {
            if (option === data.answer) {
              bgColor = "bg-green-500 text-white";
            } else if (option === selected) {
              bgColor = "bg-red-500 text-white";
            }
          }

          return (
            <button
              key={index}
              onClick={() => handleAnswerClick(option)} // EVENT LISTENER
              className={`${baseStyle} ${bgColor}`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Question;