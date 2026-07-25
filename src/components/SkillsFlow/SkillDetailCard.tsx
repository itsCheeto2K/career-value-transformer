import React from 'react';
import { SkillItem } from '../../types';
import { GraduationCap, FileEdit, ArrowRight } from 'lucide-react';

interface SkillDetailCardProps {
  skill: SkillItem;
  onNext: () => void;
  onConfirmRoadmap: () => void;
}

export const SkillDetailCard: React.FC<SkillDetailCardProps> = ({
  skill,
  onNext,
  onConfirmRoadmap
}) => {
  return (
    <div className="space-y-5 pb-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          {skill.name}
        </h1>
        <p className="text-gray-500 text-xs mt-1 leading-relaxed">
          {skill.description || '90% JD Marketing yêu cầu kỹ năng đọc số liệu cơ bản'}
        </p>
      </div>

      {/* Course Card */}
      <div className="p-4 bg-blue-50/90 border border-blue-200 rounded-2xl space-y-2">
        <div className="flex items-start space-x-3">
          <div className="p-2.5 bg-blue-100 text-blue-700 rounded-xl text-xl shrink-0">
            🎓
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-gray-900 text-sm leading-snug">
              {skill.freeCourse?.title || 'Khóa học miễn phí: Google Analytics for Beginners (2h)'}
            </h3>
            <p className="text-xs text-blue-600 font-medium">
              Thời lượng: {skill.freeCourse?.duration || '2 giờ'} · Miễn phí
            </p>
          </div>
        </div>
      </div>

      {/* Practice Exercise Card */}
      <div className="p-4 bg-gray-50 border border-gray-200/80 rounded-2xl space-y-2">
        <div className="flex items-start space-x-3">
          <div className="p-2.5 bg-amber-100 text-amber-700 rounded-xl text-xl shrink-0">
            📝
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-gray-900 text-sm leading-snug">
              {skill.practiceTask || 'Bài thực hành: Đọc báo cáo GA4 & phân tích lượng truy cập'}
            </h3>
            <p className="text-xs text-gray-500">
              Bài tập ứng dụng thực tế
            </p>
          </div>
        </div>
      </div>

      <div className="pt-2 space-y-2">
        <button
          onClick={onConfirmRoadmap}
          className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2"
        >
          <span>Tạo lộ trình rèn luyện</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
