import React, { useState } from 'react';
import { ExperienceCategory, STARData, TransformedExperience } from '../../types';
import { Sparkles, Check, Wand2 } from 'lucide-react';

interface STARTransformerProps {
  initialExperience?: TransformedExperience | null;
  onSave: (experience: TransformedExperience) => void;
  onCancel: () => void;
}

export const STARTransformer: React.FC<STARTransformerProps> = ({
  initialExperience,
  onSave,
  onCancel
}) => {
  const [subStep, setSubStep] = useState<'category' | 'description' | 'star' | 'preview'>(
    initialExperience ? 'preview' : 'category'
  );

  const [category, setCategory] = useState<ExperienceCategory>(
    initialExperience?.category || 'Dự án học tập'
  );
  const [title, setTitle] = useState(initialExperience?.title || 'Dự án Marketing');
  const [rawDescription, setRawDescription] = useState(
    initialExperience?.rawDescription || 'Tham gia dự án nhóm môn Marketing'
  );

  const [star, setStar] = useState<STARData>({
    situation: initialExperience?.star?.situation || 'Dự án bài tập nhóm môn Marketing tại trường.',
    task: initialExperience?.star?.task || 'Xây dựng chiến dịch truyền thông ra mắt sản phẩm mới.',
    action: initialExperience?.star?.action || 'Dẫn dắt nhóm 5 người, phân công nhiệm vụ và quản lý tiến độ.',
    result: initialExperience?.star?.result || 'Tiếp cận hơn 2.000 sinh viên trên campus, đạt A+.',
  });

  const [transformedText, setTransformedText] = useState(
    initialExperience?.transformedText || 'Dẫn dắt nhóm 5 người triển khai chiến dịch, tiếp cận hơn 2.000 sinh viên'
  );
  const [skills, setSkills] = useState<string[]>(
    initialExperience?.skillsExtracted || ['Dẫn dắt nhóm', 'Lập kế hoạch chiến dịch', 'Quản lý tiến độ']
  );

  const [isGenerating, setIsGenerating] = useState(false);

  const categories: ExperienceCategory[] = ['Dự án học tập', 'CLB / Ngoại khóa', 'Làm thêm', 'Khác'];

  const handleGenerateSTAR = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/ai/transform-star', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawDescription,
          type: category,
          ...star
        })
      });
      const data = await res.json();
      setTransformedText(data.transformed || `Dẫn dắt nhóm 5 người triển khai chiến dịch, tiếp cận hơn 2.000 sinh viên`);
      if (data.extractedSkills && data.extractedSkills.length > 0) {
        setSkills(data.extractedSkills);
      }
    } catch {
      setTransformedText(`Dẫn dắt nhóm 5 người triển khai chiến dịch, tiếp cận hơn 2.000 sinh viên`);
    } finally {
      setIsGenerating(false);
      setSubStep('preview');
    }
  };

  const handleFinalSave = () => {
    const newExp: TransformedExperience = {
      id: initialExperience?.id || `exp-${Date.now()}`,
      title: title || rawDescription || 'Trải nghiệm mới',
      category,
      rawDescription,
      star,
      transformedText,
      skillsExtracted: skills,
      createdAt: initialExperience?.createdAt || new Date().toISOString().split('T')[0],
    };
    onSave(newExp);
  };

  return (
    <div className="space-y-5 pb-4">
      {/* Sub-step 1: Category Selection */}
      {subStep === 'category' && (
        <div className="space-y-5">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Chọn loại trải nghiệm</h1>
            <p className="text-gray-500 text-xs mt-1">
              Phân loại giúp AI đề xuất đúng cụm từ ngành
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setCategory(cat);
                  setSubStep('description');
                }}
                className={`p-4 rounded-2xl border text-left font-medium transition-all ${
                  category === cat
                    ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-2xs'
                    : 'bg-white border-gray-100 text-gray-800 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sub-step 2: Raw Description */}
      {subStep === 'description' && (
        <div className="space-y-5">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Mô tả trải nghiệm</h1>
            <p className="text-gray-500 text-xs mt-1">
              Nhập tên trải nghiệm & mô tả ban đầu
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Tên trải nghiệm / Dự án</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Vd: Dự án Marketing"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Mô tả ban đầu</label>
              <textarea
                value={rawDescription}
                onChange={(e) => setRawDescription(e.target.value)}
                placeholder="Vd: Tham gia dự án nhóm môn Marketing..."
                rows={4}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <button
            onClick={() => setSubStep('star')}
            disabled={!rawDescription.trim()}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all disabled:opacity-50"
          >
            Trả lời theo STAR →
          </button>
        </div>
      )}

      {/* Sub-step 3: STAR Questions */}
      {subStep === 'star' && (
        <div className="space-y-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Trả lời theo STAR</h1>
            <p className="text-gray-500 text-xs mt-0.5">
              Khai thác 4 yếu tố để số liệu hóa CV
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="font-semibold text-blue-600 block mb-1">S - Situation (Bối cảnh)</label>
              <input
                type="text"
                value={star.situation}
                onChange={(e) => setStar({ ...star, situation: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="font-semibold text-blue-600 block mb-1">T - Task (Nhiệm vụ)</label>
              <input
                type="text"
                value={star.task}
                onChange={(e) => setStar({ ...star, task: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="font-semibold text-blue-600 block mb-1">A - Action (Hành động của bạn)</label>
              <input
                type="text"
                value={star.action}
                onChange={(e) => setStar({ ...star, action: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="font-semibold text-blue-600 block mb-1">R - Result (Kết quả có số liệu)</label>
              <input
                type="text"
                value={star.result}
                onChange={(e) => setStar({ ...star, result: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
              />
            </div>
          </div>

          <button
            onClick={handleGenerateSTAR}
            disabled={isGenerating}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2"
          >
            {isGenerating ? (
              <span className="flex items-center space-x-2">
                <Wand2 className="w-4 h-4 animate-spin" />
                <span>Đang AI chuyển hóa...</span>
              </span>
            ) : (
              <span className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4" />
                <span>Chuyển hóa & Xem so sánh</span>
              </span>
            )}
          </button>
        </div>
      )}

      {/* Sub-step 4: Before vs After Preview */}
      {subStep === 'preview' && (
        <div className="space-y-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Kết quả chuyển hóa STAR</h1>
            <p className="text-gray-500 text-xs mt-0.5">
              So sánh Trước và Sau khi chuẩn hóa
            </p>
          </div>

          {/* Before Card */}
          <div className="p-3.5 bg-gray-100/80 border border-gray-200 rounded-2xl space-y-1">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">
              Trải nghiệm ban đầu (Before)
            </span>
            <p className="text-xs text-gray-700 font-medium">
              "{rawDescription}"
            </p>
          </div>

          {/* After Card */}
          <div className="p-4 bg-blue-50/90 border-2 border-blue-500 rounded-2xl space-y-2 relative shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-blue-600" /> Cụm từ CV đã chuyển hóa (After)
              </span>
            </div>
            <p className="text-sm text-gray-900 font-bold leading-relaxed">
              "{transformedText}"
            </p>
          </div>

          {/* Extracted Skills */}
          <div className="space-y-1.5 pt-1">
            <span className="text-xs font-semibold text-gray-700 block">
              Năng lực bộc lộ qua trải nghiệm:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((s, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-medium flex items-center space-x-1"
                >
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span>{s}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2 space-y-2">
            <button
              onClick={handleFinalSave}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all text-center"
            >
              Lưu & Sử dụng
            </button>
            <button
              onClick={onCancel}
              className="w-full py-2.5 text-gray-500 hover:text-gray-700 font-medium text-xs text-center block"
            >
              Hủy bỏ
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
