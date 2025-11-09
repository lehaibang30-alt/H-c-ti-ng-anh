import React from 'react';
import { Page } from '../types';

interface GamesPageProps {
  navigateTo: (page: Page) => void;
}

interface CardProps {
  title: string;
  icon: string;
  color: string;
  subtitle: string;
  onClick: () => void;
}

const ActionCard: React.FC<CardProps> = ({ title, icon, color, subtitle, onClick }) => (
  <button
    onClick={onClick}
    className="w-full text-center p-4 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] transition-all duration-300 hover:shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff] hover:scale-95 flex flex-col items-center justify-center h-40"
  >
    <i className={`fas ${icon} fa-3x mb-2`} style={{ color }}></i>
    <p className="font-bold text-gray-700">{title}</p>
    <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
  </button>
);

const GamesPage: React.FC<GamesPageProps> = ({ navigateTo }) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-[#FFD700] mb-2">Trò chơi & Quiz</h2>
      <p className="text-gray-500 mb-6">Kiểm tra kiến thức và thư giãn!</p>
      <div className="grid grid-cols-2 gap-4 sm:gap-6">
        <ActionCard title="Quiz" icon="fa-question-circle" color="#00BCD4" subtitle="Trắc nghiệm" onClick={() => navigateTo('quiz')} />
        <ActionCard title="Fruit Match" icon="fa-lemon" color="#4CAF50" subtitle="Ghép cặp trái cây" onClick={() => navigateTo('fruit-match')} />
        <ActionCard title="Word Match" icon="fa-link" color="#f57c00" subtitle="Nối từ và nghĩa" onClick={() => navigateTo('word-match-game')} />
      </div>
    </div>
  );
};

export default GamesPage;
