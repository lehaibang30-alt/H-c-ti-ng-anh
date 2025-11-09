import React from 'react';
import { appData } from '../data';

const AnnouncementsPage: React.FC = () => {
  const { announcements } = appData;

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-indigo-800 mb-2">Announcements</h2>
      <p className="text-gray-500 mb-6">Stay up-to-date with the latest news and tips from LangPro.</p>
      
      <div className="space-y-4">
        {announcements.map(announcement => (
          <div key={announcement.id} className="p-5 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff]">
            <div className="flex justify-between items-start">
              <h3 className="font-bold text-lg text-gray-800">{announcement.title}</h3>
              <span className="text-xs font-semibold text-gray-400 flex-shrink-0 ml-2">{announcement.date}</span>
            </div>
            <p className="text-gray-600 mt-2">{announcement.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementsPage;
