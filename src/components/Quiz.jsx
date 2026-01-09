import { useState, useEffect, useMemo } from 'react';
import { useQuiz } from '../context/QuizContext';
import { CheckCircle, XCircle, ArrowRight, AlertCircle } from 'lucide-react';

export default function Quiz() {
    const { currentQuestions, currentIndex, answerQuestion, nextQuestion, answers } = useQuiz();
    const question = currentQuestions[currentIndex];
    const selectedOption = answers[question.id];
    const isAnswered = !!selectedOption;

    const handleOptionClick = (key) => {
        if (isAnswered) return;
        answerQuestion(question.id, key);
    };

    // Randomize options only when question changes
    const shuffledOptions = useMemo(() => {
        const options = Object.entries(question.options);
        return options.sort(() => 0.5 - Math.random());
    }, [question.id]);


    // Scroll to top when question changes
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [currentIndex]);

    return (
        <div className="flex flex-col h-full">
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 h-2">
                <div
                    className="bg-blue-600 h-2 transition-all duration-300"
                    style={{ width: `${((currentIndex + 1) / currentQuestions.length) * 100}%` }}
                />
            </div>

            <div className="p-6 flex-1 overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <span className="text-sm font-medium text-gray-500">
                        Pregunta {currentIndex + 1} de {currentQuestions.length}
                    </span>
                    <span className="text-xs font-mono text-gray-400">ID: {question.id}</span>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mb-6 leading-relaxed">
                    {question.question}
                </h2>

                {question.image && (
                    <div className="mb-6 rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                        <img
                            src={question.image}
                            alt="Referencia para la pregunta"
                            className="w-full h-auto object-contain max-h-64 bg-gray-50"
                        />
                    </div>
                )}

                <div className="space-y-3">
                    {shuffledOptions.map(([key, text], index) => {
                        if (!text) return null; // Skip empty options if any

                        let stateClass = "border-gray-200 hover:border-blue-400 hover:bg-blue-50";
                        let icon = null;

                        if (isAnswered) {
                            if (key === question.answer) {
                                stateClass = "border-green-500 bg-green-50 text-green-900";
                                icon = <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />;
                            } else if (key === selectedOption) {
                                stateClass = "border-red-500 bg-red-50 text-red-900";
                                icon = <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />;
                            } else {
                                stateClass = "border-gray-100 text-gray-400 opacity-50";
                            }
                        }

                        const label = String.fromCharCode(65 + index);

                        return (
                            <button
                                key={key}
                                onClick={() => handleOptionClick(key)}
                                disabled={isAnswered}
                                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-start gap-3 group ${stateClass}`}
                            >
                                <div className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 text-sm font-medium ${isAnswered && key === question.answer ? 'border-green-500 text-green-700' :
                                    isAnswered && key === selectedOption ? 'border-red-500 text-red-700' :
                                        'border-gray-300 text-gray-500 group-hover:border-blue-400 group-hover:text-blue-600'
                                    }`}>
                                    {label}
                                </div>
                                <span className="flex-1">{text}</span>
                                {icon}
                            </button>
                        );
                    })}
                </div>

                {isAnswered && (
                    <div className={`mt-6 p-4 rounded-xl flex items-start gap-3 ${selectedOption === question.answer ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                        <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="font-bold">
                                {selectedOption === question.answer ? '¡Correcto!' : 'Incorrecto'}
                            </p>
                            {selectedOption !== question.answer && (
                                <p className="text-sm mt-1">
                                    La respuesta correcta es la opción <strong>{String.fromCharCode(65 + shuffledOptions.findIndex(([k]) => k === question.answer))}</strong>.
                                </p>
                            )}
                        </div>
                    </div>
                )}
            </div>

            <div className="p-6 border-t bg-gray-50">
                <button
                    onClick={nextQuestion}
                    disabled={!isAnswered}
                    className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-lg transition-all ${isAnswered
                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-blue-200 transform hover:-translate-y-0.5'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                >
                    {currentIndex === currentQuestions.length - 1 ? 'Ver Resultados' : 'Siguiente Pregunta'}
                    <ArrowRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
