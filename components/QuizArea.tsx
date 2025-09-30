
import React from 'react';
import type { QuizQuestion } from '../types';
import OptionButton from './OptionButton';

interface QuizAreaProps {
    question: QuizQuestion;
    questionNumber: number;
    totalQuestions: number;
    selectedAnswerIndex: number | null;
    onAnswerSelect: (selectedIndex: number) => void;
}

const QuizArea: React.FC<QuizAreaProps> = ({ question, questionNumber, totalQuestions, selectedAnswerIndex, onAnswerSelect }) => {
    return (
        <div id="quiz-area" className="absolute inset-0 pt-32 pb-16 px-12 flex flex-col justify-center items-center space-y-4">
            {/* Question Box */}
            <div className="w-full max-w-2xl bg-black border-4 border-yellow-400 p-6 rounded-xl shadow-2xl">
                <p 
                    id="question-text" 
                    className="text-white text-2xl font-black text-center tracking-wide"
                    dangerouslySetInnerHTML={{ __html: `प्र ${questionNumber}/${totalQuestions}: ${question.question}` }}
                />
            </div>

            {/* Options Grid */}
            <div id="options-container" className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
                {question.options.map((option, index) => (
                    <OptionButton 
                        key={index}
                        optionText={option}
                        index={index}
                        correctAnswer={question.answer}
                        selectedAnswerIndex={selectedAnswerIndex}
                        onClick={() => onAnswerSelect(index)}
                    />
                ))}
            </div>
            
            {/* Promo Message Area */}
            <div id="promo-message-display" className="promo-message-style">
                 👍 Like और Subscribe करना न भूलें! 
            </div>
        </div>
    );
};

export default QuizArea;
