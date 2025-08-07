// src/pages/QuizPage.jsx
import { useState, useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { shuffle } from '../services/quizService';
import { QuizContext } from '../contexts/QuizContext';

// A hardcoded constant to use instead of fetching files.
const DUMMY_QUIZ_DATA = {
    chemistry: {
        topic: "Chemistry",
        questions: [
            { id: 1, question: "What is the chemical symbol for water?", choices: ["H2O", "CO2", "O2", "NaCl"], answerIndex: 0, difficulty: "easy", hint: "It consists of two hydrogen atoms and one oxygen atom.", explanation: "H2O is the chemical formula for water, representing its composition of two hydrogen atoms and one oxygen atom." },
            { id: 2, question: "What is the most abundant gas in Earth's atmosphere?", choices: ["Oxygen", "Hydrogen", "Nitrogen", "Carbon Dioxide"], answerIndex: 2, difficulty: "medium", explanation: "Nitrogen makes up about 78% of the Earth's atmosphere, while oxygen makes up about 21%." },
        ],
    },
    biology: {
        topic: "Biology",
        questions: [
            { id: 1, question: "What is the powerhouse of the cell?", choices: ["Nucleus", "Ribosome", "Mitochondrion", "Golgi apparatus"], answerIndex: 2, difficulty: "easy", hint: "This organelle generates most of the cell's supply of adenosine triphosphate (ATP).", explanation: "The mitochondrion is known as the powerhouse of the cell because it generates most of the cell's supply of ATP, used as a source of chemical energy." },
            { id: 2, question: "How many bones are in the adult human body?", choices: ["206", "208", "210", "201"], answerIndex: 0, difficulty: "medium", explanation: "An adult human has 206 bones. A baby is born with about 300 bones, but many fuse together as they grow." },
        ],
    },
    tech: {
        topic: "Tech",
        questions: [
            { id: 1, question: "What does 'CPU' stand for?", choices: ["Central Processing Unit", "Computer Personal Unit", "Central Power Unit", "Core Processing Unit"], answerIndex: 0, difficulty: "easy", explanation: "The CPU is the primary component of a computer that executes instructions. It's often referred to as the 'brain' of the computer." },
            { id: 2, question: "Which company developed the React library?", choices: ["Google", "Meta (Facebook)", "Microsoft", "Apple"], answerIndex: 1, difficulty: "medium", hint: "This company also owns Instagram and WhatsApp.", explanation: "React was created by Jordan Walke, a software engineer at Meta (formerly Facebook), and is now maintained by Meta and a community of individual developers and companies." },
        ],
    },
};


const QuizPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { dispatch } = useContext(QuizContext);

    const [deck, setDeck] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [quizStartTime, setQuizStartTime] = useState(null);
    const [questionStartTime, setQuestionStartTime] = useState(null);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const { type, topic, difficulty, randomize, quizData } = location.state || {};
        if (!type) {
            navigate('/');
            return;
        }

        let sourceDeck;
        if (type === 'topic') {
            sourceDeck = DUMMY_QUIZ_DATA[topic]?.questions || [];
        } else if (type === 'custom') {
            sourceDeck = quizData.questions;
        }

        let filtered = difficulty === 'all' ? sourceDeck : sourceDeck.filter(q => q.difficulty === difficulty);
        if (randomize) {
            filtered = shuffle(filtered);
        }

        setDeck(filtered);
        if (filtered.length > 0) {
            setQuizStartTime(Date.now());
            setQuestionStartTime(Date.now());
        }
        setLoading(false);
    }, [location.state, navigate]);

    const handleAnswerSelection = (selectedIndex) => {
        if (selectedAnswer !== null) return;

        const responseTime = Date.now() - questionStartTime;
        const question = deck[currentIndex];
        const isCorrect = selectedIndex === question.answerIndex;

        setSelectedAnswer(selectedIndex);

        // ** CHANGE 1 **: Create the new, complete answers array here.
        const newAnswers = [...answers, {
            questionId: question.id,
            selectedAnswerIndex: selectedIndex,
            correctAnswerIndex: question.answerIndex,
            isCorrect,
            responseTime,
        }];

        // Update the state with the new array.
        setAnswers(newAnswers);

        setTimeout(() => {
            if (currentIndex + 1 < deck.length) {
                setCurrentIndex(prev => prev + 1);
                setSelectedAnswer(null);
                setQuestionStartTime(Date.now());
            } else {
                // ** CHANGE 2 **: Pass the complete `newAnswers` array directly to finishQuiz.
                finishQuiz(newAnswers);
            }
        }, 2500);
    };

    // ** CHANGE 3 **: The function now accepts the final answers array as an argument.
    const finishQuiz = (finalAnswers) => {
        const totalDuration = Math.round((Date.now() - quizStartTime) / 1000);

        const { topic } = location.state.quizData || DUMMY_QUIZ_DATA[location.state.topic];
        const { difficulty } = location.state;

        // ** CHANGE 4 **: Use the `finalAnswers` argument for calculation, not the state variable.
        const numCorrect = finalAnswers.filter(a => a.isCorrect).length;
        const score = deck.length > 0 ? Math.round((numCorrect / deck.length) * 100) : 0;
        const entryId = `quiz-${Date.now()}`;

        const resultEntry = {
            id: entryId,
            date: new Date().toISOString(),
            topic: topic,
            difficulty: difficulty,
            score,
            numCorrect,
            numQuestions: deck.length,
            totalDuration,
            // ** CHANGE 5 **: Use the `finalAnswers` argument to build the history entry.
            responseTimes: finalAnswers.map(a => a.responseTime),
            answers: finalAnswers,
            deck: deck,
        };

        dispatch({ type: 'ADD_HISTORY_ENTRY', payload: resultEntry });
        navigate(`/results/${entryId}`);
    };

    const showHint = () => {
        const question = deck[currentIndex];
        if (question.hint) {
            alert(`Hint: ${question.hint}`);
        } else {
            alert("No hint available for this question.");
        }
    };

    if (loading) return <p className="text-center text-xl mt-10">Loading questions...</p>;

    if (deck.length === 0) return (
        <div className="text-center mt-10">
            <p className="text-xl">No questions found for the selected criteria.</p>
            <button onClick={() => navigate('/')} className="mt-4 bg-blue-500 text-white py-2 px-4 rounded">Back to Setup</button>
        </div>
    );

    const question = deck[currentIndex];
    const progress = Math.round(((currentIndex + 1) / deck.length) * 100);

    return (
        <div className="max-w-2xl mx-auto p-4">
            <h2 className="text-2xl font-bold text-center mb-4">{location.state.topic || location.state.quizData.topic}</h2>

            <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
                <div className="bg-blue-600 h-4 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-6">
                <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                    <span>Question {currentIndex + 1} of {deck.length}</span>
                    <span className="font-semibold capitalize">{question.difficulty}</span>
                </div>
                <p className="text-xl font-medium text-gray-800 mb-4">{question.question}</p>

                {question.hint && selectedAnswer === null && (
                    <div className="text-center mb-4">
                        <button onClick={showHint} className="bg-yellow-400 text-yellow-900 text-sm font-bold py-1 px-3 rounded-full hover:bg-yellow-500 transition-colors">
                            💡 Show Hint
                        </button>
                    </div>
                )}

                <ul className="space-y-3">
                    {question.choices.map((choice, index) => {
                        let buttonClass = "w-full text-left p-3 border rounded-lg transition-colors ";
                        if (selectedAnswer !== null) {
                            if (index === question.answerIndex) {
                                buttonClass += "bg-green-500 text-white border-green-500";
                            } else if (index === selectedAnswer) {
                                buttonClass += "bg-red-500 text-white border-red-500";
                            } else {
                                buttonClass += "bg-gray-100 text-gray-500";
                            }
                        } else {
                            buttonClass += "hover:bg-blue-100 hover:border-blue-400";
                        }
                        return (
                            <li key={index}>
                                <button
                                    onClick={() => handleAnswerSelection(index)}
                                    disabled={selectedAnswer !== null}
                                    className={buttonClass}
                                >
                                    {choice}
                                </button>
                            </li>
                        );
                    })}
                </ul>

                {selectedAnswer !== null && question.explanation && (
                    <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
                        <p className="font-semibold text-blue-800">Explanation:</p>
                        <p className="text-blue-700">{question.explanation}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default QuizPage;