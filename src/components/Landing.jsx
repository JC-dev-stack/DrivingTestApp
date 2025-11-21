import { Car, Play } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';

export default function Landing() {
    const { startQuiz } = useQuiz();

    return (
        <div className="flex flex-col items-center justify-center p-8 text-center space-y-8">
            <div className="bg-blue-100 p-6 rounded-full">
                <Car className="w-16 h-16 text-blue-600" />
            </div>

            <div className="space-y-2">
                <h1 className="text-3xl font-bold text-gray-900">
                    Simulacro de Examen de Manejo
                </h1>
                <p className="text-gray-600 max-w-md mx-auto">
                    Pon a prueba tus conocimientos con 5 preguntas aleatorias del balotario oficial.
                </p>
            </div>

            <button
                onClick={startQuiz}
                className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-200"
            >
                <Play className="w-5 h-5 fill-current" />
                Iniciar Simulacro
            </button>

            <div className="text-sm text-gray-400 pt-8">
                Basado en el Balotario de Preguntas Oficial
            </div>
        </div>
    );
}
