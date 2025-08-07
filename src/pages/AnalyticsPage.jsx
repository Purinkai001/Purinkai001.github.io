// src/pages/AnalyticsPage.jsx
import { useState, useContext, useMemo } from 'react';
import { QuizContext } from '../contexts/QuizContext';
import OverallStats from '../components/analytics/OverallStats';
import DifficultyBreakdown from '../components/analytics/DifficultyBreakdown';
import HistoryList from '../components/analytics/HistoryList';
import FlashcardMastery from '../components/analytics/FlashcardMastery';

const AnalyticsPage = () => {
    const { state } = useContext(QuizContext);
    const { history, cardStats } = state;
    const [activeTab, setActiveTab] = useState('quiz'); // 'quiz' or 'flashcard'

    const analyticsData = useMemo(() => {
        // ... (all calculation logic remains the same as the last correct version) ...
        const totalQuizzes = history.length;
        let quizStats = null;
        if (totalQuizzes > 0) {
            const overallAvgScore = (history.reduce((sum, entry) => sum + entry.score, 0) / totalQuizzes).toFixed(1);
            const overallResponseTimes = history.flatMap(entry => entry.responseTimes || []);
            const overallAvgTime = overallResponseTimes.length > 0 ? (overallResponseTimes.reduce((sum, time) => sum + time, 0) / overallResponseTimes.length / 1000).toFixed(2) : 'N/A';
            const difficultyStats = { easy: { correct: 0, total: 0 }, medium: { correct: 0, total: 0 }, hard: { correct: 0, total: 0 } };
            history.forEach(entry => {
                if (entry.deck && entry.answers) {
                    entry.deck.forEach(question => {
                        const difficulty = question.difficulty;
                        const answer = entry.answers.find(a => a.questionId === question.id);
                        if (difficultyStats[difficulty] && answer) {
                            difficultyStats[difficulty].total++;
                            if (answer.isCorrect) difficultyStats[difficulty].correct++;
                        }
                    });
                }
            });
            quizStats = { overallAvgScore, overallAvgTime, difficultyStats };
        }

        const allCards = Object.values(cardStats);
        let flashcardAnalytics = null;
        if (allCards.length > 0) {
            const topics = {};
            allCards.forEach(card => {
                if (!topics[card.topic]) {
                    topics[card.topic] = [];
                }
                topics[card.topic].push(card);
            });
            flashcardAnalytics = {
                topics,
                totalCards: allCards.length,
            };
        }

        return { totalQuizzes, quizStats, history, flashcardAnalytics };
    }, [history, cardStats]);

    const hasQuizData = analyticsData.totalQuizzes > 0;
    const hasFlashcardData = !!analyticsData.flashcardAnalytics;

    const tabBaseStyle = "py-2 px-4 font-semibold rounded-t-lg cursor-pointer transition-colors";
    const activeTabStyle = "bg-white text-blue-600";
    const inactiveTabStyle = "bg-gray-200 text-gray-600 hover:bg-gray-300";

    return (
        <div className="max-w-4xl mx-auto p-4 space-y-8">
            <h1 className="text-3xl font-bold text-center">📊 Analytics Dashboard</h1>

            {/* Tab Navigation */}
            <div className="flex border-b border-gray-200">
                {hasQuizData && (
                    <button
                        onClick={() => setActiveTab('quiz')}
                        className={`${tabBaseStyle} ${activeTab === 'quiz' ? activeTabStyle : inactiveTabStyle}`}
                    >
                        Quiz Analytics
                    </button>
                )}
                {hasFlashcardData && (
                    <button
                        onClick={() => setActiveTab('flashcard')}
                        className={`${tabBaseStyle} ${activeTab === 'flashcard' ? activeTabStyle : inactiveTabStyle}`}
                    >
                        Flashcard Analytics
                    </button>
                )}
            </div>

            {/* Conditional Content Based on Active Tab */}
            <div>
                {activeTab === 'quiz' && hasQuizData && (
                    <div className="space-y-8">
                        <OverallStats
                            totalQuizzes={analyticsData.totalQuizzes}
                            avgScore={analyticsData.quizStats.overallAvgScore}
                            avgTime={analyticsData.quizStats.overallAvgTime}
                        />
                        <DifficultyBreakdown stats={analyticsData.quizStats.difficultyStats} />
                        <HistoryList history={analyticsData.history} />
                    </div>
                )}

                {activeTab === 'flashcard' && hasFlashcardData && (
                    <FlashcardMastery stats={analyticsData.flashcardAnalytics} />
                )}

                {!hasQuizData && !hasFlashcardData && (
                    <p className="text-center text-xl mt-10">Take some quizzes or study some flashcards to see your stats!</p>
                )}
            </div>
        </div>
    );
};

export default AnalyticsPage;