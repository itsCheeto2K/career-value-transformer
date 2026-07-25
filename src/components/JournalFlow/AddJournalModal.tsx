import React, { useState } from 'react';
import { Video, BookOpen, FileCheck } from 'lucide-react';

interface AddJournalModalProps {
  onSave: (entry: { skillName: string; notes: string; category: 'Xem video' | 'Bài tập' | 'Đọc tài liệu' }) => void;
  onCancel: () => void;
}

export const AddJournalModal: React.FC<AddJournalModalProps> = ({
  onSave,
  onCancel
}) => {
  const [notes, setNotes] = useState('Xem xong video hướng dẫn đọc báo cáo GA4...');
  const [category, setCategory] = useState<'Xem video' | 'Bài tập' | 'Đọc tài liệu'>('Xem video');
  const [skillName, setSkillName] = useState('Google Analytics');

  const handleSave = () => {
    if (!notes.trim()) return;
    onSave({ skillName, notes, category });
  };

  return (
    <div className="space-y-5 pb-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          Hôm nay bạn đã học được gì?
        </h1>
        <p className="text-gray-500 text-xs mt-1">Ghi nhận tiến độ học tập trong ngày</p>
      </div>

      <div className="space-y-3">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Vd: Xem xong video hướng dẫn đọc báo cáo GA4..."
          rows={4}
          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Activity Category Tags */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={() => setCategory('Xem video')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
              category === 'Xem video'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>Xem video</span>
          </button>

          <button
            onClick={() => setCategory('Bài tập')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
              category === 'Bài tập'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <FileCheck className="w-3.5 h-3.5" />
            <span>Bài tập</span>
          </button>

          <button
            onClick={() => setCategory('Đọc tài liệu')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
              category === 'Đọc tài liệu'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Đọc tài liệu</span>
          </button>
        </div>
      </div>

      <div className="pt-4 space-y-2">
        <button
          onClick={handleSave}
          className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all text-center"
        >
          Lưu nhật ký
        </button>
        <button
          onClick={onCancel}
          className="w-full py-2 text-gray-500 hover:text-gray-700 text-xs font-medium text-center block"
        >
          Hủy bỏ
        </button>
      </div>
    </div>
  );
};
