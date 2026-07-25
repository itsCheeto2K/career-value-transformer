import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

interface MockInterviewFeedbackProps {
  questionText: string;
  userAnswer: string;
  feedbackText: string;
  onNextQuestion: () => void;
  isLastQuestion: boolean;
}

export const MockInterviewFeedback: React.FC<MockInterviewFeedbackProps> = ({
  questionText,
  userAnswer,
  feedbackText,
  onNextQuestion,
  isLastQuestion
}) => {
  return (
    <div className="space-y-4 pb-4">
      <div>
        <h1 className="text-xl font-bold text-gray-900 tracking-tight">Phản hồi đánh giá</h1>
        <p className="text-gray-500 text-xs mt-0.5">Đánh giá độ khớp với CV & tính trung thực</p>
      </div>

      {/* AI Question */}
      <div className="p-3.5 bg-gray-100/90 border border-gray-200 rounded-2xl">
        <p className="text-xs text-gray-800 font-medium leading-relaxed">
          "{questionText}"
        </p>
      </div>

      {/* User Answer Bubble */}
      <div className="p-3.5 bg-blue-600 text-white rounded-2xl ml-6 shadow-xs">
        <p className="text-xs font-medium leading-relaxed">
          "{userAnswer}"
        </p>
      </div>

      {/* AI Feedback Badge */}
      <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl space-y-1">
        <div className="flex items-center space-x-1.5 font-bold text-xs text-emerald-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Đánh giá từ AI:</span>
        </div>
        <p className="text-xs font-medium leading-relaxed pt-0.5">
          {feedbackText || '✓ Khớp với CV — chi tiết cụ thể, đáng tin'}
        </p>
      </div>

      <div className="pt-2">
        <button
          onClick={onNextQuestion}
          className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2"
        >
          <span>{isLastQuestion ? 'Xem tổng kết phiên' : 'Câu hỏi tiếp theo'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
