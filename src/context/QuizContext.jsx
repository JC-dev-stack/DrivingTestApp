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
    seenQuestionIds: [],
};

function quizReducer(state, action) {
    switch (action.type) {
        case 'START_QUIZ': {
            let availableQuestions = state.allQuestions.filter(
                q => !state.seenQuestionIds.includes(q.id)
            );

            // If we don't have enough questions left for a full round (5),
            // reset the seen list and use all questions again.
            // Or if you prefer to just use what's left and then reset, 
            // but usually a full quiz is desired. 
            // Let's say if less than 5, we reset to ensure a full quiz.
            if (availableQuestions.length < 5) {
                availableQuestions = state.allQuestions;
                // We also need to reset seenQuestionIds in the state, 
                // but we'll do that by just starting fresh with the new selection.
                // However, we should probably keep the ones we just selected as "seen".
            }

            const shuffled = [...availableQuestions].sort(() => 0.5 - Math.random());
            const selected = shuffled.slice(0, 5);

            // If we reset (availableQuestions was re-assigned), we should clear previous seenIds
            // and only add the new ones. 
            // If we didn't reset, we append to existing seenIds.

            let newSeenIds;
            if (availableQuestions.length === state.allQuestions.length && state.seenQuestionIds.length > 0 && state.allQuestions.length >= 5) {
                // This means we reset because we ran out.
                newSeenIds = selected.map(q => q.id);
            } else {
                newSeenIds = [...state.seenQuestionIds, ...selected.map(q => q.id)];
            }

            return {
                ...initialState,
                allQuestions: state.allQuestions,
                currentQuestions: selected,
                isStarted: true,
                seenQuestionIds: newSeenIds,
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
