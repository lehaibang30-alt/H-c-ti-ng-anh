import React, { useMemo } from 'react';
import { UserProgress } from '../types';

interface StatsPageProps {
  userProgress: UserProgress;
}

const StatCard: React.FC<{ icon: string, label: string, value: string | number, color: string }> = ({ icon, label, value, color }) => (
    <div className="p-4 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] flex items-center space-x-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-2xl shadow-md`} style={{ backgroundColor: color }}>
            <i className={`fas ${icon}`}></i>
        </div>
        <div>
            <p className="text-gray-500 font-semibold">{label}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);


const StatsPage: React.FC<StatsPageProps> = ({ userProgress }) => {
    const { level, xp, streak, xpHistory = [] } = userProgress;

    const last7DaysData = useMemo(() => {
        const data: { label: string, xp: number }[] = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateString = d.toISOString().split('T')[0];
            const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' });
            
            const entry = xpHistory.find(h => h.date === dateString);
            data.push({ label: dayLabel, xp: entry ? entry.xp : 0 });
        }
        return data;
    }, [xpHistory]);

    const maxXP = useMemo(() => Math.max(...last7DaysData.map(d => d.xp), 50), [last7DaysData]); // Min height of 50 for scale

  return (
    <div className="animate-fade-in space-y-6">
      <h2 className="text-2xl font-bold text-gray-700">Your Statistics</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon="fa-star" label="Level" value={level} color="#FFD700" />
        <StatCard icon="fa-bolt" label="Total XP" value={xp.toLocaleString()} color="#2196F3" />
        <StatCard icon="fa-fire-alt" label="Streak" value={`${streak} Days`} color="#FF9800" />
      </div>

      <div className="p-4 sm:p-6 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff]">
        <h3 className="font-bold text-lg text-gray-800 mb-4">XP Gained (Last 7 Days)</h3>
        <div className="flex justify-between items-end h-48 space-x-2">
            {last7DaysData.map((day, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                    <div className="w-full h-full flex items-end">
                       <div className="w-full bg-cyan-200 rounded-t-md hover:bg-cyan-400 transition-all"
                            style={{ height: `${(day.xp / maxXP) * 100}%` }}
                            title={`${day.xp} XP`}>
                       </div>
                    </div>
                    <p className="text-xs font-semibold text-gray-500 mt-2">{day.label}</p>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default StatsPage;
