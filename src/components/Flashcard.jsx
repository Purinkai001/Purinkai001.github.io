// src/components/Flashcard.jsx
import { useState } from 'react';

const Flashcard = ({ question, answer, hint }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

    return (
        // The outer container enables the 3D perspective
        <div
            className="w-full h-80 bg-transparent cursor-pointer group [perspective:1000px]"
            onClick={handleFlip}
        >
            {/* The inner container applies the transition and 3D transform style */}
            <div
                className={`relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
            >
                {/* Front of the card (Question) */}
                <div className="absolute w-full h-full bg-white shadow-lg rounded-xl p-6 flex flex-col justify-center items-center [backface-visibility:hidden]">
                    <p className="text-2xl font-semibold text-center text-gray-800">{question}</p>
                    {hint && <p className="text-sm text-gray-500 mt-4">(Hint: {hint})</p>}
                </div>

                {/* Back of the card (Answer) */}
                <div className="absolute w-full h-full bg-blue-500 text-white shadow-lg rounded-xl p-6 flex flex-col justify-center items-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
                    <p className="text-xl font-medium text-center">{answer}</p>
                </div>
            </div>
        </div>
    );
};

export default Flashcard;