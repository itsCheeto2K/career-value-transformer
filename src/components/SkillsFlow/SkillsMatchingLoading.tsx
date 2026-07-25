import React, { useEffect } from 'react';
import { Hourglass } from 'lucide-react';

interface SkillsMatchingLoadingProps {
  onComplete: () => void;
}

export const SkillsMatchingLoading: React.FC<SkillsMatchingLoadingProps> = ({
  onComplete
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center text-center py-20 space-y-6">
      <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shadow-inner animate-pulse">
        <Hourglass className="w-12 h-12 text-blue-600 animate-spin" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">
          Đang đối chiếu...
        </h1>
        <p className="text-gray-500 text-xs px-6 leading-relaxed max-w-xs mx-auto">
          So khớp năng lực của bạn với yêu cầu thực tế từ hàng trăm JD
        </p>
      </div>
    </div>
  );
};
