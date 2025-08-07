// src/components/analytics/DifficultyBreakdown.jsx

const DifficultyBreakdown = ({ stats }) => {
    return (
        <div className="bg-white shadow-lg rounded-xl p-6">
            <h2 className="text-2xl font-semibold mb-4 border-b pb-2">🎯 Performance by Difficulty</h2>
            <div className="space-y-4">
                {Object.entries(stats).map(([difficulty, data]) => {
                    // Don't show a bar if there are no questions of that difficulty
                    if (data.total === 0) return null;

                    const percentage = Math.round((data.correct / data.total) * 100);

                    return (
                        <div key={difficulty}>
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-semibold capitalize text-gray-700">{difficulty}</span>
                                <span className="text-sm text-gray-500">{data.correct} / {data.total} correct</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-6">
                                <div
                                    className="bg-gradient-to-r from-blue-400 to-purple-500 h-6 rounded-full text-white text-sm font-bold flex items-center justify-center"
                                    style={{ width: `${percentage}%` }}
                                >
                                    {percentage}%
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default DifficultyBreakdown;