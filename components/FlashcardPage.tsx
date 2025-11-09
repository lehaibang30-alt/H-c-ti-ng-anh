import React, { useState, useMemo, useEffect } from 'react';
import { appData } from '../data';
import { VocabularyItem } from '../types';

interface FlashcardPageProps {
  topicId: string;
  onExit: () => void;
  ttsVoice: 'en-US' | 'en-GB';
}

const Flashcard: React.FC<{ item: VocabularyItem, isFlipped: boolean, onFlip: () => void }> = ({ item, isFlipped, onFlip }) => {
  return (
    <div className="w-full h-80 [perspective:1000px] group" onClick={onFlip}>
      <div
        className={`relative w-full h-full rounded-2xl shadow-lg transition-transform duration-700 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
      >
        {/* Front of Card */}
        <div className="absolute w-full h-full bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] [backface-visibility:hidden] flex flex-col items-center justify-center p-4">
          <h2 className="text-4xl font-bold text-center text-[#1A237E]">{item.word}</h2>
          <p className="absolute bottom-4 text-gray-400 text-sm">Tap to flip</p>
        </div>
        {/* Back of Card */}
        <div className="absolute w-full h-full bg-white rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col items-center justify-center p-4">
          <h3 className="text-2xl font-semibold text-center text-[#00BCD4]">{item.meaning}</h3>
          <p className="text-center text-gray-600 italic mt-4" dangerouslySetInnerHTML={{ __html: item.example.replace(/\*\*(.*?)\*\*/g, '<strong class="text-[#1A237E] not-italic">$1</strong>') }} />
        </div>
      </div>
    </div>
  );
};

const FlashcardPage: React.FC<FlashcardPageProps> = ({ topicId, onExit, ttsVoice }) => {
  const topic = useMemo(() => appData.vocabularyTopics.find(t => t.id === topicId), [topicId]);
  
  const [words, setWords] = useState<VocabularyItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const playAudio = (word: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = ttsVoice;
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    if (topic) {
        setWords([...topic.items].sort(() => 0.5 - Math.random()));
        setCurrentIndex(0);
        setIsFlipped(false);
    }
  }, [topic]);

  useEffect(() => {
    if (isFlipped && words.length > 0) {
      playAudio(words[currentIndex].word);
    }
  }, [isFlipped, currentIndex, words, ttsVoice]);

  if (!topic || words.length === 0) {
    return (
      <div className="text-center">
        <p>Loading flashcards or topic not found...</p>
        <button onClick={onExit} className="mt-4 px-4 py-2 bg-gray-300 rounded-lg">Go Back</button>
      </div>
    );
  }

  const currentItem = words[currentIndex];

  const goToNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex(prev => (prev + 1) % words.length);
    }, 150);
  };

  const goToPrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex(prev => (prev - 1 + words.length) % words.length);
    }, 150);
  };

  return (
    <div className="animate-fade-in flex flex-col h-full">
      <div className="flex justify-between items-center mb-4">
        <button onClick={onExit} className="flex items-center text-gray-600 font-semibold hover:text-[#00BCD4]">
          <i className="fas fa-arrow-left mr-2"></i>
          Back to Words
        </button>
        <span className="font-bold text-gray-500">{currentIndex + 1} / {words.length}</span>
      </div>
      <h2 className="text-2xl font-bold text-center text-[#1A237E] mb-4">{topic.name}</h2>
      
      <div className="flex-grow flex items-center justify-center">
         <Flashcard item={currentItem} isFlipped={isFlipped} onFlip={() => setIsFlipped(!isFlipped)} />
      </div>
     
      <div className="flex justify-between items-center mt-6">
        <button 
          onClick={goToPrev}
          className="w-28 py-3 bg-[#EBECF0] text-gray-700 font-bold rounded-xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] hover:shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff] transition-all"
        >
          <i className="fas fa-chevron-left mr-2"></i> Prev
        </button>
        <button 
          onClick={() => setIsFlipped(!isFlipped)}
          className="w-20 h-20 rounded-full text-gray-700 text-2xl bg-[#EBECF0] shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] hover:shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff] transition-all"
        >
            <i className={`fas fa-sync-alt transition-transform duration-500 ${isFlipped ? 'rotate-180' : ''}`}></i>
        </button>
        <button 
          onClick={goToNext}
          className="w-28 py-3 bg-[#EBECF0] text-gray-700 font-bold rounded-xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] hover:shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff] transition-all"
        >
          Next <i className="fas fa-chevron-right ml-2"></i>
        </button>
      </div>
    </div>
  );
};

export default FlashcardPage;