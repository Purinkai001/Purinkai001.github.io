// src/contexts/QuizContext.jsx
import { createContext, useReducer } from 'react';

const HISTORY_STORAGE_KEY = 'quizAppHistory_Simple_v2';
const CUSTOM_QUIZZES_STORAGE_KEY = 'quizAppCustomQuizzes_v1';
const CARD_STATS_STORAGE_KEY = 'quizAppCardStats_v1';

const quizReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_HISTORY_ENTRY': {
            const newHistory = [...state.history, action.payload];
            localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(newHistory));
            return { ...state, history: newHistory };
        }
        case 'SAVE_CUSTOM_QUIZ': {
            const newCustomQuizzes = { ...state.savedCustomQuizzes, ...action.payload };
            localStorage.setItem(CUSTOM_QUIZZES_STORAGE_KEY, JSON.stringify(newCustomQuizzes));
            return { ...state, savedCustomQuizzes: newCustomQuizzes };
        }
        case 'UPDATE_CARD_STATS': {
            const newCardStats = { ...state.cardStats };
            const { topic, cardStatuses, deck } = action.payload;

            deck.forEach((card, index) => {
                const cardId = `${topic}-${card.id}`;
                const status = cardStatuses[index];

                if (!newCardStats[cardId]) {
                    newCardStats[cardId] = {
                        question: card.question,
                        topic: topic,
                        correctCount: 0,
                        wrongCount: 0,
                    };
                }

                if (status === 'correct') {
                    newCardStats[cardId].correctCount += 1;
                } else if (status === 'wrong') {
                    newCardStats[cardId].wrongCount += 1;
                }
            });

            localStorage.setItem(CARD_STATS_STORAGE_KEY, JSON.stringify(newCardStats));
            return { ...state, cardStats: newCardStats };
        }
        default:
            return state;
    }
};

const loadInitialState = () => {
    try {
        const storedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);
        const storedCustomQuizzes = localStorage.getItem(CUSTOM_QUIZZES_STORAGE_KEY);
        const storedCardStats = localStorage.getItem(CARD_STATS_STORAGE_KEY);
        return {
            history: storedHistory ? JSON.parse(storedHistory) : [],
            savedCustomQuizzes: storedCustomQuizzes ? JSON.parse(storedCustomQuizzes) : {},
            cardStats: storedCardStats ? JSON.parse(storedCardStats) : {},
        };
    } catch (error) {
        console.error("Failed to load state from localStorage", error);
        return {
            history: [],
            savedCustomQuizzes: {},
            cardStats: {},
        };
    }
};

const initialState = loadInitialState();

// This remains a named export
export const QuizContext = createContext(null);

// ** THE FIX IS HERE: Ensure this constant is named `QuizProvider` **
const QuizProvider = ({ children }) => {
    const [state, dispatch] = useReducer(quizReducer, initialState);

    return (
        <QuizContext.Provider value={{ state, dispatch }}>
            {children}
        </QuizContext.Provider>
    );
};

// ** AND THE EXPORT USES THE EXACT SAME NAME **
export default QuizProvider;