// src/pages/HomePage.jsx
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { QuizContext } from '../contexts/QuizContext';

// We'll use this constant for now instead of fetching files.
const availableTopics = ['chemistry', 'biology', 'tech'];

const HomePage = () => {
    const { state, dispatch } = useContext(QuizContext);
    const navigate = useNavigate();

    // State for the topic quiz form
    const [topic, setTopic] = useState('');
    const [difficulty, setDifficulty] = useState('all');
    const [randomize, setRandomize] = useState(true);

    // State for the custom quiz forms
    const [customJson, setCustomJson] = useState('');
    const [jsonError, setJsonError] = useState('');
    const [savedQuizTopic, setSavedQuizTopic] = useState('');

    const savedQuizTopics = Object.keys(state.savedCustomQuizzes);

    const handleTopicQuizStart = (e) => {
        e.preventDefault();
        if (!topic) return alert('Please select a topic.');
        navigate('/quiz', {
            state: { type: 'topic', topic, difficulty, randomize },
        });
    };

    const AI_PROMPT_TEXT = `Generate a valid JSON object for a Quiz App. The JSON object must have exactly two top-level keys: "topic" (a string) and "questions" (an array of question objects).

Each object in the "questions" array must have the following keys:
- "id": A unique string or number for the question.
- "question": The question text as a string.
- "choices": An array of 4 strings representing the answer options.
- "answerIndex": The zero-based index (a number from 0 to 3) of the correct answer in the "choices" array.
- "difficulty": A string, which must be "easy", "medium", or "hard".
- "hint": (Optional) A short hint string.
- "explanation": (Optional) A brief explanation for the correct answer.

Ensure the entire output is a single, valid JSON object without any extra text, comments, or markdown formatting. Pay close attention to commas.

Generate [NUMBER] questions about [YOUR TOPIC HERE].`;

    const [copyButtonText, setCopyButtonText] = useState('Copy Prompt');

    const handleCopy = () => {
        navigator.clipboard.writeText(AI_PROMPT_TEXT);
        setCopyButtonText('Copied! ✅');
        setTimeout(() => {
            setCopyButtonText('Copy Prompt');
        }, 2000);
    };
    const handleNewCustomQuizStart = () => {
        setJsonError('');
        if (!customJson.trim()) {
            setJsonError('Please paste your JSON data.');
            return;
        }
        try {
            const parsedData = JSON.parse(customJson);
            if (!parsedData.topic || !parsedData.questions) {
                throw new Error('JSON must have "topic" and "questions" keys.');
            }
            // Save the quiz to context/localStorage
            dispatch({ type: 'SAVE_CUSTOM_QUIZ', payload: { [parsedData.topic]: parsedData } });

            // Start the quiz
            navigate('/quiz', {
                state: {
                    type: 'custom',
                    quizData: parsedData,
                    difficulty: 'all',
                    randomize: true,
                },
            });
        } catch (error) {
            setJsonError(`Error parsing JSON: ${error.message}`);
        }
    };

    const handleStartSavedCustomQuiz = (e) => {
        e.preventDefault();
        if (!savedQuizTopic) return alert('Please select a saved quiz to start.');

        const quizData = state.savedCustomQuizzes[savedQuizTopic];
        navigate('/quiz', {
            state: {
                type: 'custom',
                quizData: quizData,
                difficulty: 'all', // You can add a difficulty dropdown for this form too
                randomize: true,
            }
        });
    };

    return (
        <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
            <h1 className="text-4xl font-bold text-center text-gray-800">Welcome to QuizApp! 🚀</h1>

            {/* Topic Quiz Form */}
            <form onSubmit={handleTopicQuizStart} className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
                <h2 className="text-2xl font-semibold text-gray-700 mb-4 border-b pb-2">Start Quiz from Topic</h2>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="topic-select" className="block mb-1 font-medium text-gray-600">📚 Topic:</label>
                        <select id="topic-select" value={topic} onChange={(e) => setTopic(e.target.value)} required className="w-full p-2 border rounded-md">
                            <option value="" disabled>-- Select Topic --</option>
                            {availableTopics.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                        </select>
                    </div>
                    <div className="flex items-center">
                        <input type="checkbox" id="randomize-checkbox" checked={randomize} onChange={(e) => setRandomize(e.target.checked)} className="h-4 w-4 rounded" />
                        <label htmlFor="randomize-checkbox" className="ml-2 text-gray-700">🔀 Randomize Questions</label>
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">Start Topic Quiz</button>
                </div>
            </form>

            {/* Custom Quiz Section */}
            <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 space-y-6">
                <h2 className="text-2xl font-semibold text-gray-700 mb-4 border-b pb-2">Custom Quiz Options</h2>

                {/* Load Saved Quiz */}
                {savedQuizTopics.length > 0 && (
                    <form onSubmit={handleStartSavedCustomQuiz} className="space-y-4">
                        <h3 className="text-xl font-semibold text-gray-600">Load Saved Quiz</h3>
                        <div>
                            <label htmlFor="saved-quiz-select" className="block mb-1 font-medium text-gray-600">💾 Saved Quizzes:</label>
                            <select id="saved-quiz-select" value={savedQuizTopic} onChange={(e) => setSavedQuizTopic(e.target.value)} required className="w-full p-2 border rounded-md">
                                <option value="" disabled>-- Select a Saved Quiz --</option>
                                {savedQuizTopics.map(topicName => <option key={topicName} value={topicName}>{topicName}</option>)}
                            </select>
                        </div>
                        <button type="submit" className="w-full bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors">Start Saved Quiz</button>
                    </form>
                )}

                {/* Divider */}
                {savedQuizTopics.length > 0 && <hr />}

                {/* Create New Quiz */}
                <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
                    <h2 className="text-2xl font-semibold text-gray-700 mb-4">🤖 AI Prompt Generator</h2>
                    <p className="text-gray-600 mb-4">Need questions? Copy this prompt and paste it into an AI to generate a compatible JSON file.</p>
                    <div className="relative bg-gray-100 p-4 rounded-md font-mono text-sm text-gray-800">
                        <pre className="whitespace-pre-wrap"><code>{AI_PROMPT_TEXT}</code></pre>
                    </div>
                    <button onClick={handleCopy} className="mt-4 w-full bg-gray-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors">
                        {copyButtonText}
                    </button>
                </div>
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-600">Create New Custom Quiz</h3>
                    <div>
                        <label htmlFor="custom-json-input" className="block mb-1 font-medium text-gray-600">📋 Paste JSON here:</label>
                        <textarea id="custom-json-input" value={customJson} onChange={(e) => setCustomJson(e.target.value)}
                            className="w-full p-2 border rounded-md font-mono text-sm h-40"
                            placeholder='{ "topic": "My Topic", "questions": [ ... ] }'
                        ></textarea>
                        {jsonError && <p className="text-red-500 text-sm mt-1">{jsonError}</p>}
                    </div>
                    <button onClick={handleNewCustomQuizStart} type="button" className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">Parse & Start New Quiz</button>
                </div>
            </div>
        </div>
    );
};

export default HomePage;