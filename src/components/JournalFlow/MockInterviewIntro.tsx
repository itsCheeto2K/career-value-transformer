import React from 'react';
import { Mic, Sparkles } from 'lucide-react';

interface MockInterviewIntroProps {
  onStart: () => void;
}

export const MockInterviewIntro: React.FC<MockInterviewIntroProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 space-y-6">
      <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shadow-inner">
        <Mic className="w-10 h-10 text-blue-600" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">
          Thử phỏng vấn trước khi thi thật
        </h1>
        <p className="text-gray-500 text-xs px-6 leading-relaxed max-w-xs mx-auto">
          Câu hỏi được tạo dựa trên đúng CV bạn đã viết
        </p>
      </div>

      <button
        onClick={onStart}
        className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2"
      >
        <Sparkles className="w-4 h-4 text-amber-300" />
        <span>Bắt đầu phỏng vấn thử</span>
      </button>
    </div>
  );
};
