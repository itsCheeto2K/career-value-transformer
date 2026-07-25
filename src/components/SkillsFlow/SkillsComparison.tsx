import React from 'react';
import { SkillItem, RoleType } from '../../types';
import { Target, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

interface SkillsComparisonProps {
  skills: SkillItem[];
  targetRole: RoleType;
  onViewMissingSkill: (skill: SkillItem) => void;
  onConfirmRoadmap: () => void;
}

export const SkillsComparison: React.FC<SkillsComparisonProps> = ({
  skills,
  targetRole,
  onViewMissingSkill,
  onConfirmRoadmap,
}) => {
  const readySkills = skills.filter((s) => s.status === 'Đã có');
  const missingSkills = skills.filter((s) => s.status === 'Còn thiếu');
  const total = skills.length || 6;
  const progressPercentage = Math.round((readySkills.length / total) * 100);

  return (
    <div className="space-y-5 pb-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          Bạn đã sẵn sàng bao nhiêu %?
        </h1>
        <p className="text-gray-500 text-xs mt-1">
          Đối chiếu với vị trí {targetRole}
        </p>
      </div>

      {/* Match Progress Bar */}
      <div className="space-y-1.5 bg-gray-50 p-4 rounded-2xl border border-gray-100">
        <div className="flex justify-between items-center text-xs font-semibold">
          <span className="text-gray-700">
            {readySkills.length}/{total} kỹ năng đã sẵn sàng
          </span>
          <span className="text-blue-600 font-bold">{progressPercentage}%</span>
        </div>
        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-700"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Skills Badges List */}
      <div className="space-y-2.5">
        {skills.map((skill) => {
          const isReady = skill.status === 'Đã có';
          return (
            <div
              key={skill.id}
              onClick={() => !isReady && onViewMissingSkill(skill)}
              className={`p-3.5 rounded-2xl border flex items-center justify-between transition-all ${
                !isReady
                  ? 'bg-orange-50/50 border-orange-200/80 hover:bg-orange-50 cursor-pointer'
                  : 'bg-white border-gray-100'
              }`}
            >
              <div className="flex items-center space-x-3">
                {isReady ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-orange-500 shrink-0" />
                )}
                <span className="font-semibold text-gray-900 text-sm">
                  {skill.name}
                </span>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  isReady
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-orange-100 text-orange-700'
                }`}
              >
                {skill.status}
              </span>
            </div>
          );
        })}
      </div>

      {/* CTA Button */}
      <button
        onClick={() => {
          if (missingSkills.length > 0) {
            onViewMissingSkill(missingSkills[0]);
          } else {
            onConfirmRoadmap();
          }
        }}
        className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2"
      >
        <span>Xem gợi ý rèn luyện</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
