
import React from 'react';

interface OptionButtonProps {
    optionText: string;
    index: number;
    correctAnswer: string;
    selectedAnswerIndex: number | null;
    onClick: () => void;
}

const OptionButton: React.FC<OptionButtonProps> = ({ optionText, index, correctAnswer, selectedAnswerIndex, onClick }) => {
    const isAnswered = selectedAnswerIndex !== null;
    const isCorrect = optionText === correctAnswer;
    const isSelected = index === selectedAnswerIndex;

    const getButtonClasses = () => {
        const baseClasses = [
            'quiz-option', 'bg-yellow-400', 'text-gray-900', 'font-black',
            'py-4', 'px-4', 'rounded-lg', 'text-lg', 'transition', 'duration-200', 'ease-in-out',
            'text-left'
        ];

        if (isAnswered) {
            baseClasses.push('answered');
            if (isCorrect) {
                baseClasses.push('correct');
            } else if (isSelected) {
                baseClasses.push('incorrect');
            } else {
                baseClasses.push('bg-yellow-300', 'opacity-70');
                baseClasses.splice(baseClasses.indexOf('bg-yellow-400'), 1);
            }
        } else {
            baseClasses.push('hover:bg-yellow-500');
        }

        return baseClasses.join(' ');
    };

    return (
        <button
            className={getButtonClasses()}
            onClick={onClick}
            disabled={isAnswered}
        >
            {optionText}
        </button>
    );
};

export default OptionButton;
