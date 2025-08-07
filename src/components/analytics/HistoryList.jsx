// src/components/analytics/HistoryList.jsx
import { Link } from 'react-router-dom';

const HistoryList = ({ history }) => {
    return (
        <div className="bg-white shadow-lg rounded-xl p-6">
            <h2 className="text-2xl font-semibold mb-4 border-b pb-2">📜 Quiz History</h2>
            <ul className="space-y-4">
                {history.slice().reverse().map(entry => (
                    <li key={entry.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <div>
                            <p className="font-bold">{entry.topic}</p>
                            <p className="text-sm text-gray-500">
                                {new Date(entry.date).toLocaleString()} - Score: {entry.score}%
                            </p>
                        </div>
                        <Link to={`/solutions/${entry.id}`} className="text-blue-600 hover:underline font-semibold">
                            Review
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default HistoryList;