import React, { useState } from 'react';
import { appData } from '../data';
import { Page } from '../types';
import QuizPage from './QuizPage'; // We can reuse the Quiz logic for the questions

interface ReadingPageProps {
  activeReadingId: string | null;
  setActiveReadingId: (id: string | null) => void;
  navigateTo: (page: Page, id?: string | null) => void;
  addXP: (amount: number) => void;
}

const ReadingQuiz: React.FC<{ articleId: string, addXP: (amount: number) => void, onFinish: () => void }> = ({ articleId, addXP, onFinish }) => {
    const article = appData.readingArticles.find(a => a.id === articleId);
    if (!article) return <p>Article not found.</p>;
    
    // We can simulate a quiz structure for the QuizPage component
    const quizData = {
        id: `reading_${articleId}`,
        name: `${article.title} Quiz`,
        type: 'grammar' as const, // or any multiple choice type
        questions: article.questions,
    };
    
    // We need a dummy setActiveQuizId because QuizPage expects it
    const setActiveQuizId = (id: string | null) => {
        if (id === null) {
            onFinish(); // When the quiz page wants to go back to the list, we call our onFinish
        }
    };
    
    // This is a bit of a hack to reuse QuizPage, but it's efficient
    return <QuizPage activeQuizId={quizData.id} setActiveQuizId={setActiveQuizId} addXP={addXP} navigateTo={() => {}} addNotification={() => {}} />;
}


const ReadingPage: React.FC<ReadingPageProps> = ({ activeReadingId, setActiveReadingId, navigateTo, addXP }) => {
  const [showQuiz, setShowQuiz] = useState(false);

  if (activeReadingId) {
    const article = appData.readingArticles.find(a => a.id === activeReadingId);
    if (!article) return <div>Article not found</div>;
    
    if (showQuiz) {
        return <ReadingQuiz articleId={activeReadingId} addXP={addXP} onFinish={() => {
            setShowQuiz(false);
            setActiveReadingId(null);
        }} />;
    }

    return (
      <div className="animate-fade-in">
        <button onClick={() => setActiveReadingId(null)} className="flex items-center text-gray-600 font-semibold mb-4 hover:text-[#00BCD4]">
          <i className="fas fa-arrow-left mr-2"></i>
          Back to Articles
        </button>
        <div className="p-5 bg-white rounded-2xl shadow-lg">
            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${article.level === 'Beginner' ? 'bg-green-100 text-green-800' : article.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                {article.level}
            </span>
            <h2 className="text-3xl font-bold text-gray-800 my-2">{article.title}</h2>
            <div className="prose max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
                {article.content}
            </div>
             <button 
                onClick={() => setShowQuiz(true)}
                className="mt-6 w-full py-3 bg-[#FFD700] text-[#1A237E] font-bold rounded-xl shadow-md hover:bg-yellow-400 transition-colors flex items-center justify-center"
            >
                <i className="fas fa-question-circle mr-2"></i>
                Start Comprehension Quiz
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-green-700 mb-2">Reading Comprehension</h2>
      <p className="text-gray-500 mb-6">Improve your understanding by reading articles and answering questions.</p>
      
      <div className="space-y-4">
        {appData.readingArticles.map(article => (
          <button
            key={article.id}
            onClick={() => setActiveReadingId(article.id)}
            className="w-full p-5 text-left bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] transition-all duration-300 hover:shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff] hover:scale-95 flex justify-between items-center"
          >
            <div>
              <h3 className="font-bold text-lg text-gray-800">{article.title}</h3>
              <p className="text-sm text-gray-500">{article.questions.length} questions</p>
            </div>
             <span className={`px-3 py-1 text-xs font-semibold rounded-full ${article.level === 'Beginner' ? 'bg-green-100 text-green-800' : article.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                {article.level}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ReadingPage;