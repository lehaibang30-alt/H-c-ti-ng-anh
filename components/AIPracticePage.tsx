import React, { useState } from 'react';
import { getGrammarCorrection } from '../services/geminiService';
import { AIPracticeHistoryItem } from '../types';

interface AIPracticePageProps {
    history: AIPracticeHistoryItem[];
    onNewCheck: (item: AIPracticeHistoryItem) => void;
}

const AIPracticePage: React.FC<AIPracticePageProps> = ({ history, onNewCheck }) => {
  const [inputText, setInputText] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckGrammar = async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    setAiResponse('');
    try {
      const response = await getGrammarCorrection(inputText);
      setAiResponse(response);
      onNewCheck({ original: inputText, correction: response, timestamp: Date.now() });
    } catch (error) {
      const errorMessage = 'Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại.';
      setAiResponse(errorMessage);
      onNewCheck({ original: inputText, correction: errorMessage, timestamp: Date.now() });
      console.error(error);
    } finally {
      setIsLoading(false);
      setInputText('');
    }
  };

  const formatAIResponse = (text: string) => {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-gray-800">$1</strong>');
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-[#F44336] mb-2">Luyện tập với AI</h2>
      <p className="text-gray-500 mb-6">Viết một câu bằng tiếng Anh và trợ lý AI sẽ kiểm tra giúp bạn.</p>

      <div className="p-4 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff]">
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ví dụ: I has a good day yesterday."
          className="w-full h-28 p-3 bg-white rounded-xl border-none focus:ring-2 focus:ring-[#F44336] shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff]"
          disabled={isLoading}
        />
        <button
          onClick={handleCheckGrammar}
          disabled={isLoading || !inputText.trim()}
          className="mt-4 w-full py-3 bg-[#F44336] text-white font-bold rounded-xl shadow-md hover:bg-red-500 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Đang kiểm tra...
            </>
          ) : (
            'Kiểm tra ngữ pháp'
          )}
        </button>
      </div>
      
       {history && history.length > 0 && (
          <div className="mt-6">
            <h3 className="font-bold text-lg text-gray-700 mb-2">Lịch sử gần đây</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
              {history.map(item => (
                <div key={item.timestamp} className="p-3 bg-white rounded-lg shadow-sm border border-gray-200">
                  <p className="text-sm text-gray-500"><strong>Bạn đã viết:</strong> {item.original}</p>
                  <hr className="my-2"/>
                  <div className="text-sm text-gray-700 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: `<strong>AI:</strong> ${formatAIResponse(item.correction)}` }} />
                </div>
              ))}
            </div>
          </div>
        )}
    </div>
  );
};

export default AIPracticePage;
