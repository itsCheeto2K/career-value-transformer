import React from 'react';
import { Check } from 'lucide-react';

interface SessionSummaryScreenProps {
  confidenceScore: number;
  initialScore: number;
  onFinish: () => void;
}

export const SessionSummaryScreen: React.FC<SessionSummaryScreenProps> = ({
  confidenceScore,
  initialScore,
  onFinish
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-10 space-y-6">
      <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shadow-inner">
        <Check className="w-10 h-10 stroke-[3]" />
      </div>

      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">
          Bạn đã sẵn sàng hơn!
        </h1>
        <p className="text-gray-500 text-xs font-medium">
          Mức tự tin phỏng vấn
        </p>
      </div>

      {/* Score Big Meter */}
      <div className="space-y-1 bg-blue-50/80 px-8 py-5 rounded-3xl border border-blue-100">
        <span className="text-4xl font-extrabold text-blue-600 tracking-tight block">
          {confidenceScore} / 5
        </span>
        <span className="text-xs text-gray-500 font-medium block">
          tăng từ {initialScore}/5 ban đầu
        </span>
      </div>

      <button
        onClick={onFinish}
        className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all text-center"
      >
        Lưu kết quả & Về trang chủ
      </button>
    </div>
  );
};
