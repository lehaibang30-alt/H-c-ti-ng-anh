import React, { useState, useMemo } from 'react';
import { appData } from '../data';
import { Page } from '../types';

interface GrammarPageProps {
  activeGrammarId: string | null;
  setActiveGrammarId: (id: string | null) => void;
  navigateTo: (page: Page, id: string) => void;
}

const GrammarPage: React.FC<GrammarPageProps> = ({ activeGrammarId, setActiveGrammarId, navigateTo }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLessons = useMemo(() => {
    if (!searchTerm) {
      return appData.grammarLessons;
    }
    return appData.grammarLessons.filter(lesson =>
      lesson.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lesson.content.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);
  
  const formatTheory = (text: string) => {
    // First, handle the code blocks for formulas
    let formattedText = text.replace(
      /\$\$(.*?)\$\$/g,
      '<div class="my-2 p-3 bg-blue-50 border border-blue-200 rounded-lg text-blue-800 font-mono text-sm shadow-sm">$1</div>'
    );
    // Then, handle inline code
    formattedText = formattedText.replace(/`([^`]+)`/g, '<code class="bg-gray-200 text-red-600 font-mono px-1 rounded">$1</code>');
    return formattedText;
  }

  if (activeGrammarId) {
    const lesson = appData.grammarLessons.find(l => l.id === activeGrammarId);
    if (!lesson) return <div>Lesson not found.</div>;

    return (
      <div className="animate-fade-in">
        <button onClick={() => setActiveGrammarId(null)} className="flex items-center text-gray-600 font-semibold mb-4 hover:text-[#00BCD4]">
          <i className="fas fa-arrow-left mr-2"></i>
          Back to Lessons
        </button>
        <h2 className="text-2xl font-bold text-[#00BCD4] mb-2">{lesson.name}</h2>
        <p className="text-gray-500 mb-4">{lesson.content.title}</p>
        
        <div className="p-4 bg-[#EBECF0] rounded-xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] space-y-4">
            <div>
                <h3 className="font-bold text-lg text-gray-800 border-b-2 border-[#00BCD4] pb-1 mb-2">Theory</h3>
                <div className="text-gray-600 whitespace-pre-line" dangerouslySetInnerHTML={{ __html: formatTheory(lesson.content.theory) }}></div>
            </div>
            {lesson.content.examples.length > 0 && (
              <div>
                  <h3 className="font-bold text-lg text-gray-800 border-b-2 border-[#00BCD4] pb-1 mb-2">Examples</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                      {lesson.content.examples.map((ex, i) => (
                          <li key={i}>
                              <em>"{ex.sentence}"</em>
                              <span className="text-xs text-gray-400 ml-2">({ex.type})</span>
                          </li>
                      ))}
                  </ul>
              </div>
            )}
             <div>
                <h3 className="font-bold text-lg text-gray-800 border-b-2 border-[#00BCD4] pb-1 mb-2">Tips</h3>
                <div className="bg-yellow-100 border-l-4 border-yellow-400 text-yellow-800 p-3 rounded-r-lg">
                    <p dangerouslySetInnerHTML={{ __html: lesson.content.tips.replace(/`([^`]+)`/g, '<code class="bg-yellow-200 font-mono px-1 rounded">$1</code>') }}></p>
                </div>
            </div>
            {lesson.exercise && lesson.exercise.questions.length > 0 && (
                <div className="pt-4">
                    <button 
                        onClick={() => navigateTo('grammar-exercise', lesson.id)}
                        className="w-full py-3 bg-[#FFD700] text-[#1A237E] font-bold rounded-xl shadow-md hover:bg-yellow-400 transition-colors flex items-center justify-center"
                    >
                        <i className="fas fa-pencil-alt mr-2"></i>
                        Start Exercise
                    </button>
                </div>
            )}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-[#00BCD4] mb-4">Grammar Lessons</h2>
       <div className="relative mb-6">
        <input
          type="text"
          placeholder="Search for a lesson..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border-none focus:ring-2 focus:ring-[#00BCD4] shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff]"
        />
        <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredLessons.length > 0 ? (
          filteredLessons.map(lesson => (
          <button
            key={lesson.id}
            onClick={() => setActiveGrammarId(lesson.id)}
            className="p-5 text-left bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] transition-all duration-300 hover:shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff] hover:scale-95"
          >
            <h3 className="font-bold text-lg text-gray-800">{lesson.name}</h3>
            <p className="text-sm text-gray-500">{lesson.content.title}</p>
          </button>
        ))
        ) : (
          <p className="text-gray-500 md:col-span-2 text-center">No lessons found for "{searchTerm}".</p>
        )}
      </div>
    </div>
  );
};

export default GrammarPage;
