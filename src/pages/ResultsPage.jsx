// src/pages/ResultsPage.jsx
import { useContext, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { QuizContext } from '../contexts/QuizContext';

const ResultsPage = () => {
    const { entryId } = useParams();
    const { state } = useContext(QuizContext);
    const result = state.history.find(entry => entry.id === entryId);

    // useMemo will calculate the breakdown only when the result object changes.
    const performanceByDifficulty = useMemo(() => {
        if (!result) return {};

        const stats = {
            easy: { correct: 0, total: 0 },
            medium: { correct: 0, total: 0 },
            hard: { correct: 0, total: 0 },
        };

        result.deck.forEach(question => {
            const difficulty = question.difficulty;
            const answer = result.answers.find(a => a.questionId === question.id);

            if (stats[difficulty] && answer) {
                stats[difficulty].total++;
                if (answer.isCorrect) {
                    stats[difficulty].correct++;
                }
            }
        });
        return stats;
    }, [result]);


    if (!result) {
        return (
            <div className="text-center mt-10">
                <p>Results not found.</p>
                <Link to="/" className="text-blue-500">Go Home</Link>
            </div>
        );
    }

    const avgTime = result.responseTimes.length > 0
        ? (result.responseTimes.reduce((a, b) => a + b, 0) / result.responseTimes.length / 1000).toFixed(2)
        : 'N/A';

    const scoreColor = result.score > 70 ? 'bg-green-500' : result.score > 40 ? 'bg-yellow-500' : 'bg-red-500';

    return (
        <div className="max-w-4xl mx-auto p-4 space-y-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold">🎉 Quiz Complete! 🎉</h1>
                <h2 className="text-2xl font-semibold text-gray-700 mt-2">Results for: {result.topic}</h2>
            </div>

            {/* Main Score and Time Summary */}
            <div className="bg-white shadow-lg rounded-xl p-6">
                <h3 className="text-2xl font-semibold mb-4 border-b pb-2">📊 Summary</h3>
                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <span className="font-bold text-lg">Overall Score</span>
                            <span className={`font-bold text-xl ${scoreColor.replace('bg-', 'text-')}`}>{result.score}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-4">
                            <div className={`${scoreColor} h-4 rounded-full`} style={{ width: `${result.score}%` }}></div>
                        </div>
                        <p className="text-right text-sm text-gray-600 mt-1">({result.numCorrect} / {result.numQuestions} correct)</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                        <div className="bg-gray-50 p-4 rounded-lg text-center">
                            <p className="text-3xl font-bold text-purple-600">{result.totalDuration}s</p>
                            <p className="text-gray-600">Total Time</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg text-center">
                            <p className="text-3xl font-bold text-blue-600">{avgTime}s</p>
                            <p className="text-gray-600">Avg. Answer Time</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Breakdown by Difficulty */}
            <div className="bg-white shadow-lg rounded-xl p-6">
                <h3 className="text-2xl font-semibold mb-4 border-b pb-2">🎯 Breakdown by Difficulty</h3>
                <div className="space-y-3">
                    {Object.entries(performanceByDifficulty).map(([difficulty, stats]) => {
                        if (stats.total === 0) return null; // Don't show difficulty if no questions of that type
                        const difficultyScore = Math.round((stats.correct / stats.total) * 100);
                        return (
                            <div key={difficulty} className="flex items-center">
                                <span className="font-semibold capitalize w-20">{difficulty}</span>
                                <div className="w-full bg-gray-200 rounded-full h-5 flex-1 mx-4">
                                    <div className="bg-blue-500 h-5 rounded-full text-white text-xs flex items-center justify-center" style={{ width: `${difficultyScore}%` }}>
                                        {difficultyScore}%
                                    </div>
                                </div>
                                <span className="text-gray-600 w-20 text-right">({stats.correct}/{stats.total})</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Actions */}
            <div className="bg-white shadow-lg rounded-xl p-6 text-center">
                <h3 className="text-2xl font-semibold mb-4">🚀 What's Next?</h3>
                <div className="flex justify-center flex-wrap gap-4">
                    <Link to={`/solutions/${result.id}`} className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-transform transform hover:scale-105">
                        ✍️ Review Answers
                    </Link>
                    <Link to="/" className="bg-gray-200 text-gray-800 font-bold py-3 px-6 rounded-lg hover:bg-gray-300 transition-transform transform hover:scale-105">
                        🏠 Play Again
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ResultsPage;