import React, { useState } from 'react';
import { FileText, Link, Linkedin, Check } from 'lucide-react';

interface ExportShareModalProps {
  onDone: () => void;
  onGoHome: () => void;
}

export const ExportShareModal: React.FC<ExportShareModalProps> = ({
  onDone,
  onGoHome
}) => {
  const [isExported, setIsExported] = useState(false);
  const [selectedOption, setSelectedOption] = useState<'pdf' | 'link' | 'linkedin'>('pdf');

  const handleExecuteExport = () => {
    setIsExported(true);
  };

  return (
    <div className="space-y-5 pb-4">
      {!isExported ? (
        <div className="space-y-5">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Xuất & chia sẻ</h1>
            <p className="text-gray-500 text-xs mt-1">
              Chọn cách bạn muốn sử dụng CV này
            </p>
          </div>

          <div className="space-y-3">
            {/* Option 1: PDF */}
            <div
              onClick={() => setSelectedOption('pdf')}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center space-x-3.5 ${
                selectedOption === 'pdf'
                  ? 'bg-blue-50/80 border-blue-500 shadow-2xs'
                  : 'bg-gray-50 border-gray-100 hover:bg-gray-100'
              }`}
            >
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Xuất file PDF</h3>
                <p className="text-xs text-gray-500 mt-0.5">Tải về máy để nộp hồ sơ</p>
              </div>
            </div>

            {/* Option 2: Link */}
            <div
              onClick={() => setSelectedOption('link')}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center space-x-3.5 ${
                selectedOption === 'link'
                  ? 'bg-blue-50/80 border-blue-500 shadow-2xs'
                  : 'bg-gray-50 border-gray-100 hover:bg-gray-100'
              }`}
            >
              <div className="p-3 bg-teal-100 text-teal-600 rounded-xl shrink-0">
                <Link className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Chia sẻ đường liên kết</h3>
                <p className="text-xs text-gray-500 mt-0.5">Gửi cho mentor xem trước</p>
              </div>
            </div>

            {/* Option 3: LinkedIn */}
            <div
              onClick={() => setSelectedOption('linkedin')}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center space-x-3.5 ${
                selectedOption === 'linkedin'
                  ? 'bg-blue-50/80 border-blue-500 shadow-2xs'
                  : 'bg-gray-50 border-gray-100 hover:bg-gray-100'
              }`}
            >
              <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl shrink-0">
                <Linkedin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Đăng lên LinkedIn</h3>
                <p className="text-xs text-gray-500 mt-0.5">Cập nhật phần Kinh nghiệm</p>
              </div>
            </div>
          </div>

          <button
            onClick={handleExecuteExport}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all text-center"
          >
            Xuất PDF
          </button>
        </div>
      ) : (
        /* Success View */
        <div className="flex flex-col items-center justify-center text-center py-8 space-y-5">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shadow-inner">
            <Check className="w-10 h-10 stroke-[3]" />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold text-gray-900">Đã xuất CV thành công!</h1>
            <p className="text-gray-500 text-xs px-4 leading-relaxed">
              File PDF đã được lưu vào máy của bạn
            </p>
          </div>

          <div className="w-full pt-4 space-y-2.5">
            <button
              onClick={() => setIsExported(false)}
              className="w-full py-3 bg-white border-2 border-blue-600 text-blue-600 font-semibold rounded-2xl hover:bg-blue-50 transition-all text-sm"
            >
              Xem lại CV
            </button>
            <button
              onClick={onGoHome}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all text-sm"
            >
              Về trang chủ
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
