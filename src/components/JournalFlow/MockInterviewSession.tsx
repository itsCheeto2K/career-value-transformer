import React, { useState } from 'react';
import { Mic, Send, Volume2 } from 'lucide-react';

interface MockInterviewSessionProps {
  questionIndex: number;
  totalQuestions: number;
  questionText: string;
  onSubmitAnswer: (answer: string) => void;
  isEvaluating: boolean;
}

export const MockInterviewSession: React.FC<MockInterviewSessionProps> = ({
  questionIndex,
  totalQuestions,
  questionText,
  onSubmitAnswer,
  isEvaluating
}) => {
  const [userAnswer, setUserAnswer] = useState(
    'Mình chia việc theo thế mạnh từng bạn, họp ngắn 15 phút mỗi tuần...'
  );
  const [isRecording, setIsRecording] = useState(false);

  const handleToggleRecord = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setUserAnswer('Mình chia việc theo thế mạnh từng bạn, họp ngắn 15 phút mỗi tuần để theo dõi tiến độ và hỗ trợ các bạn kịp thời.');
      }, 2500);
    }
  };

  const handleSubmit = () => {
    if (!userAnswer.trim()) return;
    onSubmitAnswer(userAnswer);
  };

  return (
    <div className="space-y-5 pb-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Phỏng vấn thử</h1>
        <p className="text-gray-500 text-xs mt-1">Câu hỏi tự động từ AI theo đúng STAR trong CV</p>
      </div>

      {/* AI Question Bubble */}
      <div className="p-4 bg-gray-100/90 border border-gray-200 rounded-2xl space-y-2 relative shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
            <Volume2 className="w-3.5 h-3.5 text-blue-600" /> AI Interviewer
          </span>
        </div>
        <p className="text-sm font-semibold text-gray-900 leading-relaxed">
          "{questionText}"
        </p>
      </div>

      {/* Answer Input Area */}
      <div className="space-y-2 pt-2">
        <div className="relative">
          <textarea
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Nhập hoặc ghi âm câu trả lời..."
            rows={5}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12"
          />

          <button
            onClick={handleToggleRecord}
            className={`absolute right-3 bottom-3 p-2.5 rounded-xl transition-all ${
              isRecording
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
            }`}
            title={isRecording ? 'Đang ghi âm...' : 'Bấm để nói'}
          >
            <Mic className="w-4 h-4" />
          </button>
        </div>

        {isRecording && (
          <p className="text-[11px] text-red-500 font-medium text-center animate-pulse">
            🔴 Đang ghi âm giọng nói của bạn...
          </p>
        )}
      </div>

      <button
        onClick={handleSubmit}
        disabled={isEvaluating || !userAnswer.trim()}
        className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
      >
        {isEvaluating ? (
          <span>Đang đánh giá câu trả lời...</span>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Gửi câu trả lời</span>
          </>
        )}
      </button>
    </div>
  );
};
