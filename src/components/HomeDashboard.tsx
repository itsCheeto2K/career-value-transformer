import React from 'react';
import { UserProfile, AppTab, TransformedExperience, SkillItem } from '../types';
import { FileText, Target, Edit3, ArrowRight } from 'lucide-react';

interface HomeDashboardProps {
  userProfile: UserProfile;
  experiences: TransformedExperience[];
  skills: SkillItem[];
  streakDays: number;
  onNavigateTab: (tab: AppTab) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  userProfile,
  experiences,
  skills,
  streakDays,
  onNavigateTab
}) => {
  const readySkillsCount = skills.filter(s => s.status === 'Đã có').length;
  const totalSkillsCount = skills.length || 6;
  const skillsPercentage = Math.round((readySkillsCount / totalSkillsCount) * 100);

  return (
    <div className="space-y-5 pb-4">
      {/* Header Greeting */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
          Chào {userProfile.name || 'Minh Thư'} <span className="text-2xl animate-bounce">👋</span>
        </h1>
        <p className="text-gray-500 text-sm">
          Đây là tổng quan hành trình của bạn
        </p>
      </div>

      {/* Confidence Meter Speedometer Arc Gauge */}
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100/80 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="relative w-44 h-24 flex items-end justify-center">
          {/* Custom Arc Gauge Visual */}
          <svg className="w-44 h-24 overflow-visible" viewBox="0 0 100 50">
            {/* Background Arc */}
            <path
              d="M 10 50 A 40 40 0 0 1 90 50"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="10"
              strokeLinecap="round"
            />
            {/* Active Arc (4.4 out of 5 = 88% filled) */}
            <path
              d="M 10 50 A 40 40 0 0 1 90 50"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="10"
              strokeDasharray="125.6"
              strokeDashoffset={125.6 * (1 - (userProfile.confidenceScore / 5))}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>

          {/* Center Value */}
          <div className="absolute bottom-1 text-center flex flex-col items-center">
            <span className="text-2xl font-extrabold text-blue-600 tracking-tight">
              {userProfile.confidenceScore} / 5
            </span>
            <span className="text-xs font-medium text-gray-500 mt-0.5">Tự tin</span>
          </div>
        </div>

        {userProfile.initialScore && (
          <p className="text-[11px] text-gray-400 mt-2 font-medium">
            Tăng từ {userProfile.initialScore}/5 ban đầu
          </p>
        )}
      </div>

      {/* 3 Summary Cards */}
      <div className="space-y-3">
        {/* Card 1: Hồ sơ CV */}
        <div
          onClick={() => onNavigateTab('cv')}
          className="bg-gray-50/90 hover:bg-blue-50/60 border border-gray-100 hover:border-blue-200 p-4 rounded-2xl transition-all cursor-pointer flex items-center justify-between group shadow-2xs"
        >
          <div className="flex items-center space-x-3.5">
            <div className="p-3 bg-blue-100/70 text-blue-600 rounded-2xl shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">Hồ sơ CV</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                {experiences.length} trải nghiệm đã lưu
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
        </div>

        {/* Card 2: Kỹ năng */}
        <div
          onClick={() => onNavigateTab('skills')}
          className="bg-gray-50/90 hover:bg-blue-50/60 border border-gray-100 hover:border-blue-200 p-4 rounded-2xl transition-all cursor-pointer flex items-center justify-between group shadow-2xs"
        >
          <div className="flex items-center space-x-3.5">
            <div className="p-3 bg-blue-100/70 text-blue-600 rounded-2xl shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">Kỹ năng</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                {readySkillsCount}/{totalSkillsCount} sẵn sàng
              </p>
            </div>
          </div>
          <span className="text-blue-600 font-extrabold text-sm px-2.5 py-1 bg-blue-50 rounded-lg">
            {skillsPercentage}%
          </span>
        </div>

        {/* Card 3: Nhật ký */}
        <div
          onClick={() => onNavigateTab('journal')}
          className="bg-gray-50/90 hover:bg-blue-50/60 border border-gray-100 hover:border-blue-200 p-4 rounded-2xl transition-all cursor-pointer flex items-center justify-between group shadow-2xs"
        >
          <div className="flex items-center space-x-3.5">
            <div className="p-3 bg-blue-100/70 text-blue-600 rounded-2xl shrink-0">
              <Edit3 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">Nhật ký</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Streak {streakDays} ngày
              </p>
            </div>
          </div>
          <span className="text-lg">🔥</span>
        </div>
      </div>
    </div>
  );
};
