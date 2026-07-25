import React from 'react';
import { UserProfile, TransformedExperience } from '../../types';
import { Download, Share2 } from 'lucide-react';

interface CVPreviewModalProps {
  userProfile: UserProfile;
  experiences: TransformedExperience[];
  onExport: () => void;
  onBack: () => void;
}

export const CVPreviewModal: React.FC<CVPreviewModalProps> = ({
  userProfile,
  experiences,
  onExport,
  onBack
}) => {
  // Aggregate unique skills extracted
  const allSkills = Array.from(
    new Set(experiences.flatMap((e) => e.skillsExtracted || []))
  );

  return (
    <div className="space-y-5 pb-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">Hồ sơ CV hoàn chỉnh</h1>
          <p className="text-gray-500 text-xs">Gộp toàn bộ trải nghiệm đã chuyển hóa</p>
        </div>
      </div>

      {/* CV Sheet Container */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4 text-xs font-sans">
        {/* CV Header */}
        <div className="border-b pb-3 text-center space-y-1">
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">
            {userProfile.name || 'Nguyễn Minh Thư'}
          </h2>
          <p className="text-gray-500 font-medium">
            {userProfile.targetRole || 'Marketing Executive'} · Fresher
          </p>
        </div>

        {/* Section: Kinh nghiệm nổi bật */}
        <div className="space-y-2">
          <h3 className="font-bold text-blue-700 tracking-wider uppercase text-[11px] border-b border-blue-100 pb-1">
            KINH NGHIỆM NỔI BẬT
          </h3>
          <ul className="space-y-2 pl-1">
            {experiences.map((exp) => (
              <li key={exp.id} className="text-gray-800 leading-relaxed flex items-start space-x-1.5">
                <span className="text-blue-600 font-bold">•</span>
                <span>{exp.transformedText}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Section: Kỹ năng */}
        <div className="space-y-1.5 pt-1">
          <h3 className="font-bold text-blue-700 tracking-wider uppercase text-[11px] border-b border-blue-100 pb-1">
            KỸ NĂNG
          </h3>
          <p className="text-gray-700 font-medium leading-relaxed">
            • {allSkills.length > 0 ? allSkills.join(' · ') : 'Viết nội dung · Làm việc nhóm · Quản lý dự án cơ bản'}
          </p>
        </div>
      </div>

      {/* Export Button */}
      <div className="pt-2 space-y-2">
        <button
          onClick={onExport}
          className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2"
        >
          <Share2 className="w-4 h-4" />
          <span>Xuất & chia sẻ</span>
        </button>
        <button
          onClick={onBack}
          className="w-full py-2 text-gray-500 hover:text-gray-700 text-xs font-medium text-center block"
        >
          Quay lại Thư viện
        </button>
      </div>
    </div>
  );
};
