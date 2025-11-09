import React, { useState, useEffect, useCallback } from 'react';
import { Page, UserProgress } from '../types';

interface FruitMatchPageProps {
  addXP: (amount: number) => void;
  navigateTo: (page: Page) => void;
  userProgress: UserProgress;
  saveProgress: (progress: UserProgress) => void;
  addNotification: (message: string, type?: 'success' | 'info' | 'error') => void;
}

const ALL_FRUITS = ['🍎', '🍌', '🍇', '🍉', '🍓', '🍒', '🍍', '🥝', '🍑', '🥭', '🥥', '🥑'];
const LEVEL_CONFIG = {
    easy: { pairs: 4, grid: 'grid-cols-4', xp: 20 },
    medium: { pairs: 6, grid: 'grid-cols-4', xp: 40 },
    hard: { pairs: 8, grid: 'grid-cols-4', xp: 60 },
};

const FruitMatchPage: React.FC<FruitMatchPageProps> = ({ addXP, navigateTo, userProgress, saveProgress, addNotification }) => {
  const [level, setLevel] = useState(userProgress.fruitMatchLevel);
  const [cards, setCards] = useState<string[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [isGameWon, setIsGameWon] = useState(false);

  const setupGame = useCallback(() => {
    const config = LEVEL_CONFIG[level];
    const fruitSelection = ALL_FRUITS.slice(0, config.pairs);
    const shuffledCards = [...fruitSelection, ...fruitSelection].sort(() => 0.5 - Math.random());
    
    setCards(shuffledCards);
    setSelected(null);
    setMatched([]);
    setIsGameWon(false);
  }, [level]);

  useEffect(() => {
    setupGame();
  }, [setupGame]);

  useEffect(() => {
      if (cards.length > 0 && matched.length === LEVEL_CONFIG[level].pairs) {
          const xpGained = LEVEL_CONFIG[level].xp;
          addXP(xpGained);
          addNotification(`🎉 Bạn đã thắng và nhận được ${xpGained} XP!`, 'success');
          setIsGameWon(true);
      }
  }, [matched, cards.length, level, addXP, addNotification]);

  const handleCardClick = (index: number) => {
    if (isGameWon || matched.includes(cards[index])) return;

    if (selected === null) {
      // First card selected
      setSelected(index);
    } else {
      // Second card selected
      if (selected !== index && cards[selected] === cards[index]) {
        // It's a match
        setMatched(prev => [...prev, cards[index]]);
      }
      // Reset selection after a short delay
      setTimeout(() => {
        setSelected(null);
      }, 300);
    }
  };
  
  const handleLevelChange = (newLevel: 'easy' | 'medium' | 'hard') => {
      setLevel(newLevel);
      saveProgress({ ...userProgress, fruitMatchLevel: newLevel });
  }

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-2xl font-bold text-green-600">Open Fruit Match</h2>
      </div>
      <p className="text-gray-500 mb-4 text-center">Tìm các cặp trái cây giống nhau nhanh nhất có thể!</p>

      <div className="flex justify-center space-x-2 mb-4">
        {(['easy', 'medium', 'hard'] as const).map(levelName => (
            <button key={levelName} onClick={() => handleLevelChange(levelName)}
             className={`px-4 py-1.5 font-semibold rounded-lg transition-all text-sm capitalize ${
                level === levelName ? 'bg-green-300 text-green-800 shadow-inner' : 'bg-[#EBECF0] shadow-[4px_4px_8px_#c5c5c5,-4px_-4px_8px_#ffffff]'
             }`}>
                {levelName}
            </button>
        ))}
      </div>

      <div className={`grid ${LEVEL_CONFIG[level].grid} gap-3 sm:gap-4`}>
        {cards.map((fruit, index) => {
          const isMatched = matched.includes(fruit);
          const isSelectedCard = selected === index;
          
          return (
            <button 
              key={index} 
              onClick={() => handleCardClick(index)}
              disabled={isMatched}
              className={`w-full aspect-square rounded-lg text-4xl flex items-center justify-center transition-all duration-300
                ${isMatched 
                  ? 'opacity-20 scale-90 cursor-default' 
                  : 'bg-green-100 shadow-md hover:bg-green-200'
                }
                ${isSelectedCard ? 'ring-4 ring-yellow-400' : ''}
              `}
            >
              {fruit}
            </button>
          );
        })}
      </div>
      
      {isGameWon ? (
           <button onClick={setupGame} className="mt-6 w-full py-3 bg-[#00BCD4] text-white font-bold rounded-xl shadow-md hover:bg-cyan-500 transition-colors">
                Chơi lại
            </button>
      ) : (
           <button onClick={() => navigateTo('games')} className="mt-6 w-full py-3 bg-gray-400 text-white font-bold rounded-xl shadow-md hover:bg-gray-500 transition-colors">
                <i className="fas fa-arrow-left mr-2"></i>
                Quay lại
           </button>
      )}
    </div>
  );
};

export default FruitMatchPage;
