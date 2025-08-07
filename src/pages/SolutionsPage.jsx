// src/pages/SolutionsPage.jsx
import { useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { QuizContext } from '../contexts/QuizContext';

const SolutionsPage = () => {
    const { entryId } = useParams();
    const { state } = useContext(QuizContext);
    const entry = state.history.find(e => e.id === entryId);

    // State to track the current question being reviewed
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!entry) {
        return (
            <div className="text-center mt-10">
                <p>Could not find quiz entry.</p>
                <Link to="/" className="text-blue-500">Go Home</Link>
            </div>
        );
    }

    const handleNext = () => {
        if (currentIndex < entry.deck.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    // Get the specific question and answer for the current index
    const question = entry.deck[currentIndex];
    const userAnswer = entry.answers.find(a => a.questionId === question.id);
    const responseTimeInSeconds = userAnswer ? (userAnswer.responseTime / 1000).toFixed(2) : 'N/A';

    return (
        <div className="max-w-3xl mx-auto p-4 space-y-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold">✍️ Review: {entry.topic}</h1>
                <p className="text-gray-600">Completed on {new Date(entry.date).toLocaleDateString()}</p>
            </div>

            {/* Question Display Card */}
            <div className="bg-white shadow-lg rounded-xl p-6 border-t-4" style={{ borderColor: userAnswer?.isCorrect ? '#22c55e' : '#ef4444' }}>
                <div className="flex justify-between items-start mb-4">
                    <p className="font-bold text-lg">Q{currentIndex + 1}: {question.question}</p>
                    <div className="text-right ml-4 flex-shrink-0">
                        <p className={`font-bold text-lg ${userAnswer?.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                            {userAnswer?.isCorrect ? 'Correct' : 'Incorrect'}
                        </p>
                        <p className="text-sm text-gray-500">
                            {responseTimeInSeconds}s
                        </p>
                    </div>
                </div>

                <ul className="space-y-2">
                    {question.choices.map((choice, i) => {
                        const isCorrectAnswer = i === question.answerIndex;
                        const isUserSelection = i === userAnswer?.selectedAnswerIndex;

                        let itemClass = "p-3 border rounded-md flex justify-between items-center ";
                        if (isCorrectAnswer) {
                            itemClass += "bg-green-100 border-green-400 font-semibold";
                        } else if (isUserSelection && !isCorrectAnswer) {
                            itemClass += "bg-red-100 border-red-400 line-through";
                        } else {
                            itemClass += "bg-gray-50";
                        }

                        return (
                            <li key={i} className={itemClass}>
                                <span>{choice}</span>
                                {isCorrectAnswer && <span className="text-green-700 font-bold">✔️ Correct Answer</span>}
                                {isUserSelection && !isCorrectAnswer && <span className="text-red-700 font-bold">❌ Your Answer</span>}
                            </li>
                        );
                    })}
                </ul>

                {question.explanation && (
                    <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
                        <p className="font-semibold text-blue-800">Explanation:</p>
                        <p className="text-blue-700">{question.explanation}</p>
                    </div>
                )}
            </div>

            {/* Navigation Controls */}
            <div className="flex justify-between items-center">
                <button
                    onClick={handlePrevious}
                    disabled={currentIndex === 0}
                    className="bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    &larr; Previous
                </button>
                <span className="font-semibold text-gray-700">
                    Question {currentIndex + 1} of {entry.deck.length}
                </span>
                <button
                    onClick={handleNext}
                    disabled={currentIndex === entry.deck.length - 1}
                    className="bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Next &rarr;
                </button>
            </div>

            <div className="text-center mt-6">
                <Link to={`/results/${entryId}`} className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700">
                    📊 Back to Results Summary
                </Link>
            </div>
        </div>
    );
};

export default SolutionsPage;