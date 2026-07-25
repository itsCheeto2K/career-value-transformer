import React from 'react';
import { Check } from 'lucide-react';

interface RoadmapConfirmationProps {
  onStartJournal: () => void;
}

export const RoadmapConfirmation: React.FC<RoadmapConfirmationProps> = ({
  onStartJournal
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 space-y-6">
      <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shadow-inner">
        <Check className="w-10 h-10 stroke-[3]" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">
          Lộ trình đã sẵn sàng!
        </h1>
        <p className="text-gray-500 text-xs px-6 leading-relaxed max-w-xs mx-auto">
          Bạn đã chọn 3 kỹ năng để rèn luyện trong 4 tuần tới
        </p>
      </div>

      <button
        onClick={onStartJournal}
        className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all text-center"
      >
        Bắt đầu nhật ký rèn luyện →
      </button>
    </div>
  );
};
