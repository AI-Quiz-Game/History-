
import React, { useState, useCallback } from 'react';
import { quizData } from './constants';
import type { QuizQuestion } from './types';
import Header from './components/Header';
import QuizArea from './components/QuizArea';
import Navigation from './components/Navigation';

const App: React.FC = () => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
    const [answeredQuestions, setAnsweredQuestions] = useState<(number | null)[]>(new Array(quizData.length).fill(null));

    const currentQuestion: QuizQuestion = quizData[currentQuestionIndex];
    const selectedAnswerIndex = answeredQuestions[currentQuestionIndex];

    const handleAnswerSelect = useCallback((selectedIndex: number) => {
        if (answeredQuestions[currentQuestionIndex] !== null) return;

        const newAnsweredQuestions = [...answeredQuestions];
        newAnsweredQuestions[currentQuestionIndex] = selectedIndex;
        setAnsweredQuestions(newAnsweredQuestions);
    }, [currentQuestionIndex, answeredQuestions]);

    const handleNextQuestion = useCallback(() => {
        if (currentQuestionIndex < quizData.length - 1) {
            setCurrentQuestionIndex(prevIndex => prevIndex + 1);
        }
    }, [currentQuestionIndex]);

    const handlePrevQuestion = useCallback(() => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prevIndex => prevIndex - 1);
        }
    }, [currentQuestionIndex]);

    return (
        <div id="quiz-container" className="aspect-2-1 relative bg-black border-[16px] border-yellow-400 shadow-2xl overflow-hidden flex flex-col items-center justify-center">
            <Header />
            <QuizArea 
                question={currentQuestion}
                questionNumber={currentQuestionIndex + 1}
                totalQuestions={quizData.length}
                selectedAnswerIndex={selectedAnswerIndex}
                onAnswerSelect={handleAnswerSelect}
            />
            <Navigation 
                onPrev={handlePrevQuestion}
                onNext={handleNextQuestion}
                isPrevDisabled={currentQuestionIndex === 0}
                isNextDisabled={currentQuestionIndex === quizData.length - 1}
            />
        </div>
    );
};

export default App;
