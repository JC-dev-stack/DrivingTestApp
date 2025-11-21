import { createContext, useContext, useReducer } from 'react';
import questionsData from '../data/questions.json';

const QuizContext = createContext();

const initialState = {
    allQuestions: questionsData,
    currentQuestions: [],
    currentIndex: 0,
    score: 0,
    answers: {}, // { questionId: selectedOption }
    isFinished: false,
    isStarted: false,
};

function quizReducer(state, action) {
    switch (action.type) {
        case 'START_QUIZ': {
            const shuffled = [...state.allQuestions].sort(() => 0.5 - Math.random());
            const selected = shuffled.slice(0, 5);
            return {
                ...initialState,
                allQuestions: state.allQuestions,
                currentQuestions: selected,
                isStarted: true,
            };
        }
        case 'ANSWER_QUESTION': {
            const { questionId, option } = action.payload;
            const isCorrect = state.currentQuestions.find(q => q.id === questionId).answer === option;
            return {
                ...state,
                answers: { ...state.answers, [questionId]: option },
                score: isCorrect ? state.score + 1 : state.score,
            };
        }
        case 'NEXT_QUESTION': {
            const nextIndex = state.currentIndex + 1;
            if (nextIndex >= state.currentQuestions.length) {
                return { ...state, isFinished: true };
            }
            return { ...state, currentIndex: nextIndex };
        }
        case 'RESTART': {
            return quizReducer(state, { type: 'START_QUIZ' });
        }
        default:
            return state;
    }
}

export function QuizProvider({ children }) {
    const [state, dispatch] = useReducer(quizReducer, initialState);

    const startQuiz = () => dispatch({ type: 'START_QUIZ' });
    const answerQuestion = (questionId, option) => dispatch({ type: 'ANSWER_QUESTION', payload: { questionId, option } });
    const nextQuestion = () => dispatch({ type: 'NEXT_QUESTION' });
    const restartQuiz = () => dispatch({ type: 'RESTART' });

    return (
        <QuizContext.Provider value={{ ...state, startQuiz, answerQuestion, nextQuestion, restartQuiz }}>
            {children}
        </QuizContext.Provider>
    );
}

export function useQuiz() {
    return useContext(QuizContext);
}
