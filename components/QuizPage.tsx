import React, { useState, useEffect, useMemo } from 'react';
import { appData } from '../data';
import { QuizQuestion, Page } from '../types';

interface QuizPageProps {
  activeQuizId: string | null;
  setActiveQuizId: (id: string | null) => void;
  addXP: (amount: number) => void;
  navigateTo: (page: Page) => void;
  addNotification: (message: string, type?: 'success' | 'info' | 'error') => void;
}

const QuizPage: React.FC<QuizPageProps> = ({ activeQuizId, setActiveQuizId, addXP, navigateTo, addNotification }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const activeQuiz = useMemo(() => appData.quizzes.find(q => q.id === activeQuizId), [activeQuizId]);

  useEffect(() => {
    if (activeQuiz) {
      setQuestions([...activeQuiz.questions].sort(() => 0.5 - Math.random()));
      setCurrentQuestionIndex(0);
      setScore(0);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setQuizFinished(false);
    }
  }, [activeQuiz]);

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
      const xpGained = score * 5;
      addXP(xpGained);
      addNotification(`Quiz finished! You earned ${xpGained} XP.`, 'success');
      setQuizFinished(true);
    }
  };
  
  const currentQuestion = questions[currentQuestionIndex];

  if (!activeQuizId) {
    return (
      <div className="animate-fade-in">
        <button onClick={() => navigateTo('games')} className="flex items-center text-gray-600 font-semibold mb-4 hover:text-[#00BCD4]">
            <i className="fas fa-arrow-left mr-2"></i>
            Quay lại Trò chơi
        </button>
        <h2 className="text-2xl font-bold text-[#FFD700] mb-2">Chọn một bài Quiz</h2>
        <p className="text-gray-500 mb-4">Thử thách kiến thức của bạn!</p>
        <div className="space-y-4">
          {appData.quizzes.map(quiz => (
            <button
              key={quiz.id}
              onClick={() => setActiveQuizId(quiz.id)}
              className="w-full p-5 text-left bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] transition-all duration-300 hover:shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff] hover:scale-95"
            >
              <h3 className="font-bold text-lg text-gray-800">{quiz.name}</h3>
              <p className="text-sm text-gray-500">{quiz.questions.length} câu hỏi</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (quizFinished) {
    return (
        <div className="animate-fade-in text-center p-4 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff]">
            <i className="fas fa-trophy text-6xl text-[#FFD700] mb-4"></i>
            <h2 className="text-3xl font-bold text-gray-800">Hoàn thành!</h2>
            <p className="text-lg text-gray-600 mt-2">Điểm của bạn là</p>
            <p className="text-5xl font-bold text-[#1A237E] my-4">{score} / {questions.length}</p>
            <p className="text-xl font-semibold text-green-500">+ {score * 5} XP</p>
            <button onClick={() => setActiveQuizId(null)} className="mt-6 w-full py-3 bg-[#00BCD4] text-white font-bold rounded-xl shadow-md hover:bg-cyan-500 transition-colors">
                Chọn bài Quiz khác
            </button>
        </div>
    );
  }

  if (!currentQuestion) return <div>Đang tải...</div>;

  return (
    <div className="animate-fade-in">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-[#1A237E]">{activeQuiz?.name}</h2>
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
                {currentQuestionIndex < questions.length - 1 ? 'Câu tiếp theo' : 'Hoàn thành'}
            </button>
        )}
    </div>
  );
};

export default QuizPage;
