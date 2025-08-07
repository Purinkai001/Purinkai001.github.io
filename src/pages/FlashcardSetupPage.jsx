// src/pages/FlashcardSetupPage.jsx
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { QuizContext } from '../contexts/QuizContext';

const availableTopics = ['chemistry', 'biology', 'tech'];

const FlashcardSetupPage = () => {
    const { state, dispatch } = useContext(QuizContext);
    const navigate = useNavigate();

    const [topic, setTopic] = useState('');
    const [customJson, setCustomJson] = useState('');
    const [jsonError, setJsonError] = useState('');
    const [savedDeckTopic, setSavedDeckTopic] = useState('');

    const savedDeckTopics = Object.keys(state.savedCustomQuizzes);


    const AI_PROMPT_TEXT = `Generate a valid JSON object for a Flashcard App. The JSON object must have exactly two top-level keys: "topic" (a string) and "questions" (an array of card objects).

For flashcards, the most important keys in each object are:
- "id": A unique string or number.
- "question": The text for the FRONT of the card.
- "explanation": The text for the BACK of the card.
- "hint": (Optional) A short hint for the front of the card.

To ensure compatibility with the quiz feature, please also include these keys:
- "choices": An array of 4 placeholder strings (e.g., ["A", "B", "C", "D"]).
- "answerIndex": A placeholder number (e.g., 0).
- "difficulty": A string, which must be "easy", "medium", or "hard".

Ensure the entire output is a single, valid JSON object without any extra text, comments, or markdown formatting.

Generate [NUMBER] flashcards about [YOUR TOPIC HERE].`;

    const [copyButtonText, setCopyButtonText] = useState('Copy Prompt');

    const handleCopy = () => {
        navigator.clipboard.writeText(AI_PROMPT_TEXT);
        setCopyButtonText('Copied! ✅');
        setTimeout(() => {
            setCopyButtonText('Copy Prompt');
        }, 2000);
    };


    const handleTopicStudyStart = (e) => {
        e.preventDefault();
        if (!topic) {
            alert('Please select a topic to study.');
            return;
        }
        navigate('/flashcards/deck', { state: { type: 'topic', topic: topic } });
    };

    const handleNewCustomDeckStart = () => {
        setJsonError('');
        if (!customJson.trim()) {
            setJsonError('Please paste your JSON data.');
            return;
        }
        try {
            const parsedData = JSON.parse(customJson);
            if (!parsedData.topic || !Array.isArray(parsedData.questions)) {
                throw new Error('JSON must have a "topic" string and a "questions" array.');
            }
            dispatch({ type: 'SAVE_CUSTOM_QUIZ', payload: { [parsedData.topic]: parsedData } });
            navigate('/flashcards/deck', { state: { type: 'custom', deckData: parsedData } });
        } catch (error) {
            setJsonError(`Error parsing JSON: ${error.message}`);
        }
    };

    const handleStartSavedDeck = (e) => {
        e.preventDefault();
        // ** FIX 2: Add robust checks to prevent crash **
        if (!savedDeckTopic) {
            alert("Please select a saved deck from the dropdown list.");
            return;
        }
        const deckData = state.savedCustomQuizzes[savedDeckTopic];
        if (!deckData) {
            alert("Error: Could not find the selected deck. It may have been removed.");
            return;
        }
        navigate('/flashcards/deck', { state: { type: 'custom', deckData: deckData } });
    };

    return (
        <div className="max-w-4xl mx-auto p-4 space-y-8">
            <h1 className="text-4xl font-bold text-center text-gray-800">Study Flashcards</h1>
            <p className="text-lg text-center text-gray-600">Select a pre-defined topic or create your own deck from JSON.</p>

            {/* Study from Topic */}
            <form onSubmit={handleTopicStudyStart} className="bg-white shadow-lg rounded-xl p-6">
                <h2 className="text-2xl font-semibold text-gray-700 mb-4">Study from Topic</h2>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="topic-select" className="block mb-1 font-medium text-gray-600">📚 Topic:</label>
                        <select id="topic-select" value={topic} onChange={(e) => setTopic(e.target.value)} required className="w-full p-2 border rounded-md">
                            <option value="" disabled>-- Select a Topic --</option>
                            {availableTopics.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                        </select>
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700">Start Studying Topic</button>
                </div>
            </form>

            {/* Load Saved Deck Form */}
            {savedDeckTopics.length > 0 && (
                <form onSubmit={handleStartSavedDeck} className="bg-white shadow-lg rounded-xl p-6">
                    <h2 className="text-2xl font-semibold text-gray-700 mb-4">Load Saved Deck</h2>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="saved-deck-select" className="block mb-1 font-medium text-gray-600">💾 Saved Decks:</label>
                            <select id="saved-deck-select" value={savedDeckTopic} onChange={(e) => setSavedDeckTopic(e.target.value)} required className="w-full p-2 border rounded-md">
                                <option value="" disabled>-- Select a Saved Deck --</option>
                                {savedDeckTopics.map(topicName => <option key={topicName} value={topicName}>{topicName}</option>)}
                            </select>
                        </div>
                        <button type="submit" className="w-full bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700">Study Saved Deck</button>
                    </div>
                </form>
            )}

            <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
                <h2 className="text-2xl font-semibold text-gray-700 mb-4">🤖 AI Prompt Generator</h2>
                <p className="text-gray-600 mb-4">Need flashcards? Copy this prompt and paste it into an AI to generate a compatible JSON file.</p>
                <div className="relative bg-gray-100 p-4 rounded-md font-mono text-sm text-gray-800">
                    <pre className="whitespace-pre-wrap"><code>{AI_PROMPT_TEXT}</code></pre>
                </div>
                <button onClick={handleCopy} className="mt-4 w-full bg-gray-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors">
                    {copyButtonText}
                </button>
            </div>
            {/* Create New Custom Deck */}
            <div className="bg-white shadow-lg rounded-xl p-6">
                <h2 className="text-2xl font-semibold text-gray-700 mb-4">Create Custom Deck</h2>
                {/* ** FIX 1: Added the missing input fields and button ** */}
                <div className="space-y-4">
                    <div>
                        <label htmlFor="custom-json-input" className="block mb-1 font-medium text-gray-600">📋 Paste Quiz JSON here:</label>
                        <textarea
                            id="custom-json-input"
                            value={customJson}
                            onChange={(e) => setCustomJson(e.target.value)}
                            className="w-full p-2 border rounded-md font-mono text-sm h-40"
                            placeholder='Paste a quiz JSON here. The "question" will be the front and the "explanation" will be the back.'
                        ></textarea>
                        {jsonError && <p className="text-red-500 text-sm mt-1">{jsonError}</p>}
                    </div>
                    <button onClick={handleNewCustomDeckStart} type="button" className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700">
                        Parse & Study Custom Deck
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FlashcardSetupPage;