// src/pages/FlashcardDeckPage.jsx
import { useState, useEffect, useContext } from 'react'; // ** FIX: Added useContext **
import { useLocation, Link, useNavigate } from 'react-router-dom';
import Flashcard from '../components/Flashcard';
import { QuizContext } from '../contexts/QuizContext'; // ** FIX: Added QuizContext import **

// This would be imported from a shared data source
const DUMMY_QUIZ_DATA = {
    chemistry: { topic: "Chemistry", questions: [/* ... */] },
    biology: { topic: "Biology", questions: [/* ... */] },
    tech: { topic: "Tech", questions: [/* ... */] },
};

const FlashcardDeckPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { dispatch } = useContext(QuizContext); // This will now work correctly

    const [originalDeck, setOriginalDeck] = useState(null);
    const [currentDeck, setCurrentDeck] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardStatuses, setCardStatuses] = useState([]);
    const [isFinished, setIsFinished] = useState(false);

    // This effect initializes or resets the deck when the location state changes
    useEffect(() => {
        const { type, topic, deckData } = location.state || {};

        if (!type) {
            navigate('/flashcards');
            return;
        }

        let loadedDeck;
        if (type === 'topic') {
            loadedDeck = DUMMY_QUIZ_DATA[topic] || { topic: 'Unknown', questions: [] };
        } else if (type === 'custom') {
            loadedDeck = deckData;
        }

        setOriginalDeck(loadedDeck);
        setCurrentDeck(loadedDeck);
        setCardStatuses(new Array(loadedDeck.questions.length).fill('unseen'));
        setCurrentIndex(0);
        setIsFinished(false);
    }, [location.state, navigate]);

    // This effect saves the session data to analytics when a session is finished
    useEffect(() => {
        if (isFinished && originalDeck) {
            // We only update stats for the original deck, not for retry sessions.
            if (currentDeck.topic === originalDeck.topic) {
                dispatch({
                    type: 'UPDATE_CARD_STATS',
                    payload: {
                        topic: originalDeck.topic,
                        cardStatuses: cardStatuses,
                        deck: originalDeck.questions,
                    },
                });
            }
        }
    }, [isFinished, originalDeck, currentDeck, cardStatuses, dispatch]);

    const handleFeedback = (status) => {
        const newStatuses = [...cardStatuses];
        newStatuses[currentIndex] = status;
        setCardStatuses(newStatuses);

        if (currentIndex < currentDeck.questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            setIsFinished(true);
        }
    };

    const handleRetryWrong = () => {
        const wrongCards = originalDeck.questions.filter((_, index) => cardStatuses[index] === 'wrong');

        if (wrongCards.length === 0) {
            alert("Great job! You got everything right. Nothing to retry.");
            return;
        }

        const newDeck = {
            topic: `${originalDeck.topic} (Retry Wrong)`,
            questions: wrongCards,
        };

        setCurrentDeck(newDeck);
        setCardStatuses(new Array(newDeck.questions.length).fill('unseen'));
        setCurrentIndex(0);
        setIsFinished(false);
    };

    const handleRetryAll = () => {
        setCurrentDeck(originalDeck);
        setCardStatuses(new Array(originalDeck.questions.length).fill('unseen'));
        setCurrentIndex(0);
        setIsFinished(false);
    };

    if (!currentDeck) {
        return <p className="text-center text-xl mt-10">Loading deck...</p>;
    }

    if (isFinished) {
        const correctCount = cardStatuses.filter(s => s === 'correct').length;
        const wrongCount = cardStatuses.filter(s => s === 'wrong').length;

        return (
            <div className="max-w-2xl mx-auto p-4 text-center">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">🎉 Deck Complete!</h1>
                <div className="bg-white shadow-lg rounded-xl p-8 space-y-6">
                    <h2 className="text-2xl font-semibold">Your Results for "{originalDeck.topic}"</h2>
                    <div className="flex justify-around">
                        <div className="text-green-600">
                            <p className="text-4xl font-bold">{correctCount}</p>
                            <p>Correct</p>
                        </div>
                        <div className="text-red-600">
                            <p className="text-4xl font-bold">{wrongCount}</p>
                            <p>Wrong</p>
                        </div>
                    </div>
                    <div className="pt-4 space-y-4">
                        {wrongCount > 0 && (
                            <button onClick={handleRetryWrong} className="w-full bg-orange-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-orange-600 transition-colors">
                                Retry {wrongCount} Wrong Card(s)
                            </button>
                        )}
                        <button onClick={handleRetryAll} className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                            Retry Full Deck
                        </button>
                        <Link to="/flashcards" className="block pt-4 text-blue-600 hover:underline">
                            &larr; Choose a Different Deck
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    if (currentDeck.questions.length === 0) {
        return (
            <div className="text-center mt-10">
                <p>Could not find any cards in this deck.</p>
                <Link to="/flashcards" className="text-blue-500">Choose another topic</Link>
            </div>
        );
    }

    const currentCard = currentDeck.questions[currentIndex];

    return (
        <div className="max-w-2xl mx-auto p-4 flex flex-col items-center">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Studying: {currentDeck.topic}</h1>

            <div className="w-full mb-6">
                <Flashcard
                    key={`${currentDeck.topic}-${currentCard.id}`}
                    question={currentCard.question}
                    answer={currentCard.explanation || "No explanation provided."}
                    hint={currentCard.hint}
                />
            </div>

            <div className="w-full max-w-md mb-4 grid grid-cols-2 gap-4">
                <button
                    onClick={() => handleFeedback('wrong')}
                    className="bg-red-500 text-white font-bold py-4 rounded-lg hover:bg-red-600 transition-colors text-xl"
                >
                    ❌ Wrong
                </button>
                <button
                    onClick={() => handleFeedback('correct')}
                    className="bg-green-500 text-white font-bold py-4 rounded-lg hover:bg-green-600 transition-colors text-xl"
                >
                    ✔️ Correct
                </button>
            </div>

            <p className="font-semibold text-gray-700 mb-4">
                Card {currentIndex + 1} of {currentDeck.questions.length}
            </p>

            <div className="mt-8">
                <Link to="/flashcards" className="text-blue-600 hover:underline">
                    &larr; Back to Topic Selection
                </Link>
            </div>
        </div>
    );
};

export default FlashcardDeckPage;