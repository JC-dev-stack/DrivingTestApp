import { useEffect } from 'react';
import { useQuiz } from '../context/QuizContext';
import { RefreshCw, Trophy, AlertTriangle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Result() {
    const { score, currentQuestions, restartQuiz } = useQuiz();
    const total = currentQuestions.length;
    const percentage = (score / total) * 100;

    useEffect(() => {
        if (percentage === 100) {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        }
    }, [percentage]);

    let message = '';
    let colorClass = '';
    let Icon = null;

    if (percentage === 100) {
        message = '¡Excelente! Dominas el reglamento.';
        colorClass = 'text-green-600 bg-green-100';
        Icon = Trophy;
    } else if (percentage >= 80) {
        message = '¡Muy bien! Estás listo para el examen.';
        colorClass = 'text-blue-600 bg-blue-100';
        Icon = Trophy;
    } else if (percentage >= 60) {
        message = 'Bien, pero puedes mejorar.';
        colorClass = 'text-yellow-600 bg-yellow-100';
        Icon = AlertTriangle;
    } else {
        message = 'Necesitas estudiar más.';
        colorClass = 'text-red-600 bg-red-100';
        Icon = AlertTriangle;
    }

    return (
        <div className="flex flex-col items-center justify-center p-8 text-center h-full space-y-8">
            <div className={`p-6 rounded-full ${colorClass} mb-4`}>
                <Icon className="w-16 h-16" />
            </div>

            <div className="space-y-2">
                <h2 className="text-4xl font-bold text-gray-900">
                    {score} / {total}
                </h2>
                <p className="text-xl font-medium text-gray-600">
                    {message}
                </p>
            </div>

            <div className="w-full max-w-xs bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                    className={`h-full transition-all duration-1000 ease-out ${percentage >= 80 ? 'bg-green-500' : percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                    style={{ width: `${percentage}%` }}
                />
            </div>

            <button
                onClick={restartQuiz}
                className="group flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
            >
                <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                Take quiz again
            </button>
        </div>
    );
}
