
import React from 'react';
import { UserProgress } from '../types';
import { appData } from '../data';

interface HeaderProps {
  userProgress: UserProgress;
}

const Header: React.FC<HeaderProps> = ({ userProgress }) => {
  const requiredXP = appData.levels.getRequiredXP(userProgress.level);
  const progressPercent = Math.min(100, (userProgress.xp / requiredXP) * 100);

  return (
    <header className="bg-[#EBECF0] p-4 shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] sticky top-0 z-10 rounded-b-2xl">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-[#1A237E]">LangPro</h1>
        <div className="bg-[#00BCD4] text-white text-sm font-bold px-3 py-1 rounded-full shadow-md">
          Level {userProgress.level}
        </div>
      </div>
      <div className="mt-3">
        <div className="bg-gray-200 rounded-full h-4 shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff]">
          <div
            className="bg-gradient-to-r from-[#00BCD4] to-[#2196F3] h-4 rounded-full text-right transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          >
           <span className="text-white text-xs font-semibold pr-2">{`${userProgress.xp}/${requiredXP} XP`}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
