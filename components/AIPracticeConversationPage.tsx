import React, { useState, useRef, useEffect } from 'react';
import { getAIConversationResponse } from '../services/geminiService';

interface Message {
  role: 'user' | 'model';
  parts: { text: string }[];
}

const conversationTopics = [
    "Ordering food at a restaurant",
    "Talking about your hobbies",
    "Planning a weekend trip",
    "Discussing your favorite movie",
];

const AIPracticeConversationPage: React.FC = () => {
  const [history, setHistory] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [topic, setTopic] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);
  
  const startConversation = (selectedTopic: string) => {
      setTopic(selectedTopic);
      setHistory([{ role: 'model', parts: [{text: `Great! Let's talk about "${selectedTopic}". You can start.`}] }]);
  }

  const handleSendMessage = async () => {
    if (!userInput.trim() || isLoading) return;

    const newUserMessage: Message = { role: 'user', parts: [{ text: userInput }] };
    const newHistory = [...history, newUserMessage];
    
    setHistory(newHistory);
    setUserInput('');
    setIsLoading(true);

    try {
      const aiResponseText = await getAIConversationResponse(history, userInput);
      const aiMessage: Message = { role: 'model', parts: [{ text: aiResponseText }] };
      setHistory(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = { role: 'model', parts: [{ text: "Sorry, I'm having trouble connecting." }] };
      setHistory(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!topic) {
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-purple-700 mb-2">AI Conversation Tutor</h2>
            <p className="text-gray-500 mb-6">Practice your conversational English by chatting with an AI.</p>
            <div className="space-y-3">
                {conversationTopics.map(t => (
                    <button key={t} onClick={() => startConversation(t)} className="w-full p-4 text-left font-semibold rounded-xl bg-[#EBECF0] shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] hover:shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff]">
                        {t}
                    </button>
                ))}
            </div>
        </div>
    )
  }

  return (
    <div className="animate-fade-in flex flex-col h-[calc(100vh-10rem)]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-purple-700">AI Conversation</h2>
        <button onClick={() => setTopic(null)} className="text-sm text-gray-500 hover:text-purple-700">Change Topic</button>
      </div>
      <div className="flex-grow bg-white rounded-2xl shadow-inner p-4 overflow-y-auto space-y-4">
        {history.map((msg, index) => (
          <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs md:max-w-md p-3 rounded-lg ${msg.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
              <p>{msg.parts[0].text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
            <div className="flex justify-start">
                <div className="p-3 rounded-lg bg-gray-200 text-gray-800">
                    <span className="animate-pulse">...</span>
                </div>
            </div>
        )}
        <div ref={chatEndRef} />
      </div>
      <div className="mt-4 flex space-x-2">
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Type your message..."
          className="flex-grow p-3 bg-white rounded-xl border-none focus:ring-2 focus:ring-purple-500 shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff]"
        />
        <button
          onClick={handleSendMessage}
          disabled={isLoading || !userInput.trim()}
          className="w-14 h-14 bg-purple-500 text-white font-bold rounded-full shadow-md hover:bg-purple-600 transition-colors disabled:bg-gray-400 flex items-center justify-center"
        >
          <i className="fas fa-paper-plane"></i>
        </button>
      </div>
    </div>
  );
};

export default AIPracticeConversationPage;
