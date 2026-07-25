import React from 'react';
import { SkillRoadmapWeek } from '../../types';
import { Plus, Mic, Sparkles } from 'lucide-react';

interface JournalHomeProps {
  roadmap: SkillRoadmapWeek[];
  streakDays: number;
  onAddJournal: () => void;
  onStartMockInterview: () => void;
}

export const JournalHome: React.FC<JournalHomeProps> = ({
  roadmap,
  streakDays,
  onAddJournal,
  onStartMockInterview
}) => {
  return (
    <div className="space-y-5 pb-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Nhật ký rèn luyện</h1>
        <p className="text-gray-500 text-xs mt-1">
          Lộ trình 3 kỹ năng · 4 tuần · Streak {streakDays} ngày 🔥
        </p>
      </div>

      {/* Roadmap Weeks List */}
      <div className="space-y-2.5">
        {roadmap.map((item) => {
          let badgeBg = 'bg-gray-100 text-gray-600';
          let dotBg = 'bg-gray-300';
          if (item.status === 'Xong') {
            badgeBg = 'bg-emerald-100 text-emerald-700';
            dotBg = 'bg-emerald-500';
          } else if (item.status === '60%') {
            badgeBg = 'bg-amber-100 text-amber-700';
            dotBg = 'bg-amber-500';
          }

          return (
            <div
              key={item.weekNumber}
              className="p-4 bg-gray-50/80 border border-gray-100 rounded-2xl flex items-center justify-between shadow-2xs"
            >
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${dotBg} shrink-0`}></div>
                <span className="font-semibold text-gray-900 text-sm">
                  Tuần {item.weekNumber} — {item.skillName}
                </span>
              </div>

              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${badgeBg}`}>
                {item.status}
              </span>
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="pt-2 space-y-2.5">
        <button
          onClick={onAddJournal}
          className="w-full py-3.5 bg-white border-2 border-blue-600 hover:bg-blue-50 text-blue-600 font-semibold rounded-2xl shadow-xs transition-all flex items-center justify-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>+ Ghi nhật ký hôm nay</span>
        </button>

        <button
          onClick={onStartMockInterview}
          className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2"
        >
          <Mic className="w-4 h-4" />
          <span>Thử phỏng vấn AI trước khi thi thật</span>
          <Sparkles className="w-4 h-4 text-amber-300" />
        </button>
      </div>
    </div>
  );
};
