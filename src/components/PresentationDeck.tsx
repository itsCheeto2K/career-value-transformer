import React, { useState } from 'react';
import { designThinkingPresentation } from '../data/mockData';
import { BookOpen, HelpCircle, CheckCircle, Lightbulb, FileText, Share2 } from 'lucide-react';

export const PresentationDeck: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'script' | 'qa' | 'sitemap'>('script');

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden font-sans">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-200 bg-blue-800/60 px-3 py-1 rounded-full border border-blue-700/50">
              {designThinkingPresentation.groupName}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-3 tracking-tight">
              {designThinkingPresentation.title}
            </h1>
            <p className="text-blue-100 text-xs sm:text-sm mt-1">
              {designThinkingPresentation.subtitle}
            </p>
          </div>
        </div>

        {/* Presentation Nav Tabs */}
        <div className="flex space-x-2 mt-6 pt-4 border-t border-blue-700/60">
          <button
            onClick={() => setActiveTab('script')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center space-x-1.5 ${
              activeTab === 'script'
                ? 'bg-white text-blue-900 shadow-sm'
                : 'bg-blue-800/40 text-blue-100 hover:bg-blue-800/70'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Kịch bản Thuyết trình (~10 phút)</span>
          </button>

          <button
            onClick={() => setActiveTab('qa')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center space-x-1.5 ${
              activeTab === 'qa'
                ? 'bg-white text-blue-900 shadow-sm'
                : 'bg-blue-800/40 text-blue-100 hover:bg-blue-800/70'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>Bộ Q&A Phản biện (~10 phút)</span>
          </button>

          <button
            onClick={() => setActiveTab('sitemap')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center space-x-1.5 ${
              activeTab === 'sitemap'
                ? 'bg-white text-blue-900 shadow-sm'
                : 'bg-blue-800/40 text-blue-100 hover:bg-blue-800/70'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Sitemap App Chi tiết</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-6 sm:p-8 space-y-8">
        {activeTab === 'script' && (
          <div className="space-y-8">
            {designThinkingPresentation.sections.map((sec) => (
              <div key={sec.id} className="bg-gray-50/80 p-6 rounded-2xl border border-gray-200/80 space-y-3">
                <h2 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
                  <Lightbulb className="w-5 h-5 text-blue-600" />
                  <span>{sec.title}</span>
                </h2>
                <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-line font-medium">
                  {sec.content}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'qa' && (
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-blue-900 text-sm font-medium">
              💡 Tổng hợp câu hỏi phản biện từ Hội đồng & Giảng viên môn Design Thinking về tính khả thi, sự khác biệt so với AI phổ thông, và giải pháp đảm bảo tính trung thực.
            </div>

            <div className="space-y-4">
              {designThinkingPresentation.sections.find(s => s.id === '4')?.qaList?.map((item, idx) => (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-3">
                  <div className="flex items-start space-x-2.5">
                    <HelpCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <h3 className="font-bold text-gray-900 text-base">
                      Hỏi: {item.q}
                    </h3>
                  </div>
                  <div className="flex items-start space-x-2.5 bg-emerald-50/80 p-3.5 rounded-xl border border-emerald-100">
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="text-sm text-emerald-950 font-medium leading-relaxed">
                      <strong className="text-emerald-800">Trả lời gợi ý: </strong>
                      {item.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'sitemap' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Sitemap Chi tiết — 27 Màn hình Hợp nhất</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 bg-blue-50/80 rounded-2xl border border-blue-200 space-y-2">
                <h3 className="font-bold text-blue-900 text-base">Onboarding (3 màn hình)</h3>
                <p className="text-xs text-blue-800 font-medium">
                  Chọn ngành học → Chọn vị trí mục tiêu → Hoàn tất onboarding → Home Dashboard.
                </p>
              </div>

              <div className="p-5 bg-blue-50/80 rounded-2xl border border-blue-200 space-y-2">
                <h3 className="font-bold text-blue-900 text-base">Luồng Hồ sơ CV (11 màn hình)</h3>
                <p className="text-xs text-blue-800 font-medium">
                  Thư viện → Chọn loại → Mô tả → STAR → Gợi ý → Before-After → Preview → Xuất PDF.
                </p>
              </div>

              <div className="p-5 bg-blue-50/80 rounded-2xl border border-blue-200 space-y-2">
                <h3 className="font-bold text-blue-900 text-base">Luồng Kỹ năng (6 màn hình)</h3>
                <p className="text-xs text-blue-800 font-medium">
                  Empty state → Chọn vị trí → Đang đối chiếu → Kết quả % → Chi tiết → Xác nhận lộ trình.
                </p>
              </div>

              <div className="p-5 bg-blue-50/80 rounded-2xl border border-blue-200 space-y-2">
                <h3 className="font-bold text-blue-900 text-base">Luồng Nhật ký & Interview (7 màn hình)</h3>
                <p className="text-xs text-blue-800 font-medium">
                  Journal Home → Ghi nhật ký → Streak → Intro Mock → AI Question → Feedback → Summary.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
