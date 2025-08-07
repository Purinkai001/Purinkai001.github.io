// src/components/analytics/FlashcardMastery.jsx

const FlashcardMastery = ({ stats }) => {
    return (
        <div className="bg-white shadow-lg rounded-xl p-6">
            <h2 className="text-2xl font-semibold mb-4 border-b pb-2">🧠 Flashcard Mastery</h2>
            <p className="mb-4 text-gray-600">
                Showing cumulative statistics for all <span className="font-bold">{stats.totalCards}</span> unique cards you've studied.
            </p>
            <div className="space-y-6">
                {Object.entries(stats.topics).map(([topic, cards]) => (
                    <div key={topic}>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{topic}</h3>
                        <ul className="space-y-2">
                            {cards.map(card => {
                                const totalReviews = card.correctCount + card.wrongCount;
                                const correctPercentage = totalReviews > 0 ? Math.round((card.correctCount / totalReviews) * 100) : 0;
                                const barColor = correctPercentage > 75 ? 'bg-green-500' : correctPercentage > 40 ? 'bg-yellow-500' : 'bg-red-500';

                                return (
                                    <li key={`${card.topic}-${card.question}`} className="p-3 bg-gray-50 rounded-lg">
                                        <p className="font-semibold">{card.question}</p>
                                        <div className="flex items-center gap-4 mt-2">
                                            <div className="w-full bg-gray-200 rounded-full h-5 flex-1">
                                                <div className={`${barColor} h-5 rounded-full text-white text-xs flex items-center justify-center`} style={{ width: `${correctPercentage}%` }}>
                                                    {correctPercentage}%
                                                </div>
                                            </div>
                                            <div className="text-sm text-gray-600 w-48 text-right">
                                                <span className="text-green-600">{card.correctCount} Correct</span>
                                                <span className="mx-1">/</span>
                                                <span className="text-red-600">{card.wrongCount} Wrong</span>
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FlashcardMastery;