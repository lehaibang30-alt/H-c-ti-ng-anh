import React from 'react';
import { UserProgress } from '../types';

interface SettingsPageProps {
  userProgress: UserProgress;
  setUserProgress: (progress: UserProgress) => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ userProgress, setUserProgress }) => {

  const setVoice = (voice: 'en-US' | 'en-GB') => {
    setUserProgress({ ...userProgress, ttsVoice: voice });
  };

  const setInterfaceMode = (mode: 'mobile' | 'desktop') => {
    setUserProgress({ ...userProgress, interfaceMode: mode });
  };
  
  const setDailyGoal = (goal: number) => {
    setUserProgress({ ...userProgress, dailyGoal: goal });
  };

  const playSample = (voice: 'en-US' | 'en-GB') => {
     if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance("Hello, this is a sample voice.");
      utterance.lang = voice;
      window.speechSynthesis.speak(utterance);
    }
  }
  
  const dailyGoalOptions = [50, 100, 150, 200];

  return (
    <div className="animate-fade-in space-y-6">
      <h2 className="text-2xl font-bold text-gray-700">Settings</h2>
      
      <div className="p-4 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff]">
        <h3 className="font-bold text-lg text-gray-800 mb-2">Daily XP Goal</h3>
        <p className="text-sm text-gray-500 mb-4">Set a target to stay motivated.</p>
        <div className="flex justify-between space-x-2">
            {dailyGoalOptions.map(goal => (
                <button
                    key={goal}
                    onClick={() => setDailyGoal(goal)}
                    className={`w-full py-2 font-semibold rounded-lg transition-all ${
                        userProgress.dailyGoal === goal ? 'bg-green-300 text-green-800 shadow-inner' : 'bg-[#EBECF0] shadow-[4px_4px_8px_#c5c5c5,-4px_-4px_8px_#ffffff]'
                    }`}
                >
                    {goal} XP
                </button>
            ))}
        </div>
      </div>


      <div className="p-4 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff]">
        <h3 className="font-bold text-lg text-gray-800 mb-2">Pronunciation Voice</h3>
        <p className="text-sm text-gray-500 mb-4">Choose the accent for word pronunciations.</p>

        <div className="space-y-3">
          <button
            onClick={() => setVoice('en-US')}
            className={`w-full p-4 text-left font-semibold rounded-xl transition-all duration-300 flex justify-between items-center ${
              userProgress.ttsVoice === 'en-US'
                ? 'bg-blue-200 text-blue-800 shadow-inner'
                : 'bg-[#EBECF0] shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff]'
            }`}
          >
            <span>American English</span>
            <div className="flex items-center space-x-2">
                 {userProgress.ttsVoice === 'en-US' && <i className="fas fa-check-circle text-blue-800"></i>}
                 <button onClick={(e) => { e.stopPropagation(); playSample('en-US')}} className="w-8 h-8 rounded-full bg-white text-blue-600"><i className="fas fa-volume-up"></i></button>
            </div>
          </button>
          <button
            onClick={() => setVoice('en-GB')}
            className={`w-full p-4 text-left font-semibold rounded-xl transition-all duration-300 flex justify-between items-center ${
              userProgress.ttsVoice === 'en-GB'
                ? 'bg-teal-200 text-teal-800 shadow-inner'
                : 'bg-[#EBECF0] shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff]'
            }`}
          >
            <span>British English</span>
             <div className="flex items-center space-x-2">
                {userProgress.ttsVoice === 'en-GB' && <i className="fas fa-check-circle text-teal-800"></i>}
                 <button onClick={(e) => { e.stopPropagation(); playSample('en-GB')}} className="w-8 h-8 rounded-full bg-white text-teal-600"><i className="fas fa-volume-up"></i></button>
            </div>
          </button>
        </div>
      </div>
      
      <div className="p-4 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff]">
        <h3 className="font-bold text-lg text-gray-800 mb-2">Interface Mode</h3>
        <p className="text-sm text-gray-500 mb-4">Switch between a compact or wide layout.</p>

        <div className="flex space-x-4">
          <button
            onClick={() => setInterfaceMode('mobile')}
            className={`w-full p-4 font-semibold rounded-xl transition-all duration-300 flex flex-col items-center justify-center ${
              userProgress.interfaceMode === 'mobile'
                ? 'bg-gray-300 text-gray-800 shadow-inner'
                : 'bg-[#EBECF0] shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff]'
            }`}
          >
            <i className="fas fa-mobile-alt text-2xl mb-2"></i>
            <span>Mobile View</span>
          </button>
          <button
            onClick={() => setInterfaceMode('desktop')}
            className={`w-full p-4 font-semibold rounded-xl transition-all duration-300 flex flex-col items-center justify-center ${
              userProgress.interfaceMode === 'desktop'
                ? 'bg-gray-300 text-gray-800 shadow-inner'
                : 'bg-[#EBECF0] shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff]'
            }`}
          >
            <i className="fas fa-desktop text-2xl mb-2"></i>
            <span>Desktop View</span>
          </button>
        </div>
      </div>

    </div>
  );
};

export default SettingsPage;