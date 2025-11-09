import React, { useState, useEffect, useMemo } from 'react';
import { Page } from '../types';
import { appData } from '../data';
import { VocabularyItem } from '../types';

interface WordMatchGameProps {
  addXP: (amount: number) => void;
  navigateTo: (page: Page) => void;
  addNotification: (message: string, type?: 'success' | 'info' | 'error') => void;
}

const WordMatchGame: React.FC<WordMatchGameProps> = ({ addXP, navigateTo, addNotification }) => {
  const [currentWord, setCurrentWord] = useState<VocabularyItem | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [isAnswered, setIsAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const allWords = useMemo(() => appData.vocabularyTopics.flatMap(topic => topic.items), []);

  const setupQuestion = () => {
    // Select a random word
    const randomWord = allWords[Math.floor(Math.random() * allWords.length)];
    setCurrentWord(randomWord);

    // Get 3 other random meanings as distractors
    let distractors: string[] = [];
    while (distractors.length < 3) {
      const randomDistractor = allWords[Math.floor(Math.random() * allWords.length)];
      // Ensure the distractor is not the correct answer and not already in the list
      if (randomDistractor.meaning !== randomWord.meaning && !distractors.includes(randomDistractor.meaning)) {
        distractors.push(randomDistractor.meaning);
      }
    }

    // Combine and shuffle options
    const allOptions = [randomWord.meaning, ...distractors].sort(() => 0.5 - Math.random());
    setOptions(allOptions);
    setIsAnswered(false);
    setSelectedAnswer(null);
  };

  useEffect(() => {
    setupQuestion();
  }, []);

  const handleAnswer = (selectedMeaning: string) => {
    if (isAnswered) return;

    setIsAnswered(true);
    setSelectedAnswer(selectedMeaning);

    if (selectedMeaning === currentWord?.meaning) {
      const xpGained = 10;
      setScore(prev => prev + xpGained);
      addXP(xpGained);
      addNotification(`+${xpGained} XP!`, 'success');
    } else {
        addNotification(`Đáp án đúng là: "${currentWord?.meaning}"`, 'error');
    }
  };
  
  const handleNext = () => {
    setupQuestion();
  };

  if (!currentWord) return <div>Đang tải trò chơi...</div>;

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-orange-600">Nối Từ & Nghĩa</h2>
        <p className="font-bold text-lg">Điểm: <span className="text-orange-600">{score}</span></p>
      </div>
      <p className="text-gray-500 mb-6 text-center">Chọn nghĩa tiếng Việt đúng cho từ sau:</p>

      <div className="p-6 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] mb-6">
        <p className="text-4xl font-bold text-gray-800 text-center">{currentWord.word}</p>
      </div>

      <div className="space-y-3">
        {options.map((option, index) => {
          const isCorrect = option === currentWord.meaning;
          const isSelected = option === selectedAnswer;
          let buttonClass = 'bg-[#EBECF0] shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] hover:shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff]';
          if (isAnswered) {
            if (isCorrect) buttonClass = 'bg-green-400 text-white shadow-lg animate-pulse';
            else if (isSelected && !isCorrect) buttonClass = 'bg-red-400 text-white shadow-lg';
            else buttonClass = 'bg-gray-200 shadow-inner opacity-60';
          }

          return (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              disabled={isAnswered}
              className={`w-full p-4 text-left font-semibold rounded-xl transition-all duration-300 ${buttonClass}`}
            >
              {option}
            </button>
          );
        })}
      </div>
      
      {isAnswered ? (
         <button onClick={handleNext} className="mt-6 w-full py-3 bg-orange-500 text-white font-bold rounded-xl shadow-md hover:bg-orange-600 transition-colors animate-fade-in">
            Từ tiếp theo
         </button>
      ) : (
         <button onClick={() => navigateTo('games')} className="mt-6 w-full py-3 bg-gray-400 text-white font-bold rounded-xl shadow-md hover:bg-gray-500 transition-colors">
            Thoát
         </button>
      )}
    </div>
  );
};

export default WordMatchGame;
