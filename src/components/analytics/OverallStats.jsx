// src/components/analytics/OverallStats.jsx

const OverallStats = ({ totalQuizzes, avgScore, avgTime }) => {
    return (
        <div className="bg-white shadow-lg rounded-xl p-6">
            <h2 className="text-2xl font-semibold mb-4 border-b pb-2">📈 Overall Stats</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                    <p className="text-4xl font-bold text-blue-600">{totalQuizzes}</p>
                    <p className="text-gray-600">Total Quizzes Taken</p>
                </div>
                <div>
                    <p className="text-4xl font-bold text-green-600">{avgScore}%</p>
                    <p className="text-gray-600">Average Score</p>
                </div>
                <div>
                    <p className="text-4xl font-bold text-purple-600">{avgTime}s</p>
                    <p className="text-gray-600">Avg. Answer Time</p>
                </div>
            </div>
        </div>
    );
};

export default OverallStats;