import Quiz from "./components/Quiz";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">

      {/*  Header */}
      <header className="bg-white shadow-md py-4 px-6">
        <h1 className="text-2xl font-bold text-center text-blue-600">
          React Quiz App
        </h1>

        <p className="text-center text-sm text-gray-500 mt-1">
          Test your React knowledge 
        </p>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <Quiz />
      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-gray-400 py-3">
        Built with React + Tailwind CSS
      </footer>

    </div>
  );
}

export default App;