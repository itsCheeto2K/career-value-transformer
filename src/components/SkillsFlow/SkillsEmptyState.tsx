import React from 'react';
import { Target, Sparkles } from 'lucide-react';

interface SkillsEmptyStateProps {
  onStartMatching: () => void;
}

export const SkillsEmptyState: React.FC<SkillsEmptyStateProps> = ({
  onStartMatching
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 space-y-6">
      <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shadow-inner">
        <Target className="w-12 h-12 text-blue-600" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">
          Chưa có dữ liệu kỹ năng
        </h1>
        <p className="text-gray-500 text-xs px-4 leading-relaxed max-w-xs mx-auto">
          Đối chiếu kỹ năng của bạn với 1 vị trí thực tế để bắt đầu
        </p>
      </div>

      <button
        onClick={onStartMatching}
        className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2"
      >
        <Sparkles className="w-4 h-4" />
        <span>Đối chiếu ngay</span>
      </button>
    </div>
  );
};
