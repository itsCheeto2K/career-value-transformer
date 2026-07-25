import React from 'react';

interface StreakAckScreenProps {
  streakDays: number;
  onContinue: () => void;
}

export const StreakAckScreen: React.FC<StreakAckScreenProps> = ({
  streakDays,
  onContinue
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 space-y-6">
      <div className="w-24 h-24 bg-emerald-100/80 rounded-full flex items-center justify-center text-emerald-600 shadow-inner">
        <span className="text-4xl animate-bounce">🔥</span>
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">
          Đã ghi nhận!
        </h1>
        <p className="text-gray-500 text-xs px-6 leading-relaxed max-w-xs mx-auto">
          Bạn đã rèn luyện {streakDays}/5 ngày tuần này
        </p>
      </div>

      <button
        onClick={onContinue}
        className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all text-center"
      >
        Tiếp tục
      </button>
    </div>
  );
};
