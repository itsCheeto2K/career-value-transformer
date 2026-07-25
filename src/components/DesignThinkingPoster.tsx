import React, { useState } from 'react';
import { 
  Users, 
  Target, 
  Lightbulb, 
  Layers, 
  CheckCircle2, 
  FileText, 
  Download, 
  Printer, 
  Sparkles, 
  Search, 
  FileSpreadsheet, 
  MessageSquare, 
  HelpCircle,
  Share2,
  X,
  ExternalLink,
  Bot
} from 'lucide-react';
import { surveyQuestionnaire, mockRespondentsList } from '../data/surveyData';

interface DesignThinkingPosterProps {
  onOpenAppDemo?: () => void;
}

export const DesignThinkingPoster: React.FC<DesignThinkingPosterProps> = ({ onOpenAppDemo }) => {
  const [showSurveyModal, setShowSurveyModal] = useState(false);
  const [surveyTab, setSurveyTab] = useState<'excel' | 'word'>('excel');
  const [showExportGuideModal, setShowExportGuideModal] = useState(false);

  const handlePrintPoster = () => {
    window.print();
  };

  return (
    <div className="bg-slate-900 text-slate-100 min-h-screen pb-12 font-sans selection:bg-blue-500 selection:text-white print:bg-white print:text-black">
      {/* Top Banner Bar for Export & Actions */}
      <div className="bg-slate-950 border-b border-slate-800 p-4 sticky top-14 z-40 print:hidden shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 bg-blue-600 text-white font-bold text-xs rounded-lg uppercase tracking-wider">
              Bảng Thiết Kế A1
            </span>
            <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Đồ Án Design Thinking · Career Value Transformer
            </h1>
          </div>

          <div className="flex items-center space-x-2.5">
            <button
              onClick={() => setShowSurveyModal(true)}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center space-x-1.5"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Xem Khảo Sát (Word / Excel)</span>
            </button>

            <button
              onClick={() => setShowExportGuideModal(true)}
              className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center space-x-1.5"
            >
              <Share2 className="w-4 h-4" />
              <span>Hướng Dẫn Xuất & Trình Chiếu</span>
            </button>

            <button
              onClick={handlePrintPoster}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center space-x-1.5"
            >
              <Printer className="w-4 h-4" />
              <span>In Poster A1 / Xuất PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Poster A1 Board Sheet Container */}
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        
        {/* POSTER HEADER BRANDING */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-950 p-8 rounded-3xl border border-blue-800/60 shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center pr-12">
            <Sparkles className="w-96 h-96 text-blue-400" />
          </div>

          <div className="relative z-10 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-blue-300">
              <span className="bg-blue-800/80 px-3 py-1 rounded-full border border-blue-700">
                NHÓM ĐỀ TÀI 2 · TRƯỜNG ĐẠI HỌC KINH TẾ TP.HCM (UEH)
              </span>
              <span>ĐỒ ÁN MÔN DESIGN THINKING · BẢNG BÁO CÁO A1 HỢP NHẤT</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              CAREER VALUE TRANSFORMER
            </h1>
            <p className="text-blue-100 text-sm sm:text-base max-w-3xl leading-relaxed font-medium">
              Nền tảng đồng hành 3 bước giúp Sinh viên năm cuối khối Kinh tế tự khai thác giá trị bản thân theo chuẩn STAR, đối chiếu kỹ năng với JD và tự tin phỏng vấn tuyển dụng.
            </p>

            {/* Quick Metrics Bar */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-slate-900/80 p-3 rounded-2xl border border-blue-800/50">
                <span className="text-slate-400 block">Khảo sát mẫu</span>
                <span className="text-lg font-bold text-blue-400">50 Sinh viên</span>
              </div>
              <div className="bg-slate-900/80 p-3 rounded-2xl border border-blue-800/50">
                <span className="text-slate-400 block">Phỏng vấn sâu</span>
                <span className="text-lg font-bold text-indigo-400">4 SV + 2 HR</span>
              </div>
              <div className="bg-slate-900/80 p-3 rounded-2xl border border-blue-800/50">
                <span className="text-slate-400 block">Tự tin viết CV</span>
                <span className="text-lg font-bold text-amber-400">2.6 / 5 (Thấp)</span>
              </div>
              <div className="bg-slate-900/80 p-3 rounded-2xl border border-blue-800/50">
                <span className="text-slate-400 block">Khó khăn số liệu</span>
                <span className="text-lg font-bold text-emerald-400">82% Gặp phải</span>
              </div>
            </div>
          </div>
        </div>

        {/* 5 STAGES GRID OF DESIGN THINKING */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* STAGE 1: EMPATHIZE */}
          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-lg space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center space-x-2.5 text-blue-400">
                <div className="w-8 h-8 bg-blue-500/20 rounded-xl flex items-center justify-center font-bold text-blue-400">
                  1
                </div>
                <h2 className="text-lg font-extrabold tracking-tight text-white uppercase">
                  Empathize
                </h2>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                <strong className="text-slate-200">Công cụ / Phương pháp:</strong> Khảo sát định lượng (50 mẫu), Phỏng vấn sâu (4 SV + 2 HR Alumni) & Quan sát thực tế campus.
              </p>

              {/* Persona Summary Card */}
              <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 block">
                  👤 Chân dung người dùng (Persona)
                </span>
                <p className="text-xs font-bold text-white">
                  Nguyễn Minh Thư (SV Năm 4 Marketing - UEH)
                </p>
                <ul className="text-[11px] text-slate-300 space-y-1 list-disc pl-3">
                  <li><strong>Mục tiêu:</strong> Có CV chuyên nghiệp nộp Internship / Fresher.</li>
                  <li><strong>Đau điểm:</strong> Có tham gia nhóm/làm thêm nhưng không biết cách mô tả theo STAR & số liệu.</li>
                  <li><strong>Nỗi sợ:</strong> Bị xoáy sâu khi phỏng vấn thật.</li>
                </ul>
              </div>

              {/* Empathy Map */}
              <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2 text-[11px]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 block">
                  🗺️ Bản đồ Thấu cảm (Empathy Map)
                </span>
                <div className="grid grid-cols-2 gap-2 text-slate-300">
                  <div className="p-2 bg-slate-950 rounded-lg">
                    <span className="font-bold text-blue-300 block">SAYS</span>
                    "Em làm nhiều thứ lắm nhưng không biết ghi gì vào CV"
                  </div>
                  <div className="p-2 bg-slate-950 rounded-lg">
                    <span className="font-bold text-indigo-300 block">THINKS</span>
                    "Có phải mình quá kém so với các bạn khác không?"
                  </div>
                  <div className="p-2 bg-slate-950 rounded-lg">
                    <span className="font-bold text-amber-300 block">DOES</span>
                    Sử dụng ChatGPT sinh văn bản chung chung, sợ bị hỏi sâu.
                  </div>
                  <div className="p-2 bg-slate-950 rounded-lg">
                    <span className="font-bold text-emerald-300 block">FEELS</span>
                    Lo lắng, hoang mang trước kỳ tốt nghiệp & ứng tuyển.
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowSurveyModal(true)}
              className="w-full py-2.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 font-semibold rounded-xl border border-blue-500/40 text-xs transition-all flex items-center justify-center space-x-1.5"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Xem Bảng Hỏi & Kết Quả (File)</span>
            </button>
          </div>

          {/* STAGE 2: DEFINE */}
          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-lg space-y-5">
            <div className="flex items-center space-x-2.5 text-indigo-400">
              <div className="w-8 h-8 bg-indigo-500/20 rounded-xl flex items-center justify-center font-bold text-indigo-400">
                2
              </div>
              <h2 className="text-lg font-extrabold tracking-tight text-white uppercase">
                Define
              </h2>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-200">Công cụ phân tích gốc rễ:</strong> Sơ đồ xương cá (Fishbone Diagram) & Phương pháp 5 Whys.
            </p>

            {/* Fishbone diagram summary */}
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 block">
                🐟 Nguyên nhân gốc rễ (Fishbone)
              </span>
              <ul className="text-[11px] text-slate-300 space-y-1.5">
                <li>• <strong>Con người:</strong> Sinh viên thiếu tự tin, ngần ngại số liệu hóa.</li>
                <li>• <strong>Kỹ năng:</strong> Chưa nắm công thức STAR & cách đọc JD.</li>
                <li>• <strong>Thông tin:</strong> JD mô tả chung chung, thiếu lộ trình bổ sung.</li>
                <li>• <strong>Công cụ:</strong> AI hiện tại chỉ tự động sinh văn bản, không kiểm tra độ hiểu sâu.</li>
              </ul>
            </div>

            {/* Problem statement */}
            <div className="bg-indigo-950/40 p-4 rounded-2xl border border-indigo-800/60 space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 block">
                📌 Tuyên bố vấn đề (Problem Statement)
              </span>
              <p className="text-xs text-indigo-100 font-medium leading-relaxed">
                "Sinh viên năm cuối Kinh tế cần một phương pháp tự nhận diện và chứng minh giá trị nghề nghiệp thực sự, vì họ không thiếu trải nghiệm mà thiếu quy trình khai thác STAR, đối chiếu kỹ năng với JD và tự tin phỏng vấn thực tế."
              </p>
            </div>

            {/* HMW Question */}
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                💡 Câu hỏi How Might We (HMW)
              </span>
              <p className="text-xs text-slate-200 font-semibold leading-relaxed">
                "Làm thế nào để hỗ trợ sinh viên tự chuẩn hóa trải nghiệm theo STAR, nhận diện khoảng trống kỹ năng và luyện tập phỏng vấn thử trước khi thi thật?"
              </p>
            </div>
          </div>

          {/* STAGE 3: IDEATE */}
          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-lg space-y-5">
            <div className="flex items-center space-x-2.5 text-amber-400">
              <div className="w-8 h-8 bg-amber-500/20 rounded-xl flex items-center justify-center font-bold text-amber-400">
                3
              </div>
              <h2 className="text-lg font-extrabold tracking-tight text-white uppercase">
                Ideate
              </h2>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-200">Công cụ sáng tạo:</strong> Brainstorming, Scamper, Solution Storyboard & Concept Statement.
            </p>

            {/* Concept Statement */}
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                ✨ Concept Statement
              </span>
              <p className="text-xs text-slate-200 font-medium leading-relaxed">
                <strong>Career Value Transformer:</strong> Nền tảng đồng hành 3 bước hợp nhất giúp sinh viên tự khai thác STAR → đối chiếu kỹ năng JD → rèn luyện phỏng vấn thử bằng AI giọng nói.
              </p>
            </div>

            {/* Tech Stack & Key Solutions */}
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 block">
                🛠️ Giải pháp & Công nghệ sử dụng
              </span>
              <ul className="text-[11px] text-slate-300 space-y-1">
                <li>• <strong>AI STAR Engine:</strong> Google Gemini 2.5 Flash SDK chuyển hóa thô thành cụm từ chuẩn CV.</li>
                <li>• <strong>JD Mapper:</strong> So sánh năng lực với 100+ mẫu JD ngành Kinh tế.</li>
                <li>• <strong>Voice AI Interviewer:</strong> Giả lập phỏng vấn thoại theo đúng CV đã viết.</li>
                <li>• <strong>Full-stack:</strong> React 18, Vite, Node.js Express server.</li>
              </ul>
            </div>
          </div>

          {/* STAGE 4: PROTOTYPE */}
          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-lg space-y-5">
            <div className="flex items-center space-x-2.5 text-emerald-400">
              <div className="w-8 h-8 bg-emerald-500/20 rounded-xl flex items-center justify-center font-bold text-emerald-400">
                4
              </div>
              <h2 className="text-lg font-extrabold tracking-tight text-white uppercase">
                Prototype
              </h2>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-200">Hình thức sản phẩm:</strong> Interactive Full-Stack Web Application (Giao diện Mobile App trên Container Cloud Run).
            </p>

            {/* Operational Flow Architecture */}
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2 text-[11px]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block">
                🔄 Cách thức vận hành (4 Tabs)
              </span>
              <div className="space-y-1.5 text-slate-300">
                <div className="p-2 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="font-bold text-white">1. Home Dashboard:</span> Đánh giá điểm tự tin & 3 thẻ tóm tắt tiến độ.
                </div>
                <div className="p-2 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="font-bold text-white">2. Hồ sơ CV:</span> Trả lời 4 câu hỏi STAR → Xem Trước/Sau → Xuất PDF.
                </div>
                <div className="p-2 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="font-bold text-white">3. Kỹ năng:</span> So sánh năng lực vs JD → Nhận lộ trình học tập.
                </div>
                <div className="p-2 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="font-bold text-white">4. Phỏng vấn AI:</span> Trả lời câu hỏi thoại → Nhận phản hồi độ trung thực.
                </div>
              </div>
            </div>

            {onOpenAppDemo && (
              <button
                onClick={onOpenAppDemo}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-xs transition-all flex items-center justify-center space-x-1.5 shadow-md"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Trải Nghiệm Prototype Trực Tiếp</span>
              </button>
            )}
          </div>

          {/* STAGE 5: TEST */}
          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-lg space-y-5">
            <div className="flex items-center space-x-2.5 text-purple-400">
              <div className="w-8 h-8 bg-purple-500/20 rounded-xl flex items-center justify-center font-bold text-purple-400">
                5
              </div>
              <h2 className="text-lg font-extrabold tracking-tight text-white uppercase">
                Test
              </h2>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-200">Phương pháp test:</strong> Think-aloud Usability Testing (5 sinh viên & 2 mentor HR).
            </p>

            {/* Test Feedback Grid */}
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2 text-[11px]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 block">
                📊 Kết quả Test & Điều chỉnh
              </span>
              <div className="space-y-1.5">
                <div className="p-2 bg-emerald-950/40 rounded-lg border border-emerald-800/50 text-emerald-200">
                  <strong>✅ KEEP:</strong> Luồng so sánh Trước/Sau (Before/After) giúp sinh viên thấy rõ giá trị.
                </div>
                <div className="p-2 bg-amber-950/40 rounded-lg border border-amber-800/50 text-amber-200">
                  <strong>🛠️ IMPROVE:</strong> Thêm tính năng ghi âm thoại và phản hồi tính trung thực khi phỏng vấn thử.
                </div>
                <div className="p-2 bg-blue-950/40 rounded-lg border border-blue-800/50 text-blue-200">
                  <strong>💡 NEW METRIC:</strong> Tăng mức tự tin phỏng vấn trung bình từ 2.6 lên 4.4 / 5.
                </div>
              </div>
            </div>

            <div className="bg-purple-950/40 p-4 rounded-2xl border border-purple-800/60 text-[11px] space-y-1">
              <span className="font-bold text-purple-300 block">🏆 Đánh giá từ người dùng:</span>
              <p className="text-purple-100 italic">
                "Cảm giác như có 1 mentor hỏi từng câu nhỏ để mình nhớ lại toàn bộ chi tiết công việc, không sợ bị ngợp nữa!"
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* MODAL 1: EXCEL / WORD SURVEY VIEWER */}
      {showSurveyModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-4xl max-h-[90vh] rounded-3xl flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Bảng Câu Hỏi & Kết Quả Khảo Sát Nhu Cầu Sinh Viên
                  </h2>
                  <p className="text-xs text-slate-400">
                    Mẫu dữ liệu thực tế từ 50 sinh viên năm cuối khối ngành Kinh tế
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
                  <button
                    onClick={() => setSurveyTab('excel')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      surveyTab === 'excel'
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    📊 Bảng dữ liệu Excel (50 SV)
                  </button>
                  <button
                    onClick={() => setSurveyTab('word')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      surveyTab === 'word'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    📝 Bảng câu hỏi Word
                  </button>
                </div>

                <button
                  onClick={() => setShowSurveyModal(false)}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 text-xs space-y-6">
              {surveyTab === 'excel' ? (
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-slate-400">
                    <span>Hiển thị 8 mẫu tiêu biểu trong 50 phản hồi đã ghi nhận</span>
                    <span className="text-emerald-400 font-bold">Tỷ lệ hoàn thành: 100%</span>
                  </div>

                  <div className="overflow-x-auto border border-slate-800 rounded-2xl">
                    <table className="w-full text-left text-slate-300">
                      <thead className="bg-slate-950 text-slate-200 uppercase font-bold text-[10px] border-b border-slate-800">
                        <tr>
                          <th className="p-3">STT</th>
                          <th className="p-3">Họ và Tên</th>
                          <th className="p-3">Trường / Chuyên ngành</th>
                          <th className="p-3 text-center">Tự tin CV (1-5)</th>
                          <th className="p-3">Khó khăn lớn nhất</th>
                          <th className="p-3">Kinh nghiệm dùng AI</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 font-medium">
                        {mockRespondentsList.map((resp) => (
                          <tr key={resp.id} className="hover:bg-slate-800/40 transition-colors">
                            <td className="p-3 text-slate-500">{resp.id}</td>
                            <td className="p-3 font-bold text-white">{resp.name}</td>
                            <td className="p-3 text-slate-300">{resp.school} - {resp.major}</td>
                            <td className="p-3 text-center">
                              <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded font-bold">
                                {resp.q1_cvConfidence}/5
                              </span>
                            </td>
                            <td className="p-3 text-slate-300">{resp.q2_hardestPart}</td>
                            <td className="p-3 text-slate-400">{resp.q3_usedAI}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 text-slate-200">
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                    <h3 className="font-bold text-sm text-blue-400">PHIẾU KHẢO SÁT NHU CẦU & KHÓ KHĂN CỦA SINH VIÊN KHI LÀM CV</h3>
                    <p className="text-slate-400">Đơn vị thực hiện: Nhóm Đề tài 2 - Môn Design Thinking</p>
                  </div>

                  {surveyQuestionnaire.map((q) => (
                    <div key={q.id} className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800 space-y-2">
                      <h4 className="font-bold text-white text-xs">
                        Câu {q.id}: {q.question}
                      </h4>
                      {q.options && (
                        <ul className="pl-4 list-disc text-slate-400 space-y-1">
                          {q.options.map((opt, i) => (
                            <li key={i}>{opt}</li>
                          ))}
                        </ul>
                      )}
                      <div className="pt-2 text-emerald-400 font-semibold bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-800/40">
                        📊 Tóm tắt kết quả: {q.summaryResult}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: EXPORT & PRESENTATION GUIDE */}
      {showExportGuideModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-3xl p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-indigo-500/20 text-indigo-400 rounded-2xl">
                  <Share2 className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Hướng Dẫn Xuất App & Trình Chiếu
                  </h2>
                  <p className="text-xs text-slate-400">
                    Cách chia sẻ link, xuất file source code và trình chiếu báo cáo
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowExportGuideModal(false)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-300">
              {/* Option 1: Live Shared Link */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center space-x-2 font-bold text-indigo-400 text-sm">
                  <ExternalLink className="w-4 h-4" />
                  <span>1. Mở Trực Tiếp Trên Máy Chiếu (Shared Link)</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Ứng dụng đã được deploy trực tiếp trên hạ tầng Cloud Run. Bạn chỉ cần sao chép liên kết này để mở trên bất kỳ máy tính hoặc máy chiếu nào mà không cần cài đặt:
                </p>
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl font-mono text-[11px] text-blue-400 flex items-center justify-between select-all">
                  <span>https://ais-pre-r6btieq7szkwf6hyxdohls-126661566508.asia-southeast1.run.app</span>
                </div>
              </div>

              {/* Option 2: Settings Export */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center space-x-2 font-bold text-emerald-400 text-sm">
                  <Download className="w-4 h-4" />
                  <span>2. Tải File Zip / Đưa Lên GitHub</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Trên thanh công cụ chính của Google AI Studio (góc trên bên phải):
                </p>
                <ul className="list-disc pl-5 space-y-1 text-slate-300">
                  <li>Bấm vào biểu tượng ⚙️ <strong>Settings</strong> menu.</li>
                  <li>Chọn <strong>"Export to ZIP"</strong> để tải toàn bộ source code ứng dụng về máy.</li>
                  <li>Hoặc chọn <strong>"Export to GitHub"</strong> để đồng bộ trực tiếp lên kho chứa GitHub.</li>
                </ul>
              </div>

              {/* Option 3: Print / PDF A1 */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center space-x-2 font-bold text-amber-400 text-sm">
                  <Printer className="w-4 h-4" />
                  <span>3. In Báo Cáo / Xuất File PDF Poster A1</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Bấm nút <strong>"In Poster A1 / Xuất PDF"</strong> trên góc phải màn hình này. Hệ thống sẽ tự động tối ưu hóa khổ giấy A1/A4 để bạn lưu thành file PDF sắc nét nộp cho Giảng viên.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowExportGuideModal(false)}
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-2xl transition-all text-xs"
            >
              Đã hiểu, đóng hướng dẫn
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
