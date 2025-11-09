import React, { useState, useMemo } from 'react';
import { appData } from '../data';
import { Page } from '../types';

interface VocabularyPageProps {
  activeTopicId: string | null;
  setActiveTopicId: (id: string | null) => void;
  addXP: (amount: number) => void;
  navigateTo: (page: Page, id?: string | null) => void;
  ttsVoice: 'en-US' | 'en-GB';
}

const VocabularyPage: React.FC<VocabularyPageProps> = ({ activeTopicId, setActiveTopicId, addXP, navigateTo, ttsVoice }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTopics = useMemo(() => {
    if (!searchTerm) {
      return appData.vocabularyTopics;
    }
    return appData.vocabularyTopics.filter(topic =>
      topic.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const playAudio = (text: string, lang: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Try to find a specific voice for the language
      const voices = window.speechSynthesis.getVoices();
      const specificVoice = voices.find(voice => voice.lang === lang);
      if (specificVoice) {
        utterance.voice = specificVoice;
      }
      
      utterance.lang = lang;
      window.speechSynthesis.speak(utterance);
    }
  };

  if (activeTopicId) {
    const topic = appData.vocabularyTopics.find(t => t.id === activeTopicId);
    if (!topic) return <div>Topic not found</div>;

    return (
      <div className="animate-fade-in">
        <div className="flex justify-between items-center mb-4">
          <button onClick={() => setActiveTopicId(null)} className="flex items-center text-gray-600 font-semibold hover:text-[#00BCD4]">
            <i className="fas fa-arrow-left mr-2"></i>
            Quay lại Chủ đề
          </button>
          <button 
            onClick={() => navigateTo('flashcard', topic.id)}
            className="px-4 py-2 bg-[#FFD700] text-[#1A237E] font-bold rounded-lg shadow-md hover:bg-yellow-400 transition-colors flex items-center"
          >
            <i className="fas fa-clone mr-2"></i>
            Học với Flashcard
          </button>
        </div>

        <h2 className="text-2xl font-bold text-[#1A237E] mb-1">{topic.name}</h2>
        <p className="text-gray-500 mb-4">Chạm vào một từ để nhận XP.</p>
        <div className="space-y-3">
          {topic.items.map((item, index) => (
            <div key={index} 
                 className="p-4 bg-[#EBECF0] rounded-xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] cursor-pointer"
                 onClick={() => addXP(1)}>
              <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg text-gray-800">{item.word}</h3>
                    <p className="text-gray-500">{item.meaning}</p>
                  </div>
                  <div className="flex space-x-2 flex-shrink-0">
                      <button onClick={(e) => { e.stopPropagation(); playAudio(item.word, ttsVoice); }} className="w-10 h-10 rounded-full bg-[#EBECF0] shadow-[4px_4px_8px_#c5c5c5,-4px_-4px_8px_#ffffff] text-[#00BCD4] hover:shadow-[inset_2px_2px_4px_#c5c5c5,inset_-2px_-2px_4px_#ffffff]">
                        <i className="fas fa-volume-up"></i>
                      </button>
                      <button onClick={(e) => { e.stopPropagation(); playAudio(item.meaning, 'vi-VN'); }} className="w-10 h-10 rounded-full bg-[#EBECF0] shadow-[4px_4px_8px_#c5c5c5,-4px_-4px_8px_#ffffff] text-green-500 hover:shadow-[inset_2px_2px_4px_#c5c5c5,inset_-2px_-2px_4px_#ffffff]">
                        <i className="fas fa-comment-dots"></i>
                      </button>
                  </div>
              </div>
              <p className="text-sm text-gray-400 italic mt-2" dangerouslySetInnerHTML={{ __html: `Ví dụ: ${item.example.replace(/\*\*(.*?)\*\*/g, '<strong class="text-[#00BCD4]">$1</strong>')}` }}></p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-[#1A237E] mb-2">Chủ đề từ vựng</h2>
      <p className="text-gray-500 mb-4">Chọn một chủ đề để bắt đầu học.</p>
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="Tìm kiếm chủ đề..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border-none focus:ring-2 focus:ring-[#00BCD4] shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff]"
        />
        <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTopics.length > 0 ? (
          filteredTopics.map(topic => (
            <button
              key={topic.id}
              onClick={() => setActiveTopicId(topic.id)}
              className="p-5 text-left bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] transition-all duration-300 hover:shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff] hover:scale-95"
            >
              <h3 className="font-bold text-lg text-gray-800">{topic.name}</h3>
              <p className="text-sm text-gray-500">{topic.items.length} từ</p>
            </button>
          ))
        ) : (
          <p className="text-gray-500 md:col-span-2 text-center">Không tìm thấy chủ đề nào cho "{searchTerm}".</p>
        )}
      </div>
    </div>
  );
};

export default VocabularyPage;
