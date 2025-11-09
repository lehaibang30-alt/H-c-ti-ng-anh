import React, { useState, useEffect, useMemo } from 'react';
import { appData } from '../data';
import { ExerciseQuestion, Page } from '../types';

interface GrammarExercisePageProps {
  grammarId: string;
  addXP: (amount: number) => void;
  navigateTo: (page: Page, id?: string) => void;
  addNotification: (message: string, type?: 'success' | 'info' | 'error') => void;
}

const GrammarExercisePage: React.FC<GrammarExercisePageProps> = ({ grammarId, addXP, navigateTo, addNotification }) => {
  const [questions, setQuestions] = useState<ExerciseQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const lesson = useMemo(() => appData.grammarLessons.find(l => l.id === grammarId), [grammarId]);

  useEffect(() => {
    if (lesson?.exercise) {
      setQuestions([...lesson.exercise.questions].sort(() => 0.5 - Math.random()));
      setCurrentQuestionIndex(0);
      setScore(0);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setQuizFinished(false);
    }
  }, [lesson]);

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;
    setSelectedAnswer(answer);
    setIsAnswered(true);
    if (answer.toLowerCase() === questions[currentQuestionIndex].a.toLowerCase()) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      const xpGained = score * 10;
      addXP(xpGained);
      addNotification(`Exercise finished! You earned ${xpGained} XP.`, 'success');
      setQuizFinished(true);
    }
  };
  
  const currentQuestion = questions[currentQuestionIndex];

  if (!lesson) {
    return (
        <div>
            <p>Lesson not found.</p>
            <button onClick={() => navigateTo('grammar')} className="mt-4 px-4 py-2 bg-gray-300 rounded-lg">Back to Grammar</button>
        </div>
    );
  }

  if (quizFinished) {
    return (
        <div className="animate-fade-in text-center p-4 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff]">
            <i className="fas fa-award text-6xl text-[#00BCD4] mb-4"></i>
            <h2 className="text-3xl font-bold text-gray-800">Exercise Complete!</h2>
            <p className="text-lg text-gray-600 mt-2">Your score for "{lesson.name}"</p>
            <p className="text-5xl font-bold text-[#1A237E] my-4">{score} / {questions.length}</p>
            <p className="text-xl font-semibold text-green-500">+ {score * 10} XP</p>
            <button onClick={() => navigateTo('grammar', grammarId)} className="mt-6 w-full py-3 bg-[#00BCD4] text-white font-bold rounded-xl shadow-md hover:bg-cyan-500 transition-colors">
                Back to Lesson
            </button>
        </div>
    );
  }

  if (!currentQuestion) return <div>Loading exercise...</div>;

  return (
    <div className="animate-fade-in">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-[#1A237E]">{lesson.name} Exercise</h2>
            <span className="font-semibold text-gray-500">{currentQuestionIndex + 1} / {questions.length}</span>
        </div>
        <div className="p-6 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] mb-6 min-h-[100px] flex items-center justify-center">
            <p className="text-lg text-gray-700 text-center">{currentQuestion.q}</p>
        </div>
        
        <div className="space-y-3">
            {currentQuestion.options?.map(option => {
                const isCorrect = option === currentQuestion.a;
                const isSelected = option === selectedAnswer;
                let buttonClass = 'bg-[#EBECF0] shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] hover:shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff]';
                if (isAnswered) {
                    if (isCorrect) buttonClass = 'bg-green-400 text-white shadow-lg animate-pulse';
                    else if (isSelected && !isCorrect) buttonClass = 'bg-red-400 text-white shadow-lg';
                    else buttonClass = 'bg-gray-200 shadow-inner opacity-60';
                }

                return (
                    <button key={option} onClick={() => handleAnswer(option)} disabled={isAnswered} className={`w-full p-4 text-left font-semibold rounded-xl transition-all duration-300 ${buttonClass}`}>
                        {option}
                    </button>
                );
            })}
        </div>
        {isAnswered && (
            <button onClick={nextQuestion} className="mt-6 w-full py-3 bg-[#00BCD4] text-white font-bold rounded-xl shadow-md hover:bg-cyan-500 transition-colors animate-fade-in">
                {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish'}
            </button>
        )}
    </div>
  );
};

export default GrammarExercisePage;
