import React, { useMemo } from 'react';
import { Page, UserProgress } from '../types';
import { appData } from '../data';

interface HomePageProps {
  navigateTo: (page: Page, id?: string) => void;
  userProgress: UserProgress;
}

interface CardProps {
  title: string;
  icon: string;
  color: string;
  onClick: () => void;
}

const ActionCard: React.FC<CardProps> = ({ title, icon, color, onClick }) => (
  <button
    onClick={onClick}
    className="w-full text-center p-4 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] transition-all duration-300 hover:shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff] hover:scale-95"
  >
    <i className={`fas ${icon} fa-3x mb-3`} style={{ color }}></i>
    <p className="font-bold text-gray-700">{title}</p>
  </button>
);

const DailyGoalTracker: React.FC<{ userProgress: UserProgress }> = ({ userProgress }) => {
    const { xpToday, dailyGoal, streak } = userProgress;
    const progress = Math.min((xpToday / dailyGoal) * 100, 100);
    const circumference = 2 * Math.PI * 50;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <div className="p-4 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] mb-6 flex items-center space-x-4">
            <div className="relative w-28 h-28">
                <svg className="w-full h-full" viewBox="0 0 120 120">
                    <circle
                        className="text-gray-200"
                        strokeWidth="10"
                        stroke="currentColor"
                        fill="transparent"
                        r="50"
                        cx="60"
                        cy="60"
                    />
                    <circle
                        className="text-[#00BCD4]"
                        strokeWidth="10"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r="50"
                        cx="60"
                        cy="60"
                        transform="rotate(-90 60 60)"
                        style={{ transition: 'stroke-dashoffset 0.5s ease-in-out' }}
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-bold text-gray-700">{xpToday}</span>
                    <span className="text-xs text-gray-500">/ {dailyGoal} XP</span>
                </div>
            </div>
            <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-800">Mục tiêu hàng ngày</h3>
                <p className="text-gray-500 text-sm">Hãy duy trì chuỗi học tập của bạn!</p>
                 <div className="flex items-center text-orange-500 font-bold text-xl mt-2">
                    <i className="fas fa-fire-alt mr-2"></i>
                    <span>{streak} Ngày</span>
                </div>
            </div>
        </div>
    );
};

const WordOfTheDay: React.FC = () => {
    const word = useMemo(() => {
        const allWords = appData.vocabularyTopics.flatMap(t => t.items);
        // Use the date to get a consistent "random" word for the day
        const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
        return allWords[dayOfYear % allWords.length];
    }, []);
    
    return (
        <div className="p-4 bg-white rounded-2xl shadow-md mb-6 border-l-4 border-purple-500">
             <h3 className="font-bold text-lg text-purple-800 mb-1">
                <i className="fas fa-calendar-day mr-2"></i>
                Word of the Day
            </h3>
            <p className="text-2xl font-semibold text-gray-800">{word.word}</p>
            <p className="text-gray-600">{word.meaning}</p>
        </div>
    );
};


const HomePage: React.FC<HomePageProps> = ({ navigateTo, userProgress }) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Chào mừng trở lại! 👋</h2>
      <p className="text-gray-500 mb-6">Hôm nay bạn muốn học gì nào?</p>
      
      <DailyGoalTracker userProgress={userProgress} />
      <WordOfTheDay />
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        <ActionCard title="Từ vựng" icon="fa-book" color="#1A237E" onClick={() => navigateTo('vocabulary')} />
        <ActionCard title="Ngữ pháp" icon="fa-graduation-cap" color="#00BCD4" onClick={() => navigateTo('grammar')} />
        <ActionCard title="Đọc hiểu" icon="fa-book-open" color="#4CAF50" onClick={() => navigateTo('reading')} />
        <ActionCard title="Luyện phát âm" icon="fa-microphone-alt" color="#FF9800" onClick={() => navigateTo('pronunciation-practice')} />
        <ActionCard title="Hội thoại AI" icon="fa-comments" color="#9C27B0" onClick={() => navigateTo('ai-conversation')} />
        <ActionCard title="Luyện tập với AI" icon="fa-robot" color="#F44336" onClick={() => navigateTo('ai-practice')} />
        <ActionCard title="Trò chơi & Quiz" icon="fa-gamepad" color="#FFD700" onClick={() => navigateTo('games')} />
        <ActionCard title="Nghe nhạc" icon="fa-music" color="#E91E63" onClick={() => navigateTo('music')} />
        <ActionCard title="Thống kê" icon="fa-chart-line" color="#607D8B" onClick={() => navigateTo('stats')} />
      </div>
    </div>
  );
};

export default HomePage;
