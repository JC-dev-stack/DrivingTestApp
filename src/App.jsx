import { QuizProvider, useQuiz } from './context/QuizContext';
import Landing from './components/Landing';
import Quiz from './components/Quiz';
import Result from './components/Result';

function AppContent() {
  const { isStarted, isFinished } = useQuiz();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden">
        {!isStarted && <Landing />}
        {isStarted && !isFinished && <Quiz />}
        {isFinished && <Result />}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <QuizProvider>
      <AppContent />
    </QuizProvider>
  );
}
